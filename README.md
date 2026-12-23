# Brief 04 CDA : Révision JavaScript et simulation SIR

Tu rejoins Simplon Tech, entreprise fictive chargée par l’ECDC de réaliser un simulateur. En une journée, tu vas écrire les calculs, comparer des scénarios et les afficher dans une page web. Les hypothèses sont fictives et servent à travailler le code.

## Démarrer

1. Ouvre le dossier `apprenant` dans VS Code. Ouvre `index.html`, puis utilise **Open with Live Server** dans le menu contextuel.
2. Choisis l’exercice voulu depuis la page d’accueil. Ouvre la console du navigateur avec **F12**, puis l’onglet **Console**. Sur Windows, **Ctrl+Maj+J** l’ouvre directement dans Edge ou Chrome. Sur macOS, dans Chrome, utilise **⌘+Option+J**.
3. Lis les commentaires et remplace les valeurs provisoires indiquées par les TODO. Sauvegarde, puis regarde la console après le rechargement. Tu peux examiner un objet ou un tableau en le dépliant dans la console.
4. Si la console affiche une erreur, commence par la première et clique sur le lien vers la ligne concernée. Tu peux ajouter un `console.log()` juste avant cette ligne pour examiner les valeurs.

Utilise HTML, CSS, JavaScript natif, Live Server et la console. L’usage d’une IA générative est interdit aux apprenants pendant le brief.

## Parcours conseillé

Les rappels facultatifs sont accessibles depuis l'accueil (`exercices/rappels.html`). Les rappels contiennent des exemples fonctionnels et des petits défis facultatifs. Des exemples commentés sont aussi disponibles au début de chaque fichier JavaScript à compléter. Teste les TODO par petits groupes. Si une notion bloque durablement, sollicite le formateur : il peut te fournir un point de reprise, après avoir échangé avec toi sur ta difficulté. Tu n'es pas obligé d'atteindre la dernière étape.


Les cinq pages console chargent chacune leur exercice. Les étapes 6 et 7 se testent sur la page d’accueil à mesure que tu complètes les TODO.

| Étape | Fichier à compléter | Notions et objectif |
| --- | --- | --- |
| 1 : Variables et calculs | `exercices/01_variables.js` | Déclarer les effectifs et calculer un jour avec des nombres et des opérateurs. |
| 2 : Conditions | `exercices/02_conditions.js` | Comparer les infectés au seuil, arrondir les lits et choisir un message avec `if` et `else`. |
| 3 : Boucles | `exercices/03_boucles.js` | Compter les jours, suivre le maximum et repérer chaque dépassement de capacité. |
| 4 : Tableaux et objets | `exercices/04_tableaux.js` | Ajouter un objet par jour avec `push()` et parcourir l’historique par indice. |
| 5 : Fonctions | `simulation.js` ; page de test `exercices/05_fonctions.html` | Donner des paramètres au moteur, récupérer ses résultats et réutiliser les calculs dans trois scénarios. |
| 6 : DOM | `interface.js` | Lire les champs, lancer le moteur au clic et afficher les indicateurs dans la page. |
| 7 : Graphique | `interface.js` ; tracé fourni dans `visualisation.js` | Appeler le tracé avec l’historique du moteur. Modifie un taux et vérifie que les courbes changent. |

### 1 : Un jour dans le modèle SIR

Les **susceptibles** (S) peuvent être infectés. Les **infectés** (I) transmettent l’infection dans le modèle. Les **retirés** (R) sont sortis de la transmission.

Au jour 0, la population est de 1 000, dont 10 infectés et aucun retiré. Utilise `beta = 0.30` pour la transmission et `gamma = 0.10` pour le retrait. Sur une journée, calcule d’abord les deux flux avec les effectifs du début du jour.

- Nouvelles infections = β × I × S ÷ population
- Nouveaux retraits = γ × I
- S diminue du nombre de nouvelles infections.
- I augmente des nouvelles infections et diminue des nouveaux retraits.
- R augmente des nouveaux retraits.

Au jour 1 tu dois obtenir **2,97 nouvelles infections**, **1 retrait**, **S = 987,03**, **I = 11,97** et **R = 1**. Leur somme doit rester 1 000. Garde les décimales pour les calculs suivants.

