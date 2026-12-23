/*
 * L'histoire à suivre : un épisode par jour, à son rythme.
 * L'épisode suivant s'ouvre le lendemain du jour où l'on a lu le précédent. On ne rate donc jamais rien.
 */
const FEUILLETON = { titre: "Les pelotes de la rue Basse", resume: "Dans une mercerie fermée depuis trente ans, une voix attend au cœur des pelotes." };
const EPISODES = [
  { titre: "La clé", texte: [
    "La mercerie de la rue Basse était fermée depuis trente ans. Tout le monde passait devant sans la voir.",
    "Ce matin-là, Inès avait la clé dans sa poche. On l’avait embauchée pour vider la boutique avant la vente. Un travail parfait pour elle : personne à qui parler.",
    "À l’intérieur, la poussière dormait sur des centaines de pelotes. Une seule était propre, posée au milieu du {comptoir}, comme si quelqu’un l’avait laissée la veille.",
    "Inès la prit. Elle était trop lourde pour de la laine. Au bout du fil pendait une étiquette : « Tire. »"],
    mots: { "comptoir": ["Comptoir", "La longue table d’un magasin, derrière laquelle se tient le vendeur.", "J’ai oublié mes gants sur le comptoir."] } },
  { titre: "Au cœur de la laine", texte: [
    "Inès tira. La pelote roula, tourna, maigrit. Au centre, enveloppée dans du papier de soie, il y avait une minuscule cassette.",
    "Elle trouva un vieux {magnétophone} sous l’escalier. Elle appuya. Un grésillement, puis un souffle. Quelqu’un hésitait.",
    "« Bonjour, dit enfin une voix de femme, très basse. Je ne sais pas parler devant les gens. Alors je m’entraîne ici, le soir, quand la boutique est fermée. »",
    "Inès cessa de respirer. Cette phrase, elle aurait pu la dire elle-même.",
    "« Si tu m’écoutes, reprit la voix, cherche la bleue. »"],
    mots: { "magnétophone": ["Magnétophone", "Un appareil qui enregistre les sons et les fait réentendre.", "Mon oncle a gardé son vieux magnétophone."] } },
  { titre: "La bleue", texte: [
    "Des pelotes bleues, il y en avait quarante-deux. Inès les soupesa une à une. La trente-huitième était trop lourde.",
    "« Aujourd’hui, dit la voix, une cliente m’a demandé mon avis. J’ai répondu que tout était joli. C’était faux. Le vert ne lui allait pas du tout. »",
    "Un petit rire, un peu {penaud}.",
    "« Demain, je dirai une chose vraie. Une seule. Et toi ? »",
    "À midi, à la boulangerie, on tendit à Inès un pain trop cuit. D’habitude, elle disait merci. Elle s’entendit répondre : « Je préférerais l’autre, s’il vous plaît. »",
    "Le ciel ne tomba pas."],
    mots: { "penaud": ["Penaud", "Un peu honteux, après une maladresse.", "Il est revenu tout penaud, les mains vides."] } },
  { titre: "L’homme au chapeau", texte: [
    "Le lendemain, quelqu’un attendait devant la porte. Un homme âgé, un chapeau à la main.",
    "« Vous videz la boutique ? demanda-t-il. Vous n’auriez pas trouvé quelque chose ? Des enregistrements ? »",
    "Inès sentit sa gorge se serrer. Elle aurait voulu {éluder}, parler du temps, refermer la porte. Elle pensa à la voix. Une chose vraie. Une seule.",
    "« Si, dit-elle. Mais je ne sais pas encore à qui ils appartiennent. »",
    "L’homme hocha la tête. « Moi non plus, dit-il. Je la cherche depuis trente ans. »"],
    mots: { "éluder": ["Éluder", "Éviter une question avec habileté, au lieu d’y répondre.", "Il a encore éludé ma question."] } },
  { titre: "La voix de la nuit", texte: [
    "Il s’appelait Armand. Il avait travaillé à la radio de la ville, une toute petite station, au-dessus de la poste.",
    "« Une nuit, raconta-t-il, une femme a téléphoné à l’antenne. Elle a parlé quatre minutes. De la peur, du silence, de la laine. Le lendemain, on a reçu des sacs entiers de lettres. »",
    "Il tournait son chapeau entre ses doigts.",
    "« Elle n’a jamais laissé son nom. Et elle n’a jamais rappelé. Pendant des années, j’ai laissé la ligne ouverte. C’était {illusoire}, je sais. »",
    "Derrière Inès, une pelote rouge tomba de l’étagère. Toute seule."],
    mots: { "illusoire": ["Illusoire", "Qui donne un espoir, mais ne peut pas se réaliser.", "Il est illusoire de vouloir plaire à tout le monde."] } },
  { titre: "La rouge", texte: [
    "Ce n’était pas un fantôme. C’était un chat, gris, maigre, furieux d’avoir été dérangé. Il avait fait son nid derrière les laines.",
    "La pelote rouge, elle, pesait son poids.",
    "« J’ai téléphoné, disait la voix. J’ai téléphoné à la radio ! J’avais les jambes en coton. J’ai parlé comme je parle ici, dans le noir. Personne ne m’a coupée. »",
    "Armand s’était assis. Il écoutait, {médusé}, le chapeau contre le cœur.",
    "« Ils ont dit qu’ils voulaient me rencontrer. Alors j’ai raccroché. »"],
    mots: { "médusé": ["Médusé", "Si surpris qu’on en reste immobile.", "Elle nous a laissés médusés avec sa réponse."] } },
  { titre: "Le registre", texte: [
    "Il fallait un nom. Sous la caisse, Inès dénicha un {registre} couvert de taches. Des colonnes, des dates, des prix. Et, sur la dernière page, une signature : O. Vasseur.",
    "« Vasseur, répéta Armand. Il n’y a plus de Vasseur ici. »",
    "Pour en être sûr, il fallait appeler la mairie. Armand était un peu sourd. Il tendit le téléphone à Inès.",
    "Elle détestait téléphoner. Elle écrivit trois mots sur sa main : bonjour, mercerie, Vasseur. Puis elle composa le numéro.",
    "« Mairie, j’écoute », dit une voix pressée."],
    mots: { "registre": ["Registre", "Un grand cahier où l’on note des informations dans l’ordre.", "Son nom figure dans le registre de l’école."] } },
  { titre: "Trois mots sur la main", texte: [
    "« Bonjour », dit Inès. Sa voix tremblait. Elle continua quand même. « J’appelle au sujet de la mercerie. Je cherche madame Vasseur. »",
    "Un silence. Des touches qu’on frappe. Inès le laissa durer, ce silence. Elle n’essaya pas de le remplir.",
    "« Odile Vasseur, dit enfin la voix, soudain plus douce. Elle habite toujours ici. Vous savez, elle ne parle à personne. On la croit {revêche}. »",
    "Inès raccrocha. Dans sa main, les trois mots avaient presque disparu.",
    "« Elle est vivante », souffla-t-elle."],
    mots: { "revêche": ["Revêche", "Peu aimable, dur d’approche.", "Sous son air revêche, il a bon cœur."] } },
  { titre: "La dame du deuxième", texte: [
    "L’adresse, Inès la connaissait. C’était la sienne. Même rue, même immeuble. Deuxième étage.",
    "Depuis quatre ans, elle croisait madame Vasseur dans l’escalier. Deux regards baissés, deux bonjours avalés. Chacune croyait que l’autre était {hautaine}.",
    "« Allez-y, dit Armand.",
    "— Et vous ?",
    "— Elle a raccroché quand on a voulu la voir. Je ne veux pas lui faire peur deux fois. »",
    "Inès monta. Dix-huit marches. Elle leva la main pour frapper. La porte s’ouvrit avant."],
    mots: { "hautaine": ["Hautain", "Qui se croit au-dessus des autres, ou en donne l’impression.", "On le dit hautain, il est seulement timide."] } },
  { titre: "Deux timides", texte: [
    "Elles se regardèrent. Longtemps.",
    "« C’est pour les poubelles ? demanda la vieille dame, très bas.",
    "— Non, dit Inès. C’est pour les pelotes. »",
    "Odile Vasseur pâlit. Sa main chercha le mur. Inès eut envie de s’excuser et de s’enfuir. Au lieu de cela, elle dit une chose vraie.",
    "« J’ai écouté la première. Vous disiez que vous ne saviez pas parler devant les gens. Moi non plus. Ça m’a fait un bien {inouï}. »",
    "La vieille dame ouvrit la porte en grand. « Entrez, dit-elle. J’ai du thé. Et il en reste une, que vous n’avez pas trouvée. »"],
    mots: { "inouï": ["Inouï", "Si étonnant qu’on n’a jamais rien entendu de pareil.", "Elle a eu un courage inouï."] } },
  { titre: "Celle qu’elle avait gardée", texte: [
    "La dernière pelote était blanche. Odile la gardait dans une boîte à biscuits.",
    "« Je l’ai enregistrée le jour où j’ai fermé la boutique. Je ne l’ai jamais réécoutée. »",
    "Elles la déroulèrent ensemble, le fil passant de main en main. Puis la voix {jaillit}, plus jeune de trente ans.",
    "« Je ferme demain. Je n’ai pas rappelé la radio. J’ai cru que ma voix ne valait que dans le noir. Si quelqu’un trouve ceci, qu’il me dise si je me suis trompée. »",
    "Odile pleurait en souriant. « Alors ? demanda-t-elle. Je me suis trompée ? »"],
    mots: { "jaillit": ["Jaillir", "Sortir d’un coup, avec force.", "Les idées jaillissent quand je marche."] } },
  { titre: "La réponse", texte: [
    "« Oui, dit Inès. Et je peux le prouver. »",
    "Elle descendit les marches deux par deux. Armand attendait sur le trottoir, son chapeau tout {froissé}. Il monta lentement. Devant la porte, il s’arrêta.",
    "« Bonsoir, madame, dit-il. Vous êtes à l’antenne. »",
    "Odile porta la main à sa bouche. C’était la phrase exacte, celle de cette nuit-là.",
    "« J’ai gardé les lettres, dit Armand. Toutes. Il y en a trois cent douze. Elles commencent presque toutes pareil : je croyais être le seul. »"],
    mots: { "froissé": ["Froissé", "Plein de plis. On le dit aussi de quelqu’un qu’on a un peu blessé.", "Ta remarque l’a froissé."] } },
  { titre: "La vitrine", texte: [
    "La boutique ne fut pas vendue. Ou plutôt si : à Odile, pour la deuxième fois.",
    "On lava la vitrine. On chassa la poussière, pas le chat. Le jeudi soir, on installa six chaises autour du vieux magnétophone.",
    "Le premier jeudi, personne ne vint. Le deuxième, un garçon resta sur le {seuil}. Inès s’approcha.",
    "Elle connaissait cette façon de regarder ses chaussures.",
    "« Tu n’es pas obligé de parler, dit-elle. Ici, on commence par écouter. »",
    "Il entra."],
    mots: { "seuil": ["Seuil", "L’entrée d’une maison, juste sous la porte. Et le début de quelque chose.", "Nous voilà au seuil d’une nouvelle année."] } },
  { titre: "La pelote vide", texte: [
    "Des mois plus tard, Odile tendit à Inès une pelote couleur de miel. Elle était légère, beaucoup trop légère.",
    "Inès tira le fil. Au centre, il n’y avait rien. Juste un morceau de papier : « Celle-ci est pour ta voix. »",
    "Elle attendit que la boutique soit fermée. Elle posa le magnétophone sur le comptoir. Le chat s’installa, {magnanime}.",
    "Inès appuya sur le bouton. Un grésillement, puis un souffle. Quelqu’un hésitait.",
    "« Bonjour, dit-elle enfin. Si tu m’écoutes, c’est que tu as tiré le fil. Maintenant, à toi. »"],
    mots: { "magnanime": ["Magnanime", "Généreux et indulgent, comme le serait un grand roi.", "Dans la victoire, elle est restée magnanime."] } }
].map((e, i) => ({ ...e, id: `suite-${i + 1}` }));
