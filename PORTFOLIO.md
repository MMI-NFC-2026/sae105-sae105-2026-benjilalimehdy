# Portfolio — SAÉ 105

## Mes apprentissages

| Apprentissage critique | Mon niveau | Ma preuve |
| --- | --- | --- |
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | Fait avec aide | Le commit `8f42f08` ajoute les six cours au carrousel. Les boutons ont été testés dans le navigateur en local avant le commit. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Fait avec aide | Dans [`petits-grimpeurs.html` aux lignes 51 à 54](petits-grimpeurs.html#L51-L54), la photo principale et sa légende sont regroupées avec les balises `figure` et `figcaption`. |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | Fait avec aide | Le commit `f12faee` répond au ticket #3. Le script [`src/js/galerie-cours.js`](src/js/galerie-cours.js) récupère les photos de la fiche et permet de les agrandir et de passer de l’une à l’autre. |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Fait avec aide | Le site est accessible en HTTPS sur [benjilali.fr](https://benjilali.fr/). Le commit `6ce05b9` ajoute cette adresse au README et renseigne l’hébergeur dans les mentions légales. |

## Ma trace — Relier mon domaine à Netlify

Vendredi, j’ai voulu ouvrir la page d’accueil de Dévers sur mon domaine `benjilali.fr`.<br>
Le site était déjà en ligne sur Netlify, mais Opera affichait une erreur quand j’ouvrais mon adresse.

J’ai choisi mon propre domaine pour avoir une adresse plus simple à partager.<br>
Avec l’aide de ChatGPT, j’ai relié le domaine que j’avais chez Infomaniak au site hébergé sur Netlify.<br>
J’ai compris qu’il fallait d’abord que le domaine pointe vers le site, puis que Netlify délivre le certificat HTTPS.<br>
J’ai réessayé dans Opera jusqu’à voir l’accueil s’afficher à la bonne adresse.<br>
La prochaine fois, je vérifierai séparément le DNS, le certificat et l’ouverture de la page pour savoir où ça bloque.

**Composante essentielle illustrée** — utiliser une solution d’hébergement standard pour mettre un site en ligne et vérifier qu’il est accessible sur son domaine.
