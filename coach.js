/* Les conseils, les petits pas et tout ce que dit le coach. */

const CONSEILS = [
  {
    titre: "L’éloquence",
    idee: "L’éloquence, ce n’est pas parler compliqué. C’est donner envie d’écouter.",
    points: [
      ["Garde une seule idée", "Résume ton message en une phrase avant de parler. Si tu bloques, c’est qu’il est encore flou."],
      ["Entre directement", "Commence par une question, une image ou un souvenir. Pas par une excuse."],
      ["Choisis des mots simples", "Un mot juste touche plus qu’un mot savant."],
      ["Ose le silence", "Après une phrase importante, compte deux secondes. Elle a le temps d’arriver."],
      ["Prépare ta dernière phrase", "Dis-la, puis arrête-toi. On retient souvent la fin."]
    ],
    essai: "Raconte ta journée en trois phrases : le début, le moment fort, la fin."
  },
  {
    titre: "Apprendre à parler",
    idee: "Ta voix est un instrument. Elle se chauffe, se pose et se règle.",
    points: [
      ["Pose ton corps", "Deux pieds au sol, épaules basses, mâchoire détendue."],
      ["Pars du ventre", "Laisse-le se gonfler quand tu inspires. Ta voix aura un appui."],
      ["Articule", "Ouvre la bouche un peu plus que d’habitude, et va au bout des mots."],
      ["Ralentis", "Ce qui te paraît lent est souvent confortable pour les autres."],
      ["Fais varier", "Plus bas pour un secret, plus lent pour une idée forte. Une voix qui bouge reste vivante."]
    ],
    essai: "Dis « je suis là » trois fois : tout bas, normalement, puis à quelqu’un au fond de la pièce."
  },
  {
    titre: "Apprendre à lire",
    idee: "Lire et réciter, ce n’est pas la même chose. On rencontre d’abord les mots, on les dit ensuite.",
    points: [
      ["D’abord avec les yeux", "Lis tout le texte en silence, sans penser à ta voix."],
      ["Cherche le sens", "Qui parle ? À qui ? Pourquoi ? On dit bien ce qu’on a compris."],
      ["Apprivoise les mots difficiles", "Dis-les seuls, lentement, avant de les remettre dans la phrase."],
      ["Marque tes respirations", "Un petit arc là où l’idée change, pas au milieu."],
      ["Lis, lève la tête, dis", "Prends quelques mots avec les yeux, relève la tête, puis dis-les à quelqu’un."]
    ],
    essai: "Prends une carte. Lis-la deux fois en silence. À la troisième seulement, donne-lui ta voix."
  },
  {
    titre: "Faire abstraction du public",
    idee: "Le public ne disparaît pas. C’est ton attention qui change de place.",
    points: [
      ["Pense au message", "Remplace « comment on me trouve ? » par « qu’est-ce que je veux leur donner ? »."],
      ["Installe ta bulle", "Sens tes pieds, tes mains, ton souffle. Tu es chez toi dans ce petit espace."],
      ["Choisis un point d’appui", "Un visage doux, ou un point juste au-dessus des têtes."],
      ["Connais ton début", "Les premières secondes sont souvent les plus dures. Apprends ta première phrase par cœur."],
      ["Avance par paliers", "D’abord sans personne, puis devant un proche, puis devant trois."]
    ],
    essai: "Mets un bruit de fond, une radio ou une vidéo, et lis une carte sans t’arrêter."
  }
];

const BLOCAGES = [
  { titre: "Ma voix tremble", reponse: "Ta voix tremble souvent quand ton souffle est court.", suite: "C’est ton corps qui se prépare, pas un signe de faiblesse. Redonne-lui de l’air :", etapes: ["Pose tes deux pieds bien à plat.", "Souffle tout l’air, lentement, comme sur une bougie.", "Laisse l’air revenir seul, puis commence par une phrase courte."], lien: ["#respirer", "Respirer avec le fil"] },
  { titre: "Je parle trop vite", reponse: "Tu parles vite parce que tu veux que ça finisse.", suite: "Bonne nouvelle : le public, lui, n’est pas pressé.", etapes: ["Finis ta phrase, ferme la bouche, compte un.", "Articule la dernière syllabe de chaque phrase.", "Lis une carte en respirant à chaque arc."] },
  { titre: "J’ai un trou de mémoire", reponse: "Un trou de mémoire paraît plus long pour toi que pour eux.", suite: "Tu as le droit de t’arrêter :", etapes: ["Respire et regarde un point calme.", "Redis ta dernière idée avec d’autres mots.", "La prochaine fois, prépare trois mots-clés plutôt qu’un texte entier."] },
  { titre: "Je ne sais pas quoi faire de mes mains", reponse: "Tes mains cherchent un endroit où se poser.", suite: "Donne-leur un point de départ :", etapes: ["Pose-les l’une dans l’autre, à hauteur du ventre.", "Ouvre-les quand tu donnes une idée.", "Reviens au point de départ, sans te presser."] },
  { titre: "Je dis « euh » tout le temps", reponse: "« Euh » remplit un silence que tu as le droit de garder.", suite: "On ne le supprime pas, on le remplace :", etapes: ["Repère le moment où il arrive en te réécoutant.", "À cet endroit, ferme la bouche et inspire.", "Recommence la même carte, plus lentement."] },
  { titre: "J’ai peur du regard des autres", reponse: "La plupart des regards sont curieux, pas sévères.", suite: "Commence petit :", etapes: ["Choisis un visage bienveillant.", "Dis-lui une phrase entière, comme à un proche.", "Passe à une autre personne pour la phrase suivante."] },
  { titre: "On ne m’entend pas", reponse: "Parler plus fort commence par envoyer sa voix plus loin.", suite: "Pense à la distance, pas au volume :", etapes: ["Redresse-toi et relâche les épaules.", "Choisis un objet au fond de la pièce.", "Parle-lui, sans crier, jusqu’à la fin de la phrase."] }
];

