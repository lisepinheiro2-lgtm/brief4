// EXEMPLES : déclarer, affecter, modifier et afficher une valeur.
// let points = 4;             // déclaration et affectation initiale
// points = 7;                 // nouvelle affectation : ne pas remettre let
// points = points + 2;        // lire l'ancienne valeur puis la remplacer
// const tarif = 5;            // valeur non réaffectable
// const total = points * tarif;
// console.log(total);         // affiche 45
// let prenom = "Lina";         // string : texte entre guillemets
// let actif = true;            // boolean : vrai ou faux
// console.log(typeof points); // affiche number
// console.log(10 + 3, 10 - 3, 10 * 3, 10 / 2); // 13, 7, 30, 5
// console.log((2 + 3) * 4);   // 20 : calculer la parenthèse en premier
// Retirez les // devant les instructions d'un exemple pour le tester.

console.log(
  "Exercice : les valeurs sont provisoires tant que les TODO ne sont pas complétés.",
);

// Déclarer une variable donne un nom à une valeur. Le signe = affecte la valeur.
// const empêche une nouvelle affectation. Avec let, on peut changer la valeur.
// 1000 et 0.30 sont des nombres (number). Le point marque les décimales en JavaScript.
const population = 1000;
const infectesInitiaux = 10;
const beta = 0.3;
const gamma = 0.1;
let S = population - infectesInitiaux;
let I = infectesInitiaux;
let R = 0;

// S compte les susceptibles, I les infectés, R les personnes retirées de la transmission.
// beta est le taux de transmission du modèle. gamma est son taux de retrait.
// * multiplie, / divise, + additionne et - soustrait.
// En JavaScript, * et / sont prioritaires sur + et -. Des parenthèses rendent un calcul explicite.
// Calculez les deux flux sur les mêmes effectifs de départ, puis mettez à jour les effectifs.
// Les deux flux utilisent les effectifs du début de la journée.
const nouvellesInfections = beta * I * (S / population);
const nouveauxRetraits = infectesInitiaux * gamma;

S = S - nouvellesInfections;
I = I + (nouvellesInfections - nouveauxRetraits);
R = R + nouveauxRetraits;

// Le texte entre guillemets est une chaîne (string). La console peut afficher texte et nombres.
console.log("Nouvelles infections", nouvellesInfections);
console.log("Nouveaux retraits", nouveauxRetraits);
console.log("Jour 1", "S", S, "I", I, "R", R);
console.log("Population totale", S + I + R);
