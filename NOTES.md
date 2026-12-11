# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

La maquette mobile de 360 px sert de référence pour l’ordre des sections, la palette et les espacements. Sur un grand écran, la photo de l’accroche passe à droite et le carrousel affiche deux cartes à la fois.

## Le HTML

Les sept pages reprennent le contenu du kit. Les titres, les listes et les régions de page structurent le contenu. Nu HTML Checker n’a signalé aucune erreur.

## Le CSS

Une feuille commune contient les variables dans :root, les styles de base et les styles de chaque bloc. Grandstander sert aux titres et Lexend au texte courant. Sur mobile, les cartes gardent leur hauteur propre et le bouton de réservation occupe moins de place en largeur.

## Le défi de ma charte

Les cartes de cours sont légèrement inclinées en alternance avec rotate. Elles se redressent avec une courte transition au survol ou dès qu’un de leurs liens reçoit le focus au clavier. Quand le mouvement réduit est activé, les cartes restent droites et la transition est supprimée.

Les étapes de la première séance et les listes d’apprentissage des deux fiches utilisent counter() pour afficher les numéros dans des pastilles jaunes. Les étapes restent structurées en listes ordonnées dans le HTML.

## L’accessibilité

Chaque champ du formulaire a un libellé associé. Les textes alternatifs ont été vérifiés à partir des photos du kit.

## Le poids des pages

Les onze photos sont proposées en WebP, en 640 px et en 960 ou 1 200 px de large. Les versions 640 px totalisent 312 ko, contre 4,42 Mo pour les JPEG d’origine. Les images secondaires utilisent le chargement différé.

## Le JavaScript

Sur l’accueil, les boutons Précédent et Suivant font défiler le carrousel d’une carte avec scrollBy(). Le script désactive le bouton correspondant quand la liste atteint une extrémité et tient compte de la préférence de mouvement réduit.

Sur la page Les cours, le script lit le public et le niveau des cartes avec dataset. Quand on valide les filtres, il masque les cours qui ne correspondent pas et met à jour le compteur sans recharger la page. Sur la page 404, la recherche compare les mots saisis aux titres et mots-clés des pages, sans distinction de casse ni d’accent.

## L’IA

J’ai travaillé sur la maquette Figma, pris les décisions sur le rendu du site et comparé les pages à la maquette pour repérer les écarts. J’ai utilisé ChatGPT pour m’aider à comprendre certaines balises HTML et à trouver des solutions quand je bloquais. Je lui ai aussi confié des tâches ponctuelles, comme la recherche d’une vidéo de bloc et quelques retouches CSS. Il m’a également aidé à programmer le carrousel et la galerie de photos, que j’ai fait ajuster en fonction du résultat à l’écran.