/* --- Les petits pas : trente étapes, de « seul dans sa chambre » à « devant les autres » --- */
const PETITS_PAS = [
  ["Dis ton prénom, tout bas", "Personne n’écoute. Dis-le trois fois, comme si tu le découvrais. C’est par là qu’une voix commence."],
  ["Dis bonjour à ta pièce", "À voix haute, à la table, à la fenêtre. C’est un peu ridicule, et c’est très bien : tu viens de parler sans rien craindre."],
  ["Respire une minute", "Avant les mots, il y a l’air. Laisse le fil s’ouvrir et se refermer.", "#respirer", "Respirer"],
  ["Murmure une carte", "Une seule. Si ta voix se casse, tu continues. Personne ne tient les comptes.", "#cartes/0", "Choisir une carte"],
  ["Enregistre-toi sans réécouter", "Oui, sans réécouter. Aujourd’hui, le but est seulement d’appuyer sur le bouton.", "#cartes/0", "M’enregistrer"],
  ["Réécoute-toi, une fois", "Ta voix te semble étrange ? C’est normal : d’habitude, tu l’entends de l’intérieur. Les autres, eux, la connaissent déjà.", "#monfil", "Écouter ma voix"],
  ["Lis le mot du jour debout", "Deux pieds au sol. Tu vas sentir la différence.", "#mot", "Voir le mot du jour"],
  ["Lis une histoire avec les yeux", "En silence d’abord. On rencontre les mots avant de les dire.", "#histoires", "Choisir une histoire"],
  ["Relis-la à voix haute", "La même. Tu la connais maintenant, elle te portera.", "#histoires", "Reprendre l’histoire"],
  ["Lis trois virelangues", "Rater fait partie de l’exercice. Si tu ris, c’est réussi.", "#cartes/1/7", "Ouvrir les virelangues"],
  ["Raconte ta journée à voix haute", "Trois phrases : le début, le moment fort, la fin. À toi, ou à ton miroir.", "#atoi/0", "Parler au micro"],
  ["Parle à quelqu’un au fond de la pièce", "Choisis un objet loin de toi, et parle-lui sans crier. Ta voix sait aller plus loin que tu ne crois."],
  ["Passe à une carte à parler", "Tu as assez murmuré pour essayer un peu plus fort.", "#cartes/1", "Choisir une carte"],
  ["Laisse un vrai silence", "Une carte, et une vraie pause à chaque arc. Le silence n’est pas un trou, c’est un appui.", "#cartes/1", "Choisir une carte"],
  ["Écoute le chemin", "Ta première voix, puis la dernière. Prends le temps. C’est toi qui as fait ça.", "#monfil", "Voir mon fil"],
  ["Dis bonjour à un inconnu", "Un voisin, une caissière, un chauffeur. Un mot suffit. Tu n’as pas à réussir la suite."],
  ["Demande un renseignement", "L’heure, une rue, un rayon. Tu as le droit de demander, et les gens aiment aider."],
  ["Apprends ta première phrase", "Celle que tu diras la prochaine fois que tu devras te présenter.", "#cartes/1/0", "S’entraîner à se présenter"],
  ["Lis devant quelqu’un qui t’aime", "Un ami, un parent, un chat. Préviens juste : j’ai besoin d’une oreille, pas d’un avis."],
  ["Passe un appel que tu repousses", "Entraîne-toi avec une carte, puis appelle. Le plus dur, c’est la sonnerie.", "#cartes/1/3", "S’entraîner d’abord"],
  ["Dis non, une fois", "À une petite chose. Sans excuse, sans roman. Tu verras, le monde tient.", "#cartes/0/4", "S’entraîner à dire non"],
  ["Donne ton avis", "Sur un film, un plat, une idée. Commence par « moi, je pense que ».", "#atoi/2", "S’entraîner d’abord"],
  ["Essaie une carte à convaincre", "Tu as quelque chose à défendre. Ta voix peut porter ça.", "#cartes/2", "Choisir une carte"],
  ["Finis ta phrase", "Si on te coupe aujourd’hui, dis calmement : je termine, et je t’écoute."],
  ["Pose une question devant plusieurs personnes", "En classe, en réunion, à table. Une seule. Il en faut toujours une première."],
  ["Raconte une histoire à quelqu’un", "Une des nôtres, ou la tienne. Avec tes mots, pas par cœur.", "#histoires", "Choisir une histoire"],
  ["Prends la parole en premier", "Une fois. Celui qui commence n’est comparé à personne."],
  ["Parle deux minutes de ce que tu aimes", "Enregistre-toi, ou fais-le devant quelqu’un. Quand on aime, on oublie qu’on nous regarde.", "#atoi/4", "Parler au micro"],
  ["Remercie quelqu’un, pour de vrai", "Dis-lui ce qu’il a changé. En le regardant. Ta voix va trembler, et ce sera beau."],
  ["Donne la parole à quelqu’un", "Repère celui qui se tait, et demande-lui ce qu’il en pense. Tu sais, mieux que personne, ce que ça vaut."]
].map(([titre, mot, lien, bouton]) => ({ titre, mot, lien, bouton }));