### 2 : Comparer des valeurs

Le seuil d’alerte de cet exercice est fixé à 15 infectés. On estime que 10 % des infectés ont besoin d’un lit. Avec `Math.ceil()`, tout besoin fractionnaire est arrondi au lit supérieur. Il y a 20 lits disponibles.

| Valeur de I à essayer | Alerte infectés | Lits nécessaires | Capacité dépassée |
| ---: | --- | ---: | --- |
| 11,97 | Non | 2 | Non |
| 15 | Non | 2 | Non |
| 200 | Oui | 20 | Non |
| 205 | Oui | 21 | Oui |

### 3 et 4 : Simuler et conserver 30 jours d'évolution

Dans l'étape 3, fais d'abord le rappel 3A, puis complète les calculs et la boucle 3B sur 5 jours. Vérifie le jour 1 avec l'étape 1, puis passe à 30 jours. Ensuite seulement, complète 3C (pic) puis 3D (saturation). Les compteurs encore incomplets peuvent afficher des valeurs provisoires. Pour l'étape 4, observe d'abord le rappel sur les tableaux et objets ; reprends ensuite les calculs que tu as déjà écrits.

Petits défis au choix, dès que tu es prêt : pourcentage d'infectés, trois niveaux d'alerte, affichage des jours multiples de 5, affichage des cinq dernières journées. Ils ne sont pas obligatoires.

Inclus le jour 0 dans les affichages et les indicateurs. Si deux journées atteignent le même maximum, conserve la première. La capacité est dépassée quand le besoin en lits est strictement supérieur à 20. Si aucune journée ne dépasse cette capacité, le premier jour vaut `null` et le compteur vaut 0.

Avec les paramètres de l’étape 1, tu dois obtenir un pic de **315,94 infectés au jour 28**, une première saturation **au jour 20** et **11 jours** de saturation jusqu’à la fin de la simulation. À l’étape 4, le tableau contient **31 objets**, du jour 0 au jour 30. Au jour 30, tu dois lire environ **S = 261,53**, **I = 310,37**, **R = 428,09** et **32 lits**.

### 5 : Comparer les scénarios

Chaque scénario part de 1 000 personnes, dont 10 infectées, et dure 90 jours, avec 20 lits et un taux d’hospitalisation de 10 %. L’historique doit contenir 91 objets. Le pourcentage infecté inclut les infectés du jour 0, même s’ils ont quitté la catégorie I à la fin.

| Scénario      |    β |    γ |  Pic I | Jour du pic | Première saturation | Jours saturés | Besoin maximal | Population infectée |
| ------------- | ---: | ---: | -----: | ----------: | ------------------- | ------------: | -------------: | ------------------: |
| Optimiste     | 0,15 | 0,20 |  10,00 |           0 | Aucune              |             0 |              1 |              3,72 % |
| Intermédiaire | 0,30 | 0,10 | 315,94 |          28 | 20                  |            20 |             32 |             94,69 % |
| Pessimiste    | 0,50 | 0,08 | 578,96 |          17 | 10                  |            23 |             58 |             99,90 % |

### 6 et 7 : Vérifier dans la page

Utilise les valeurs par défaut pour retrouver le scénario intermédiaire. Les taux β et γ sont saisis entre 0 et 1. Le taux d’hospitalisation est saisi en pourcentage. Après les TODO du DOM, change les deux taux pour passer au scénario optimiste. Vérifie que le pic se déplace au jour 0 et que la saturation affiche « Aucun ». Une fois le tracé relié, les trois courbes doivent se dessiner à partir des journées que ton moteur a calculées.

## Bonus au choix

Choisis une [mission ouverte](BONUS.md) selon ton avancement. Tu peux proposer une autre évolution avec l'accord du formateur. Les JSON sont facultatifs.

## Organisation et rendu

Travail individuel avec entraide. Suis tes tâches dans Trello et indique les compétences CDA mobilisées (notamment C2, C3 et C9). Enrichis le dictionnaire commun de promotion, indique les sources réellement utilisées, conserve tes fichiers et note un test réalisé. Prépare une courte explication de ton code et d'une difficulté rencontrée.

## Ressources

- [JavaScript.info en français](https://fr.javascript.info/)
- [Guide JavaScript de MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide)
