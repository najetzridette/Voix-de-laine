/*
 * « Dans la peau de » : les métiers, leurs histoires vraies (dans recits.js), et le prompteur.
 */
/* Une respiration après chaque phrase. Quand le métier va vite, elle compte dans le temps (¦) mais ne s'affiche pas. */
const ROLES = METIERS.flatMap((m) => m.recits.map((r) => ({
  ...r, metier: m, tempo: m.tempo, cle: `${m.id}/${r.id}`,
  texte: r.texte.split("\n").map((p) => p.replace(/([.!?])\s+(?!\|)(?=\S)/g, `$1 ${m.silences[0] < 0.3 ? "¦" : "|"} `))
})));
const texteRole = (r) => r.texte.join("\n");
const dureeRole = (r) => compterMots(texteRole(r)) / r.tempo * 60;
const allure = (t) => (t < 140 ? "très posé" : t < 160 ? "posé" : t < 200 ? "rapide" : "très rapide");
const dessinRole = (m) => `<svg viewBox="0 0 200 130" aria-hidden="true"><path class="fond" d="${m.motif}"/><path class="trace" pathLength="1" d="${m.motif}"/></svg>`;
const auHasard = () => { const reste = ROLES.filter((r) => !memoire.etat.roles.includes(r.cle)), liste = reste.length ? reste : ROLES; return liste[Math.floor(Math.random() * liste.length)]; };

/* --- Les métiers, directement dans « Explorer » --- */
document.querySelector("#explorer-roles").innerHTML = METIERS.map((m) => `<a href="#roles/${m.id}">${dessinRole(m)}<div><h3>${m.nom}</h3><p>${m.role}. ${m.recits.length} histoires vraies.</p><span class="ouvrir">Choisir une histoire</span></div></a>`).join("");

/* --- Un métier et ses dix histoires --- */
let metierOuvert = METIERS[0];
function pieceRoles(id) {
  if (id === "hasard") return location.replace(`#prompteur/${auHasard().cle}`);
  const m = metierOuvert = METIERS.find((x) => x.id === id) || metierOuvert, faits = memoire.etat.roles, siens = ROLES.filter((r) => r.metier === m), n = siens.filter((r) => faits.includes(r.cle)).length;
  $("#roles-metiers").innerHTML = METIERS.map((x) => `<a href="#roles/${x.id}"${x === m ? ' class="ici" aria-current="true"' : ""}>${dessinRole(x)}<b>${x.nom}</b></a>`).join("");
  $("#roles-role").textContent = m.role; $("#roles-invite").textContent = typo(m.invite);
  $("#roles-tempo").textContent = `Tempo ${allure(m.tempo)}, ${m.tempo} mots par minute.${n ? ` ${pluriel(n, "histoire jouée", "histoires jouées")} sur ${siens.length}.` : ""}`;
  $("#roles-liste").innerHTML = siens.map((r) => { const fait = faits.includes(r.cle); return `<a href="#prompteur/${r.cle}"${fait ? ' class="lue"' : ""}><b>${typo(r.titre)}${fait ? '<span class="cache">, déjà jouée</span>' : ""}</b><span>${enSecondes(Math.round(dureeRole(r) / 5) * 5)}</span><em>${typo(r.fait)}</em></a>`; }).join("");
}

/* --- Le prompteur --- */
const VITESSES = [["Plus lent", 0.85], ["Le bon tempo", 1], ["Plus vite", 1.15]];
const prompteur = { role: null, etat: "pret", mots: [], temps: 0, vitesse: 1, y: 0, ligne: 0, rangees: [], rang: -1, micro: false, tour: 0 };

