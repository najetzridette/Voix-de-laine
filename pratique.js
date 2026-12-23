/* Parler avec ses mots, la séance du jour, la peur avant/après, préparer un oral, l'histoire à suivre et le rappel. */

const dansListe = (cible, textes, action) => { cible.replaceChildren(); return boutons(cible, textes, action); };
const echapper = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const enSecondes = (s) => (s < 60 ? pluriel(Math.round(s), "seconde", "secondes") : `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, "0")}`);
function marquerJour() { const j = jour(); if (!memoire.etat.jours.includes(j)) { memoire.etat.jours.push(j); memoire.garder(); } }

/* --- La peur, de 0 à 10. Sans réponse, on n'invente rien : la valeur reste vide. --- */
function jaugePeur(cible, question, valeur, changer) {
  cible.innerHTML = `<label><span>${typo(question)}</span><input type="range" min="0" max="10" step="1" value="${valeur ?? 5}"></label><div class="bornes"><span>tranquille</span><b></b><span>très forte</span></div>`;
  const r = cible.querySelector("input"), b = cible.querySelector("b");
  const ecrire = (v) => { cible.classList.toggle("vide", v == null); b.textContent = v == null ? "à toi de choisir" : `${v} sur 10`; r.setAttribute("aria-valuetext", v == null ? "pas encore choisi" : `${v} sur 10`); };
  ecrire(valeur);
  const poser = () => { ecrire(+r.value); changer(+r.value); };
  r.oninput = poser; r.onclick = poser;
}
const motPeur = (avant, apres) => apres < avant ? `De ${avant} à ${apres}. Ta peur a baissé pendant que tu parlais.`
  : apres === avant ? `Toujours ${avant}. Ta peur était là, et tu as parlé quand même. C’est ça, le courage.`
    : `De ${avant} à ${apres}. Ça arrive, et ça ne veut pas dire que tu recules. Tu as tenu jusqu’au bout. Souffle un peu avant de continuer.`;

/* --- À toi : parler avec ses propres mots --- */
const THEMES_Q = Object.keys(QUESTIONS), parole = { theme: null, rang: 0, notes: ["", "", ""] };
let bThemesQ = null;
const questionDuJour = () => { const r = rangDuJour(); return [r % THEMES_Q.length, Math.floor(r / THEMES_Q.length) % 10]; };
function pieceAToi(theme) {
  if (parole.theme === null) [parole.theme, parole.rang] = questionDuJour();
  if (QUESTIONS[THEMES_Q[theme]] && theme !== pieceAToi.lien) { parole.theme = +theme; parole.rang = 0; } pieceAToi.lien = theme;
  bThemesQ ??= boutons($("#atoi-themes"), THEMES_Q, (i) => { parole.theme = i; parole.rang = 0; nouvelleQuestion(); if (innerWidth <= 1160) $("#question").scrollIntoView({ block: "center", behavior: "smooth" }); });
  choisir(bThemesQ, parole.theme);
  const liste = QUESTIONS[THEMES_Q[parole.theme]], [q, amorce] = liste[parole.rang], [tj, rj] = questionDuJour();
  $("#question-quand").textContent = tj === parole.theme && rj === parole.rang ? "La question du jour" : THEMES_Q[parole.theme];
  $("#question-texte").textContent = typo(q); $("#question-amorce").innerHTML = `Pour démarrer\u00a0: «\u00a0${typo(amorce)}…\u00a0»`;
  $$("#notes input").forEach((e, i) => { e.value = parole.notes[i]; e.oninput = () => { parole.notes[i] = e.value; }; });
  $("#question-autre").onclick = () => { parole.rang = (parole.rang + 1) % liste.length; nouvelleQuestion(); };
  $("#question-micro").onclick = () => ouvrirMicro({ type: "parole", libre: true, titre: q, texte: q, amorce, notes: parole.notes.map((n) => n.trim()).filter(Boolean), retour: "#atoi" });
}
function nouvelleQuestion() { parole.notes = ["", "", ""]; pieceAToi(pieceAToi.lien); }

