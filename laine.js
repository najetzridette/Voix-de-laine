/* Les dessins animés : le fil et les pelotes, la respiration, les ondes de voix,
   le fil qui raconte l'accueil et celui qui tisse le passage d'une page à l'autre. */

const Laine = (() => {
  const { sin, cos, exp, abs, min, max, PI, floor, pow, hypot, atan2 } = Math;
  const ENCRE = "#33211A", ARGILE = "#A9683F", BLEU = "#6F8397", OLIVE = "#848E63", BORDEAUX = "#96505A";
  const accent = (el) => getComputedStyle(el).getPropertyValue("--accent").trim() || ARGILE;

  const adoucir = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

  function trait(g, points, couleur, epaisseur) {
    g.strokeStyle = couleur; g.lineWidth = epaisseur; g.lineJoin = g.lineCap = "round";
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.stroke();
  }

  /* La pelote : un seul fil qui s'enroule autour d'un cocon incliné.
     l et r : demi-longueur et rayon ; n : nombre de tours. */
  function tours(cx, cy, l, r, n, t, angle = -0.32) {
    const p = [], N = Math.round(n * 46);
    for (let i = 0; i <= N; i++) {
      const u = i / N, s = -1 + 2 * u, q = pow(max(0, 1 - s * s), 0.62), a = u * n * 2 * PI + t * 0.12;
      const w = sin(u * 37 + 1) * 0.05 + sin(u * 91) * 0.035;
      const x = s * l + q * r * 0.42 * cos(a + w * 4), y = q * r * (1 + w) * sin(a);
      p.push([cx + x * cos(angle) - y * sin(angle), cy + x * sin(angle) + y * cos(angle)]);
    }
    return p;
  }

  // La forme d'une voix : des syllabes, des mots, des silences
  const forme = (x) => max(0, 0.25 + 0.75 * abs(sin(x * 2.3) * sin(x * 0.9 + 1))) * (0.65 + 0.35 * sin(x * 7.1));

  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  const etat = { humeur: 0.5, calme: 0.5, souris: null, debut: null };

  /* Accueil : le fil s'emmêle ou se déploie selon l'humeur, puis rejoint la pelote. */
  function accueil(g, W, H, t) {
    const petit = W < 760 || H < 300;
    etat.calme += (etat.humeur - etat.calme) * 0.05;
    const k = etat.calme, milieu = H * 0.56, cx = petit ? max(W * 0.8, W - 90) : min(W * 0.83, W - 205), cy = milieu - (petit ? 0 : 18);
    const cocon = tours(cx, cy, petit ? 72 : 180, petit ? 44 : 112, petit ? 22 : 34, t), [ex, ey] = cocon[0];
    const n = petit ? 700 : 1300, R = petit ? 44 : 92, pts = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const noeud = (1 - k) * exp(-pow((u - 0.33) / 0.17, 2)) + 0.14 * (1 - k) * adoucir(0, 0.2, u);
      const a = u * 2 * PI * (petit ? 15 : 21);
      const ampleur = adoucir(0.03, 0.35, u) * (1 - adoucir(0.86, 1, u)) * (0.22 + 0.95 * k);
      const onde = sin(u * (petit ? 34 : 62) + sin(u * 9) * 1.2 - t * 1.1) * forme(u * (petit ? 7 : 11) - t * 0.12) * R * ampleur * (1 - 0.75 * noeud);
      // le fil frémit quand la souris l'approche
      const s = etat.souris, x0 = -20 + (ex + 20) * u, pres = s ? exp(-pow((x0 - s.x) / 110, 2)) * exp(-pow((milieu - s.y) / 150, 2)) : 0;
      const frisson = pres * sin(x0 * 0.09 - t * 9) * 26 * (1 - adoucir(0.88, 1, u));
      pts.push([
        x0 + noeud * R * 1.15 * cos(a * 1.03 + t * 0.15) * (0.7 + 0.4 * sin(u * 33)),
        milieu + (ey - milieu) * adoucir(0.7, 1, u) + onde + frisson + noeud * R * 0.95 * sin(a * 1.37 + t * 0.12)
      ]);
    }
    const f = petit ? 5 : 9, lisse = pts.map((_, i) => {
      let x = 0, y = 0, c = 0;
      for (let j = max(0, i - f); j <= min(n, i + f); j++) { x += pts[j][0]; y += pts[j][1]; c++; }
      return [x / c, y / c];
    });
    // à l'arrivée, le fil entre par la gauche, puis la pelote s'enroule
    etat.debut ??= t;
    const age = calme.matches ? 9 : t - etat.debut, avance = adoucir(0.2, 1.7, age), roule = adoucir(1.4, 3.6, age);
    const teinte = g.createLinearGradient(0, 0, ex, 0);
    teinte.addColorStop(0, BORDEAUX); teinte.addColorStop(0.4, ARGILE); teinte.addColorStop(0.75, BLEU); teinte.addColorStop(1, ENCRE);
    trait(g, lisse.slice(0, Math.ceil(lisse.length * avance)), teinte, petit ? 2.8 : 4);
    const debut = cocon.slice(0, Math.ceil(cocon.length * roule));
    trait(g, debut, ENCRE, petit ? 1.7 : 2.6);
    const tiers = floor(cocon.length / 3);
    trait(g, debut.slice(tiers * 0.35, tiers * 0.8), OLIVE, petit ? 2 : 3); trait(g, debut.slice(tiers * 1.5, tiers * 1.95), BLEU, petit ? 2 : 3); trait(g, debut.slice(tiers * 2.4, tiers * 2.75), ARGILE, petit ? 2 : 3);
  }

  /* Respiration : 4 s pour inspirer, 6 s pour expirer. */
  function souffle(g, W, H, t) {
    const T = t % 10, ouvert = T < 4 ? (1 - cos(T / 4 * PI)) / 2 : (1 + cos((T - 4) / 6 * PI)) / 2;
    const mot = document.getElementById("phase"), texte = T < 4 ? "Inspire" : "Expire";
    if (mot.textContent !== texte) mot.textContent = texte;
    const m = min(W, H), petit = W < 760, nb = 26, pts = [];
    const r0 = m * (petit ? 0.29 + 0.05 * ouvert : 0.17 + 0.08 * ouvert);
    for (let i = 0; i <= nb * 90; i++) {
      const u = i / (nb * 90), a = u * nb * 2 * PI;
      const r = r0 + m * (0.04 + 0.1 * ouvert) * u + m * 0.012 * sin(a * 3 + u * 20 + t * 0.4) * (1 + ouvert) + m * 0.01 * sin(a * 5 - t * 0.3);
      pts.push([W / 2 + r * cos(a + t * 0.05), H / 2 + r * sin(a + t * 0.05) * 0.97]);
    }
    trait(g, pts, ENCRE, 1.6);
    trait(g, pts.slice(nb * 20, nb * 34), BLEU, 2.2); trait(g, pts.slice(nb * 50, nb * 62), OLIVE, 2.2);
  }

  /* 365 perles en spirale : une par jour. Les jours passés sont colorés, les mots dits brillent. */
  function annee(g, W, H, t, c) {
    const passes = +c.dataset.jour, k = W * 0.465 / 11.2, p = []; let a = 5;
    for (let i = 0; i < 365; i++) { const r = k * a / (2 * PI); p.push([W / 2 + r * cos(a), H / 2 + r * sin(a)]); a += W * 0.0345 / r; }
    const dits = new Set((c.dataset.dits || "").split(",").filter(Boolean).map(Number)), ici = accent(c);
    trait(g, p, "rgba(51,33,26,.16)", 1.5);
    p.forEach(([x, y], i) => {
      const jour = i === passes, dit = dits.has(i);
      g.beginPath(); g.arc(x, y, W * (jour ? 0.019 : dit ? 0.0125 : i < passes ? 0.0085 : 0.005), 0, 2 * PI);
      g.fillStyle = jour ? ENCRE : dit ? OLIVE : i < passes ? ici : "rgba(51,33,26,.28)"; g.fill();
      if (jour && dit) { g.strokeStyle = OLIVE; g.lineWidth = 3; g.stroke(); }
    });
  }

  /* Pendant l'enregistrement : l'amplitude vient vraiment du micro. */
  function micro(g, W, H, t) {
    const niveaux = Voix.niveaux(), pts = [];
    for (let x = 0; x <= W; x += 3) {
      const e = abs(x / W - 0.5) * 2, i = floor(e * 60);
      const n = niveaux.length ? min(1, (niveaux[niveaux.length - 1 - i] || 0) * 1.0) : 0;
      pts.push([x, H / 2 + sin(x * 0.055 - t * 5) * (0.02 + n) * H * 0.44 * (1 - e * e)]);
    }
    trait(g, pts.map(([x, y]) => [x, H / 2 + (H / 2 - y) * 0.55]), "rgba(111,131,151,.5)", 2.4);
    trait(g, pts, BORDEAUX, 4);
  }

  /* Tracé d'un enregistrement ; la partie déjà réécoutée s'éclaire. */
  function trace(g, W, H, t, c) {
    const son = c.enregistrement; if (!son) return;
    const env = son.enveloppe, lu = c.lecture ?? 1, pts = [];
    for (let x = 0; x <= W; x++) { const p = x / W * (env.length - 1), i = floor(p), n = env[i] + ((env[i + 1] ?? env[i]) - env[i]) * (p - i); pts.push([x, H / 2 + sin(x * (W < 760 ? 0.6 : 0.36)) * n * H * 0.46]); }
    const ep = c.dataset.petit ? 1.8 : 2.4, i = floor(lu * W);
    trait(g, pts, lu < 1 ? "rgba(51,33,26,.28)" : accent(c), ep);
    if (lu < 1 && i > 1) trait(g, pts.slice(0, i), ENCRE, ep);
    if (!c.dataset.petit) son.pauses.forEach(([a, b]) => {
      g.strokeStyle = ENCRE; g.lineWidth = 2.5; g.beginPath(); g.arc((a + b) / 2 * W, H / 2 - 7, W < 760 ? 6 : 12, PI, 0); g.stroke();
    });
  }

  /* Mon fil : chaque enregistrement ajoute vraiment des tours à la pelote. */
  function evolution(g, W, H, t, c) {
    const nb = +c.dataset.nb || 0, petit = W < 760, n = min(petit ? 34 : 52, nb ? 8 + nb * 2 : 4);
    const taille = (0.5 + 0.5 * (1 - exp(-nb / 10))) * (1 + sin(t * 0.8) * 0.012);
    const l = min(W * 0.36, H * 0.52) * taille, r = l * 0.66, cx = W * 0.46, cy = H * 0.5, fil = tours(cx, cy, l, r, n, t, -0.42), [fx, fy] = fil.at(-1), pts = [];
    for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push([fx + (W + 20 - fx) * u, fy + (H * 0.2 - fy) * u + sin(u * 9 + t * 0.4) * 9 * sin(u * PI)]); }
    trait(g, pts, ARGILE, 2.6); trait(g, fil, ENCRE, petit ? 1.5 : 2.2);
    if (nb > 2) trait(g, tours(cx, cy, l * 0.95, r * 0.96, 9, t + 8, -0.42), OLIVE, petit ? 1.8 : 2.6);
  }

  /* Page « Explorer » : une pelote par page. Elle s'enroule à l'arrivée et tourne au survol. */
  function cocon(g, W, H, t, c) {
    const i = +c.dataset.rang, l = W * 0.4, r = W * 0.26;
    c.entree ??= t; const vu = calme.matches ? 1 : adoucir(0.1 + i * 0.09, 1.1 + i * 0.09, t - c.entree);
    if (c.survol) c.phase = (c.phase || 0) + 0.9;
    const fil = tours(W / 2, H * 0.5, l, r, 19 + (i % 3) * 2, i * 9 + 2 + (c.phase || 0), -0.2 - (i % 4) * 0.16);
    trait(g, fil.slice(0, Math.ceil(fil.length * vu)), accent(c), max(1.4, W * 0.0095));
    c.actif = vu < 1 || c.survol;
  }

  const DESSINS = { accueil, souffle, annee, micro, trace, evolution, cocon };
  const ANIMES = new Set(["accueil", "souffle", "micro", "evolution"]);

  function dessiner(t, tout) {
    document.querySelectorAll(".piece.ici canvas").forEach((c) => {
      if (!tout && !ANIMES.has(c.dataset.dessin) && !c.actif) return;
      const W = c.clientWidth, H = c.clientHeight, d = min(2, devicePixelRatio || 1); if (!W) return;
      if (!tout) { const b = c.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; } // hors de l'écran
      if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
      const g = c.getContext("2d"); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
      DESSINS[c.dataset.dessin](g, W, H, t, c);
    });
  }

  /* --- Les dessins d'un seul fil (repère de 200 x 130) --- */
  const noeud = () => { const p = []; for (let i = 0; i <= 260; i++) { const u = i / 260, e = sin(u * PI), a = u * 2 * PI * 5.5; p.push(`${(200 * u + e * 46 * cos(a * 1.03)).toFixed(1)},${(66 + e * 50 * sin(a * 1.37)).toFixed(1)}`); } return "M" + p.join(" L"); };
  const boule = () => "M" + tours(100, 62, 84, 54, 17, 3, -0.3).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
  const MOTIFS = {
    noeud: noeud(), pelote: boule(),
    micro: "M0,118 C30,121 52,118 74,118 L100,118 L100,101 C77,101 61,86 61,62 C61,86 77,101 100,101 C123,101 139,86 139,62 C139,86 123,101 100,101 L100,87 C87,87 80,78 80,66 L80,34 C80,20 88,12 100,12 C112,12 120,20 120,34 L120,66 C120,78 113,87 100,87 L100,118 L126,118 C150,118 176,115 200,118",
    livre: "M0,116 C16,118 32,112 44,104 C66,94 86,97 100,109 C114,97 134,94 156,104 L156,30 C134,20 114,23 100,35 L100,109 L100,35 C86,23 66,20 44,30 L44,104 C58,126 142,126 156,116 C170,112 186,116 200,116",
    ampoule: "M0,120 C36,122 66,120 86,112 L86,100 C84,84 62,76 62,50 C62,26 80,12 100,12 C120,12 138,26 138,50 C138,76 116,84 114,100 L114,112 C104,118 94,117 86,110 L114,103 C108,90 106,74 110,64 C114,54 104,50 100,60 C96,50 86,54 90,64 C94,74 92,90 88,101 C96,126 150,124 200,120",
    coeur: "M0,112 C40,116 78,114 100,108 C62,86 44,64 48,42 C52,20 86,16 100,44 C114,16 148,20 152,42 C156,64 138,86 100,108 C124,116 168,114 200,112",
    soleil: "M0,104 C26,108 44,100 62,86 C50,58 72,30 100,30 C130,30 150,58 138,86 C128,108 74,110 62,86 C56,92 44,98 40,92 C36,86 50,78 58,74 C44,70 34,58 42,52 C50,46 60,56 66,50 C58,38 60,20 70,22 C78,24 80,36 90,32 C92,18 108,16 110,32 C122,36 124,22 132,24 C140,28 138,42 134,50 C142,56 152,46 158,54 C162,62 150,70 142,74 C152,78 162,88 156,94 C172,108 186,106 200,104",
    escalier: "M0,118 L36,118 C40,118 40,96 44,96 L72,96 C76,96 76,74 80,74 L108,74 C112,74 112,52 116,52 L144,52 C148,52 148,30 152,30 L178,30 C190,30 196,20 200,8"
  };
  const placer = (motif, x, y, k) => MOTIFS[motif].replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, a, b) => `${(x + a * k).toFixed(1)},${(y + b * k).toFixed(1)}`);

  // Motif d'en-tête : le CSS le dessine à chaque arrivée sur la page
  document.querySelectorAll("[data-motif]").forEach((el) => {
    if (el.closest(".recit")) return;
    const suite = "C300,112 380,60 480,84 C620,118 760,40 1000,70";
    el.innerHTML = `<svg viewBox="0 0 200 130" aria-hidden="true"><path pathLength="1" d="${MOTIFS[el.dataset.motif]} ${suite}"/></svg>`;
  });

  /* --- Les pages racontées (accueil et histoire) : un seul fil descend et dessine en avançant --- */
  const recits = [...document.querySelectorAll(".recit")].map((zone) => {
    const svg = zone.querySelector("svg.fil-recit"), chemin = svg.querySelector("path.trace"), fond = svg.querySelector("path.fond");
    let table = [], total = 0, vu = 0;
    function tracer() {
      const Z = zone.getBoundingClientRect(); if (!Z.width) return; vu = 0;
      svg.setAttribute("viewBox", `0 0 ${Z.width} ${Z.height}`); svg.querySelector("linearGradient").setAttribute("y2", Z.height);
      const ouverture = zone.querySelector(".ouverture"); // sous un titre, le fil entre par la gauche pour ne pas le barrer
      let d = "", px = ouverture ? -20 : Z.width * 0.5, py = ouverture ? ouverture.getBoundingClientRect().bottom - Z.top + 14 : -40;
      zone.querySelectorAll("[data-motif]").forEach((el, i) => {
        const b = el.getBoundingClientRect(), k = min(b.width / 200, b.height / 130), x = b.left - Z.left + (b.width - 200 * k) / 2, y = b.top - Z.top;
        const [sx, sy] = MOTIFS[el.dataset.motif].match(/M(-?[\d.]+),(-?[\d.]+)/).slice(1).map(Number), ax = x + sx * k, ay = y + sy * k, dy = ay - py;
        if (!i) d += `M${px},${py} C${px},${py + dy * 0.7} ${max(6, ax - Z.width * 0.2)},${ay} ${ax},${ay} `;
        else if (ax > px - 40) { const x = max(b.left - Z.left - 42, 8); d += ` C${px + 30},${py + 20} ${x},${py + dy * 0.25} ${x},${py + dy * 0.6} C${x},${ay} ${x + 10},${ay} ${ax},${ay} `; } // le dessin suivant est à droite : on descend entre les deux colonnes
        else { const y = py + dy * 0.5, g = max(6, ax - Z.width * 0.1); d += ` C${px + 60},${py + 20} ${px + 20},${y} ${(px + ax) / 2},${y} C${g},${y} ${g - 20},${ay} ${ax},${ay} `; }
        d += placer(el.dataset.motif, x, y, k).replace(/^M/, "L");
        const [ex, ey] = d.match(/(-?[\d.]+),(-?[\d.]+)\s*$/).slice(1).map(Number); px = ex; py = ey;
      });
      chemin.setAttribute("d", d); fond.setAttribute("d", d); total = chemin.getTotalLength(); table = [];
      let plusBas = -1e9; for (let i = 0; i <= 400; i++) { plusBas = max(plusBas, chemin.getPointAtLength(total * i / 400).y); table.push(plusBas); }
      chemin.style.strokeDasharray = `${total} ${total}`; avancer(true);
    }
    function avancer(direct) {
      if (!total || !zone.offsetParent) return;
      const y = innerHeight * 0.74 - zone.getBoundingClientRect().top; let i = table.findIndex((v) => v > y); if (i < 0) i = 400;
      const but = calme.matches ? 1 : i / 400; vu += (but - vu) * (direct ? 1 : 0.07);
      chemin.style.strokeDashoffset = total * (1 - vu);
    }
    return { tracer, avancer };
  });
  const recit = { tracer: () => recits.forEach((x) => x.tracer()), avancer: () => recits.forEach((x) => x.avancer()) };

  /* --- D'une page à l'autre : le fil part du clic, tisse tout l'écran, puis se retire --- */
  const passage = (() => {
    const toile = document.getElementById("passage"), g = toile.getContext("2d"); let origine = null, encours = 0;
    addEventListener("pointerdown", (e) => { origine = [e.clientX, e.clientY, performance.now()]; }, true);
    function chemin(W, H, rang) {
      const n = Math.ceil(H / rang) + 1, p = [], recent = origine && performance.now() - origine[2] < 1500;
      if (recent) { const [ox, oy] = origine; for (let i = 0; i <= 14; i++) { const u = i / 14; p.push([ox * (1 - u) - 60 * u + sin(u * 7) * 30 * (1 - u), oy * (1 - u) + rang * 0.4 * u + sin(u * PI) * 40]); } }
      for (let l = 0; l < n; l++) for (let i = 0; i <= 24; i++) { const u = i / 24, x = -60 + (W + 120) * (l % 2 ? 1 - u : u); p.push([x, rang * (l + 0.4) + sin(u * 9 + l) * rang * 0.1 + rang * 0.5 * (u - 0.5)]); }
      return p;
    }
    return function (couleur, changer) {
      if (calme.matches) return changer();
      const jeton = ++encours, W = innerWidth, H = innerHeight, d = min(1.5, devicePixelRatio || 1), rang = max(74, H / 9);
      toile.width = W * d; toile.height = H * d; toile.hidden = false; toile.style.pointerEvents = "auto";
      const p = chemin(W, H, rang); let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      const trace = new Path2D(); p.forEach(([x, y], i) => (i ? trace.lineTo(x, y) : trace.moveTo(x, y)));
      const t0 = performance.now(), D = 620; let fait = false;
      const image = (t) => {
        if (jeton !== encours) return;
        const a = min(1, (t - t0) / D), b = min(1, max(0, (t - t0 - D - 90) / D)), e = (x) => (x < 0.5 ? 2 * x * x : 1 - pow(-2 * x + 2, 2) / 2);
        if (a >= 1 && !fait) { fait = true; changer(); }
        g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = "round"; g.lineCap = "round";
        const de = L * e(b), a2 = L * e(max(0, a)); g.setLineDash([a2 - de, L * 2]); g.lineDashOffset = -de;
        if (a2 - de > 1) for (const [c, l, o] of [["rgba(51,33,26,.16)", 1.97, 0], [couleur, 1.85, 0], ["rgba(255,253,246,.4)", 0.05, -0.36], ["rgba(51,33,26,.16)", 0.06, -0.08], ["rgba(51,33,26,.16)", 0.06, 0.3]]) { g.save(); g.translate(0, o * rang); g.strokeStyle = c; g.lineWidth = rang * l; g.stroke(trace); g.restore(); }
        if (b < 1) requestAnimationFrame(image); else { toile.hidden = true; toile.style.pointerEvents = "none"; }
      };
      requestAnimationFrame(image);
      setTimeout(() => { if (jeton === encours && !fait) { fait = true; changer(); toile.hidden = true; } }, 2500); // onglet en arrière-plan
    };
  })();

  const debut = performance.now(), temps = () => (performance.now() - debut) / 1000;
  function boucle() {
    // Avec « animations réduites », seuls le micro, la réécoute et la respiration bougent.
    const utile = document.querySelector(".piece.ici")?.dataset.vivant !== undefined || document.querySelector(".piece.ici canvas")?.actif;
    if (!calme.matches || utile) dessiner(temps(), false);
    recit.avancer();
    requestAnimationFrame(boucle);
  }
  const arriver = () => { document.querySelectorAll(".piece.ici canvas").forEach((c) => { c.entree = null; if (c.dataset.dessin === "cocon") c.actif = true; }); etat.debut = null; };
  const rafraichir = () => { if (calme.matches) etat.calme = etat.humeur; dessiner(calme.matches ? 3 : temps(), true); };
  addEventListener("resize", () => { rafraichir(); recit.tracer(); });
  document.querySelector("#accueil .fil").parentElement.addEventListener("pointermove", (e) => { const b = document.querySelector("#accueil .fil").getBoundingClientRect(); etat.souris = { x: e.clientX - b.left, y: e.clientY - b.top }; });

  return { etat, rafraichir, arriver, passage, recit,  demarrer: () => { rafraichir(); boucle(); }, dessiner };
})();
