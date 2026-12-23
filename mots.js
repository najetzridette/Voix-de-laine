/*
 * Un mot pour chaque date de l’année, du 1er janvier au 31 décembre (29 février compris).
 * Une ligne = un jour : Mot | ce qu’il veut dire | la phrase à dire à voix haute
 * Le site choisit la ligne tout seul, d’après la date du jour.
 */
const MOTS_PAR_MOIS = [
/* Janvier : commencer */
`Commencer|Faire le premier geste, même tout petit.|Je commence aujourd’hui, et c’est déjà beaucoup.
Élan|Le petit mouvement qui précède tout le reste.|Je n’attends pas le moment parfait, j’y vais.
Souffle|L’air qui porte chaque mot. Quand il est calme, la voix suit.|Je prends le temps de respirer avant de parler.
Place|L’espace qui te revient. On ne te le prête pas, il est à toi.|J’ai ma place ici, et je la prends.
Prénom|Le premier mot qu’on t’a offert.|Je dis mon prénom sans me presser.
Page|Elle peut être tournée, ou relue autrement.|J’ai le droit d’écrire une nouvelle page.
Patience|Faire confiance au temps, et à soi.|Je progresse, même les jours où ça ne se voit pas.
Intention|Savoir pourquoi on parle avant de choisir comment.|Je sais ce que j’ai envie de dire.
Étincelle|Une toute petite lumière qui suffit à allumer le reste.|Une seule idée me suffit pour démarrer.
Chuchoter|Parler si bas que seule la confiance peut entendre.|Même tout bas, ma voix existe.
Racines|Ce qui te tient debout : tes proches, ton histoire, tes langues.|Je viens de quelque part, et ma voix le raconte.
Seuil|L’endroit exact où l’on hésite, juste avant d’entrer.|Je peux avoir peur et passer la porte.
Clarté|Dire une chose à la fois, simplement.|Une idée claire me suffit.
Appui|Ce sur quoi tu peux compter quand ça tremble.|Mes deux pieds sont au sol, je tiens.
Essai|Une tentative sans obligation de réussir.|J’essaie, et je verrai bien.
Regard|Une façon de tenir la main de quelqu’un à distance.|Je lève les yeux quand je parle.
Lenteur|Une politesse qu’on se fait à soi-même.|Je ralentis, et mes mots respirent.
Refuge|Un endroit où l’on peut baisser la garde.|J’ai le droit de me mettre à l’abri, puis de revenir.
Courage|Il se construit par petits gestes, bien avant les grands.|Aujourd’hui, je fais une chose qui m’impressionne.
Écharpe|Un peu de chaleur nouée autour de la gorge.|Je prends soin de ma voix.
Audible|Assez fort pour qu’on t’entende, sans avoir à crier.|On m’entend quand je parle.
Habitude|Un petit geste répété qui finit par nous porter.|Cinq minutes par jour, c’est à ma portée.
Silence|Pas un vide, mais un appui pour ce qui vient.|Je laisse un silence, et je ne m’excuse pas.
Flocon|Unique, léger, et pourtant il change le paysage.|Ma petite voix compte dans la pièce.
Permission|Celle que tu attends des autres et que tu peux te donner.|Je me donne la permission de parler.
Imparfait|Vivant, humain, vrai.|Je peux me tromper de mot et continuer.
Boussole|Elle ne dit pas où aller vite, mais où aller juste.|Je sais ce qui est important pour moi.
Tiédeur|La douceur juste avant la chaleur.|Je m’échauffe, je n’ai pas à être au maximum.
Témoin|Quelqu’un qui a vu, et qui peut raconter.|Ce que j’ai vécu mérite d’être raconté.
Persévérer|Recommencer, avec un peu plus d’expérience qu’hier.|Je recommence, et ce n’est pas un échec.
Pas|La plus petite unité du chemin.|Un pas après l’autre, j’avance.`,
/* Février : la douceur */
`Douceur|Une force qui n’a pas besoin de crier.|Je peux parler doucement, et on me prend au sérieux.
Tendresse|Regarder quelqu’un avec les mains ouvertes.|Je me parle comme à quelqu’un que j’aime.
Confidence|Un secret qu’on dépose au bon endroit.|Je choisis à qui je confie mes mots.
Bougie|Une lumière qui tremble et qui éclaire quand même.|Je peux trembler et éclairer.
Accueil|Recevoir ce qui vient, même le trac.|Bonjour le trac, installe-toi, je parle quand même.
Câlin|Un mot sans aucune syllabe.|J’ai le droit de demander du réconfort.
Pudeur|Garder une part de soi au chaud.|Je dis ce que je veux, et je garde le reste.
Cadeau|Ce qu’on donne sans attendre le même en retour.|Un mot gentil ne coûte rien, je l’offre.
Apprivoiser|Créer un lien, un jour après l’autre.|J’apprivoise ma peur, sans la brusquer.
Velours|Une matière douce, comme une voix posée.|Ma voix peut être douce et solide.
Aveu|Une vérité qui respire enfin.|J’ose dire que je ne sais pas.
Merci|Deux syllabes qui changent une journée.|Merci, ça compte pour moi.
Attention|Le plus beau cadeau qu’on puisse faire à quelqu’un.|J’écoute vraiment avant de répondre.
Aimer|Un verbe qui se conjugue surtout au présent.|J’ose dire aux gens que je les aime.
Indulgence|Laisser une marge à l’erreur, la sienne aussi.|J’ai fait de mon mieux aujourd’hui.
Sourire|On l’entend même au téléphone.|Je souris, et ma voix change.
Fragile|Précieux, donc à manier avec soin.|Ma sensibilité n’est pas un défaut.
Complicité|Se comprendre avant la fin de la phrase.|Je me sens bien avec les gens qui m’écoutent.
Bienveillance|Vouloir du bien, et le montrer.|Je mérite la même gentillesse que les autres.
Cocon|Un lieu fermé où quelque chose s’ouvre.|Je me transforme à mon rythme.
Chaleur|Ce qui passe dans une voix quand on pense ce qu’on dit.|Je parle avec le cœur.
Lien|Un fil invisible entre deux personnes.|Mes mots me relient aux autres.
Offrir|Donner sans vérifier ce qui revient.|J’offre mon idée, on en fera ce qu’on veut.
Pardon|Un mot lourd à porter, léger une fois dit.|Je sais m’excuser quand c’est juste.
Sincère|Sans vernis, sans costume.|Je dis les choses comme je les pense.
Nid|Fait de petits riens assemblés avec patience.|Je construis ma confiance brin par brin.
Berceuse|La preuve qu’une voix peut calmer le monde.|Ma voix peut apaiser quelqu’un.
Réconfort|Une chaleur qu’on n’attendait plus.|Je sais trouver les mots qui font du bien.
Bissextile|Un jour en plus, offert tous les quatre ans.|Aujourd’hui est un cadeau, j’en fais quelque chose.`,
/* Mars : s’ouvrir */
`Bourgeon|Tout y est déjà, il ne manque que le temps.|Ce que je deviens est déjà en moi.
Éclore|S’ouvrir quand c’est le moment, pas quand on nous presse.|Je m’ouvre à mon rythme.
Fenêtre|Une ouverture qui ne demande pas de sortir.|Je laisse entrer un peu de nouveauté.
Voix|La tienne ne ressemble à aucune autre.|Ma voix mérite d’être entendue.
Frémir|Trembler un peu parce que quelque chose compte.|Je tremble parce que c’est important.
Curiosité|S’intéresser aux autres fait oublier qu’on nous regarde.|Je pose une question, et j’écoute la réponse.
Hardiesse|Une audace qui a mis ses chaussures.|Je m’avance d’un pas.
Droit|Ce qui t’appartient sans que tu aies à le mériter.|J’ai le droit d’avoir un avis.
Dégel|Quand ce qui était figé recommence à couler.|Mes mots reviennent, doucement.
Sève|L’énergie qu’on ne voit pas et qui fait tout tenir.|J’ai plus de force que je ne le montre.
Semer|Faire confiance à ce qu’on ne voit pas encore.|Ce que je dis aujourd’hui poussera demain.
Hirondelle|Elle ne fait pas le printemps, mais elle l’annonce.|Une petite réussite en annonce d’autres.
Surprise|Ce qui arrive quand on arrête de tout prévoir.|Je peux me surprendre.
Équilibre|Il se rattrape sans arrêt, comme à vélo.|Je vacille, et je continue.
Giboulée|Une averse vive, qui passe vite.|Ce malaise va passer.
Fraîcheur|Dire les choses comme si c’était la première fois.|Mon regard neuf est une force.
Trèfle|La chance aime ceux qui se baissent pour la chercher.|Je tente ma chance.
Déployer|Ouvrir ce qui était plié.|Je redresse le dos et j’ouvre les épaules.
Naturel|Ce qui reste quand on arrête de jouer un rôle.|Je n’ai pas à imiter quelqu’un d’autre.
Printemps|La preuve que rien n’est gelé pour toujours.|Je recommence avec le jour.
Poème|Des mots qui se tiennent la main.|Je peux dire quelque chose de beau.
Source|Là où tout commence, sans bruit.|Je sais d’où me vient cette envie de parler.
Ventiler|Faire entrer de l’air dans ce qui étouffe.|J’expire ce qui me pèse.
Germe|Minuscule, têtu, plein d’avenir.|Mon idée a le droit d’être petite.
Éveil|Se rendre compte qu’on est là.|Je suis ici, maintenant.
Pont|Il ne supprime pas la rivière, il permet de passer.|Je vais vers l’autre avec une phrase simple.
Théâtre|Un lieu où l’on a le droit de parler fort.|Je peux jouer avec ma voix.
Balancier|D’un côté la peur, de l’autre l’envie.|Aujourd’hui, l’envie pèse un peu plus.
Sentier|Un chemin créé par ceux qui ont osé passer.|Je trace ma façon de parler.
Verdir|Reprendre des couleurs.|Je retrouve de l’énergie.
Horizon|Il recule, et c’est ce qui fait avancer.|Je regarde plus loin que ma peur.`,
/* Avril : jouer */
`Rire|Le chemin le plus court entre deux personnes.|Si je me trompe, je souris et je reprends.
Jeu|Un endroit où perdre n’est pas grave.|Je m’entraîne comme je jouerais.
Légèreté|Porter les choses autrement, pas les ignorer.|Je pose ce qui est trop lourd.
Averse|Bruyante, et pourtant elle nourrit.|Même un moment difficile m’apprend quelque chose.
Malice|Un clin d’œil caché dans une phrase.|Je peux être drôle, moi aussi.
Rebond|Ce que fait une balle, et ce que tu sais faire aussi.|On m’a dit non, je propose autre chose.
Fantaisie|Mettre une chaussette de couleur dans la grammaire.|J’ose une phrase qui me ressemble.
Papillon|Celui du ventre annonce qu’on tient à ce qui arrive.|Mes papillons savent que c’est important.
Spontané|Sorti avant que le doute n’ait fermé la porte.|Je réponds avec ma première idée.
Virelangue|Un exercice déguisé en bêtise.|Je m’amuse à articuler.
Improviser|Faire confiance à ce qu’on a déjà en soi.|Je n’ai pas tout prévu, et ça ira.
Étonner|Ouvrir une petite porte dans la tête de quelqu’un.|J’ai des choses étonnantes à dire.
Ricochet|Un mot lancé peut toucher plusieurs fois.|Mes mots vont plus loin que je ne crois.
Arc-en-ciel|Il faut de la pluie et du soleil en même temps.|Je peux avoir peur et envie à la fois.
Dégourdir|Réveiller doucement ce qui dormait.|Je bouge un peu avant de parler.
Clin d’œil|Une phrase entière en une demi-seconde.|Je partage un moment avec quelqu’un.
Mimique|Le visage parle aussi.|Mon visage accompagne mes mots.
Enfance|L’époque où l’on parlait sans se relire.|Je retrouve la voix que j’avais avant d’avoir peur.
Grimace|La gymnastique secrète des bons orateurs.|Je détends mon visage.
Bavardage|Parler pour le plaisir d’être ensemble.|Je peux parler de tout et de rien.
Mélodie|Ce que fait ta voix quand elle monte et descend.|Ma voix a sa propre musique.
Terre|Celle qui nous porte sans rien demander.|Je m’appuie sur ce qui est solide.
Histoire|Tout le monde en a une. Peu osent la raconter.|J’ai une histoire à raconter.
Étirement|Aller un peu plus loin, sans se faire mal.|Je sors un peu de mon confort.
Espiègle|Vif et taquin, sans méchanceté.|J’ai le droit de taquiner la vie.
Rebondir|Faire d’un accident une réplique.|Je perds mon mot, j’en trouve un autre.
Danse|Quand le corps comprend avant la tête.|Je laisse mes mains parler avec moi.
Refrain|Ce qu’on répète finit par rester.|Je redis mon idée principale.
Pétiller|Avoir des bulles dans la voix.|J’ai de l’énergie à partager.
Récré|Une pause qui remet tout en route.|Je fais une vraie pause.`,
/* Mai : se tenir debout */
`Muguet|Petit, discret, et tout le monde le remarque.|On peut me remarquer sans que je fasse de bruit.
Ancrage|Deux pieds au sol, et l’esprit qui se pose avec eux.|Je sens le sol sous mes pieds.
Dignité|Ce que personne ne peut te retirer.|Je lève la tête, sans m’excuser d’être là.
Posture|Ce que ton corps dit avant toi.|J’ouvre les épaules et je lève la tête.
Limite|Une ligne que tu traces pour te respecter.|Je peux dire non sans me justifier.
Fermeté|Dire les choses sans hausser le ton.|Ma réponse est non, et je le dis calmement.
Estime|Le regard que tu poses sur toi quand personne ne regarde.|Je reconnais ce que je sais faire.
Mémoire|Ce qu’on garde pour ne pas recommencer à zéro.|Je me souviens de toutes les fois où j’ai réussi.
Unir|Faire tenir ensemble ce qui est différent.|On peut ne pas être d’accord et s’écouter.
Présence|Être là, tout entier, avec les gens en face de toi.|Je suis ici, et je regarde ceux qui m’écoutent.
Assurance|Elle vient après l’action, rarement avant.|J’agis, et la confiance me rejoint.
Voûte|Elle tient parce que chaque pierre s’appuie sur l’autre.|J’accepte qu’on m’aide.
Respect|Ce que tu donnes et que tu peux exiger.|Je demande qu’on me laisse finir ma phrase.
Affirmer|Dire « je pense » sans ajouter « mais c’est peut-être bête ».|Voilà ce que je pense.
Famille|Celle qu’on a, et celle qu’on se choisit.|Je parle avec les gens qui me font du bien.
Lumière|Tu as le droit de te mettre dedans.|Je n’ai pas à me cacher.
Égalité|Ta voix compte autant que celle d’à côté.|Mon avis vaut la peine d’être entendu.
Stable|Capable de bouger sans tomber.|Je peux changer d’avis et rester moi.
Abeille|Petite, et indispensable.|Mon travail compte.
Nuance|Entre le oui et le non, il y a tout ce que tu penses vraiment.|Je suis d’accord, et j’ajoute une idée.
Dialogue|Deux voix qui se font de la place.|Je parle, puis j’écoute.
Diversité|Un jardin avec une seule fleur serait bien triste.|Ma différence enrichit la conversation.
Colonne|Celle qui te tient droit mérite qu’on s’en occupe.|Je me grandis en respirant.
Aplomb|Rester debout quand tout le monde regarde.|On me regarde, et je tiens.
Choisir|Accepter de laisser une porte fermée.|Je choisis ce que je veux dire.
Mérite|Tu n’as pas à le prouver chaque matin.|Je mérite d’être ici.
Voisin|Un inconnu à qui il ne manque qu’un bonjour.|Je dis bonjour en premier.
Montagne|On la gravit en regardant ses pieds, pas le sommet.|Une étape à la fois.
Endurance|Continuer sans se faire violence.|Je continue, doucement.
Loyauté|Rester fidèle, y compris à soi-même.|Je ne dis pas oui quand je pense non.
Souffler|Expirer un peu plus longtemps que d’habitude.|Je vide l’air, et mes épaules descendent.`,
/* Juin : s’exprimer */
`Expression|Faire sortir ce qui était pressé à l’intérieur.|Je mets des mots sur ce que je ressens.
Musique|La preuve qu’on peut se comprendre sans se parler.|Ma voix a son rythme et ses notes.
Justesse|Trouver le mot qui dit exactement ce que tu ressens.|Je cherche le mot juste, pas le mot compliqué.
Articuler|Donner à chaque syllabe le temps d’exister.|Je vais au bout de mes mots.
Nature|Elle ne se presse jamais, et tout est accompli.|Je prends le temps qu’il me faut.
Épanouir|Prendre toute la place dont on a besoin.|J’ai le droit d’aller bien.
Timbre|La couleur unique de ta voix.|J’apprends à aimer ma voix.
Océan|Des milliards de gouttes qui avancent ensemble.|Ma goutte compte aussi.
Couleur|Ce que tu ajoutes à un mot quand tu y crois.|Je mets de la vie dans ma phrase.
Volume|Pas la force, mais la portée.|Je parle à la personne du fond.
Partage|Une joie divisée qui se multiplie.|J’ai envie de vous raconter quelque chose.
Émotion|Un signal, pas une faiblesse.|Ma voix tremble parce que ça me touche.
Écrire|Parler en prenant son temps.|Si je ne peux pas le dire, je l’écris d’abord.
Précision|Un détail vaut mieux que trois grands mots.|Je donne un exemple concret.
Conter|Raconter en laissant de la place aux images.|Il était une fois, et je continue.
Accent|La trace du chemin qu’ont fait tes mots.|Mon accent raconte d’où je viens.
Fluide|Comme l’eau, qui contourne au lieu de forcer.|Je laisse venir la phrase suivante.
Appel|Une voix qui en cherche une autre.|J’ose appeler quelqu’un aujourd’hui.
Hospitalité|Faire de la place, à table et dans la conversation.|Je fais entrer les autres dans la discussion.
Solstice|Le jour où la lumière prend tout son temps.|J’ai toute la journée pour essayer.
Harmonie|Des voix différentes qui s’accordent.|Je n’ai pas à parler comme les autres.
Chanter|Parler avec tout le corps.|Je chante, même faux.
Éloquence|Donner envie d’écouter, pas impressionner.|Je parle simplement, et on m’écoute.
Vocabulaire|Une trousse à outils pour dire ce qu’on vit.|J’apprends un mot, et je l’utilise.
Métaphore|Une image qui explique mieux qu’un long discours.|C’est comme si je vous montrais une photo.
Conviction|Ce qui reste quand on a retiré les arguments.|J’y crois, et ça s’entend.
Écoute|La moitié oubliée de l’éloquence.|Je t’écoute, vas-y.
Transmettre|Donner ce que tu sais pour que ça continue sans toi.|Ce que j’ai appris, je peux l’offrir.
Tribune|Un endroit d’où l’on parle. Une chaise suffit.|Là où je suis, je peux prendre la parole.
Résonance|Ce que tes mots réveillent chez l’autre.|Ce que je dis peut toucher quelqu’un.`,
/* Juillet : la liberté */
`Liberté|Choisir ses mots, et choisir de se taire.|Je parle parce que je le veux.
Ouvrir|Une porte, une fenêtre, une conversation.|J’ouvre la discussion.
Voyage|Partir, même sans bouger.|Une nouvelle conversation est un voyage.
Audace|Le courage quand il s’amuse.|Et si je levais la main en premier ?
Large|Là où l’on respire mieux.|Je prends de la distance.
Vague|Elle monte, elle passe, elle redescend.|Le trac est une vague, je la laisse passer.
Aventure|Ce qui commence par « et si ».|Et si j’essayais ?
Soleil|Il ne demande pas la permission de se lever.|Je me lève, et je parle.
Oubli|Laisser partir ce qui n’aide plus.|J’oublie la remarque qui m’avait fait taire.
Galet|Poli par des milliers de passages.|Je m’améliore à force d’y revenir.
Déconnecter|Se reconnecter à autre chose.|Je pose mon téléphone et je regarde les gens.
Envol|Le moment où l’on ne sent plus le sol, et où tout va bien.|Je me lance.
Feu d’artifice|Une idée qui éclaire tout le monde en même temps.|J’ai le droit de briller.
Fraternité|Se sentir concerné par les autres.|Je défends quelqu’un qu’on n’écoute pas.
Sable|Il garde la trace, puis il pardonne.|Mon erreur d’hier s’efface.
Paresse|Un repos qui n’a pas rempli de formulaire.|Je me repose sans culpabiliser.
Escale|S’arrêter pour mieux repartir.|Je peux faire une pause au milieu de ma phrase.
Mandela|Le nom d’un homme dont la voix a traversé les murs.|Ma voix peut traverser les murs.
Sieste|Une pause que la voix te réclame aussi.|Je laisse ma voix se reposer.
Lune|Elle éclaire sans éblouir.|Je peux éclairer sans faire de bruit.
Explorer|Aller voir, sans promettre de rester.|J’explore une nouvelle façon de parler.
Rivage|Là où l’on pose enfin les rames.|J’arrive au bout de ma phrase, et je me pose.
Insouciance|Prêter ses soucis au vent, le temps d’un après-midi.|Aujourd’hui, j’allège.
Bouteille à la mer|Un message qui fait confiance.|J’envoie ce message que j’hésitais à envoyer.
Coquillage|Il garde la mer dans sa voix.|Je garde en moi les endroits que j’aime.
Baignade|On entre dans l’eau par les orteils.|J’y vais par petites étapes.
Marée|Elle se retire, et elle revient toujours.|Ma confiance va et vient, elle revient toujours.
Cerf-volant|Il s’élève parce que le fil le retient.|Je m’appuie sur ce qui me retient.
Rencontre|Deux chemins qui auraient pu se rater.|Bonjour, on ne se connaît pas encore.
Amitié|Un endroit où l’on parle sans se relire.|J’appelle quelqu’un qui me manque.
Été|Une saison qui laisse les portes ouvertes.|Je laisse ma porte ouverte.`,
/* Août : ralentir */
`Ralentir|Aller à la vitesse de ce qu’on ressent.|Je parle plus lentement que d’habitude.
Repos|Pas une récompense, un besoin.|Je me repose avant d’être à bout.
Contempler|Regarder sans vouloir changer.|Je regarde, et je ne dis rien.
Apaisement|Quand les épaules descendent et que le bruit s’éloigne.|Je relâche mes épaules.
Rosée|Discrète, et présente chaque matin.|Je reviens chaque matin.
Hamac|Se laisser porter, pour une fois.|J’accepte qu’on me porte un peu.
Simplicité|Enlever jusqu’à ce qu’il ne reste que l’important.|Je le dis avec des mots simples.
Chat|Il ne se justifie jamais.|Je n’ai pas à tout expliquer.
Peuple|Des milliers de voix, chacune unique.|Je parle avec les mots des miens.
Paresser|Ne rien faire avec beaucoup de soin.|Je m’offre un moment pour rien.
Pique-nique|Un repas où personne ne fait de discours, et où tout le monde parle.|Je parle sans me surveiller.
Jeunesse|Un âge, et une manière de poser des questions.|Je pose la question que personne ne pose.
Gaucher|Celui qui a appris à faire autrement.|Ma façon de faire est valable.
Constellation|Des points isolés qui finissent par dessiner quelque chose.|Mes petits progrès dessinent un chemin.
Fête|Une bonne raison d’être ensemble.|Je lève mon verre et je dis deux mots.
Étoile|Elle brille même quand on ne la regarde pas.|J’ai de la valeur, même sans applaudissements.
Fraise|Un petit bonheur rouge.|Je savoure ce qui est bon.
Nonchalance|Marcher comme si l’on avait déjà le temps.|Je prends mon temps pour répondre.
Photographie|Un silence qui raconte.|Je décris ce que je vois.
Lecture|Emprunter les mots de quelqu’un pour trouver les siens.|Je lis à voix haute, pour le plaisir.
Murmure|Une voix qui fait confiance à l’oreille de l’autre.|Mon murmure est déjà une parole.
Clairière|Un peu de lumière au milieu de la forêt.|Je trouve un moment de calme.
Souvenir|Un endroit où l’on peut retourner sans billet.|Je raconte un souvenir heureux.
Grillon|Tout petit, et on l’entend de loin.|Petite taille, grande voix.
Tranquille|Sans rien à prouver.|Je suis bien, là, comme ça.
Chien|Il t’écoute comme si tu étais le meilleur orateur du monde.|Je m’entraîne devant quelqu’un qui m’aime.
Tournesol|Il cherche la lumière et se tourne vers elle.|Je me tourne vers ce qui me fait grandir.
Rêve|Une idée qui n’a pas encore d’emploi du temps.|Je raconte mon rêve à quelqu’un.
Moisson|Récolter ce qu’on avait oublié d’avoir semé.|Je vois ce que j’ai accompli.
Baluchon|N’emporter que l’essentiel.|Je garde trois idées, pas plus.
Transition|Ni avant, ni après : le passage.|J’ai le droit d’hésiter entre deux.`,
/* Septembre : apprendre */
`Rentrée|Revenir, avec quelque chose en plus.|Je reviens, et j’ai changé.
Cahier|Un endroit où les ratures sont permises.|Je note l’idée qui me vient.
Apprendre|Accepter de ne pas savoir encore.|Je ne sais pas encore, et j’apprends.
Question|Une main tendue vers l’autre.|Est-ce que je peux vous poser une question ?
Bénévole|Celui qui donne son temps comme on donne du pain.|Je propose mon aide.
Répétition|Le secret peu glamour de tous les talents.|Je relis, je redis, je m’améliore.
Méthode|Un chemin qu’on peut reprendre demain.|Je sais par quoi commencer.
Alphabet|Vingt-six lettres pour dire tout ce qu’on vit.|Avec les mêmes lettres que tout le monde, je dis des choses à moi.
Brouillon|Le droit de rater avant de réussir.|Mon premier essai n’a pas à être beau.
Progrès|Il se voit mieux de loin.|Je me compare à moi, pas aux autres.
Solidarité|Se tenir debout ensemble.|Je soutiens celui qui n’ose pas parler.
Professeur|Quelqu’un qui a vu en toi ce que tu ne voyais pas.|Je remercie quelqu’un qui m’a appris.
Mémoriser|Apprendre par cœur, avec le cœur.|Je connais ma première phrase.
Bagage|Tout ce que tu sais déjà et que tu oublies de compter.|J’ai plus d’expérience que je ne le dis.
Démocratie|Une façon de décider qui commence par écouter.|Mon opinion a sa place.
Conseil|Une lampe qu’on prête.|Je demande conseil sans rougir.
Exercice|Rater ici, pour réussir là-bas.|Ici, je peux me tromper.
Équipe|Ce qu’on ne pourrait pas faire seul.|Je dis à mon équipe ce dont j’ai besoin.
Pirate|Celui qui parle fort et marche de travers. À imiter une fois par an.|À l’abordage, je prends la parole !
Attentif|Présent avec les oreilles.|Je répète ce que l’autre a dit, pour vérifier.
Paix|Elle commence souvent par une phrase.|Je choisis des mots qui apaisent.
Automne|Laisser tomber ce qui a fait son temps.|Je lâche ce qui m’alourdit.
Signe|On peut parler avec les mains, et dire tout autant.|Mes gestes ont du sens.
Discipline|Tenir une promesse faite à soi-même.|Je tiens ma petite promesse du jour.
Récolte|Regarder dans le panier avant de se plaindre.|Voilà trois choses que j’ai réussies.
Langue|Une maison qu’on emporte partout.|Je suis à l’aise dans plusieurs maisons.
Voyageur|Celui qui demande son chemin.|Je demande quand je ne sais pas.
Savoir|Ce qui grandit quand on le partage.|J’explique ce que je connais bien.
Cœur|Il bat plus fort quand ça compte.|Mon cœur bat, donc je tiens à ce que je dis.
Traduire|Porter un sens d’une rive à l’autre.|Je reformule autrement, avec patience.`,
/* Octobre : ce qui réchauffe */
`Laine|Des brins fragiles qui, ensemble, tiennent chaud.|Mes petits efforts finissent par tenir chaud.
Non|Un mot complet.|Non, merci.
Tisser|Croiser patiemment des fils jusqu’à ce qu’ils tiennent.|Je tisse ma confiance.
Pelage|Ce qui protège sans enfermer.|Je me protège sans me couper des autres.
Enseigner|Allumer, plutôt que remplir.|J’explique avec des mots simples.
Châtaigne|Piquante dehors, douce dedans.|Je laisse voir ma douceur.
Coton|Ce qu’on a parfois dans la bouche avant de parler.|Je bois une gorgée d’eau, et je commence.
Crépitement|Le petit bruit de ce qui réchauffe.|J’aime les bruits qui me rassurent.
Lettre|Une voix pliée en quatre.|J’écris à quelqu’un ce que je n’ose pas dire.
Soin|Une attention qu’on se doit aussi.|Je prends soin de moi comme d’un ami.
Fille|Un mot trop souvent suivi de « tais-toi ».|Chaque fille a droit à la parole.
Confiance|Un fil qu’on tisse chaque jour.|Ma confiance grandit à chaque phrase.
Superstition|Une peur déguisée en habitude.|Ce n’est pas la chance, c’est mon travail.
Thé|Un bon prétexte pour se parler.|Est-ce que tu veux qu’on se parle un moment ?
Champ|De l’espace, et du temps pour y courir.|Je prends de l’espace quand je parle.
Pain|Ce qu’on partage avant même de se connaître.|Je partage ce que j’ai.
Dignement|La tête haute, même les jours gris.|Je garde la tête haute.
Feuille|Elle tombe sans bruit, et l’arbre reste debout.|Je peux perdre quelque chose et rester debout.
Brume|On voit seulement le prochain pas, et ça suffit.|Je vois la prochaine phrase, et ça suffit.
Cuisinier|Celui qui goûte avant de servir.|Je relis avant de dire.
Bégayer|Chercher son chemin entre deux syllabes.|Je prends le temps qu’il me faut pour finir mon mot.
Plaid|Une étreinte qu’on garde sur les genoux.|Je me mets à l’aise avant de m’entraîner.
Tanière|L’endroit où l’on reprend des forces.|Je sais où me ressourcer.
Ensemble|Le contraire de « débrouille-toi ».|On peut le faire ensemble.
Orange|La couleur de ce qui réchauffe.|Je mets de la chaleur dans ma voix.
Lanterne|Juste assez de lumière pour avancer.|Je m’éclaire un pas à la fois.
Archive|La preuve de ce qu’on a traversé.|Je réécoute ma première voix avec tendresse.
Tricoter|Avancer maille après maille, et défaire sans honte.|Je peux revenir en arrière et reprendre.
Soupe|Un remède qui ne dit pas son nom.|Je m’occupe de l’essentiel.
Citrouille|Même elle devient carrosse, selon qui la regarde.|Je me regarde avec d’autres yeux.
Peur|Une voix qui parle fort, mais qui n’a pas toujours raison.|Je t’entends, la peur, et je parle quand même.`,
/* Novembre : tenir */
`Flamme|Petite, et le noir recule.|Une petite voix fait reculer le silence.
Absence|Une place qu’on garde au chaud.|Je parle de ceux qui me manquent.
Gentillesse|Une force que l’on confond souvent avec de la faiblesse.|Je suis une personne gentille, et je sais dire non.
Brouillard|Il ne supprime pas la route.|Je ne vois pas tout, mais j’avance.
Résister|Rester soi quand on nous voudrait autrement.|Je reste moi, même devant eux.
Braise|Ce qui couve quand on croit que c’est éteint.|Mon envie est toujours là.
Tenir|Rester un instant de plus.|Je tiens jusqu’au bout de ma phrase.
Science|L’art de dire « je me suis trompé » avec le sourire.|Je change d’avis quand j’apprends.
Mur|Il peut tomber, à force de voix.|Je dis ce qui me semble juste.
Fidélité|Revenir, même après une absence.|Je reviens à moi.
Armistice|Le jour où l’on pose les armes.|Je fais la paix avec ma voix.
Écorce|Rugueuse, et vivante dessous.|On ne voit pas tout de moi, et c’est normal.
Gentil|Un compliment, quoi qu’on en dise.|Je dis un mot gentil à quelqu’un.
Diabolo|Tout tient à un fil bien tendu.|Je garde l’équilibre.
Ténacité|Revenir encore une fois.|Encore une fois, et je l’aurai.
Tolérance|Laisser l’autre être autre.|Je ne pense pas comme vous, et je vous écoute.
Étudier|Tourner autour d’une chose jusqu’à la comprendre.|J’aime comprendre.
Grisaille|Elle fait ressortir les couleurs.|J’apporte ma couleur.
Homme|Un mot trop souvent suivi de « ne pleure pas ».|Un homme a le droit d’être ému.
Enfant|Celui que tu étais t’écoute encore.|Je dis à l’enfant que j’étais : tu peux parler.
Bonjour|La plus petite prise de parole du monde.|Bonjour, comment allez-vous ?
Endiguer|Mettre des bords à ce qui déborde.|Je compte trois respirations.
Cachemire|Doux, chaud, et étonnamment solide.|Doux et solide, c’est possible.
Vérité|Elle a besoin de courage plus que de volume.|Je dis la vérité, avec délicatesse.
Debout|Une position, et une décision.|Je me lève pour parler.
Gratitude|Dire merci en regardant quelqu’un dans les yeux.|Merci, ce que tu as fait a compté.
Ombre|La preuve qu’il y a de la lumière.|Je connais mes doutes, et j’avance.
Pelote|Un long chemin roulé sur lui-même.|J’ai déjà parcouru un long chemin.
Justice|Donner à chacun la parole.|Je laisse parler ceux qu’on n’écoute pas.
Constance|La vertu de ceux qui reviennent.|Je suis encore là aujourd’hui.`,
/* Décembre : le chemin parcouru */
`Veiller|Garder une lumière allumée pour quelqu’un.|Je prends des nouvelles de quelqu’un.
Dénouer|Trouver le bon bout du fil, puis tirer doucement.|Je dénoue ma gorge en expirant.
Différence|Ce que tu apportes et que personne d’autre n’a.|Ma différence a de la valeur.
Givre|Fragile, et capable de dessiner sur les vitres.|Ma délicatesse laisse des traces.
Volontaire|Celui qui dit « moi » quand le silence s’installe.|Je me porte volontaire.
Surprendre|Ouvrir la bouche quand on n’attendait plus rien de toi.|Je vais vous surprendre.
Guirlande|Des petites lumières qui comptent les unes sur les autres.|J’ajoute ma lumière.
Bonté|Faire du bien sans le raconter.|Je fais quelque chose de bien, en silence.
Laïcité|Une place à table pour chacun.|On peut croire autrement et se parler.
Humanité|Ce qui nous relie avant tout le reste.|Je parle à un être humain, pas à un public.
Altitude|Là où les problèmes paraissent plus petits.|Je prends de la hauteur.
Bienvenue|Un mot qui ouvre la porte en grand.|Bienvenue, ça me fait plaisir de vous voir.
Lueur|Moins qu’une lumière, plus qu’un espoir.|Il y a toujours une lueur.
Cannelle|Un parfum qui raconte la maison.|Je parle d’un endroit où je me sens bien.
Conte|Une vérité qui a mis un manteau.|Je raconte une histoire qui m’a marqué.
Écho|Ce qui reste chez les autres quand tu as fini de parler.|Mes mots peuvent aider quelqu’un.
Ruban|Il transforme une boîte en promesse.|Je soigne la fin de mes phrases.
Migrer|Partir en emportant sa voix.|Ma voix me suit partout.
Emmitoufler|Se protéger du froid, pas du monde.|Je sors, même quand j’ai envie de me cacher.
Entraide|Je te tiens, tu me tiens.|Je demande de l’aide, et j’en donne.
Hiver|Le temps où les choses se préparent en silence.|Mon silence prépare quelque chose.
Oser|Avancer alors que la peur est encore là.|J’ose prendre la parole, même si ma voix tremble.
Rythme|Le tien. Ni celui du voisin, ni celui de la peur.|Je parle à mon rythme, et on m’écoute.
Veillée|Le moment où l’on raconte.|Ce soir, je raconte quelque chose.
Présent|Un cadeau, et le seul moment où l’on peut parler.|Je suis là, avec vous.
Bilan|Compter ce qu’on a, pas seulement ce qui manque.|Cette année, j’ai osé quelque chose.
Fierté|Regarder le chemin parcouru.|J’ai osé des choses, et j’en ressens de la fierté.
Promesse|Une phrase qui te tient debout demain.|Je me promets de continuer.
Neuf|Ce qui n’a pas encore été raté.|Demain, je peux recommencer.
Élargir|Faire un peu plus de place, dehors et dedans.|J’élargis mon monde d’une phrase.
Continuer|Le plus beau des verbes, une fois qu’on a commencé.|Je continue, et ma voix avec moi.`
];

// Une date (mois, jour) donne toujours la même ligne
const MOTS = MOTS_PAR_MOIS.map((mois) => mois.split("\n").map((ligne) => {
  const [mot, sens, phrase] = ligne.split("|");
  return { mot, sens, phrase };
}));