/* --- Ta séance : trois petites choses, puis on referme --- */
let enSeance = false;
function etapesSeance() {
  const e = memoire.etat, n = prochainEpisode(), relire = HISTOIRES.find((h) => !e.lues.includes(h.id)) || HISTOIRES[rangDuJour() % HISTOIRES.length], luAujourdhui = e.suite.jour === jour() || e.lectureJour === jour();
  return [
    { titre: `Dis le mot du jour : ${motDe(new Date()).mot}`, aide: "Une phrase à dire tout haut, pour te parler avec douceur.", lien: "#mot", fait: e.dits.includes(jour()) },
    { titre: "Réponds à une question", aide: `Avec tes mots à toi. « ${QUESTIONS[THEMES_Q[questionDuJour()[0]]][questionDuJour()[1]][0]} »`, lien: "#atoi", fait: e.paroleJour === jour() },
    n < EPISODES.length || e.suite.jour === jour()
      ? { titre: luAujourdhui ? "Lis l’épisode du jour" : `Lis l’épisode ${n + 1} : ${EPISODES[n].titre}`, aide: `La suite de « ${FEUILLETON.titre} ».`, lien: `#lecture/suite-${Math.min(n + 1, EPISODES.length)}`, fait: luAujourdhui }
      : { titre: `Lis une histoire : ${relire.titre}`, aide: "À voix haute, ou tout bas.", lien: `#lecture/${relire.id}`, fait: luAujourdhui }
  ];
}
function pieceSeance() {
  const etapes = etapesSeance(), suivante = etapes.find((x) => !x.fait), faites = etapes.filter((x) => x.fait).length, e = memoire.etat, n = prochainEpisode(), j = e.jours.length;
  if (!suivante) enSeance = false;
  $("#seance-titre").textContent = suivante ? (faites ? "On continue\u00a0?" : "Ta séance du jour") : "C’est tout pour aujourd’hui.";
  $("#seance-mot").textContent = typo(suivante ? (faites ? `Encore ${pluriel(3 - faites, "petite chose", "petites choses")}. Tu peux aussi t’arrêter là : ce qui est fait est fait.` : "Trois petites choses, environ cinq minutes. Le site choisit pour toi, tu n’as qu’à parler.")
    : `Tu as parlé, et c’est ce qui compte. Referme le site, et va dire un mot à quelqu’un.${e.suite.jour === jour() && n < EPISODES.length ? ` Demain, l’épisode ${n + 1} : « ${EPISODES[n].titre} ».` : ""}`);
  $("#seance-etapes").innerHTML = etapes.map((x, i) => `<li class="${x.fait ? "fait" : x === suivante ? "ici" : ""}"><i aria-hidden="true">${x.fait ? "" : i + 1}</i><div><h2>${typo(x.titre)}</h2><p>${x.fait ? "C’est fait." : typo(x.aide)}</p></div>${x.fait || x === suivante ? "" : `<a class="lien" href="${x.lien}">Faire</a>`}</li>`).join("");
  $("#seance-action").innerHTML = suivante ? `<a class="btn" href="${suivante.lien}">${faites ? "Continuer" : "Commencer"}</a>` : '<a class="btn" href="#rendezvous">Choisir mon prochain rendez-vous</a><a class="lien" href="#explorer">J’en veux encore</a>';
  $("#seance-jours").textContent = j ? `${pluriel(j, "jour", "jours")} où tu as fait entendre ta voix. ${j > 1 ? "Ils ne s’effacent jamais" : "Il ne s’effacera pas"}, même si tu fais une pause.` : "Tu peux sauter un jour, ou dix. Ici, rien ne repart à zéro.";
  $$("#seance a[href^='#']").forEach((a) => { if (etapes.some((x) => x.lien === a.hash)) a.onclick = () => { enSeance = true; }; });
}