/* Chaque mot reçoit un instant : les silences sont fixes, le reste du temps se partage selon la longueur des mots. */
function minuter(role) {
  const mots = [], [court, long] = role.metier.silences; let silence = 0;
  role.texte.forEach((p, i) => p.split(/\s+/).forEach((m, j) => {
    if (m === "|" || m === "¦") { mots.at(-1).pause = court; return; }
    if (!j && i) mots.at(-1).pause = long;
    if (/[\p{L}\d]/u.test(m)) mots.push({ poids: m.replace(/[^\p{L}\d]/gu, "").length + 2, pause: 0 });
  }));
  mots.forEach((m) => { silence += m.pause; });
  const poids = mots.reduce((s, m) => s + m.poids, 0), reste = dureeRole(role) - silence; let t = 0;
  mots.forEach((m) => { m.debut = t; t += m.poids / poids * reste; m.fin = t; t += m.pause; });
  return mots;
}
function piecePrompteur(metier, id) {
  const p = prompteur, r = ROLES.find((x) => x.cle === `${metier}/${id}`); if (!r) return location.replace("#roles");
  p.role = r; p.mots = minuter(r); p.tour++;
  $("#prompteur-titre").textContent = typo(r.titre); $("#prompteur-sujet").textContent = `${r.metier.nom}, ${enSecondes(Math.round(dureeRole(r) / 5) * 5)}`; $("#prompteur-dessin").innerHTML = dessinRole(r.metier); metierOuvert = r.metier;
  $("#prompteur-jeu").innerHTML = `<b>Pour t’y croire.</b> ${typo(r.metier.jeu)}`; $("#prompteur-fait").innerHTML = `<b>Le fait réel.</b> ${typo(r.fait)}`;
  let n = 0; // un mot sans lettre (« : », « ? ») reste collé au précédent
  $("#prompteur-texte").innerHTML = r.texte.map((t) => `<p>${typo(t).replace(/¦ /g, "").split(/[ \n]+/).map((m) => (m === "|" ? '<i class="arc" role="img" aria-label="respire"></i>' : /[\p{L}\d]/u.test(m) ? `<span data-n="${n++}">${m}</span>` : m)).join(" ")}</p>`).join("");
  p.spans = $$("#prompteur-texte span");
  const b = dansListe($("#prompteur-vitesse"), VITESSES.map((v) => v[0]), (i) => { p.vitesse = VITESSES[i][1]; choisir(b, i); }); choisir(b, VITESSES.findIndex((v) => v[1] === p.vitesse));
  remettre();
}
function remettre(message = "") {
  const p = prompteur; p.tour++; p.etat = "pret"; p.temps = 0; p.rang = -1; p.y = 0; p.micro = false;
  $("#ecran").dataset.etat = "pret"; $("#prompteur-defile").scrollTop = 0; $("#prompteur-texte").style.transform = ""; $("#decompte").textContent = "";
  avancerDessin(0); veille(false);
  $("#prompteur-actions").innerHTML = '<button class="btn" id="role-micro">Jouer et m’enregistrer</button><button class="lien" id="role-libre">Jouer sans micro</button><a class="lien" href="#roles">Une autre histoire</a>';
  $("#role-micro").onclick = () => lancer(true); $("#role-libre").onclick = () => lancer(false);
  $("#prompteur-etat").textContent = message || "Lis d’abord le texte avec les yeux. Ensuite, une ligne descendra pour te donner le tempo.";
}
const avancerDessin = (x) => { $("#prompteur-dessin .trace").style.strokeDashoffset = 1 - x; };
async function veille(active) { // l'écran du téléphone reste allumé pendant la lecture
  try { if (active) prompteur.verrou = await navigator.wakeLock?.request("screen"); else { prompteur.verrou?.release(); prompteur.verrou = null; } } catch { /* pas grave */ }
}
async function lancer(micro) {
  const p = prompteur; Sons.suspendre(); arreterLecture();
  $$("#prompteur-actions button").forEach((b) => { b.disabled = true; }); const tour = ++p.tour;
  if (micro) {
    $("#prompteur-etat").textContent = "Ton navigateur peut te demander l’accès au micro.";
    try { await Voix.commencer(); } catch (e) { if (tour === p.tour) remettre(erreurMicro(e)); return; }
    if (tour !== p.tour || !$("#prompteur").classList.contains("ici")) return Voix.annuler();
    Voix.auBout(finirRole);
  }
  p.micro = micro; p.etat = "decompte"; $("#ecran").dataset.etat = "decompte"; $("#prompteur-defile").scrollTop = 0; veille(true);
  $("#prompteur-etat").textContent = "Respire. Ça commence.";
  $("#prompteur-actions").innerHTML = micro ? '<button class="btn" id="role-fin"><i class="stop"></i>Terminer</button><button class="lien" id="role-encore">Recommencer</button>' : '<button class="btn" id="role-pause">Pause</button><button class="lien" id="role-encore">Recommencer</button>';
  $("#role-encore").onclick = () => { Voix.annuler(); remettre(); };
  if (micro) $("#role-fin").onclick = finirRole; else $("#role-pause").onclick = pauser;
  $("#ecran").scrollIntoView({ block: "center", behavior: "smooth" });
  let avant = performance.now(), attente = 3;
  const boucle = (t) => {
    if (tour !== p.tour || !$("#prompteur").classList.contains("ici")) { if (tour === p.tour) veille(false); return; }
    const dt = Math.min(0.25, Math.max(0, (t - avant) / 1000)); avant = t;
    if (p.etat === "decompte") {
      attente -= dt; $("#decompte").textContent = attente > 0 ? Math.ceil(attente) : "";
      if (attente <= 0) { mesurer(); p.ligne = p.rangees[0].bas; p.etat = "joue"; $("#ecran").dataset.etat = "joue"; $("#prompteur-etat").textContent = "La ligne descend à ton rythme. Regarde la phrase entière, pas les mots un par un."; }
    } else if (p.etat === "joue") { p.temps += dt * p.vitesse; suivre(dt); }
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);
}
/* Une seule ligne descend du haut en bas de l'écran, sous la phrase à lire. Le texte, lui, monte juste ce qu'il faut. */
function mesurer() {
  const p = prompteur, h = parseFloat(getComputedStyle($("#prompteur-texte")).lineHeight); let haut = -99;
  p.rangees = [];
  p.spans.forEach((s, k) => { const y = s.offsetTop; if (y > haut + h * 0.5) { p.rangees.push({ debut: p.mots[k].debut, bas: y + s.offsetHeight }); haut = y; } });
  p.largeur = $("#prompteur-defile").clientWidth;
}
function suivre(dt) {
  const p = prompteur, fin = p.mots.at(-1).fin; let i = p.rang;
  while (i + 1 < p.mots.length && p.mots[i + 1].debut <= p.temps) i++;
  p.rang = i;
  if (p.largeur !== $("#prompteur-defile").clientWidth) mesurer(); // téléphone tourné, fenêtre agrandie
  const x = Math.min(1, p.temps / fin), but = p.rangees.findLast((r) => r.debut <= p.temps + 0.15) || p.rangees[0], vue = $("#prompteur-defile").clientHeight;
  p.ligne += (but.bas - p.ligne) * (1 - Math.exp(-dt * 6));
  const voulu = Math.max(0, p.ligne - vue * (0.24 + 0.5 * x)); p.y += (voulu - p.y) * (1 - Math.exp(-dt * 2.6));
  $("#prompteur-texte").style.transform = `translateY(${-p.y.toFixed(2)}px)`; $("#prompteur-ligne").style.transform = `translateY(${(p.ligne - p.y).toFixed(2)}px)`;
  avancerDessin(x);
  if (p.temps < fin + 0.6) return;
  p.etat = "fini"; noterRole();
  if (p.micro) { $("#prompteur-etat").textContent = "Finis ta phrase tranquillement, puis touche Terminer."; return; }
  remettre("Tu l’as fait jusqu’au bout. Et si tu recommençais en t’enregistrant ?");
}
function pauser() {
  const p = prompteur; if (!["joue", "pause"].includes(p.etat)) return;
  p.etat = p.etat === "joue" ? "pause" : "joue"; $("#role-pause").textContent = p.etat === "pause" ? "Reprendre" : "Pause";
}
function noterRole() { const e = memoire.etat; if (!e.roles.includes(prompteur.role.cle)) e.roles.push(prompteur.role.cle); marquerJour(); memoire.garder(); }
/* Si la personne s'arrête avant la fin, on ne compte que les mots déjà passés au prompteur. */
function texteJoue() {
  const p = prompteur; let n = 0; if (p.etat === "fini") return texteRole(p.role);
  return texteRole(p.role).split(/\s+/).filter((m) => { if (/[\p{L}\d]/u.test(m)) n++; return n <= p.rang + 1; }).join(" ").replace(/[\s|¦]+$/, "");
}
async function finirRole() {
  const p = prompteur; if (!Voix.enCours()) return;
  if (p.etat === "decompte") { Voix.annuler(); return remettre(); }
  const r = p.role; aLire = { type: "role", titre: `${r.metier.nom} : ${r.titre}`, texte: texteJoue(), retour: `#prompteur/${r.cle}`, cible: Math.round(r.tempo * p.vitesse) };
  p.tour++; peurAvant = null; veille(false); $$("#prompteur-actions button").forEach((b) => { b.disabled = true; });
  await finirPrise();
  if (location.hash.startsWith("#prompteur")) remettre("Je n’ai rien entendu. Vérifie ton micro ou rapproche-toi, puis recommence.");
}
/* On compare au tempo du métier, pas à une vitesse idéale unique. */
function lireRole(r) {
  const e = r.debit === null ? 0 : r.debit / r.cible;
  const debit = r.debit === null ? ["Une prise courte", "Va un peu plus loin dans le texte pour mesurer ton débit."]
    : [`${r.debit} mots par minute`, `Le prompteur avançait à ${r.cible}. ${e > 1.12 ? "Tu es allé plus vite que lui." : e < 0.88 ? "Tu as pris plus de temps que lui." : "Tu as tenu le tempo."}`];
  const pauses = [r.nbPauses ? pluriel(r.nbPauses, "pause", "pauses") : "Aucune pause", !r.arcs ? "Ici, on enchaîne. Une petite respiration entre deux phrases suffit." : `Le texte en proposait ${r.arcs}. ${r.nbPauses >= r.arcs * 0.6 ? "On a eu le temps de t’écouter." : "Les silences font partie du rôle."}`];
  const [titre, conseil] = e > 1.12 ? ["Tu avais de l’élan. Garde-le.", "Rejoue la scène en finissant bien chaque phrase avant la suivante. Le public a besoin de temps, même quand toi tu connais la suite."]
    : e && e < 0.88 ? ["Tu as pris ta place dans le rôle.", "Rejoue la scène en choisissant « Plus lent ». Quand elle te semblera facile, reviens au bon tempo."]
      : ["On y croyait. Écoute-toi.", "Rejoue la scène debout, avec les mains. La voix suit souvent le corps."];
  return { debit, pauses, titre, conseil };
}
