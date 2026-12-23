/*
 * Vingt histoires à lire à voix haute.
 * {mot} indique un mot expliqué ; son sens et un exemple sont dans « mots ».
 */
const HISTOIRES = [
  {
    id: "boite", titre: "La boîte à murmures",
    texte: [
      "Chez elle, Lina était {volubile}. Elle racontait tout, à tout le monde, même au chat. Mais devant sa classe, sa voix devenait un fil {ténu}, si mince que personne ne l’attrapait.",
      "Un soir, son grand-père posa une petite boîte en bois sur la table. « Dis-lui une phrase chaque jour, souffla-t-il. Elle les garde au chaud. »",
      "Le premier jour, Lina murmura son prénom. Le dixième, une blague. Le vingtième, elle parla si fort que le chat quitta la pièce. Peu à peu, elle {s’enhardit}.",
      "Le trentième jour, elle voulut réécouter ses phrases. Elle souleva le couvercle, le cœur battant. La boîte était vide.",
      "Son grand-père sourit. « Bien sûr qu’elle est vide. Elles sont toutes en toi. »",
      "Le lendemain, en classe, la maîtresse demanda qui voulait lire. Pour la première fois, une main se leva au fond. C’était la sienne."
    ],
    mots: {
      "volubile": ["Volubile", "Qui parle beaucoup, vite et avec aisance.", "Ma sœur est volubile dès le petit déjeuner."],
      "ténu": ["Ténu", "Très fin, presque fragile. On le dit d’un fil, d’un lien, d’un son.", "Il y avait une lumière ténue sous la porte."],
      "s’enhardit": ["S’enhardir", "Prendre de l’assurance, oser un peu plus à chaque fois.", "Je m’enhardis à poser des questions."]
    }
  },
  {
    id: "boulanger", titre: "Le boulanger qui parlait au pain",
    texte: [
      "Chaque nuit, à trois heures, Marius parlait à sa pâte. Il la {pétrissait} en lui racontant sa journée, ses soucis, ses projets. La pâte ne répondait jamais, et c’était très bien ainsi.",
      "Le jour, derrière son comptoir, Marius était {taciturne}. « Une baguette ? Un euro vingt. » C’était à peu près tout.",
      "Un matin, une petite fille lui demanda : « Pourquoi votre pain est si bon ? » Marius ouvrit la bouche, la referma, puis pensa à la nuit. À sa pâte. À tout ce qu’il savait lui dire.",
      "Alors il parla à la petite fille comme il parlait au pain. Il raconta la farine, l’eau tiède, la patience. Sa voix était {onctueuse}, chaude, tranquille.",
      "Quand il s’arrêta, la file d’attente allait jusqu’au trottoir. Personne ne râlait. Tout le monde écoutait.",
      "Depuis ce jour, chez Marius, on vient chercher deux choses : une baguette, et une histoire."
    ],
    mots: {
      "pétrissait": ["Pétrir", "Travailler une pâte avec les mains pour la rendre souple.", "Il faut pétrir dix minutes avant de laisser reposer."],
      "taciturne": ["Taciturne", "Qui parle peu, par nature ou par humeur.", "Le matin, avant son café, il est taciturne."],
      "onctueuse": ["Onctueux", "Doux, lisse, presque velouté. On le dit d’une crème, et parfois d’une voix.", "Elle a une voix onctueuse, on l’écouterait des heures."]
    }
  },
  {
    id: "samir", titre: "Le discours de Samir",
    texte: [
      "Le mariage de sa sœur était dans une heure, et Samir était {fébrile}. Dans sa poche, quatre pages pliées. Dans sa gorge, un désert.",
      "Il avait tout écrit : des citations, de belles tournures, un poème. C’était {solennel}. C’était parfait. Ce n’était pas lui.",
      "Quand on lui tendit le micro, il déplia ses feuilles. Ses mains tremblaient tellement que la première page tomba, puis la deuxième. Quelques rires. Un silence.",
      "Samir regarda sa sœur. Il posa le reste des feuilles sur la table. « Quand j’avais six ans, dit-il, j’avais peur du noir. Tu dormais par terre, à côté de mon lit, pour que je ne sois pas seul. »",
      "Il s’arrêta. Il respira. « Ce soir, tout est allumé. Mais merci d’avoir été là quand ça ne l’était pas. »",
      "Il n’avait pas {galvanisé} la foule. Il avait fait mieux : dans la salle, on entendait les gens chercher leurs mouchoirs."
    ],
    mots: {
      "fébrile": ["Fébrile", "Agité, nerveux, comme avec un peu de fièvre.", "Elle attendait les résultats, fébrile."],
      "solennel": ["Solennel", "Sérieux et cérémonieux, comme dans une grande occasion.", "Il a pris un ton solennel pour annoncer le dessert."],
      "galvanisé": ["Galvaniser", "Donner d’un coup une énergie folle à un groupe.", "Ses mots ont galvanisé l’équipe avant le match."]
    }
  },
  {
    id: "bus", titre: "La dame du dernier bus",
    texte: [
      "Le dernier bus de la ligne neuf était toujours vide, sauf une place : celle de Madame Orsini. Elle montait, disait bonsoir, et n’ajoutait rien.",
      "Yanis, le chauffeur, était {affable}. Il parlait du temps, des travaux, du match. Elle hochait la tête. Au bout d’un mois, elle {esquissa} un sourire.",
      "Un soir d’orage, le moteur s’arrêta en pleine côte. Plus de lumière. Yanis, qui parlait tout le temps, ne trouva plus un mot. Il avait peur du noir.",
      "Alors, du fond du bus, une voix s’éleva. Madame Orsini raconta son village, les figuiers, le jour où elle avait dansé sur un toit. Sa voix remplissait tout l’habitacle.",
      "Quand la lumière revint, Yanis avait les yeux brillants. « Pourquoi vous ne parlez jamais ? » demanda-t-il. « Parce que personne n’en avait besoin, répondit-elle. Ce soir, si. »",
      "Depuis, une étrange {connivence} les relie. Il roule un peu plus lentement. Elle commence toujours par « figurez-vous que »."
    ],
    mots: {
      "affable": ["Affable", "Aimable, qui parle volontiers avec les gens.", "Le gardien est affable, il a un mot pour chacun."],
      "esquissa": ["Esquisser", "Commencer à peine un geste ou un dessin.", "Il esquissa un pas de danse, puis renonça."],
      "connivence": ["Connivence", "Une entente secrète, qui se passe de mots.", "Un regard de connivence, et on a éclaté de rire."]
    }
  },
  {
    id: "non", titre: "Dire non en trois lettres",
    texte: [
      "Farah disait oui à tout. Oui pour garder le chien, oui pour finir le dossier, oui pour le déménagement du cousin d’un ami.",
      "Son agenda ressemblait à une valise trop pleine. Quand on lui demandait un service, elle {tergiversait} trois secondes, puis elle {concédait}. Toujours.",
      "Un samedi, sa nièce de quatre ans lui tendit un gâteau de sable. « Tu en veux ? » « Oui, bien sûr, merci. » La petite fronça les sourcils. « Mais c’est du sable. Tu peux dire non, tu sais. »",
      "Farah resta longtemps assise au bord du bac. Puis elle dit, tout bas : « Non. » La petite applaudit.",
      "Le lundi, on lui demanda de rester plus tard. Son cœur tapait. « Non, dit-elle, pas ce soir. » Sa voix tremblait, mais elle fut {inflexible}.",
      "Il ne se passa rien. Personne ne cria. On lui répondit : « D’accord, à demain. » Et Farah rentra chez elle, avec toute une soirée dans les mains."
    ],
    mots: {
      "tergiversait": ["Tergiverser", "Hésiter longtemps pour éviter de décider.", "Arrête de tergiverser, choisis une glace."],
      "concédait": ["Concéder", "Finir par accepter, un peu à contrecœur.", "Je te concède ce point, mais pas le reste."],
      "inflexible": ["Inflexible", "Que rien ne fait changer d’avis.", "Sur l’heure du coucher, elle est inflexible."]
    }
  },
  {
    id: "echo", titre: "L’écho du village",
    texte: [
      "Au bord de la falaise de Saint-Aubin, il y avait un écho célèbre. Les touristes criaient leur prénom, et la montagne le {réverbérait} trois fois.",
      "Tom n’avait jamais essayé. À l’école, on s’était moqué de sa voix aiguë. Il s’était dit que la montagne ferait pareil.",
      "Un matin d’hiver, il y monta seul. L’air était {limpide}. Il ouvrit la bouche et murmura : « Je suis là. » Rien. Il recommença, plus fort. « Je suis là ! »",
      "La montagne répondit. « Je suis là… suis là… là… » Tom resta immobile. Ce n’était pas une moquerie. C’était presque un accueil.",
      "Il revint le lendemain avec sa sœur, puis avec ses voisins. À la fin de l’hiver, une {clameur} joyeuse montait de la falaise tous les dimanches.",
      "Tom avait compris une chose simple : un écho ne juge pas une voix. Il attend seulement qu’elle se lance."
    ],
    mots: {
      "réverbérait": ["Réverbérer", "Renvoyer un son, une lumière ou une chaleur.", "Les murs réverbéraient nos rires."],
      "limpide": ["Limpide", "Parfaitement clair, comme une eau pure.", "Son explication était limpide."],
      "clameur": ["Clameur", "Un ensemble de cris mêlés, poussés par une foule.", "Une clameur monta du stade."]
    }
  },
  {
    id: "mamie", titre: "Le téléphone de Mamie",
    texte: [
      "Tous les dimanches à onze heures, Mamie Rose appelait Théo. Elle {babillait} pendant vingt minutes : les voisines, le jardin, le prix des tomates. Théo répondait « oui, oui », les yeux sur un autre écran.",
      "Un dimanche, le téléphone ne sonna pas. À onze heures cinq, Théo le regarda. À onze heures dix, il s’inquiéta. À onze heures quinze, il appela.",
      "« Je ne voulais pas te déranger, dit Mamie. J’ai l’impression de parler toute seule. » Elle avait dit cela avec {pudeur}, comme on repousse un rideau.",
      "Théo posa l’autre écran. Il chercha quoi dire. Il n’avait pas l’habitude. « Raconte-moi comment tu as rencontré Papi », finit-il par demander.",
      "Il y eut un silence, puis un petit rire. Ce jour-là, l’appel dura deux heures. Théo posa onze questions. Il les compta.",
      "Il pensait lui offrir du {réconfort}. En raccrochant, il se rendit compte que c’était elle qui venait de lui en donner."
    ],
    mots: {
      "babillait": ["Babiller", "Parler beaucoup, de choses légères, avec plaisir.", "Les enfants babillaient à l’arrière de la voiture."],
      "pudeur": ["Pudeur", "Une réserve qui empêche de montrer ce qu’on ressent.", "Il a parlé de son père avec beaucoup de pudeur."],
      "réconfort": ["Réconfort", "Ce qui redonne de la force et de la chaleur.", "Un thé, un plaid, et un peu de réconfort."]
    }
  },
  {
    id: "silence", titre: "Trente secondes de silence",
    texte: [
      "Le jour du concours, chaque candidat avait trois minutes. Pas une de plus. Les autres parlaient vite, pour tout faire entrer.",
      "Awa monta sur scène la dernière. Elle posa ses mains le long du corps, regarda la salle, et ne dit rien.",
      "Cinq secondes. Dix secondes. Le public était {en suspens}. Quelqu’un toussa. Un membre du jury regarda sa montre. Awa ne bougeait pas.",
      "À trente secondes, elle parla. « Vous venez de vivre ce que vit ma mère au guichet, chaque fois qu’elle cherche ses mots en français. Trente secondes. Et déjà, vous étiez mal à l’aise. »",
      "Plus personne ne bougeait. Elle raconta la suite sans hausser le ton, avec un {aplomb} tranquille. Elle n’utilisa même pas tout son temps.",
      "On demanda au jury ce qui avait fait la différence. « Son silence, répondit la présidente. C’était la phrase la plus {éloquente} de la journée. »"
    ],
    mots: {
      "en suspens": ["En suspens", "Dans l’attente de ce qui va arriver.", "La question est restée en suspens."],
      "aplomb": ["Aplomb", "Une assurance solide, même sous les regards.", "Elle a répondu avec aplomb."],
      "éloquente": ["Éloquent", "Qui exprime beaucoup, avec ou sans mots.", "Son regard était plus éloquent qu’un discours."]
    }
  },
  {
    id: "chaise", titre: "La chaise du premier rang",
    texte: [
      "Pendant toute l’année, Malik s’était assis au fond de l’amphithéâtre. Rang M, près de la sortie. De là, on voyait tout, et surtout, personne ne vous voyait.",
      "Il avait pourtant des questions. Il les notait dans la marge. À la fin du semestre, il en compta soixante-deux. Aucune n’avait été posée.",
      "Le premier lundi de mars, il arriva très tôt. L’amphi baignait dans une grande {quiétude}. Il descendit les marches, une à une, et s’assit au premier rang. Il ne se sentait pas {intrépide}. Il avait simplement mal au cœur d’emporter ses questions chez lui.",
      "Les autres arrivèrent. Il sentit qu’on le {scrutait}. Ou peut-être pas. À vrai dire, chacun cherchait surtout une prise pour son ordinateur.",
      "À dix heures douze, il leva la main. « Je n’ai pas compris la troisième ligne. » Un soupir de soulagement traversa la salle. Personne n’avait compris la troisième ligne."
    ],
    mots: {
      "quiétude": ["Quiétude", "Un calme profond, sans inquiétude.", "J’aime la quiétude des matins d’hiver."],
      "intrépide": ["Intrépide", "Qui ne recule pas devant le danger.", "Une grand-mère intrépide, qui saute en parachute."],
      "scrutait": ["Scruter", "Regarder avec une grande attention.", "Elle scrutait l’horizon, une main sur le front."]
    }
  },
  {
    id: "accent", titre: "Un accent en voyage",
    texte: [
      "Quand Leïla arriva à Paris, on lui fit remarquer son accent. « C’est mignon », disait-on. Elle n’aimait pas ce mot. Alors elle s’appliqua à le faire disparaître.",
      "Elle s’enregistrait, elle gommait ses r, elle corrigeait chaque {intonation}. Au bout d’un an, plus personne ne lui demandait d’où elle venait. Elle avait gagné. Elle se sentait pourtant un peu vide.",
      "Un soir, dans le métro, une vieille dame pestait contre sa valise coincée. Elle avait exactement la voix de sa tante. Leïla se retourna, et répondit sans réfléchir, avec l’accent de la maison.",
      "Elles parlèrent pendant neuf stations. Leïla rata la sienne.",
      "Le lendemain, au travail, elle laissa ses r rouler tranquillement. Quelqu’un leva la tête. « C’est {singulier}, ta façon de parler. On a envie d’écouter. »",
      "Elle sourit. Un accent, c’est un arbre {enraciné} qui a appris à voyager."
    ],
    mots: {
      "intonation": ["Intonation", "La mélodie d’une phrase, qui monte ou qui descend.", "À son intonation, j’ai compris qu’il plaisantait."],
      "singulier": ["Singulier", "Unique en son genre, qui étonne.", "Il a un style singulier, on le reconnaît tout de suite."],
      "enraciné": ["Enraciné", "Fixé profondément, comme un arbre dans la terre.", "Cette habitude est enracinée chez moi."]
    }
  },
  {
    id: "parapluie", titre: "Le parapluie bavard",
    texte: [
      "Dans la boutique d’objets perdus, il y avait un parapluie rouge très {loquace}. « Vous me prenez ? Je suis étanche. Presque. »",
      "Personne ne voulait d’un parapluie qui parle. Jusqu’au jour où entra Basile, qui ne parlait à personne.",
      "La première {averse} les surprit à l’arrêt du tram. « Bonjour, lança le parapluie à une inconnue trempée. Il y a de la place, dessous. » Basile devint rouge comme le tissu. L’inconnue rit, et s’abrita.",
      "Ce fut ainsi tout l’automne. Le parapluie invitait, saluait, plaisantait. Basile s’excusait, puis souriait, puis répondait.",
      "Un matin, le parapluie resta muet. Basile le secoua, l’ouvrit, le referma. Rien. À l’arrêt du tram, un vieil homme grelottait.",
      "Basile avala sa salive. « Bonjour, dit-il. Il y a de la place, dessous. » Du manche sortit une petite voix {candide} : « Eh bien voilà. Tu n’avais pas besoin de moi. »"
    ],
    mots: {
      "loquace": ["Loquace", "Qui parle volontiers, et longtemps.", "Il n’est pas très loquace avant dix heures."],
      "averse": ["Averse", "Une pluie soudaine, forte et courte.", "On a attendu la fin de l’averse sous un porche."],
      "candide": ["Candide", "Plein d’innocence, sans arrière-pensée.", "Elle a posé une question candide, et tout le monde s’est tu."]
    }
  },
  {
    id: "chorale", titre: "La chorale des timides",
    texte: [
      "L’affiche disait : « Chorale pour gens qui ne savent pas chanter. » Onze personnes vinrent. Aucune n’osa s’asseoir au premier rang.",
      "Le chef de chœur, un petit homme en pull vert, ne leur demanda pas de chanter. « Respirez », dit-il. Ils respirèrent. « Encore. » Et ce fut tout pour la première séance.",
      "La deuxième fois, il leur demanda de {balbutier}. N’importe quoi. Des syllabes, des bouts de mots. Ce fut laid, et très drôle.",
      "À la cinquième séance, une femme lança une note sans faire exprès. Un homme la rejoignit. Puis les neuf autres. Pendant quatre secondes, ils furent à l’{unisson}.",
      "Ils se turent tout de suite, un peu effrayés. Le chef retira ses lunettes pour les essuyer.",
      "Au printemps, ils donnèrent un concert dans la salle des fêtes. Il y eut des fausses notes. Il y eut surtout une telle {ferveur} que le public se leva, et que personne ne pensa à compter les erreurs."
    ],
    mots: {
      "balbutier": ["Balbutier", "Parler en hésitant, en cherchant ses mots.", "Surpris, il balbutia un merci."],
      "unisson": ["Unisson", "Quand plusieurs voix font exactement la même note.", "Ils ont répondu oui à l’unisson."],
      "ferveur": ["Ferveur", "Un élan très fort, plein de cœur.", "Il parle de son métier avec ferveur."]
    }
  },
  {
    id: "phare", titre: "Le gardien de phare",
    texte: [
      "Au bout de la jetée vivait Anton, la {vigie} du port. Depuis trente ans, il allumait la lampe chaque soir. Depuis trente ans, il n’avait presque parlé à personne.",
      "Il pensait que sa voix ne servait à rien. Une lumière suffit aux bateaux.",
      "Une nuit, le brouillard fut si épais que la lampe n’éclairait plus que lui-même. Au loin, un moteur tournait en rond. Un pêcheur était perdu.",
      "Anton sortit sur le balcon et cria. Sa voix, rouillée, se cassa. Il était {opiniâtre} : il recommença. « Par ici ! Par ici ! » Le son se mit à {résonner} contre la jetée.",
      "Pendant une heure, il parla au brouillard. Il raconta tout ce qui lui passait par la tête, pour que l’autre puisse le suivre, mot après mot.",
      "Le bateau toucha le quai à l’aube. « Je ne voyais rien, dit le pêcheur. Mais je vous entendais. » Anton n’avait plus de voix. Il n’avait jamais été aussi fier d’elle."
    ],
    mots: {
      "vigie": ["Vigie", "Une personne qui surveille, au loin.", "Le chat, assis à la fenêtre, jouait les vigies."],
      "opiniâtre": ["Opiniâtre", "Qui persévère et ne lâche pas.", "Un travail opiniâtre finit par payer."],
      "résonner": ["Résonner", "Se prolonger dans l’espace, en parlant d’un son.", "Ses pas résonnaient dans le couloir vide."]
    }
  },
  {
    id: "lettre", titre: "La lettre jamais envoyée",
    texte: [
      "Dans le tiroir de Paul, il y avait une lettre écrite douze ans plus tôt. Elle commençait par « Cher frère ». Elle n’avait jamais vu de timbre.",
      "Paul avait un vrai talent {épistolaire}. Sur le papier, il savait dire pardon. De vive voix, il parlait de la météo.",
      "Chaque année, à Noël, il ressortait la lettre, et la rangeait. Il {atermoyait}. « Au printemps », se disait-il.",
      "Cette fois, il la mit dans sa poche et prit le train. Devant la porte, il sonna avant d’avoir eu le temps de réfléchir. Son frère ouvrit. Il avait les cheveux gris. Quand était-ce arrivé ?",
      "Paul chercha la lettre, la déplia, et s’aperçut qu’il ne voyait plus rien, à cause des larmes. Alors il parla sans elle. Ce fut maladroit, sans aucune {emphase}. « Je suis désolé. Tu m’as manqué. »",
      "Son frère s’écarta pour le laisser entrer. La lettre resta sur le paillasson. Elle avait fait son travail."
    ],
    mots: {
      "épistolaire": ["Épistolaire", "Qui concerne les lettres qu’on s’écrit.", "Ils ont une belle relation épistolaire."],
      "atermoyait": ["Atermoyer", "Remettre toujours à plus tard.", "À force d’atermoyer, on a raté le train."],
      "emphase": ["Emphase", "Une façon de parler exagérée, trop solennelle.", "Il a annoncé le menu avec emphase."]
    }
  },
  {
    id: "marche", titre: "Le marché de Nour",
    texte: [
      "Le samedi, Nour aidait son oncle au marché. Lui {haranguait} la foule : « Elles sont belles, mes clémentines ! » Elle rangeait les cageots, en silence.",
      "Un matin, l’oncle perdit sa voix. Plus un son. Il montra la foule, puis Nour, puis la foule. Elle secoua la tête. Il haussa les épaules, l’air de dire : alors on rentre.",
      "Nour regarda l’{étal}, les pyramides de fruits qu’ils avaient montées à cinq heures, dans le froid. Elle prit une clémentine, l’éplucha, et la sentit.",
      "« Elles sentent les vacances », dit-elle. Pas très fort. Une dame s’arrêta. « Pardon ? » « Elles sentent les vacances. Vous voulez goûter ? »",
      "Elle n’avait pas la {gouaille} de son oncle. Elle parlait bas, on devait s’approcher. Et les gens s’approchaient.",
      "À midi, il ne restait plus rien. L’oncle, toujours muet, écrivit sur un carton : « Samedi prochain, c’est toi. » Elle répondit d’accord. À sa façon."
    ],
    mots: {
      "haranguait": ["Haranguer", "S’adresser à une foule avec force.", "Il harangua les supporters avant le match."],
      "étal": ["Étal", "La table où l’on expose ce qu’on vend au marché.", "L’étal du poissonnier brillait au soleil."],
      "gouaille": ["Gouaille", "Une façon de parler populaire, drôle et moqueuse.", "Avec sa gouaille, elle fait rire tout le quartier."]
    }
  },
  {
    id: "interprete", titre: "L’interprète",
    texte: [
      "À l’hôpital, Mina traduisait. D’un côté, le médecin. De l’autre, des gens qui avaient mal dans une langue que personne ne comprenait.",
      "Elle se voyait comme un fil de téléphone. Les mots passaient par son {truchement}, et elle s’effaçait. C’était un travail de grande {fidélité}.",
      "Un jour, le médecin dit très vite : « Dites-lui que ce n’est rien. » Le vieux monsieur, lui, serrait son chapeau. Il murmura : « Elle est morte de ça, ma femme. »",
      "Mina traduisit. Puis, pour la première fois, elle ajouta quelque chose. « Docteur, il ne vous demande pas si c’est grave. Il vous demande de vous asseoir. »",
      "Il y eut un silence. Le médecin tira une chaise. Il s’assit. Le vieux monsieur posa enfin son chapeau.",
      "Ce soir-là, Mina comprit que la {nuance} était son vrai métier. Et qu’un fil, parfois, a le droit de parler."
    ],
    mots: {
      "truchement": ["Truchement", "L’intermédiaire par qui passe un message.", "On a tout réglé par le truchement de sa sœur."],
      "fidélité": ["Fidélité", "Le fait de respecter exactement, ou de rester attaché.", "Il raconte la scène avec fidélité."],
      "nuance": ["Nuance", "Une petite différence qui change le sens.", "Entre « seul » et « solitaire », il y a une nuance."]
    }
  },
  {
    id: "perroquet", titre: "Le perroquet de l’avocate",
    texte: [
      "Maître Delmas répétait ses {plaidoyers} dans son salon. Pour seul public, elle avait Gaston, un perroquet gris.",
      "Au tribunal, elle perdait souvent ses moyens. Elle baissait la voix, avalait la fin de ses phrases. Chez elle, au contraire, elle était magnifique.",
      "Un soir, épuisée, elle s’assit et ne dit rien. Alors Gaston se mit à parler. « Mesdames et messieurs les jurés », commença-t-il, avec sa voix à elle. Une voix claire, grave, assurée.",
      "Elle l’écouta, bouche bée. Il enchaîna sur un {réquisitoire} contre les graines bon marché, qu’il avait manifestement composé lui-même.",
      "C’était donc ça, sa voix ? Elle était belle. Elle ne l’avait jamais entendue, puisqu’elle ne s’écoutait que quand ça allait mal.",
      "Le lendemain, à la barre, elle imagina Gaston au fond de la salle, l’œil {perspicace}. Elle parla comme dans son salon. Elle gagna. Elle rentra avec des graines de luxe."
    ],
    mots: {
      "plaidoyers": ["Plaidoyer", "Un discours qui défend une personne ou une idée.", "Il a fait un beau plaidoyer pour la sieste."],
      "réquisitoire": ["Réquisitoire", "Un discours qui accuse, point par point.", "Elle a dressé un réquisitoire contre les réunions trop longues."],
      "perspicace": ["Perspicace", "Qui comprend vite ce que les autres ne voient pas.", "Quelle remarque perspicace, je n’y avais pas pensé."]
    }
  },
  {
    id: "montre", titre: "La montre arrêtée",
    texte: [
      "Victor parlait si vite que ses phrases se marchaient dessus. Il avait toujours l’impression qu’on allait lui couper la parole. Alors il {débitait} tout, d’un trait.",
      "Un jour, il hérita de la montre de son arrière-grand-père. Elle était arrêtée. L’horloger l’ouvrit, puis la lui rendit. « Elle marche très bien. Elle attend qu’on la remonte. »",
      "Chaque matin, il fallut donc tourner la petite molette. Douze tours. Impossible d’aller plus vite. Victor trouva cela agaçant, puis reposant.",
      "Il se mit à compter ses tours à voix haute. Un. Deux. Trois. Il {scandait} les chiffres. Entre deux, il entendait sa respiration.",
      "Au bureau, on lui dit : « Tu as changé quelque chose ? » Il n’avait rien changé. Il laissait simplement un tour de molette entre ses phrases.",
      "Personne ne lui coupait la parole. On attendait la suite. Victor découvrit une {sérénité} toute neuve : le temps, quand on ne le poursuit pas, s’assoit à côté de vous."
    ],
    mots: {
      "débitait": ["Débiter", "Dire très vite, d’une façon monotone.", "Il a débité sa leçon sans respirer."],
      "scandait": ["Scander", "Prononcer en détachant bien les syllabes.", "La foule scandait son prénom."],
      "sérénité": ["Sérénité", "Un calme intérieur que rien ne trouble.", "Elle a attendu les résultats avec sérénité."]
    }
  },
  {
    id: "tempete", titre: "Le conteur et la tempête",
    texte: [
      "Quand la neige bloqua le train, il y avait quarante personnes dans la voiture six. Au bout d’une heure, ce fut un beau {tumulte}. On râlait, on téléphonait, un bébé pleurait.",
      "Idrissa, lui, regardait la vitre. Dans son pays, son père était conteur. Lui réparait des ascenseurs, et parlait peu.",
      "Le bébé criait toujours. Alors, sans trop savoir pourquoi, Idrissa se mit à raconter. À mi-voix, pour la mère seulement. L’histoire d’un lièvre qui voulait acheter la nuit.",
      "Le voisin de devant baissa son téléphone. La dame au manteau bleu se retourna. Peu à peu, le silence gagna toute la voiture, comme une {accalmie}. Quarante personnes tendaient l’oreille.",
      "Il ne s’en aperçut qu’à la fin. Il eut un mouvement de recul. « Une autre », dit le petit garçon du couloir.",
      "Le train repartit au milieu de la troisième histoire. Personne n’applaudit la locomotive. Ce soir-là, un réparateur d’ascenseurs avait {captivé} une tempête."
    ],
    mots: {
      "tumulte": ["Tumulte", "Un grand bruit, dans le désordre.", "Dans le tumulte de la gare, je ne l’ai pas entendu."],
      "accalmie": ["Accalmie", "Un moment de calme au milieu de l’agitation.", "On a profité d’une accalmie pour sortir."],
      "captivé": ["Captiver", "Retenir toute l’attention de quelqu’un.", "Son récit nous a captivés jusqu’au bout."]
    }
  },
  {
    id: "question", titre: "La première question",
    texte: [
      "« Des questions ? » demanda le conférencier. Deux cents personnes regardèrent leurs chaussures.",
      "Inès en avait une. Elle lui semblait {incongrue}, presque bête. Elle {appréhendait} le moment où toutes les têtes se tourneraient. Elle compta : trois, deux, un. Sa main ne bougea pas.",
      "Le conférencier rangea ses notes. « Eh bien, s’il n’y a pas de questions… » La main d’Inès se leva toute seule. Elle la regarda comme si elle appartenait à quelqu’un d’autre.",
      "« Vous avez dit que tout le monde pouvait le faire. Est-ce que quelqu’un, un jour, vous a dit que vous ne pourriez pas ? »",
      "Le conférencier resta un moment sans parler. Il reposa ses notes. « C’est la question la plus {pertinente} qu’on m’ait posée cette année. » Et il raconta enfin sa véritable histoire.",
      "Quand il eut terminé, quinze mains étaient levées. Il avait suffi d’une. Il en faut toujours une première."
    ],
    mots: {
      "incongrue": ["Incongru", "Qui surprend, parce que ça ne va pas avec le reste.", "Un piano au milieu d’un champ, quelle vision incongrue."],
      "appréhendait": ["Appréhender", "Craindre à l’avance ce qui va arriver.", "J’appréhende un peu mon rendez-vous de demain."],
      "pertinente": ["Pertinent", "Qui tombe juste, qui aide vraiment à avancer.", "Ta remarque est pertinente, je la note."]
    }
  }
];