/* --- Ce que dit le coach --- */
const HUMEURS = [
  { nom: "La boule au ventre", calme: 0, reponse: "Merci de le dire. On va y aller tout doucement. Rien n’est obligatoire ici.", conseil: "Avec la boule au ventre, commence par respirer.", lien: "#respirer" },
  { nom: "Un peu de trac", calme: 0.5, reponse: "Le trac, c’est la preuve que ça compte pour toi. On va s’en servir.", conseil: "Avec un peu de trac, murmure une carte.", lien: "#cartes/0" },
  { nom: "L’envie de parler", calme: 1, reponse: "Alors ne la laisse pas passer. Ta voix t’attend.", conseil: "Tu as envie de parler ? Prends une carte à convaincre.", lien: "#cartes/2" }
];

// Une phrase différente chaque jour, sur la page « Explorer »
const ENCOURAGEMENTS = [
  "Tu n’as pas à être à l’aise. Tu as juste à être là.",
  "On t’a peut-être appris à te taire. Ici, on fait l’inverse.",
  "Cinq minutes aujourd’hui valent mieux qu’une heure un jour.",
  "Ta voix n’a pas besoin d’être forte pour être importante.",
  "Si tu trembles, c’est que tu es en train d’oser.",
  "Personne ne t’écoute ici. Profite, et trompe-toi.",
  "Tu en vaux la peine. Même les jours où tu n’y crois pas.",
  "Compare-toi à ta première voix, jamais à celle des autres.",
  "Revenir après une pause, c’est déjà du courage.",
  "Ce que tu as à dire n’existe dans aucune autre bouche."
];

// Pourquoi cette page existe : [ce que tu fais ici, pourquoi ça aide]
const POURQUOI = {
  roles: ["Choisis un métier, puis une histoire. Une ligne descend le long du texte, au tempo de ce métier. Tu lis comme tu parles, par phrases, et elle te garde dans le rythme. Tu peux ralentir, accélérer, ou jouer sans micro.", "Quand on joue quelqu’un d’autre, on ose plus. Et à force de prêter ta voix à un avocat ou à un conteur, tu découvres qu’elle savait déjà faire tout ça."],
  parcours: ["Trente étapes minuscules, dans l’ordre. Tu en fais une, tu la coches, et tu reviens quand tu veux.", "La peur de parler diminue quand on s’en approche par petites marches, pas quand on saute dans le vide. Au début, tu es sans public. À la fin, tu donnes la parole aux autres."],
  mot: ["Chaque jour, le site te donne un nouveau mot. Lis ce qu’il veut dire, puis dis la phrase à voix haute.", "On finit par croire les phrases qu’on se répète. Autant en choisir qui te font du bien. Et un seul mot, c’est assez petit pour tenir toute l’année."],
  atoi: ["Une question, et tes mots à toi. Il n’y a rien à lire, rien à réciter. Si tu bloques, sers-toi du début de phrase.", "Lire tout haut réveille la voix. Mais dans la vie, personne ne te donne le texte. Ici, tu t’habitues à chercher tes mots, et à les trouver."],
  cartes: ["Choisis un moment de la vie et un niveau de voix. Lis la carte à voix haute. Quand tu vois un petit arc, respire.", "Un entretien, un appel, un non à dire : quand ta bouche a déjà prononcé les mots, le jour venu, ils sortent plus facilement."],
  histoires: ["Lis une histoire à voix haute. Touche les mots soulignés pour découvrir leur sens, et garde ceux qui te plaisent.", "Bien parler, c’est trouver le mot juste au bon moment. Plus tu lis, plus tu as de mots à portée de voix. Et lire tout haut entraîne ton souffle, ton rythme et ton articulation."],
  conseils: ["Quatre leçons courtes, avec chaque fois un exercice à essayer tout de suite.", "Parler en public n’est pas un don réservé à quelques-uns. Ce sont des gestes simples, et personne ne te les a peut-être jamais montrés."],
  monfil: ["Ici sont rangés tes enregistrements et tes mots gardés. À chaque enregistrement, ta pelote prend des tours.", "Les progrès sont si petits qu’on ne les sent pas. En écoutant ta première voix puis la dernière, tu les entends. Et en notant ta peur, tu la vois bouger."]
};
