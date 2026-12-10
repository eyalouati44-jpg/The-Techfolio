# Portfolio personnel — The Techfolio

## Présentation

Ce projet est un portfolio personnel pour Eya Louati, étudiante en première année du cycle ingénieur en informatique. Le site présente son parcours académique, ses compétences, ses stages, ses activités, ses matières, ses passions et ses coordonnées.

## Fonctionnalités réalisées

- Création d'une structure multi-pages en HTML.
- Création d'une navigation commune vers toutes les sections du portfolio.
- Ajout d'un bandeau d'en-tête avec le logo personnalisé.
- Ajout d'un pied de page avec le copyright et les liens sociaux.
- Liaison de toutes les pages à une feuille de style commune : `style.css`.
- Mise en place d'un thème sombre par défaut.
- Mise en place d'un thème clair via des variables CSS.
- Ajout d'un bouton permettant de basculer entre les thèmes sombre et clair.
- Sauvegarde du thème choisi dans `localStorage`.
- Restauration automatique du thème enregistré lors du rechargement de la page.
- Ajout d'une présentation principale avec le titre « The Techfolio ».
- Ajout d'une présentation personnelle et de la phrase d'accroche.
- Ajout d'une carte de profil avec effet 3D au survol.
- Création d'une disposition responsive adaptée aux écrans mobiles.
- Ajout de liens vers LinkedIn, GitHub et Gmail.
- Ajout d'icônes pour les réseaux sociaux.

## Pages du site

| Page | Rôle |
|---|---|
| `accueil.html` | Page d'accueil et présentation principale |
| `parcours.html` | Parcours académique |
| `comptence.html` | Compétences techniques |
| `stages.html` | Expériences de stage |
| `evenement.html` | Événements et activités |
| `matieres.html` | Matières étudiées |
| `passions.html` | Passions et centres d'intérêt |
| `quiz.html` | Quiz |
| `contact.html` | Informations de contact |
| `IIT.html` | Présentation de l'IIT |

La navigation est présente sur les dix pages. Les pages secondaires disposent actuellement principalement de leur en-tête, de leur navigation, des paramètres et du pied de page ; leur contenu spécifique reste à compléter.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- Flexbox
- Variables CSS
- Media queries
- Transformations 3D CSS
- `localStorage`

## Structure du projet

```text
prj web/
├── accueil.html
├── parcours.html
├── comptence.html
├── stages.html
├── evenement.html
├── matieres.html
├── passions.html
├── quiz.html
├── contact.html
├── IIT.html
├── style.css
├── jscript.js
└── images/
    ├── LOGOeya.PNG
    ├── linkdin.webp
    ├── Instagram.webp
    ├── gmail.webp
    └── github.webp
```

## Design réalisé

- Palette sombre principale :
  - arrière-plan : `#101b32`
  - texte : `#ffffff`
  - cartes : `#1c2a45`
  - texte secondaire : `#b8c5d9`
  - accent : `#8faee8`
- Palette claire secondaire avec arrière-plan clair et bleu plus sombre.
- En-tête, contenu et pied de page séparés clairement.
- Navigation responsive avec retour à la ligne.
- Effets de survol sur les liens, boutons et réseaux sociaux.
- Transitions CSS entre les états et les thèmes.
- Carte de profil recto-verso avec effet de rotation sur l'axe Y.

## JavaScript réalisé

Le fichier `jscript.js` permet :

- de récupérer le thème enregistré ;
- d'appliquer automatiquement le thème clair ou sombre ;
- de changer l'icône du bouton selon le thème actif ;
- de sauvegarder le thème après un clic ;
- d'ajouter ou retirer la classe `light-theme` sur le corps de la page.

## Éléments encore à terminer

- Compléter le contenu de chaque page secondaire.
- Ajouter le contenu détaillé du parcours, des compétences, des stages, des événements, des matières, des passions, du quiz, du contact et de l'IIT.
- Implémenter le bouton de changement de langue `EN / FR`.
- Ajouter les fichiers d'image `eya.jpg` et `avatar.png`, référencés dans la page d'accueil.
- Corriger le lien présenté comme GitHub afin qu'il utilise réellement l'adresse GitHub appropriée.
- Vérifier les noms, les dimensions et les liens de toutes les images.
- Harmoniser la structure HTML des différentes pages avec celle de la page d'accueil.
- Ajouter les scripts nécessaires sur les pages qui utilisent les boutons de thème.
- Vérifier et corriger les titres HTML actuellement définis sur « Document ».

## Comment ouvrir le projet

Le portfolio charge ses traductions depuis des fichiers JSON avec `fetch`. Il doit donc être ouvert depuis un serveur HTTP local, et non en ouvrant directement `accueil.html` (URL `file://`).

Depuis le dossier du projet, lancez :

```powershell
py -m http.server 8000
```

Puis ouvrez `http://localhost:8000/accueil.html` dans le navigateur. Utilisez ensuite la navigation pour parcourir les différentes pages. Pour arrêter le serveur, revenez au terminal et appuyez sur `Ctrl+C`.
portfolio website built with css html css 