/* --- L'histoire à suivre --- */
function prochainEpisode() { return Math.min(memoire.etat.suite.lus, EPISODES.length); } // le rang (à partir de 0) du premier épisode pas encore lu
const episodeOuvert = (i) => i < memoire.etat.suite.lus || (i === memoire.etat.suite.lus && memoire.etat.suite.jour !== jour());
function marquerEpisode(id) { const i = EPISODES.findIndex((e) => e.id === id), s = memoire.etat.suite; if (i === s.lus) { s.lus++; s.jour = jour(); memoire.garder(); } }
function montrerFeuilleton() {
  const n = prochainEpisode(), fini = n >= EPISODES.length, attend = !fini && !episodeOuvert(n);
  $("#feuilleton").innerHTML = `<div><p class="salut">Une histoire à suivre, un épisode par jour</p><h2>${FEUILLETON.titre}</h2><p>${typo(FEUILLETON.resume)}</p>
    <div class="actions">${fini ? "<b>Tu l’as lue jusqu’au bout.</b>" : attend ? `<b>L’épisode ${n + 1} s’ouvre demain.</b>` : `<a class="btn" href="#lecture/suite-${n + 1}">${n ? `Lire l’épisode ${n + 1}` : "Lire le premier épisode"}</a>`}</div></div>
    <ol aria-label="Les épisodes">${EPISODES.map((e, i) => i < n ? `<li><a href="#lecture/${e.id}" aria-label="Relire l’épisode ${i + 1}, ${e.titre}" title="${e.titre}">${i + 1}</a></li>` : `<li><span class="${i === n && !attend ? "ici" : ""}">${i + 1}</span></li>`).join("")}</ol>`;
}

