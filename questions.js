/*
 * « À toi » : des questions ouvertes, pour parler avec ses propres mots.
 * Chaque question a une amorce, un début de phrase pour ne pas partir du vide.
 */
const QUESTIONS = {
  "Du quotidien": [
    ["Raconte ta journée d’hier en commençant par la fin.", "Hier soir, juste avant de dormir,"],
    ["Qu’est-ce que tu vois par la fenêtre, là, maintenant ?", "Devant moi, il y a"],
    ["Explique comment tu prépares ton plat préféré.", "D’abord, je prends"],
    ["Décris un objet près de toi, sans dire son nom.", "C’est quelque chose qui"],
    ["Quel petit moment de la semaine t’a fait du bien ?", "Cette semaine, j’ai bien aimé quand"],
    ["À quoi ressemble ton trajet le plus habituel ?", "Je sors de chez moi, et"],
    ["Qu’est-ce que tu fais quand tu as une heure rien qu’à toi ?", "Quand j’ai enfin une heure,"],
    ["Raconte la dernière chose qui t’a fait rire.", "J’ai ri parce que"],
    ["Quel bruit de chez toi connais-tu par cœur ?", "Chez moi, on entend toujours"],
    ["Présente quelqu’un que tu croises souvent, sans dire son prénom.", "Je connais quelqu’un qui"]
  ],
  "Souvenirs": [
    ["Raconte un moment où tu as eu raison, et où tu n’as rien dit.", "Ce jour-là, je savais que"],
    ["Quel endroit de ton enfance peux-tu décrire les yeux fermés ?", "Quand je ferme les yeux, je revois"],
    ["Qui t’a déjà donné confiance, même sans le savoir ?", "Il y a une personne qui"],
    ["Raconte une fois où tu as osé.", "J’avais peur, mais"],
    ["Quel cadeau n’as-tu jamais oublié ?", "On m’a offert"],
    ["Raconte une bêtise qui te fait sourire aujourd’hui.", "Je ne devrais pas en rire, mais"],
    ["Quelle phrase entendue un jour t’est restée ?", "On m’a dit un jour"],
    ["Raconte une rencontre qui a changé quelque chose.", "Au début, je ne me doutais pas que"],
    ["De quelle réussite n’as-tu jamais parlé à personne ?", "Peu de gens le savent, mais"],
    ["Raconte un repas où tu étais vraiment bien.", "Autour de la table, il y avait"]
  ],
  "Ton avis": [
    ["Qu’est-ce que les gens devraient faire plus souvent ?", "Je trouve qu’on devrait"],
    ["Quel film, livre ou chanson conseillerais-tu, et pourquoi ?", "Si tu ne devais en choisir qu’un,"],
    ["Vaut-il mieux dire la vérité ou protéger quelqu’un ?", "Pour moi, tout dépend de"],
    ["Quelle règle changerais-tu dans ton école ou à ton travail ?", "Si je pouvais décider,"],
    ["Qu’est-ce qui rend une personne agréable à écouter ?", "J’aime écouter les gens qui"],
    ["Le téléphone à table : pour ou contre ?", "Moi, je pense que"],
    ["Quelle qualité est trop rare, selon toi ?", "On ne le dit pas assez, mais"],
    ["Qu’est-ce que tu trouves injuste ?", "Ce que je n’accepte pas, c’est"],
    ["Préfères-tu avoir beaucoup d’amis, ou très peu ?", "Je préfère"],
    ["De quoi parle-t-on trop, et de quoi pas assez ?", "On parle beaucoup de"]
  ],
  "Imagine": [
    ["Tu as un micro et le monde t’écoute une minute. Tu dis quoi ?", "Merci d’être là. Je voulais vous dire"],
    ["Tu ouvres un petit commerce. Qu’est-ce qu’on y trouve ?", "Quand on pousse la porte,"],
    ["Ton animal préféré se met à parler. Que te dit-il ?", "Il me regarde, et il dit"],
    ["Tu passes une journée dans la peau de quelqu’un d’autre. Qui ?", "Je choisirais"],
    ["Tu écris une carte postale à toi dans dix ans. Lis-la.", "Salut toi. J’espère que"],
    ["Tu inventes un jour férié. On y fait quoi ?", "Ce jour-là, tout le monde"],
    ["Tu trouves une clé dans la rue. Qu’ouvre-t-elle ?", "La clé était petite, et"],
    ["Tu invites trois personnes à dîner, réelles ou inventées. Présente-les.", "À ma table, il y aurait"],
    ["Une maison te ressemble. Fais-la visiter.", "Entre. Ici, c’est"],
    ["Tu peux donner un seul conseil à tous les enfants. Lequel ?", "Écoutez-moi bien :"]
  ],
  "Te présenter": [
    ["Présente-toi sans dire ni ton âge ni ton métier.", "Ce qu’il faut savoir de moi, c’est"],
    ["Qu’est-ce que tu sais bien faire ?", "On me demande souvent de"],
    ["Raconte un problème que tu as réussi à régler.", "Au départ, rien n’allait :"],
    ["Pourquoi as-tu choisi ta voie, ou celle qui t’attire ?", "Ce qui m’a donné envie, c’est"],
    ["Quel est ton défaut, et comment vis-tu avec ?", "J’ai tendance à"],
    ["Que dirait de toi quelqu’un qui t’aime ?", "Je crois qu’on dirait que"],
    ["Qu’as-tu appris d’une erreur ?", "Mon erreur, c’était de"],
    ["Où aimerais-tu être dans trois ans ?", "Dans trois ans, j’aimerais"],
    ["Qu’est-ce que tu apportes à un groupe ?", "Dans un groupe, je suis la personne qui"],
    ["De quoi pourrais-tu parler pendant des heures ?", "Je suis incollable sur"]
  ],
  "Ce que tu n’oses pas dire": [
    ["Qu’est-ce que tu aurais aimé répondre, ce jour-là ?", "Ce que j’aurais voulu te dire, c’est"],
    ["À qui voudrais-tu dire merci ?", "Je ne te l’ai jamais dit, mais"],
    ["À quoi voudrais-tu dire non ?", "Non. Je ne veux plus"],
    ["Demande de l’aide pour quelque chose, comme si la personne était là.", "J’aurais besoin de toi pour"],
    ["Dis à quelqu’un qu’il t’a coupé la parole.", "Attends, je n’avais pas fini :"],
    ["Qu’aimerais-tu qu’on comprenne de toi ?", "On croit souvent que je"],
    ["Dis à voix haute une chose que tu as réussie.", "J’ai réussi à"],
    ["Que dirais-tu à l’enfant que tu étais ?", "Tu sais, un jour,"],
    ["Réclame quelque chose qui t’est dû, calmement.", "Bonjour, je me permets de revenir sur"],
    ["Quelle question n’oses-tu pas poser ?", "Je me demande depuis longtemps"]
  ]
};
