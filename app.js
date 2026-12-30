/* La navigation et les rubriques. Une adresse = une pièce : #cartes, #lecture/boite, #mot/12-22, #bilan/12… */

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

// Typographie française : espaces insécables devant : ; ? ! » et après «
const typo = (t) => t.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const enLettres = (d) => new Date(d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
const pluriel = (n, un, plusieurs) => `${n} ${n > 1 ? plusieurs : un}`;
const compterMots = (t) => t.replace(/[|{}]/g, " ").split(/\s+/).filter((m) => /[\p{L}\d]/u.test(m)).length;
const avecArcs = (t) => typo(t).replace(/ ?\| ?/g, ' <i class="arc" role="img" aria-label="respire"></i> ');

/* --- Mémoire du site (dans le navigateur, rien n'est envoyé) --- */
const memoire = (() => {
  const depart = { dits: [], lues: [], gardes: [], pas: [], humeur: null, visite: null, jours: [], peurs: [], suite: { lus: 0, jour: null }, paroleJour: null, lectureJour: null, oral: null, oraux: [], heure: null, roles: [] };
  let etat = depart;
  try { etat = { ...depart, ...JSON.parse(localStorage.getItem("voix-de-laine") || "{}") }; } catch { /* navigation privée */ }
  if (etat.mots) { etat.dits = [...new Set([...etat.dits, ...etat.mots])]; delete etat.mots; } // ancienne version du site
  return { etat, garder() { try { localStorage.setItem("voix-de-laine", JSON.stringify(etat)); } catch { /* tant pis */ } } };
})();

/* --- Groupes de boutons où un seul est choisi --- */
function choisir(boutons, i) { boutons.forEach((b, j) => { b.classList.toggle("ici", i === j); b.setAttribute("aria-pressed", i === j); }); }
function boutons(cible, textes, action) {
  return textes.map((t, i) => { const b = document.createElement("button"); b.innerHTML = t; b.onclick = () => action(i); cible.append(b); return b; });
}

/* --- Accueil --- */
const bHumeurs = boutons($(".humeurs"), HUMEURS.map((h) => h.nom), (i) => {
  memoire.etat.humeur = i; memoire.garder(); choisir(bHumeurs, i); Laine.etat.humeur = HUMEURS[i].calme; Laine.rafraichir();
  $("#humeur-reponse").textContent = typo(HUMEURS[i].reponse);
});
if (HUMEURS[memoire.etat.humeur]) Laine.etat.humeur = Laine.etat.calme = HUMEURS[memoire.etat.humeur].calme;

/* --- Explorer : toutes les pages, et ce qu'elles t'apportent --- */
async function pieceExplorer() {
  const h = HUMEURS[memoire.etat.humeur], e = memoire.etat, dejaVenu = e.visite && e.visite !== jour();
  if (!pieceExplorer.salut) pieceExplorer.salut = !e.visite ? "Bienvenue. Prends ton temps, regarde, touche à tout." : dejaVenu ? `Te revoilà, et ça compte. ${ENCOURAGEMENTS[rangDuJour() % ENCOURAGEMENTS.length]}` : ENCOURAGEMENTS[rangDuJour() % ENCOURAGEMENTS.length];
  $("#salut").textContent = typo(pieceExplorer.salut); e.visite = jour(); memoire.garder();
  $("#suggestion").innerHTML = annonceOral() || (h ? `<a class="lien" href="${h.lien}">${typo(h.conseil)}</a>` : "");
  const s = etapesSeance().filter((x) => x.fait).length; $("#page-seance").textContent = s === 3 ? "Ta séance est faite. Revoir" : s ? "Continuer ma séance" : "Commencer ma séance";
  $("#page-parcours").textContent = e.pas.length ? `Tu en as déjà fait ${e.pas.length}.` : "";
  $("#page-mot").textContent = `Aujourd’hui\u00a0: ${motDe(new Date()).mot}`;
  const n = (await sons()).length; $("#page-fil").textContent = n ? `Écouter mes ${pluriel(n, "enregistrement", "enregistrements")}`.replace("mes 1 ", "mon ") : "Voir ma pelote";
}
$$(".pages a").forEach((a) => {
  const c = a.querySelector("canvas") || {}, survol = (v) => () => { c.survol = v; c.actif = true; };
  a.addEventListener("pointerenter", survol(true)); a.addEventListener("pointerleave", survol(false)); a.addEventListener("focus", survol(true)); a.addEventListener("blur", survol(false));
});

/* --- Pourquoi cette page existe --- */
Object.entries(POURQUOI).forEach(([id, [quoi, pourquoi]]) => {
  $(`#${id} .pourquoi`).innerHTML = `<div><h2>Ce que tu fais ici</h2><p>${typo(quoi)}</p></div><div><h2>Pourquoi ça t’aide</h2><p>${typo(pourquoi)}</p></div>`;
});

/* --- Petits pas --- */
let etape = null;
function pieceParcours() {
  const faits = memoire.etat.pas, suivant = PETITS_PAS.findIndex((_, i) => !faits.includes(i));
  etape ??= suivant < 0 ? PETITS_PAS.length - 1 : suivant;
  const p = PETITS_PAS[etape], fait = faits.includes(etape);
  $("#etape").innerHTML = `<p class="salut">Pas ${etape + 1} sur ${PETITS_PAS.length}</p><h2>${typo(p.titre)}</h2><p>${typo(p.mot)}</p>
    <div class="actions"><button class="btn" id="pas-fait">${fait ? "Le refaire plus tard" : "Je l’ai fait"}</button>${p.lien ? `<a class="lien" href="${p.lien}">${typo(p.bouton)}</a>` : ""}</div>
    <p class="etat">${fait ? "C’est fait. Personne ne pourra te l’enlever." : ""}${suivant < 0 ? " Tu as fait les trente. Tu te souviens du premier ?" : ""}</p>`;
  $("#pas-fait").onclick = () => {
    if (fait) memoire.etat.pas = faits.filter((x) => x !== etape); else { faits.push(etape); const s = PETITS_PAS.findIndex((_, i) => !faits.includes(i)); if (s >= 0) etape = s; }
    memoire.garder(); pieceParcours();
  };
  // le chemin : un fil qui serpente, un nœud par pas
  const zone = $(".chemin"), svg = zone.querySelector("svg"), L = zone.clientWidth, col = L < 420 ? 5 : 6, lignes = PETITS_PAS.length / col, H = L / col * lignes * (L < 420 ? 1.05 : 0.82);
  zone.style.height = `${H}px`; svg.setAttribute("viewBox", `0 0 ${L} ${H}`);
  const place = (i) => { const l = Math.floor(i / col), c = l % 2 ? col - 1 - (i % col) : i % col; return [(c + 0.5) * L / col, (l + 0.5) * H / lignes + Math.sin(i * 2.3) * H / lignes * 0.13]; };
  const d = PETITS_PAS.map((_, i) => { const [x, y] = place(i); if (!i) return `M-60,${y - 30} C-30,${y - 20} ${x - 30},${y - 14} ${x},${y}`; const [a, b] = place(i - 1), tour = Math.floor(i / col) !== Math.floor((i - 1) / col), s = Math.floor((i - 1) / col) % 2 ? -1 : 1, k = L / col * (tour ? 0.62 : 0.42); return tour ? `C${a + s * k},${b} ${x + s * k},${y} ${x},${y}` : `C${a + s * k},${b + 12} ${x - s * k},${y - 12} ${x},${y}`; });
  svg.querySelector(".fond").setAttribute("d", d.join(" "));
  const avance = suivant < 0 ? PETITS_PAS.length : suivant; svg.querySelector(".fait").setAttribute("d", d.slice(0, avance + 1).join(" "));
  $("#chemin").innerHTML = PETITS_PAS.map((x, i) => { const [a, b] = place(i); return `<li style="left:${a}px;top:${b}px"><button class="${faits.includes(i) ? "fait" : ""}${i === etape ? " ici" : ""}" aria-label="Pas ${i + 1} : ${x.titre}${faits.includes(i) ? ", fait" : ""}" title="${x.titre}">${i + 1}</button></li>`; }).join("");
  $$("#chemin button").forEach((b, i) => { b.onclick = () => { etape = i; pieceParcours(); if (innerWidth <= 1000) $("#etape").scrollIntoView({ block: "center", behavior: "smooth" }); }; });
}

/* --- Les mots de l'année : la date choisit le mot, le site avance donc tout seul chaque jour --- */
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const motDe = (d) => MOTS[d.getMonth()][d.getDate() - 1];
const rangDuJour = (d = new Date()) => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5);
const dateLisible = (d) => `${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
function lireDate(param) { // « 2026-12-22 » ; jamais une date à venir
  const [a, m, j] = (param || "").split("-").map(Number), d = new Date(a, m - 1, j), auj = new Date();
  return a && d.getMonth() === m - 1 && d <= auj ? d : auj;
}
let motAffiche = new Date();
function motDit(date) { marquerJour(); const j = jour(date); if (!memoire.etat.dits.includes(j)) { memoire.etat.dits.push(j); memoire.garder(); } }
function ajusterTitre() { // le mot remplit la largeur, sans jamais se couper
  const t = $("#mot-titre"); t.style.fontSize = "";
  let taille = parseFloat(getComputedStyle(t).fontSize); while (t.scrollWidth > t.clientWidth && taille > 24) t.style.fontSize = `${(taille *= 0.94)}px`;
}
function pieceMot(param) {
  const d = (motAffiche = lireDate(param)), m = motDe(d), auj = jour(d) === jour(), dit = memoire.etat.dits.includes(jour(d));
  $("#mot-date").textContent = auj ? `Le mot du ${enLettres(d)}` : `Le mot du ${dateLisible(d)} ${d.getFullYear()}`;
  $("#mot-titre").textContent = m.mot; ajusterTitre();
  $("#mot-sens").textContent = typo(m.sens); $("#mot-phrase").textContent = `«\u00a0${typo(m.phrase)}\u00a0»`;
  $("#mot-actions").innerHTML = `<button class="btn">Dire la phrase au micro</button>${dit ? "" : '<button class="lien">Je l’ai dite sans micro</button>'}<a class="lien" href="#mots">Tous les mots de l’année</a>${auj ? "" : '<a class="lien" href="#mot">Le mot d’aujourd’hui</a>'}`;
  const [b1, b2] = $$("#mot-actions button");
  b1.onclick = () => ouvrirMicro({ type: "mot", jour: jour(d), titre: `Le mot « ${m.mot} »`, texte: m.phrase, retour: `#mot/${jour(d)}` });
  if (b2) b2.onclick = () => { motDit(d); if (enSeance) location.hash = "#seance"; else pieceMot(param); };
  $("#mot-etat").textContent = dit ? (auj ? "C’est dit. Un nouveau mot arrive demain." : "Celui-là, tu l’as déjà dit.") : "";
  const c = $("#mot-annee"), an = new Date().getFullYear(), dits = memoire.etat.dits.filter((x) => x.startsWith(`${an}-`)).map((x) => rangDuJour(new Date(`${x}T12:00`)));
  c.dataset.jour = rangDuJour(); c.dataset.dits = dits.join(",");
  c.setAttribute("aria-label", `Une spirale de perles, une par jour de l’année. Nous sommes au jour ${rangDuJour() + 1}. Tu as dit ${pluriel(dits.length, "mot", "mots")}.`);
  $("#mot-legende").textContent = `Une perle par jour de ${an}. ${dits.length ? `Les ${dits.length > 1 ? `${dits.length} perles vertes sont tes mots dits` : "perles vertes sont tes mots dits"}.` : "Elles deviennent vertes quand tu dis le mot."}`;
}
let avecAnneePassee = false;
function pieceMots() {
  const auj = new Date(), an = auj.getFullYear(), cherche = $("#mots-chercher").value.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const annee = (a, fin) => { // du plus récent au plus ancien
    let html = "", n = 0;
    for (let m = a === an ? fin.getMonth() : 11; m >= 0; m--) {
      let mots = "";
      for (let j = a === an && m === fin.getMonth() ? fin.getDate() : new Date(a, m + 1, 0).getDate(); j >= 1; j--) {
        const x = MOTS[m][j - 1], cle = jour(new Date(a, m, j));
        if (cherche && !`${x.mot} ${x.sens}`.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").includes(cherche)) continue;
        n++; mots += `<li><a href="#mot/${cle}"${memoire.etat.dits.includes(cle) ? ' class="dit"' : ""}><small>${j}</small>${x.mot}</a></li>`;
      }
      if (mots) html += `<h2>${MOIS[m][0].toUpperCase()}${MOIS[m].slice(1)} ${a}</h2><ul>${mots}</ul>`;
    }
    return [html, n];
  };
  let [html, n] = annee(an, auj); if (avecAnneePassee) { const [h2, n2] = annee(an - 1); html += h2; n += n2; }
  $("#mots-titre").textContent = cherche ? pluriel(n, "mot trouvé", "mots trouvés") : `${pluriel(n, "mot", "mots")} depuis le 1er janvier${avecAnneePassee ? ` ${an - 1}` : ""}`;
  $("#mots-liste").innerHTML = html || "<p>Aucun mot ne correspond. Essaie avec moins de lettres.</p>";
  const b = $("#mots-avant"); b.hidden = auj.getMonth() > 5; b.textContent = avecAnneePassee ? "Cacher les mots de l’année passée" : `Voir aussi les mots de ${an - 1}`; b.onclick = () => { avecAnneePassee = !avecAnneePassee; pieceMots(); };
}
$("#mots-chercher").oninput = pieceMots;
// Si le site reste ouvert la nuit, le mot change quand même
let dernierJour = jour();
setInterval(() => { if (jour() !== dernierJour) { dernierJour = jour(); if (["mot", "mots", "explorer", "seance"].includes($(".piece.ici").id)) afficher(); } }, 30000);

/* --- Cartes --- */
const situations = Object.keys(CARTES), carte = { niveau: 1, situation: 1, rang: 0 };
const bNiveaux = boutons($(".niveaux"), NIVEAUX.map((n) => `${n.nom}<small>${n.aide}</small>`), (i) => { carte.niveau = i; carte.rang = 0; pieceCartes(); versLaCarte(); });
const bSituations = boutons($("#situations"), situations, (i) => { carte.situation = i; carte.rang = 0; pieceCartes(); versLaCarte(); });
// Sur téléphone, les choix sont sous la carte : on remonte la montrer
const versLaCarte = () => { if (innerWidth <= 1160) $(".paquet").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
const texteCarte = () => CARTES[situations[carte.situation]][carte.niveau][carte.rang];
function pieceCartes(niveau, situation) {
  if (NIVEAUX[niveau]) { carte.niveau = +niveau; carte.rang = 0; }
  if (situations[situation]) { carte.situation = +situation; carte.rang = 0; }
  choisir(bNiveaux, carte.niveau); choisir(bSituations, carte.situation); $("#carte-texte").innerHTML = avecArcs(texteCarte());
  $("#carte-rang").textContent = `${carte.rang + 1} sur ${CARTES[situations[carte.situation]][carte.niveau].length}`; $("#carte").dataset.niveau = carte.niveau;
}
function glisser(changer) {
  const c = $("#carte"); c.classList.remove("glisse"); void c.offsetWidth; c.classList.add("glisse");
  setTimeout(() => { changer(); pieceCartes(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220);
}
$("#carte-autre").onclick = () => glisser(() => { carte.rang = (carte.rang + 1) % CARTES[situations[carte.situation]][carte.niveau].length; });
$("#carte-hasard").onclick = () => glisser(() => { const avant = texteCarte(); do { carte.situation = Math.floor(Math.random() * situations.length); carte.niveau = Math.floor(Math.random() * 3); carte.rang = Math.floor(Math.random() * CARTES[situations[carte.situation]][carte.niveau].length); } while (texteCarte() === avant); });
$("#carte-micro").onclick = () => ouvrirMicro({ type: "carte", titre: situations[carte.situation], texte: texteCarte(), retour: "#cartes" });

/* --- S'enregistrer --- */
let aLire = null, dernier = null, minuteur, peurAvant = null;
function ouvrirMicro(texte) { aLire = texte; peurAvant = null; location.hash = "#micro"; }
function pieceMicro() {
  if (!aLire) return location.replace("#cartes");
  Sons.suspendre();
  jaugePeur($("#micro-peur"), "Ta peur, là, maintenant ?", (peurAvant = null), (v) => { peurAvant = v; });
  if (aLire.libre) $("#micro-texte").innerHTML = `<p>${echapper(typo(aLire.texte))}</p><p class="amorce">«\u00a0${typo(aLire.amorce)}…\u00a0»</p>${aLire.notes?.length ? `<ul class="notes-lues">${aLire.notes.map((n) => `<li>${echapper(n)}</li>`).join("")}</ul>` : ""}`;
  else $("#micro-texte").innerHTML = echapper(aLire.texte).split("\n").map((p) => `<p>${avecArcs(p.replace(/[{}]/g, ""))}</p>`).join("");
  $("#micro-texte").classList.toggle("longue", !aLire.libre && aLire.texte.length > 260); $("#micro-texte").classList.toggle("libre", !!aLire.libre); $("#micro-texte").scrollTop = 0;
  etatMicro("pret");
}
function etatMicro(etat, message) {
  const b = $("#micro-bouton"); b.dataset.etat = etat; b.disabled = etat === "attente"; clearInterval(minuteur); $("#micro-peur").hidden = etat !== "pret";
  b.querySelector("span").textContent = { pret: "Commencer", attente: "Un instant", encours: "Terminer, 0:00" }[etat];
  $("#micro-aide").textContent = message ?? (etat === "pret" ? aLire.libre ? "Il n’y a pas de bonne réponse. Trente secondes suffisent." : "Lis d’abord avec les yeux. Personne d’autre que toi n’entendra. Commence quand tu veux." : "");
  if (etat === "encours") minuteur = setInterval(() => { const s = Math.floor(Voix.duree()); b.querySelector("span").textContent = `Terminer, ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }, 250);
}
async function finirPrise() {
  etatMicro("attente");
  const { type, titre, texte } = aLire, libre = !!aLire.libre, r = await Voix.terminer(libre ? 0 : compterMots(texte));
  if (!r) return;
  if (!r.entendu) return etatMicro("pret", "Je n’ai rien entendu. Vérifie ton micro ou rapproche-toi, puis recommence.");
  const avant = (await sons()).filter((s) => s.type === type && s.debit).at(-1);
  dernier = { ...r, type, titre, libre, suite: aLire.suite || null, cible: aLire.cible || null, avant: avant?.debit ?? null, arcs: (texte.match(/\|/g) || []).length, date: Date.now() };
  try { dernier.id = await Voix.garder(dernier); } catch { dernier.nonGarde = true; }
  if (type === "mot") motDit(new Date(`${aLire.jour}T12:00`));
  if (type === "histoire") marquerLue(aLire.id);
  if (libre && type !== "oral") { memoire.etat.paroleJour = jour(); memoire.garder(); }
  aLire.apres?.(); marquerJour();
  if (peurAvant !== null) { memoire.etat.peurs.push({ date: dernier.date, type, avant: peurAvant, apres: null }); memoire.garder(); }
  location.hash = "#bilan";
}
$("#micro-bouton").onclick = async () => {
  if (Voix.enCours()) return finirPrise();
  etatMicro("attente", "Ton navigateur peut te demander l’accès au micro.");
  try {
    await Voix.commencer();
    if (!location.hash.startsWith("#micro")) return Voix.annuler();
    Voix.auBout(finirPrise); etatMicro("encours");
  } catch (e) { etatMicro("pret", erreurMicro(e)); }
};
function erreurMicro(e) {
  return {
      NotAllowedError: "Le micro est bloqué. Autorise-le dans les réglages du navigateur pour ce site, puis recommence.",
      NotFoundError: "Aucun micro trouvé. Branche un micro ou un casque, puis recommence."
    }[e.name] || "Le micro ne répond pas ici. Ouvre le site dans un navigateur récent, à son adresse en https.";
}
$("#micro-retour").onclick = () => { location.hash = aLire?.retour || "#explorer"; };

/* --- Se réécouter --- */
const lecteur = $("#lecteur"); let enLecture = null;
function arreterLecture() { lecteur.pause(); if (enLecture) { enLecture.fin(); URL.revokeObjectURL(lecteur.src); enLecture = null; } }
function ecouter(son, bouton, canvas, libelle) {
  if (enLecture?.bouton === bouton) return arreterLecture();
  arreterLecture(); Sons.suspendre();
  lecteur.src = URL.createObjectURL(son.son);
  if (canvas) { canvas.lecture = 0; canvas.actif = true; }
  bouton.innerHTML = '<i class="stop"></i>Arrêter';
  const suivi = setInterval(() => { if (canvas) canvas.lecture = Math.min(1, lecteur.currentTime / son.duree); }, 30);
  enLecture = { bouton, fin() { clearInterval(suivi); bouton.innerHTML = `<i class="play"></i>${libelle}`; if (canvas) { canvas.lecture = 1; canvas.actif = false; Laine.rafraichir(); } } };
  lecteur.play().catch(arreterLecture);
}
lecteur.onended = arreterLecture;

function lireParole(r) { // quand on parle avec ses mots, il n'y a pas de texte : on ne mesure que le temps et les silences
  const s = r.parole, dur = [`${enSecondes(s)} avec tes mots`, s < 15 ? "C’est un début. Personne ne te presse." : s < 60 ? "C’est déjà la longueur d’une vraie réponse." : "Tu as tenu ta place, et tes idées."];
  const pauses = [r.nbPauses ? pluriel(r.nbPauses, "pause", "pauses") : "Aucune pause", r.plusLongue > 3 ? "Tu as cherché tes mots, puis tu as continué. C’est exactement ça, parler." : r.nbPauses ? "Tes silences laissent aux autres le temps de te suivre." : "Tu peux t’arrêter entre deux idées. Personne ne prendra ta place."];
  return s < 15 ? { debit: dur, pauses, titre: "Tu as parlé avec tes mots. C’est une vraie étape.", conseil: "Refais-la en ajoutant un détail : une couleur, un lieu, un prénom." }
    : { debit: dur, pauses, titre: "Personne ne t’a soufflé ces mots. Ils sont à toi.", conseil: "Réécoute-toi, choisis ta phrase la plus forte, et recommence en la mettant en premier." };
}
function montrerPeur(r) { // la peur d'avant est connue : on demande celle d'après
  const zone = $("#bilan-peur"), p = memoire.etat.peurs.find((x) => x.date === r.date); zone.hidden = !p; if (!p) return;
  const dire = () => { $("#bilan-peur-mot").textContent = p.apres === null ? "" : motPeur(p.avant, p.apres); };
  jaugePeur($("#bilan-jauge"), `Avant de parler, ta peur était à ${p.avant}. Et maintenant ?`, p.apres, (v) => { p.apres = v; memoire.garder(); dire(); }); dire();
}
function lireMesures(r) {
  if (r.libre) return lireParole(r);
  if (r.cible) return lireRole(r);
  const debit = r.debit === null
    ? ["Une phrase courte", "Elle est trop brève pour mesurer ton débit. Essaie une carte plus longue."]
    : [`${r.debit} mots par minute`, r.debit < 100 ? "Tu prends ton temps. Si tu veux plus d’énergie, enchaîne un peu plus vite." : r.debit <= 165 ? "On te suit facilement à cette vitesse." : "Ça va vite. Finis chaque phrase, ferme la bouche, puis repars."];
  const pauses = [r.nbPauses ? pluriel(r.nbPauses, "pause", "pauses") : "Aucune pause",
    !r.arcs ? (r.nbPauses ? "Tes silences donnent du poids à tes phrases." : "Essaie de laisser un silence entre deux idées.")
      : r.nbPauses >= r.arcs ? `La carte proposait ${pluriel(r.arcs, "respiration", "respirations")}. Tu as pris ton temps.`
        : `La carte proposait ${pluriel(r.arcs, "respiration", "respirations")}. Laisse un vrai silence à chaque arc.`];
  // Un seul conseil : le plus utile
  let titre, conseil;
  if (r.debit > 165) { titre = "Tu avais beaucoup à dire. Prends la place de le dire."; conseil = "Personne ne va te couper la parole ici. Relis le même texte en comptant « un » dans ta tête à chaque respiration."; }
  else if (r.arcs && r.nbPauses < r.arcs) { titre = "Tu l’as dit. C’était le plus dur."; conseil = "Refais-la en inspirant par le nez à chaque arc, même si ça te paraît long. Le silence est à toi."; }
  else if (r.debit !== null && r.debit < 100) { titre = "Tu as pris ton temps, et ça s’entend."; conseil = "Choisis un mot important, et dis-le avec un peu plus d’élan."; }
  else { titre = "Ta voix a trouvé son rythme. Écoute-la."; conseil = "Relis la dernière phrase en souriant. Ça s’entend, même au téléphone."; }
  return { debit, pauses, titre, conseil };
}
async function pieceBilan(id) {
  let r = dernier;
  if (id) { try { r = await Voix.trouver(+id); } catch { r = null; } }
  if (!r) return location.replace("#monfil");
  const m = lireMesures(r), place = r.debit === null || r.cible ? null : Math.min(97, Math.max(3, (r.debit - 60) / 160 * 100));
  $("#bilan-titre").textContent = typo(m.titre);
  $("#bilan-source").textContent = `${typo(r.titre)}${/[.?!]$/.test(r.titre) ? "" : ","} ${/[.?!]$/.test(r.titre) ? maj(enLettres(r.date)) : enLettres(r.date)}${r.nonGarde ? ". Ton navigateur n’a pas pu garder cet enregistrement." : ""}`;
  const c = $("#bilan-trace"); c.enregistrement = r; c.lecture = 1;
  $("#bilan-ecouter").innerHTML = '<i class="play"></i>Me réécouter'; $("#bilan-ecouter").onclick = () => ecouter(r, $("#bilan-ecouter"), c, "Me réécouter");
  const suite = $("#bilan-suite"), [ou, quoi] = { mot: ["#mots", "Voir les autres mots"], histoire: ["#histoires", "Choisir une autre histoire"], carte: ["#cartes", "Choisir une autre carte"], parole: ["#atoi", "Choisir une autre question"], oral: ["#oral", "Continuer ma préparation"], role: ["#roles", "Choisir une autre histoire"] }[r.type] || ["#explorer", "Explorer"]; suite.href = id ? "#monfil" : enSeance ? "#seance" : ou; suite.textContent = id ? "Revenir à mon fil" : enSeance ? "Continuer ma séance" : quoi;
  const redire = $("#bilan-redire"); redire.hidden = !!id || r.libre || !["carte", "histoire"].includes(r.type) || !aLire;
  redire.onclick = () => { const h = r.type === "histoire"; ouvrirMicro({ type: "parole", libre: true, titre: `${r.titre}, avec mes mots`, texte: h ? "Raconte cette histoire à ta façon, sans la relire." : "Dis la même chose que la carte, sans la relire, avec tes mots à toi.", amorce: h ? "C’est l’histoire de" : "Ce que je veux dire, c’est", retour: h ? "#histoires" : "#cartes" }); };
  montrerPeur(r);
  $("#bilan-refaire").hidden = !!id || !aLire; $("#bilan-refaire").onclick = () => { location.hash = r.cible ? aLire.retour : "#micro"; };
  $("#bilan-mesures").innerHTML = `
    <div><h2>${m.debit[0]}</h2>${place === null ? "" : `<div class="jauge" aria-hidden="true"><u></u><i style="left:${place}%"></i></div><div class="echelle" aria-hidden="true"><span>lent</span><span>à l’aise</span><span>rapide</span></div>`}<p>${m.debit[1]}${r.debit && r.avant && Math.abs(r.debit - r.avant) >= 8 ? ` La dernière fois, tu étais à ${r.avant}.` : ""}</p>${r.debit === null || r.libre ? "" : "<small>Calculé en supposant que tu as lu tout le texte.</small>"}</div>
    <div><h2>${m.pauses[0]}</h2><p>${m.pauses[1]}</p></div>
    <div><h2>À essayer maintenant</h2><p>${typo(m.conseil)}</p></div>`;
  Laine.rafraichir();
}

/* --- Histoires --- */
function marquerLue(id) { marquerJour(); memoire.etat.lectureJour = jour(); memoire.garder(); if (id.startsWith("suite-")) return marquerEpisode(id); if (!memoire.etat.lues.includes(id)) { memoire.etat.lues.push(id); memoire.garder(); } }
function pieceHistoires() {
  montrerFeuilleton();
  const lues = memoire.etat.lues.length; $("#histoires-compte").textContent = lues ? `${pluriel(lues, "histoire lue", "histoires lues")} sur ${HISTOIRES.length}. Une perle verte les signale.` : "Commence par celle dont le titre t’attire.";
  $("#histoires-liste").innerHTML = HISTOIRES.map((h) => {
    const lue = memoire.etat.lues.includes(h.id), min = Math.max(1, Math.round(compterMots(h.texte.join(" ")) / 130));
    return `<a href="#lecture/${h.id}"${lue ? ' class="lue"' : ""}><b>${h.titre}${lue ? '<span class="cache">, déjà lue</span>' : ""}</b><span>${min} min</span><em>${Object.values(h.mots).map((m) => m[0].toLowerCase()).join(", ")}</em></a>`;
  }).join("");
}
let histoire = null, motOuvert = null;
function pieceLecture(id) {
  const rang = EPISODES.findIndex((e) => e.id === id), suivie = rang >= 0;
  histoire = suivie ? EPISODES[rang] : HISTOIRES.find((h) => h.id === id); if (!histoire || (suivie && !episodeOuvert(rang))) return location.replace("#histoires");
  $("#lecture-texte").innerHTML = `${suivie ? `<p class="salut">${FEUILLETON.titre}, épisode ${rang + 1} sur ${EPISODES.length}</p>` : ""}<h1>${histoire.titre}</h1>${histoire.texte.map((p) => `<p>${typo(p).replace(/\{(.+?)\}/g, '<button class="mot-cache" aria-expanded="false">$1</button>')}</p>`).join("")}
    <div class="actions"><button class="btn">M’enregistrer</button><button class="lien">${suivie ? "Je l’ai lu" : "Je l’ai lue"}</button><a class="lien" href="#histoires">Toutes les histoires</a></div>${suivie && rang < EPISODES.length - 1 ? '<p class="note">Quand tu auras lu cet épisode, le suivant s’ouvrira le lendemain. Si tu fais une pause, il t’attendra.</p>' : ""}`;
  $$(".mot-cache").forEach((b) => { b.onclick = () => ouvrirMot(b); });
  const [b1, b2] = $$("#lecture-texte .actions button");
  b1.onclick = () => ouvrirMicro({ type: "histoire", id, titre: histoire.titre, texte: histoire.texte.join("\n"), retour: `#lecture/${id}` });
  b2.onclick = () => { marquerLue(id); location.hash = enSeance ? "#seance" : "#histoires"; };
  $("#definition").hidden = true;
}
function ouvrirMot(b) {
  $$(".mot-cache").forEach((x) => { x.classList.toggle("ici", x === b); x.setAttribute("aria-expanded", x === b); });
  const d = $("#definition"); d.hidden = !b; if (!b) return;
  motOuvert = histoire.mots[b.textContent]; const [nom, sens, exemple] = motOuvert, [p1, p2] = d.querySelectorAll("p");
  d.querySelector("h2").textContent = nom; p1.textContent = sens; p2.textContent = `À toi\u00a0: «\u00a0${typo(exemple)}\u00a0»`;
  $("#definition-garder").textContent = memoire.etat.gardes.some((m) => m[0] === nom) ? "Ne plus garder" : "Garder ce mot";
  if (innerWidth > 760) d.style.marginTop = `${Math.max(0, b.offsetTop - 30)}px`;
}
$("#definition-fermer").onclick = () => ouvrirMot(null);
$("#definition-garder").onclick = () => {
  const g = memoire.etat.gardes, i = g.findIndex((m) => m[0] === motOuvert[0]);
  if (i < 0) g.push(motOuvert.slice(0, 2)); else g.splice(i, 1);
  memoire.garder(); $("#definition-garder").textContent = i < 0 ? "Ne plus garder" : "Garder ce mot";
};

/* --- Conseils --- */
const bThemes = boutons($(".themes"), CONSEILS.map((c) => c.titre), (i) => { location.hash = `#conseils/${i}`; });
function pieceConseils(i = 0) {
  const c = CONSEILS[i] || CONSEILS[0]; choisir(bThemes, CONSEILS.indexOf(c));
  $("#cours").innerHTML = `<div><h2>${typo(c.idee)}</h2><div class="essai"><h3>Essaie maintenant</h3><p>${typo(c.essai)}</p></div><a class="lien" href="#blocages">Quelque chose te bloque\u00a0?</a></div>
    <dl>${c.points.map(([a, b]) => `<dt>${typo(a)}</dt><dd>${typo(b)}</dd>`).join("")}</dl>`;
}
const bBlocages = boutons($(".questions"), BLOCAGES.map((b) => typo(b.titre)), (i) => { pieceBlocages(i); if (innerWidth <= 760) $("#reponse").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
function pieceBlocages(i = 0) {
  const b = BLOCAGES[i] || BLOCAGES[0], [lien, texte] = b.lien || ["#cartes", "Essayer avec une carte"]; choisir(bBlocages, BLOCAGES.indexOf(b));
  $("#reponse").innerHTML = `<h2>${typo(b.reponse)}</h2><p>${typo(b.suite)}</p><ol>${b.etapes.map((e) => `<li>${typo(e)}</li>`).join("")}</ol><a class="btn" href="${lien}">${texte}</a>`;
}

/* --- Mon fil --- */
const sons = () => Voix.lister().catch(() => []);
async function pieceMonFil() {
  courbePeur();
  const liste = await sons(), n = liste.length, jours = new Set(liste.map((s) => jour(new Date(s.date)))).size;
  $("#fil-pelote").dataset.nb = n;
  $("#fil-titre").textContent = n ? "Chaque parole ajoute un tour à ta pelote." : "Ta pelote attend son premier tour.";
  $("#fil-resume").textContent = n > 1 ? `${pluriel(n, "enregistrement", "enregistrements")} sur ${pluriel(jours, "jour", "jours")}. Écoute le chemin entre ta première voix et la dernière.`
    : n ? "Un enregistrement. Au prochain, tu pourras comparer tes deux voix." : "Enregistre une première carte. Dans quelques jours, tu pourras réécouter le chemin parcouru.";
  const ligne = (s, nom) => `<div class="son" data-id="${s.id}"><button class="ecoute"><i class="play"></i>${nom}</button><canvas data-dessin="trace" data-petit="1" aria-hidden="true"></canvas></div>`;
  const g = memoire.etat.gardes;
  $("#fil-contenu").innerHTML = (n ? `<div class="compare">${ligne(liste[0], "Ma première voix")}${n > 1 ? ligne(liste.at(-1), "Ma dernière voix") : ""}</div>` : '<p class="actions"><a class="btn" href="#cartes">Choisir une carte</a></p>')
    + (g.length ? `<h2>Mes mots gardés</h2><dl class="gardes">${g.map(([m, s]) => `<dt>${m}</dt><dd>${s}</dd>`).join("")}</dl>` : "")
    + (n ? `<details><summary>Tous mes enregistrements</summary><ul>${[...liste].reverse().map((s) => `<li><a href="#bilan/${s.id}">${typo(s.titre)}</a><span>${enLettres(s.date)}</span><button class="lien" data-telecharger="${s.id}" aria-label="Télécharger ${typo(s.titre)}">Télécharger</button><button class="lien" data-effacer="${s.id}" aria-label="Effacer ${typo(s.titre)}, ${enLettres(s.date)}">Effacer</button></li>`).join("")}</ul><button class="lien" id="tout-effacer">Tout effacer</button></details>` : "")
    + '<p class="note">Tu retrouveras tes enregistrements à chaque visite, sur cet appareil et dans ce navigateur. Personne d’autre ne les entend. Ils disparaissent si tu effaces les données du navigateur, et un iPhone peut les effacer après une longue absence. Télécharge ceux auxquels tu tiens.</p>';
  $$("#fil-contenu .son").forEach((el) => {
    const s = liste.find((x) => x.id === +el.dataset.id), b = el.querySelector("button"), c = el.querySelector("canvas"), nom = b.textContent;
    c.enregistrement = s; b.onclick = () => ecouter(s, b, c, nom);
  });
  $$("[data-telecharger]").forEach((b) => { b.onclick = () => {
    const s = liste.find((x) => x.id === +b.dataset.telecharger), a = document.createElement("a"), url = URL.createObjectURL(s.son);
    a.href = url; a.download = `voix-de-laine-${jour(new Date(s.date))}-${s.id}.${s.son.type.includes("mp4") ? "m4a" : s.son.type.includes("ogg") ? "ogg" : "webm"}`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }; });
  $$("[data-effacer]").forEach((b) => { b.onclick = async () => { if (confirm("Effacer cet enregistrement ? On ne pourra pas le récupérer.")) { arreterLecture(); await Voix.effacer(+b.dataset.effacer); await pieceMonFil(); $("#fil-contenu details")?.setAttribute("open", ""); } }; });
  if ($("#tout-effacer")) $("#tout-effacer").onclick = async () => { if (confirm("Effacer tous tes enregistrements ? On ne pourra pas les récupérer.")) { arreterLecture(); await Voix.toutEffacer(); dernier = null; pieceMonFil(); } };
  Laine.rafraichir();
}

/* --- Les sons --- */
const bSons = Object.fromEntries(Sons.LISTE.map((x) => {
  const b = document.createElement("button"); b.innerHTML = `${x.nom}<small>${x.aide}</small>`; b.setAttribute("aria-pressed", "false");
  b.onclick = () => { b.disabled = true; setTimeout(() => { Sons.basculer(x.id); b.disabled = false; b.focus(); }, 20); }; $("#sons-liste").append(b); return [x.id, b];
}));
const ouvrirSons = (v) => { $("#sons-panneau").hidden = !v; $("#sons-bouton").setAttribute("aria-expanded", v); };
$("#sons-bouton").onclick = () => ouvrirSons($("#sons-panneau").hidden);
$("#sons-volume").oninput = (e) => Sons.regler(e.target.value / 100);
addEventListener("pointerdown", (e) => { if (!e.target.closest(".sons")) ouvrirSons(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#sons-panneau").hidden) { ouvrirSons(false); $("#sons-bouton").focus(); } });
addEventListener("sons", (e) => {
  Object.entries(bSons).forEach(([id, b]) => b.setAttribute("aria-pressed", e.detail.includes(id)));
  const n = e.detail.length; $("#sons-bouton").textContent = !n ? "Ambiance" : n === 1 ? Sons.LISTE.find((x) => x.id === e.detail[0]).nom : `${n} sons`; $("#sons-bouton").classList.toggle("actif", !!n);
});
addEventListener("eclair", () => { const f = $(".fenetre"); f.classList.remove("eclair"); void f.offsetWidth; f.classList.add("eclair"); });

/* --- Navigation --- */
const PIECES = { roles: pieceRoles, prompteur: piecePrompteur, seance: pieceSeance, atoi: pieceAToi, oral: pieceOral, rendezvous: pieceRendezVous, explorer: pieceExplorer, parcours: pieceParcours, mot: pieceMot, mots: pieceMots, cartes: pieceCartes, micro: pieceMicro, bilan: pieceBilan, histoires: pieceHistoires, lecture: pieceLecture, conseils: pieceConseils, blocages: pieceBlocages, monfil: pieceMonFil };
const PARENT = { prompteur: "roles", lecture: "histoires", blocages: "explorer", conseils: "explorer", mot: "explorer", mots: "explorer", respirer: "explorer", oral: "explorer", rendezvous: "explorer", bilan: "monfil", micro: "atoi" };
const lireAdresse = () => { const [nom, ...params] = location.hash.slice(1).split("/"); const p = document.getElementById(nom); return [p?.classList.contains("piece") ? p : $("#accueil"), params]; };
let premiere = true;

function afficher() {
  const [piece, params] = lireAdresse(), change = !piece.classList.contains("ici");
  $$(".piece").forEach((p) => p.classList.toggle("ici", p === piece));
  document.body.classList.toggle("sans-barre", piece.classList.contains("plein"));
  document.body.style.setProperty("--accent", getComputedStyle(piece).getPropertyValue("--accent"));
  $$(".menu a, .barre a").forEach((a) => { const ici = a.hash === `#${PARENT[piece.id] || piece.id}`; a.classList.toggle("ici", ici); ici ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  document.title = piece.id === "accueil" ? "Voix de laine" : `${piece.dataset.titre} | Voix de laine`;
  if (!["micro", "bilan", "prompteur"].includes(piece.id)) Sons.reprendre();
  PIECES[piece.id]?.(...params);
  if (change) {
    scrollTo({ top: 0, behavior: "instant" }); Laine.arriver();
    if (!premiere) { const h = piece.querySelector("h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  }
  premiere = false; Laine.rafraichir(); if (piece.querySelector(".recit")) Laine.recit.tracer();
}
function aller() {
  if (location.hash === "#contenu") return $("#contenu").focus();
  const [piece] = lireAdresse(); Voix.annuler(); clearInterval(minuteur); arreterLecture(); ouvrirSons(false);
  if (premiere || piece.classList.contains("ici")) afficher(); else Laine.passage(getComputedStyle(piece).getPropertyValue("--tissage"), afficher);
}
addEventListener("hashchange", aller);
addEventListener("resize", () => { if ($("#parcours").classList.contains("ici")) pieceParcours(); if ($("#mot").classList.contains("ici")) ajusterTitre(); });

aller(); Laine.demarrer(); document.fonts?.ready.then(() => { ajusterTitre(); Laine.rafraichir(); Laine.recit.tracer(); });