/* --- J'ai un oral --- */
const dansJours = (date) => Math.round((Date.UTC(...date.split("-").map((x, i) => (i === 1 ? x - 1 : +x))) - Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5);
const quandOral = (date) => { if (!date) return ""; const n = dansJours(date); return n < 0 ? "c’est passé" : n === 0 ? "c’est aujourd’hui" : n === 1 ? "c’est demain" : `dans ${n} jours`; };
const maj = (t) => t[0].toUpperCase() + t.slice(1);
let choixOral = 0, raconter = false;
function pieceOral() {
  const o = memoire.etat.oral, zone = $("#oral-zone");
  if (!o) {
    raconter = false; $("#oral-titre").textContent = "Tu as un oral bientôt\u00a0?";
    zone.innerHTML = `<p class="chapeau">On le prépare ensemble, en six petites étapes. Même si c’est demain. Même si c’est dans une heure.</p>
      <h2 id="q-oral">C’est quoi, exactement\u00a0?</h2><div class="humeurs" id="oral-types" role="group" aria-labelledby="q-oral"></div>
      <label class="champ court">C’est quel jour\u00a0? Tu peux laisser vide.<input type="date" id="oral-date" min="${jour()}"></label>
      <button class="btn" id="oral-go">Préparer mon oral</button>`;
    const b = boutons($("#oral-types"), ORAUX.map((x) => x.nom), (i) => { choixOral = i; choisir(b, i); }); choisir(b, choixOral);
    $("#oral-go").onclick = () => { memoire.etat.oral = { type: choixOral, date: $("#oral-date").value || null, prevu: null, idee: "", debut: "", fin: "", question: 0, faits: [] }; memoire.garder(); pieceOral(); scrollTo({ top: 0 }); };
    return;
  }
  const t = ORAUX[o.type], passe = o.date && dansJours(o.date) < 0;
  if (raconter || passe) return raconterOral(o, t);
  $("#oral-titre").textContent = maj(t.sujet) + (o.date ? `, ${quandOral(o.date)}` : "");
  const fait = (i) => o.faits.includes(i), etapes = [
    ["Souffle une minute", `<p>Avant de préparer les mots, on prépare le corps.</p><a class="btn" href="#respirer" data-fait="0">Respirer avec le fil</a>`],
    ["Trouve ton idée", `<label class="champ">Si on ne devait retenir qu’une seule phrase de toi, ce serait laquelle\u00a0?<textarea rows="2" data-champ="idee">${echapper(o.idee)}</textarea></label><button class="btn" data-suite="1">C’est mon idée</button>`],
    ["Écris ta première phrase, et dis-la", `<p>Les premières secondes sont souvent les plus dures. Quand on les connaît par cœur, le reste suit.</p><label class="champ">Ta première phrase<textarea rows="2" data-champ="debut" placeholder="${echapper(t.debut)}…">${echapper(o.debut)}</textarea></label><button class="btn" data-dire="debut">La dire au micro</button>`],
    ["Parle une minute, sans texte", `<p>Oui, sans texte. Ce sera imparfait, et c’est le but\u00a0: tu découvres ce que tu sais déjà dire.</p><button class="btn" data-dire="libre">Parler avec mes mots</button>`],
    ["Réponds à la question que tu redoutes", `<p class="redoutee">«\u00a0${typo(t.questions[o.question])}\u00a0»</p><div class="actions"><button class="btn" data-dire="question">Y répondre au micro</button><button class="lien" id="oral-question">Une autre question</button></div>`],
    ["Prépare ta dernière phrase", `<p>Une fin claire évite le «\u00a0voilà, c’est tout\u00a0».</p><label class="champ">Ta dernière phrase<textarea rows="2" data-champ="fin">${echapper(o.fin)}</textarea></label><button class="btn" data-dire="fin">La dire au micro</button>`]
  ];
  const ouverte = etapes.findIndex((_, i) => !fait(i));
  zone.innerHTML = `<div class="jauge-peur" id="oral-peur"></div>
    <div class="etapes-oral">${etapes.map(([titre, corps], i) => `<details${i === ouverte ? " open" : ""}><summary class="${fait(i) ? "fait" : ""}"><i aria-hidden="true">${fait(i) ? "" : i + 1}</i>${titre}${fait(i) ? '<span class="cache">, fait</span>' : ""}</summary><div>${corps}</div></details>`).join("")}</div>
    <p class="etat" id="oral-etat" role="status">${ouverte < 0 ? "Les six étapes sont faites. Tu peux les refaire, ou te reposer." : ""}</p>
    <div class="essai"><h2>Le jour J</h2><ul>${JOUR_J.map((x) => `<li>${typo(x)}</li>`).join("")}</ul></div>
    <div class="actions"><button class="btn" id="oral-passe">C’est passé, je raconte</button><button class="lien" id="oral-efface">Préparer un autre oral</button></div>`;
  jaugePeur($("#oral-peur"), `Quand tu penses à ${t.sujet}, ta peur est à combien ?`, o.prevu, (v) => { o.prevu = v; memoire.garder(); });
  const finir = (i) => { if (!fait(i)) o.faits.push(i); memoire.garder(); };
  zone.querySelectorAll("[data-champ]").forEach((c) => { c.oninput = () => { o[c.dataset.champ] = c.value; memoire.garder(); }; });
  zone.querySelector("[data-fait]").onclick = () => finir(0);
  const manque = (c) => { $("#oral-etat").textContent = "Écris d’abord ta phrase, même maladroite. On la corrigera en la disant."; c.focus(); };
  zone.querySelector("[data-suite]").onclick = () => { if (!o.idee.trim()) return manque(zone.querySelector("[data-champ=idee]")); finir(1); pieceOral(); };
  zone.querySelectorAll("[data-dire]").forEach((b) => { b.onclick = () => {
    const quoi = b.dataset.dire, commun = { type: "oral", titre: maj(t.sujet), retour: "#oral", suite: ["#oral", "Continuer ma préparation"] }, notes = o.idee.trim() ? [o.idee.trim()] : [];
    if (quoi === "libre") return ouvrirMicro({ ...commun, libre: true, texte: `Parle de ${t.sujet} pendant une minute, comme à quelqu’un que tu aimes bien.`, amorce: t.debut, notes, apres: () => finir(3) });
    if (quoi === "question") return ouvrirMicro({ ...commun, libre: true, texte: t.questions[o.question], amorce: "C’est une bonne question", notes, apres: () => finir(4) });
    if (!o[quoi].trim()) return manque(zone.querySelector(`[data-champ=${quoi}]`));
    ouvrirMicro({ ...commun, texte: o[quoi].trim(), apres: () => finir(quoi === "debut" ? 2 : 5) });
  }; });
  $("#oral-question").onclick = () => { o.question = (o.question + 1) % t.questions.length; memoire.garder(); zone.querySelector(".redoutee").textContent = `«\u00a0${typo(t.questions[o.question])}\u00a0»`; };
  $("#oral-passe").onclick = () => { raconter = true; pieceOral(); scrollTo({ top: 0 }); };
  $("#oral-efface").onclick = () => { if (confirm("Effacer cette préparation et en commencer une autre ?")) { memoire.etat.oral = null; memoire.garder(); pieceOral(); scrollTo({ top: 0 }); } };
}
function raconterOral(o, t) {
  let reel = null; $("#oral-titre").textContent = `Alors, ${t.sujet}\u00a0?`;
  $("#oral-zone").innerHTML = `<p class="chapeau">Réussi ou raté, tu l’as fait. Raconte-moi.</p><div class="jauge-peur" id="oral-reel"></div>
    <label class="champ">Qu’est-ce que tu as réussi, même tout petit\u00a0?<textarea rows="3" id="oral-fier"></textarea></label>
    <div class="actions"><button class="btn" id="oral-garder">Garder ce souvenir</button><button class="lien" id="oral-pas">Ça n’a pas encore eu lieu</button></div><p class="etat" id="oral-etat" role="status"></p>`;
  jaugePeur($("#oral-reel"), "Sur le moment, ta peur était à combien ?", null, (v) => { reel = v; });
  $("#oral-pas").onclick = () => { raconter = false; if (o.date && dansJours(o.date) < 0) o.date = null; memoire.garder(); pieceOral(); };
  $("#oral-garder").onclick = () => {
    if (reel === null) { $("#oral-etat").textContent = "Déplace d’abord le curseur, au hasard s’il le faut."; return; }
    const r = { type: o.type, date: o.date || jour(), prevu: o.prevu, reel, fier: $("#oral-fier").value.trim() };
    memoire.etat.oraux.push(r); memoire.etat.oral = null; raconter = false; memoire.garder();
    $("#oral-titre").textContent = "C’est derrière toi.";
    $("#oral-zone").innerHTML = `<p class="chapeau">${typo(r.prevu === null ? "Tu l’as fait. Garde ce souvenir pour la prochaine fois que tu douteras." : reel < r.prevu ? `Tu imaginais ${r.prevu} sur 10. C’était ${reel}. La prochaine fois que ta peur te parlera, souviens-toi qu’elle exagère.` : `Tu imaginais ${r.prevu} sur 10, et c’était ${reel}. C’était dur, et tu l’as fait quand même. Personne ne pourra te l’enlever.`)}</p>
      <div class="actions"><a class="btn" href="#monfil">Voir mon fil</a><a class="lien" href="#explorer">Revenir à toutes les pages</a></div>`;
  };
}
const annonceOral = () => { const o = memoire.etat.oral; if (!o) return ""; const s = ORAUX[o.type].sujet; return `<a class="lien" href="#oral">${typo(o.date && dansJours(o.date) < 0 ? `Alors, ${s} ? Raconte-moi comment ça s’est passé.` : `${maj(s)}${o.date ? `, ${quandOral(o.date)}` : ""} : continuer ma préparation.`)}</a>`; };

/* --- La courbe de la peur, dans « Mon fil » : un trait par prise de parole, d'avant à après --- */
function courbePeur() {
  const zone = $("#fil-peur"), tout = memoire.etat.peurs.filter((p) => p.apres !== null), p = tout.slice(-12), oraux = memoire.etat.oraux;
  const vrais = oraux.length ? `<h2>Mes vrais moments</h2><ul class="vrais">${[...oraux].reverse().map((o) => `<li><b>${ORAUX[o.type].sujet.replace(/^(ton|ta) /, (m) => (m === "ton " ? "Mon " : "Ma "))}, ${dateLisible(new Date(`${o.date}T12:00`))}</b><span>${o.prevu === null ? `Peur sur le moment : ${o.reel} sur 10.` : `J’imaginais ${o.prevu} sur 10. C’était ${o.reel}.`}</span>${o.fier ? `<span>«\u00a0${echapper(o.fier)}\u00a0»</span>` : ""}</li>`).join("")}</ul>` : "";
  if (!p.length) { zone.innerHTML = `<h2>Ta peur, avant et après</h2><p>Avant de t’enregistrer, dis à combien est ta peur. Redis-le après. Ici, tu la verras bouger.</p>${vrais}`; return; }
  const moy = (k) => p.reduce((s, x) => s + x[k], 0) / p.length, a = moy("avant"), b = moy("apres"), fr = (x) => (Math.round(x * 10) / 10).toString().replace(".", ",");
  const phrase = p.length < 3 ? "Encore quelques prises de parole, et tu verras une tendance." : b < a - 0.2 ? `En moyenne, elle passe de ${fr(a)} à ${fr(b)} quand tu parles.` : "Pour l’instant, elle bouge peu. Et tu parles quand même.";
  const L = Math.max(280, Math.min(640, zone.clientWidth)), H = 210, g = 26, bas = 14, pas = (L - g - 8) / Math.max(p.length, 6), X = (i) => g + pas * (i + 0.5), Y = (v) => bas + (10 - v) / 10 * (H - 2 * bas);
  zone.innerHTML = `<h2>Ta peur, avant et après</h2><p>${phrase}</p>
    <p class="cle" aria-hidden="true"><span><i class="avant"></i>avant de parler</span><span><i class="apres"></i>après</span></p>
    <svg viewBox="0 0 ${L} ${H}" width="${L}" height="${H}" aria-hidden="true">${[0, 5, 10].map((v) => `<line x1="${g}" x2="${L}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${g - 8}" y="${Y(v) + 5}">${v}</text>`).join("")}
    ${p.map((x, i) => `<g data-i="${i}"><path d="M${X(i)},${Y(x.avant)} L${X(i)},${Y(x.apres)}"/><circle class="avant" cx="${X(i)}" cy="${Y(x.avant)}" r="7"/><circle class="apres" cx="${X(i)}" cy="${Y(x.apres)}" r="4.5"/><rect x="${X(i) - pas / 2}" y="0" width="${pas}" height="${H}"/></g>`).join("")}</svg>
    <p class="lu" aria-hidden="true"></p><table class="cache"><caption>Ta peur sur 10, avant et après</caption><tr><th>Jour</th><th>Avant</th><th>Après</th></tr>${p.map((x) => `<tr><td>${enLettres(x.date)}</td><td>${x.avant}</td><td>${x.apres}</td></tr>`).join("")}</table>${vrais}`;
  const lire = (i) => { zone.querySelectorAll("g").forEach((el, j) => el.classList.toggle("ici", i === j)); zone.querySelector(".lu").textContent = `${maj(enLettres(p[i].date))}\u00a0: ${p[i].avant} avant, ${p[i].apres} après.`; };
  zone.querySelectorAll("g").forEach((el, i) => { el.onpointerenter = el.onclick = () => lire(i); }); lire(p.length - 1);
}

/* --- Le rendez-vous : un rappel dans l'agenda de la personne, et le site sur son écran d'accueil --- */
const RYTHMES = [["Tous les jours", "FREQ=DAILY"], ["En semaine", "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR"], ["Trois fois par semaine", "FREQ=WEEKLY;BYDAY=MO,WE,FR"]];
let invitation = null, rythme = 0;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); invitation = e; if ($("#rendezvous")?.classList.contains("ici")) pieceRendezVous(); });
addEventListener("appinstalled", () => { invitation = null; if ($("#rendezvous").classList.contains("ici")) pieceRendezVous(); });
function premierRappel(heure, regle, maintenant = new Date()) {
  const [h, m] = heure.split(":").map(Number), d = new Date(maintenant); d.setHours(h, m, 0, 0); if (d <= maintenant) d.setDate(d.getDate() + 1);
  const jours = regle.match(/BYDAY=(.*)/)?.[1].split(","); while (jours && !jours.includes(["SU", "MO", "TU", "WE", "TH", "FR", "SA"][d.getDay()])) d.setDate(d.getDate() + 1);
  return d;
}
function rappel(heure, regle) {
  const d = premierRappel(heure, regle), f = new Date(d.getTime() + 6e5), z = (n) => String(n).padStart(2, "0"), ecrit = (x) => `${jour(x).replaceAll("-", "")}T${z(x.getHours())}${z(x.getMinutes())}00`;
  const enLigne = location.protocol === "https:", url = enLigne ? `${location.origin}${location.pathname}#seance` : "", titre = "Cinq minutes pour ma voix";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Voix de laine//FR", "BEGIN:VEVENT", `UID:${Date.now()}@voix-de-laine`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`, `DTSTART:${ecrit(d)}`, `DTEND:${ecrit(f)}`, `RRULE:${regle}`, `SUMMARY:${titre}`, ...(url ? [`URL:${url}`, `DESCRIPTION:${url}`] : []), "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${titre}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
  const google = `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: titre, dates: `${ecrit(d)}/${ecrit(f)}`, recur: `RRULE:${regle}`, ctz: Intl.DateTimeFormat().resolvedOptions().timeZone, details: url })}`;
  return { ics, google };
}
function pieceRendezVous() {
  const b = dansListe($("#rdv-rythme"), RYTHMES.map((r) => r[0]), (i) => { rythme = i; choisir(b, i); lien(); }); choisir(b, rythme);
  const heure = $("#rdv-heure"); if (!heure.value) heure.value = memoire.etat.heure || "19:00";
  const lien = () => { $("#rdv-google").href = rappel(heure.value || "19:00", RYTHMES[rythme][1]).google; };
  heure.oninput = () => { memoire.etat.heure = heure.value; memoire.garder(); lien(); }; lien();
  $("#rdv-agenda").onclick = () => {
    const url = URL.createObjectURL(new Blob([rappel(heure.value || "19:00", RYTHMES[rythme][1]).ics], { type: "text/calendar" })), a = document.createElement("a");
    a.href = url; a.download = "voix-de-laine.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 20000);
    $("#rdv-etat").textContent = "Le fichier est prêt. Ouvre-le, puis accepte de l’ajouter à ton agenda.";
  };
  const deja = matchMedia("(display-mode: standalone)").matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)), android = /Android/.test(navigator.userAgent);
  const iphone = "<h3>Sur iPhone</h3><ol><li>Ouvre le site dans Safari.</li><li>Touche le bouton Partager.</li><li>Choisis «\u00a0Sur l’écran d’accueil\u00a0».</li></ol><p>Fais-le dès le début\u00a0: les enregistrements faits dans Safari ne suivent pas toujours sur l’écran d’accueil.</p>";
  const autre = "<h3>Sur Android</h3><ol><li>Ouvre le site dans Chrome.</li><li>Touche les trois points, en haut.</li><li>Choisis «\u00a0Ajouter à l’écran d’accueil\u00a0».</li></ol>";
  $("#rdv-appli").innerHTML = deja ? "<p>C’est déjà fait. Voix de laine est sur ton écran d’accueil.</p>"
    : location.protocol === "file:" ? "<p>Tu regardes le site depuis un fichier. Dès qu’il sera en ligne, tu pourras le poser ici, à côté de tes applis.</p>"
      : invitation ? '<button class="btn" id="rdv-installer">Ajouter à mon écran d’accueil</button>' : ios ? iphone : android ? autre : iphone + autre;
  if ($("#rdv-installer")) $("#rdv-installer").onclick = async () => { const i = invitation; invitation = null; await i.prompt(); await i.userChoice; pieceRendezVous(); };
}
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
