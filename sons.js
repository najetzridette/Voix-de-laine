/*
 * Les sons réconfortants. Aucun fichier audio : tout est fabriqué par le navigateur
 * à partir de bruit, puis joué en boucle. On peut en mélanger plusieurs.
 */
const Sons = (() => {
  const LISTE = [
    { id: "pluie", nom: "Pluie", aide: "Sur la vitre" },
    { id: "orage", nom: "Orage", aide: "Tonnerre au loin" },
    { id: "feu", nom: "Feu de cheminée", aide: "Il crépite" },
    { id: "vagues", nom: "Vagues", aide: "Elles vont et viennent" },
    { id: "vent", nom: "Vent", aide: "Dans les arbres" }
  ];
  const { sin, cos, exp, random, floor, PI, min, max, abs, sqrt } = Math;

  /* --- Fabrication : chaque fonction rend quelques secondes de son (un canal) --- */
  const brun = () => { let v = 0; return () => (v = (v + 0.02 * (random() * 2 - 1)) / 1.02) * 3.5; };
  const passeBas = (sr, f) => { const k = 1 - exp(-2 * PI * f / sr); let y = 0; return (x, k2 = k) => (y += k2 * (x - y)); };
  const coef = (sr, f) => 1 - exp(-2 * PI * f / sr);

  const RECETTES = {
    pluie(sr) {
      const n = sr * 9, d = new Float32Array(n), b = brun(), doux = passeBas(sr, 5200);
      for (let i = 0; i < n; i++) d[i] = b() * 0.35 + doux(random() * 2 - 1) * 0.16;
      for (let k = 0; k < 420; k++) gouttelette(d, sr, floor(random() * (n - 2400)), 900 + random() * 2600, 0.03 + random() * 0.1);
      return d;
    },
    orage(sr) { // la pluie d'orage ; les coups de tonnerre arrivent à part
      const n = sr * 9, d = new Float32Array(n), b = brun(), doux = passeBas(sr, 3200);
      for (let i = 0; i < n; i++) d[i] = b() * 0.6 + doux(random() * 2 - 1) * 0.3;
      return d;
    },
    feu(sr) {
      const n = sr * 11, d = new Float32Array(n), b = brun(), doux = passeBas(sr, 420);
      for (let i = 0; i < n; i++) d[i] = doux(b()) * (0.45 + 0.12 * sin(i / n * 2 * PI * 5));
      for (let k = 0; k < 150; k++) { // crépitements, par petits paquets
        const o = floor(random() * (n - 9000)), v = 0.06 + Math.pow(random(), 4) * 0.5;
        for (let c = 0, m = 1 + floor(random() * 4); c < m; c++) {
          const s = o + floor(random() * 6000), l = 60 + random() * 260;
          for (let i = 0; i < l * 6 && s + i < n; i++) d[s + i] += (random() * 2 - 1) * exp(-i / l) * v;
        }
      }
      return d;
    },
    vagues(sr) {
      const n = sr * 18, d = new Float32Array(n), b = brun(), doux = passeBas(sr, 800);
      for (let i = 0; i < n; i++) {
        const p = (i / n * 2) % 1, houle = p < 0.38 ? Math.pow(p / 0.38, 2.2) : Math.pow(1 - (p - 0.38) / 0.62, 1.7);
        d[i] = doux(random() * 2 - 1, coef(sr, 260 + 2600 * houle)) * (0.12 + 0.95 * houle) + b() * 0.12;
      }
      return d;
    },
    vent(sr) {
      const n = sr * 16, d = new Float32Array(n), a = passeBas(sr, 500), g = passeBas(sr, 120);
      for (let i = 0; i < n; i++) {
        const t = i / n * 2 * PI, force = 0.5 + 0.28 * sin(t * 2 + 1) + 0.22 * sin(t * 5);
        const x = a(random() * 2 - 1, coef(sr, 260 + 620 * force)); d[i] = (x - g(x)) * (0.25 + 1.5 * force);
      }
      return d;
    },
    tonnerre(sr) {
      const n = floor(sr * 7), d = new Float32Array(n), b = brun(), doux = passeBas(sr, 160), roulements = [[0.05, 1, 0.5]];
      for (let k = 0; k < 6; k++) roulements.push([0.3 + random() * 3.2, 0.25 + random() * 0.6, 0.5 + random() * 1.1]);
      for (let i = 0; i < n; i++) {
        const t = i / sr; let e = 0;
        for (const [d0, v, l] of roulements) if (t > d0) e += v * min(1, (t - d0) / 0.09) * exp(-(t - d0) / l);
        d[i] = doux(b() * 0.35 + (random() * 2 - 1) * 1.6, coef(sr, 150 + 900 * exp(-t * 1.5))) * e * min(1, (n - i) / sr);
      }
      return d;
    }
  };
  function gouttelette(d, sr, o, f, v) { for (let i = 0; i < 1600; i++) d[o + i] += sin(i / sr * f * 2 * PI) * exp(-i / 170) * v; }

  // Même niveau pour tous, jamais de saturation ; la fin fond dans le début pour que la boucle ne s'entende pas
  const NIVEAU = { pluie: 0.07, orage: 0.09, feu: 0.055, vagues: 0.085, vent: 0.08, tonnerre: 0.15 };
  function fabriquer(id, sr) {
    let d = RECETTES[id](sr);
    if (id !== "tonnerre") { const f = floor(sr * 0.4), m = d.length - f; for (let i = 0; i < f; i++) { const x = i / f; d[i] = d[i] * sqrt(x) + d[m + i] * sqrt(1 - x); } d = d.subarray(0, m); }
    let s = 0; for (const v of d) s += v * v;
    const g = NIVEAU[id] / (sqrt(s / d.length) || 1);
    for (let i = 0; i < d.length; i++) { const v = d[i] * g; d[i] = v / (1 + max(0, abs(v) - 0.5)); }
    return d;
  }

  /* --- Lecture --- */
  let ctx, sortie, volume = 0.7, suspendu = false, minuterie;
  const pistes = {};
  function tampon(id) {
    const a = fabriquer(id, ctx.sampleRate), b = fabriquer(id, ctx.sampleRate), t = ctx.createBuffer(2, a.length, ctx.sampleRate);
    t.copyToChannel(a, 0); t.copyToChannel(b, 1); return t;
  }
  function ouvrir() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    sortie = ctx.createGain(); sortie.gain.value = volume; sortie.connect(ctx.destination);
  }
  function piste(id) {
    if (pistes[id]) return pistes[id];
    const gain = ctx.createGain(), source = ctx.createBufferSource(); gain.gain.value = 0;
    source.buffer = tampon(id); source.loop = true; source.connect(gain).connect(sortie); source.start();
    return (pistes[id] = { gain, actif: false });
  }
  function gronder() {
    clearTimeout(minuterie);
    if (!pistes.orage?.actif || suspendu) return;
    const source = ctx.createBufferSource(); source.buffer = tampon("tonnerre"); source.connect(sortie);
    dispatchEvent(new Event("eclair")); // la lumière arrive avant le bruit
    source.start(ctx.currentTime + 0.9 + random() * 1.4);
    minuterie = setTimeout(gronder, 14000 + random() * 16000);
  }
  const actifs = () => LISTE.filter((s) => pistes[s.id]?.actif).map((s) => s.id);
  const prevenir = () => dispatchEvent(new CustomEvent("sons", { detail: actifs() }));

  return {
    LISTE, actifs, fabriquer,
    basculer(id) {
      ouvrir(); suspendu = false; ctx.resume();
      const p = piste(id); p.actif = !p.actif;
      p.gain.gain.setTargetAtTime(p.actif ? 1 : 0, ctx.currentTime, 0.5);
      if (id === "orage") { clearTimeout(minuterie); if (p.actif) minuterie = setTimeout(gronder, 1500); }
      prevenir();
    },
    regler(v) { volume = v; if (sortie) sortie.gain.setTargetAtTime(v, ctx.currentTime, 0.1); },
    toutCouper() { actifs().forEach((id) => this.basculer(id)); },
    // Silence pendant l'enregistrement et la réécoute, puis on reprend là où on en était
    suspendre() { if (ctx && !suspendu) { suspendu = true; clearTimeout(minuterie); ctx.suspend(); } },
    reprendre() { if (ctx && suspendu) { suspendu = false; ctx.resume(); if (pistes.orage?.actif) minuterie = setTimeout(gronder, 6000); } }
  };
})();
