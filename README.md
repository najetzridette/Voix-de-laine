# Voix de laine

Un coach doux pour celles et ceux qui n'osent pas parler. Cinq minutes par jour, chez soi, sans personne pour juger.

![L'accueil de Voix de laine](apercu.jpg)

## L'idée

Certaines personnes n'ont jamais eu la parole. Voix de laine leur donne un endroit pour s'entraîner : le trac est un fil emmêlé, la voix le déroule, et chaque enregistrement ajoute des tours à la pelote.

## Ce qu'on peut y faire

- **Ta séance** : un mot, une question, un épisode. Cinq minutes choisies par le site, sans série à ne pas casser.
- **À toi** : 60 questions ouvertes, pour parler avec ses propres mots.
- **J'ai un oral bientôt** : six étapes avant un entretien, un exposé ou un appel, puis le récit d'après.
- **La peur avant et après** : une note de 0 à 10, et une courbe dans « Mon fil ».
- **Rendez-vous** : un rappel dans l'agenda, et le site sur l'écran d'accueil (utilisable sans connexion).
- **Dans la peau de** : six métiers (journal, conférence tech, tribunal, musée, stade, veillée), dix histoires vraies pour chacun, et un prompteur dont la ligne descend au tempo du métier.
- **Petits pas** : 30 étapes, du murmure à la prise de parole.
- **Mot du jour** : 366 mots, un par date, avec une phrase à dire. Le site avance seul chaque jour.
- **Cartes** : 120 textes à lire à voix haute, pour 8 moments de la vie et 3 niveaux de voix.
- **Histoires** : 20 récits courts, 60 mots expliqués, et une histoire à suivre en 14 épisodes.
- **Conseils** : l'éloquence, parler, lire, faire abstraction du public, et 7 blocages fréquents.
- **Respirer** : un exercice avec le fil.
- **Mon fil** : ses enregistrements, sa première voix et la dernière.
- **Qui te parle** : l'histoire derrière le site.
- **Ambiance** : pluie, orage, feu, vagues et vent, à mélanger.

## Vie privée

Les enregistrements et les notes restent dans le navigateur (IndexedDB et localStorage). Il n'y a ni compte, ni serveur, ni statistiques.

## Comment les mesures fonctionnent

Le volume du micro est relevé environ toutes les 40 ms. Le site compare le bruit de fond et le volume de la voix pour placer un seuil, puis repère les silences d'au moins 0,35 seconde entre le premier et le dernier mot. Le débit est le nombre de mots du texte divisé par le temps de parole : il suppose que tout le texte a été lu.

## Technique

HTML, CSS et JavaScript, sans bibliothèque ni fichier audio. Web Audio, MediaRecorder, Canvas, SVG et IndexedDB.

```
index.html          les pages
style.css       les styles
mots.js          un mot par jour de l'année
cartes.js        les cartes
histoires.js     les histoires
coach.js         les conseils, les petits pas et la voix du coach
questions.js     les questions ouvertes
feuilleton.js    l'histoire à suivre
oral.js          la préparation d'un oral
pratique.js      la séance, la peur, l'oral, le rappel
recits.js        les soixante histoires vraies
roles.js         les métiers et le prompteur
sw.js               le site sans connexion
sons.js          les ambiances sonores, fabriquées par le navigateur
voix.js          le micro, les mesures et le stockage
laine.js         les animations du fil
app.js           la navigation et les pages
```

## Lancer le site

Ouvrir `index.html` dans un navigateur. En ligne, le micro demande une adresse en `https`, ce que GitHub Pages fournit.

Police : Livvic, sous licence SIL Open Font License (voir `LICENCE-Livvic.txt`).
