/*
 * Les cartes à lire à voix haute.
 * Pour chaque situation : cinq cartes à murmurer, cinq à parler, cinq à convaincre.
 * Une ligne = une carte. Le signe | marque une respiration.
 */
const NIVEAUX = [
  { nom: "Murmurer", aide: "Des phrases courtes, pour toi, tout bas." },
  { nom: "Parler", aide: "Ta voix de tous les jours, posée et claire." },
  { nom: "Convaincre", aide: "Une idée à défendre, avec des appuis." }
];

const CARTES_BRUTES = {
"Se présenter": [
`Voici mon prénom. | Je le dis sans me presser.
Bonjour. | C’est moi. | Et c’est bien suffisant.
Je n’ai pas à tout raconter. | Je commence par une phrase.
On me regarde. | Je respire. | Je souris.
J’ai le droit | de prendre une seconde | avant de répondre.`,
`Bonjour, | moi c’est Alex. | J’aime les gens, le café, | et les longues discussions.
Je viens d’arriver ici, | et je ne connais encore personne. | Alors je commence par vous. | Comment vous appelez-vous ?
Je ne suis pas très à l’aise avec les présentations. | Alors je vais faire simple : | je m’appelle Sam, | et je suis là pour apprendre.
J’habite le quartier depuis trois ans, | et je crois qu’on s’est déjà croisés. | On ne s’est jamais dit bonjour. | C’est chose faite.
Dans la vie, je répare des choses. | Des vélos, surtout. | Parfois des disputes, | quand on me laisse le temps.`,
`On me décrit souvent comme quelqu’un de calme. | Mais quand une idée me tient à cœur, | on m’entend.
Mon parcours n’est pas une ligne droite. | Il y a eu des détours, | des erreurs, | des recommencements. | C’est justement ce qui me rend utile ici.
Vous ne me connaissez pas encore. | Dans trois mois, | j’aimerais que vous disiez : | heureusement qu’on lui a ouvert la porte.
Je ne vais pas vous réciter mes qualités. | Je vais vous raconter une journée, | une seule, | et vous comprendrez comment je travaille.
On m’a longtemps dit de parler moins. | J’ai fini par comprendre | que certains avaient simplement peur | de ce que j’avais à dire.`],
"Un entretien": [
`Je suis là. | J’ai ma place ici.
Mes mains sont froides, | et ma voix est prête.
Je connais mon parcours. | C’est le mien.
Une question à la fois. | Une réponse à la fois.
S’ils veulent me rencontrer, | c’est que quelque chose leur a plu.`,
`Bonjour, | je vous remercie de me recevoir. | J’ai beaucoup appris ces dernières années, | et j’ai envie de vous le raconter.
Ce qui me plaît dans ce poste, | c’est le travail en équipe. | J’aime quand chacun apporte sa pièce, | et que l’ensemble tient debout.
Je ne connais pas encore cet outil. | En revanche, | j’ai appris les trois précédents en quelques semaines, | et je sais comment m’y prendre.
C’est une bonne question. | Je vais prendre deux secondes pour y répondre. | Voilà ce que j’ai fait dans une situation proche.
Avant de terminer, | j’aimerais vous poser une question. | À quoi ressemblerait une première semaine réussie, | selon vous ?`,
`Vous cherchez une personne fiable. | Je le suis, | et je vais vous le montrer avec un exemple précis.
Je n’ai pas toutes les cases de votre annonce. | J’en ai une qui n’y figure pas : | quand je ne sais pas, | je le dis, | et je trouve.
J’ai travaillé pendant mes études. | Cela m’a appris à arriver à l’heure, | à garder mon calme, | et à finir ce que je commence.
Vous me demandez mon point faible. | J’ai longtemps eu peur de prendre la parole. | Vous voyez, | j’y travaille en ce moment même.
Ce salaire est important pour moi, | et je vais vous expliquer pourquoi il est juste. | Voici ce que je vais vous apporter.`],
"Un exposé": [
`Je connais mon sujet. | Je prends mon temps.
Ils ne sont pas contre moi. | Ils attendent de comprendre.
Ma première phrase est prête. | Le reste suivra.
Je pose mes feuilles. | Je pose mes pieds. | Je commence.
Si j’oublie, | je respire, | et ça revient.`,
`Aujourd’hui, | je vais vous parler d’un sujet qui me touche. | On avancera en trois étapes, | et vous pourrez poser vos questions à la fin.
Avant de commencer, | imaginez une rue sans aucun bruit. | Pas une voiture, | pas une voix. | C’est de là que part mon histoire.
Regardez cette image quelques secondes. | Je ne vais rien dire. | Maintenant, | dites-moi ce que vous avez vu en premier.
Je résume. | Un, le problème est ancien. | Deux, la solution existe. | Trois, | il ne manque que nous.
Je n’ai pas la réponse à votre question. | Je préfère vous le dire | plutôt que d’inventer. | Je la chercherai, et je reviendrai vers vous.`,
`Si vous ne deviez garder qu’une idée ce soir, | gardez celle-ci : | rien ne change tant que personne ne parle.
On vous a sans doute dit que c’était compliqué. | Laissez-moi trois minutes, | et je vous montre que c’est surtout mal expliqué.
Un chiffre, pour commencer. | Un seul. | Zéro. | C’est le nombre de fois où l’on nous a demandé notre avis.
Certains penseront que ce n’est pas le moment. | Je leur demande une chose : | si ce n’est pas maintenant, | alors quand ?
J’ai commencé avec une question. | Je termine avec la même. | La différence, | c’est que maintenant, | nous sommes plusieurs à la poser.`],
"Un appel téléphonique": [
`J’appelle. | Je respire. | Tout va bien.
Ça sonne. | J’ai ma phrase devant moi.
Au pire, | on me dira non. | Et je raccrocherai.
La personne au bout du fil | est une personne, | comme moi.
Je souris avant de parler. | Ça s’entend.`,
`Bonjour, | je vous appelle au sujet de mon dossier. | Est-ce que vous avez deux minutes à m’accorder ?
Bonjour, | j’aimerais prendre un rendez-vous cette semaine. | Je suis disponible le mardi matin, | ou le jeudi après seize heures.
Excusez-moi, | je n’ai pas bien entendu. | Est-ce que vous pourriez répéter, | un peu plus lentement ?
Bonjour, | je vous laisse ce message pour confirmer notre rendez-vous de demain. | Mon numéro est affiché. | Bonne journée, et à demain.
D’accord, | je note. | Donc, si j’ai bien compris, | je vous envoie le document aujourd’hui, | et vous me rappelez vendredi.`,
`J’entends votre réponse. | Pourtant, ma demande est simple, | et je sais qu’on peut trouver une solution ensemble.
C’est la troisième fois que j’explique ma situation. | Je ne vous en veux pas. | Mais aujourd’hui, | j’ai besoin d’une réponse.
Je comprends que ce ne soit pas votre service. | Dans ce cas, | passez-moi la bonne personne, | je patiente.
Vous me dites que c’est impossible. | Est-ce que c’est interdit, | ou est-ce que c’est inhabituel ? | Parce que ce n’est pas la même chose.
Avant de raccrocher, | j’aimerais noter votre nom et la date. | Comme ça, | la prochaine personne n’aura pas à tout reprendre.`],
"Dire non": [
`Non. | C’est une phrase entière.
Je peux décevoir quelqu’un | et rester une bonne personne.
Je ne dois pas répondre tout de suite. | Je vais réfléchir.
Mon temps est à moi. | Je le donne quand je veux.
Je dis non à une demande, | pas à la personne.`,
`Merci d’avoir pensé à moi. | Cette fois, | je vais dire non.
J’aimerais t’aider, | mais je n’ai pas la place en ce moment. | Je préfère te le dire maintenant | plutôt que de te décevoir plus tard.
Je ne prête pas ma voiture. | Ce n’est pas contre toi, | c’est une règle que je me suis donnée.
Ce soir, je reste à la maison. | J’ai besoin de calme. | Raconte-moi demain, | ça me fera plaisir.
Je ne suis pas à l’aise avec cette blague. | Je sais que tu ne pensais pas à mal. | Mais je préfère te le dire.`,
`Je comprends que ce soit urgent pour vous. | Ma réponse reste non, | et je préfère vous le dire clairement.
Tu me demandes pourquoi. | Je pourrais trouver dix excuses. | La vérité, | c’est que je n’en ai pas envie, | et que ça suffit.
Si j’accepte ce dossier, | je ferai mal les deux autres. | Dites-moi lequel est prioritaire, | et je m’y mets tout de suite.
On a toujours fait comme ça, je sais. | Justement. | Cela fait longtemps que ça me pèse, | et aujourd’hui je m’arrête là.
Insister ne changera pas ma réponse. | En revanche, | si vous voulez qu’on cherche une autre solution, | je suis là.`],
"Donner son avis": [
`Je pense quelque chose. | Et j’ai le droit de le dire.
Mon idée n’est pas parfaite. | Elle est utile quand même.
Je n’attends pas | qu’on me donne la parole. | Je la prends doucement.
Je peux changer d’avis. | Je peux aussi le garder.
On peut ne pas être d’accord | et s’aimer beaucoup.`,
`Je vois les choses un peu autrement. | Est-ce que je peux vous expliquer comment ?
Je suis d’accord avec le début. | Sur la fin, | j’ai un doute. | Je vous dis lequel ?
Attends, je n’ai pas terminé. | Je finis ma phrase, | et ensuite je t’écoute.
J’ai changé d’avis depuis la semaine dernière. | J’ai lu, j’ai écouté, | et je me suis rendu compte que je posais la mauvaise question.
On n’a pas encore entendu tout le monde. | Avant de décider, | j’aimerais savoir ce qu’en pense Inès.`,
`Tout le monde semble d’accord. | C’est précisément pour ça que je lève la main. | Il y a un risque dont personne ne parle.
Vous avez dit que c’était trop cher. | Parlons de ce que ça coûte de ne rien faire. | Chaque mois, | nous payons déjà cette erreur.
Je ne vous demande pas de me croire. | Je vous demande d’essayer pendant une semaine. | Une seule. | Et on en reparle avec des faits.
Je suis peut-être la personne la plus jeune de cette pièce. | C’est aussi celle qui vivra le plus longtemps | avec cette décision.
On me répond que ce n’est qu’un détail. | Mais pour celui qui reste dehors, | une marche n’est pas un détail. | C’est un mur.`],
"Un discours de fête": [
`Merci d’être là. | Ça me touche.
Ce sont des gens qui m’aiment. | Je peux trembler.
Deux phrases suffisent. | Deux phrases vraies.
Je regarde un visage. | Puis un autre.
Je lève mon verre. | Je lève les yeux. | Je parle.`,
`Je ne fais pas souvent de discours. | Mais ce soir, | j’avais envie de vous dire merci.
On se connaît depuis longtemps, tous les deux. | On a ri, on s’est fâchés, | on s’est retrouvés. | Et ce soir, | je lève mon verre à la suite.
Quand on m’a demandé de dire un mot, | j’ai d’abord dit non. | Puis j’ai pensé à vous, | et j’ai cherché mes chaussures.
Il manque quelqu’un à cette table. | On y pense tous. | Alors avant de trinquer, | je voulais juste dire son prénom avec vous.
À vous deux. | À vos fous rires, | à vos listes de courses, | et à tout ce que vous allez construire entre les deux.`,
`Regardez autour de cette table. | Chacun de vous a compté, | et ce soir, je veux que vous le sachiez.
On dit que la famille, c’est le sang. | Moi, je crois que c’est le nombre de fois | où quelqu’un vous garde une assiette au chaud.
Il y a dix ans, | personne n’aurait parié sur nous. | Ce soir, | j’aimerais remercier tous ceux qui n’ont pas parié. | Vous nous avez beaucoup motivés.
Je pourrais vous raconter ses réussites. | Je préfère vous raconter le jour où tout avait raté, | et où il a fait des crêpes pour tout le monde.
Dans vingt ans, on aura oublié le menu. | On aura oublié la musique. | Mais on se souviendra d’une chose : | ce soir-là, | on était ensemble.`],
"S’échauffer la bouche": [
`Un, | deux, | trois. | J’ouvre la bouche comme pour bâiller.
Mmm. | Mmm. | Ma voix se réveille.
Ba, | be, | bi, | bo, | bu. | Tout doucement.
Je détends ma mâchoire. | Je détends ma langue. | Je détends mon front.
Pa ta ka. | Pa ta ka. | Sans me presser.`,
`Les chaussettes de l’archiduchesse | sont-elles sèches ? | Archi-sèches.
Trois tortues trottaient | sur un trottoir très étroit.
Un chasseur sachant chasser | doit savoir chasser | sans son chien.
Six saucissons secs | sèchent sous six ciels sans soleil.
Papi Paul pèle pour Pauline | plusieurs petites poires pas pressées.`,
`Si six scies scient six cyprès, | six cent six scies | scient six cent six cyprès.
Je veux et j’exige | d’exquises excuses. | Et je les veux | exprès, express, expliquées.
Quatre gros crabes gris | grattent quatre cruches creuses. | Quatre cruches craquent, | les crabes ricanent.
Dites-le lentement. | Dites-le distinctement. | Dites-le tellement tranquillement | que tout le monde tend l’oreille.
Un brave bruit bref | brisa la brume brune. | Bruno, bredouille, | brandit sa brosse | et brailla : bravo.`]
};

// CARTES["Un entretien"][1] = la liste des cartes à « parler » pour un entretien
const CARTES = Object.fromEntries(Object.entries(CARTES_BRUTES).map(([lieu, niveaux]) => [lieu, niveaux.map((n) => n.split("\n"))]));
const NB_CARTES = Object.values(CARTES).flat(2).length;
