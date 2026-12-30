/*
 * Tout ce qui touche à la voix : micro, mesures et stockage.
 * Rien n'est envoyé sur Internet : les enregistrements restent dans le navigateur (IndexedDB).
 */

const Voix = (() => {
  const PAS = 0.04;           // une mesure de volume toutes les 40 ms
  const DUREE_MAX = 360;      // six minutes : les plus longs textes du prompteur, sans se presser
  const PAUSE_MIN = 0.35;     // en dessous, c'est l'articulation, pas une pause

  let prise = null;           // l'enregistrement en cours

  /* --- Micro --- */

  async function commencer() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error("indisponible");
    Sons.suspendre();
    const flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: false } });
    const contexte = new (window.AudioContext || window.webkitAudioContext)();
    await contexte.resume();
    const analyseur = contexte.createAnalyser(); analyseur.fftSize = 2048;
    contexte.createMediaStreamSource(flux).connect(analyseur);
    const enregistreur = new MediaRecorder(flux), morceaux = [], tampon = new Float32Array(analyseur.fftSize);
    enregistreur.ondataavailable = (e) => e.data.size && morceaux.push(e.data);
    prise = { flux, contexte, enregistreur, morceaux, mesures: [], affichage: [], debut: performance.now() };
    prise.horloge = setInterval(() => {
      analyseur.getFloatTimeDomainData(tampon);
      let somme = 0; for (const v of tampon) somme += v * v;
      const volume = Math.sqrt(somme / tampon.length);
      prise.mesures.push([(performance.now() - prise.debut) / 1000, volume]);
      // pour l'œil : on compresse un peu, et on lisse
      const avant = prise.affichage.at(-1) || 0;
      prise.affichage.push(avant * 0.45 + 0.55 * Math.min(1, Math.pow(volume * 6, 0.7)));
      if (duree() >= DUREE_MAX) prise.auBout?.();
    }, PAS * 1000);
    enregistreur.start();
  }

  function liberer() {
    clearInterval(prise.horloge);
    prise.flux.getTracks().forEach((p) => p.stop());
    prise.contexte.close();
    prise = null;
  }

  function terminer(nbMots) {
    const p = prise; if (!p) return Promise.resolve(null);
    return new Promise((fini) => {
      p.enregistreur.onstop = () => {
        const son = new Blob(p.morceaux, { type: p.enregistreur.mimeType }), total = (performance.now() - p.debut) / 1000;
        liberer();
        fini({ son, ...analyser(regulariser(p.mesures, total), PAS, nbMots) });
      };
      p.enregistreur.stop();
    });
  }

  function annuler() { if (!prise) return; prise.enregistreur.onstop = null; prise.enregistreur.stop(); liberer(); }
  const duree = () => (prise ? (performance.now() - prise.debut) / 1000 : 0);

  // Le minuteur du navigateur n'est pas parfaitement régulier : on remet les mesures sur une grille.
  function regulariser(mesures, total) {
    const grille = []; let i = 0;
    for (let t = 0; t < total; t += PAS) { while (i < mesures.length - 1 && mesures[i][0] < t) i++; grille.push(mesures[i]?.[1] ?? 0); }
    return grille;
  }

  /* --- Mesures --- */

  /*
   * volumes : volume du son toutes les « pas » secondes.
   * On cherche le bruit de fond et le volume de la voix, on place un seuil entre les deux,
   * puis on repère les silences entre le premier et le dernier mot.
   */
  function analyser(volumes, pas, nbMots) {
    const tries = [...volumes].sort((a, b) => a - b), rang = (q) => tries[Math.floor(q * (tries.length - 1))] ?? 0;
    const fond = rang(0.05), fort = rang(0.95), seuil = Math.max(0.004, fond + 0.14 * (fort - fond));
    const vide = { entendu: false, duree: volumes.length * pas, parole: 0, pauses: [], nbPauses: 0, plusLongue: 0, mots: nbMots, debit: null, enveloppe: [] };
    if (fort < 0.008) return vide;

    // segments parlés (on ignore les bruits de moins de 80 ms)
    const segments = []; let debut = -1;
    for (let i = 0; i <= volumes.length; i++) {
      const parle = i < volumes.length && volumes[i] > seuil;
      if (parle && debut < 0) debut = i;
      if (!parle && debut >= 0) { if ((i - debut) * pas >= 0.08) segments.push([debut, i]); debut = -1; }
    }
    if (!segments.length) return vide;

    const a = segments[0][0], b = segments.at(-1)[1], parole = (b - a) * pas, pauses = [];
    for (let i = 1; i < segments.length; i++) {
      const [d, f] = [segments[i - 1][1], segments[i][0]];
      if ((f - d) * pas >= PAUSE_MIN) pauses.push([d / volumes.length, f / volumes.length]);
    }
    const longueurs = pauses.map(([d, f]) => (f - d) * volumes.length * pas);

    // enveloppe simplifiée pour le dessin
    const N = 240, enveloppe = Array.from({ length: N }, (_, i) => {
      const d = Math.floor(i / N * volumes.length), f = Math.max(d + 1, Math.floor((i + 1) / N * volumes.length));
      return Math.min(1, Math.max(0, (Math.max(...volumes.slice(d, f)) - fond) / (fort - fond || 1)));
    });
    return {
      entendu: true, duree: volumes.length * pas, parole, pauses, nbPauses: pauses.length,
      plusLongue: Math.max(0, ...longueurs), mots: nbMots,
      debit: nbMots >= 8 && parole > 1 ? Math.round(nbMots / parole * 60) : null, enveloppe
    };
  }

  /* --- Stockage dans le navigateur --- */

  let base;
  const ouvrir = () => base ??= new Promise((ok, non) => {
    const r = indexedDB.open("voix-de-laine", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("sons", { keyPath: "id", autoIncrement: true });
    r.onsuccess = () => ok(r.result); r.onerror = () => { base = null; non(r.error); };
  });
  const agir = async (mode, action) => {
    const magasin = (await ouvrir()).transaction("sons", mode).objectStore("sons");
    return new Promise((ok, non) => { const r = action(magasin); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); });
  };
  // persist() demande au navigateur de ne pas effacer les enregistrements quand il manque de place
  const garder = (e) => { navigator.storage?.persist?.().catch(() => {}); return agir("readwrite", (m) => m.add(e)); };
  const lister = () => agir("readonly", (m) => m.getAll());
  const trouver = (id) => agir("readonly", (m) => m.get(id));
  const effacer = (id) => agir("readwrite", (m) => m.delete(id));
  const toutEffacer = () => agir("readwrite", (m) => m.clear());

  return {
    commencer, terminer, annuler, duree, analyser,
    enCours: () => !!prise, niveaux: () => prise?.affichage || [], auBout: (f) => { if (prise) prise.auBout = f; },
    garder, lister, trouver, effacer, toutEffacer
  };
})();
