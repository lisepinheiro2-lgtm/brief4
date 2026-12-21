// EXEMPLES : répéter, compter et mémoriser une valeur.
// for (let n = 1; n <= 3; n++) {
//     console.log(n); // 1, 2, 3
// }
// let somme = 0;
// for (let n = 1; n <= 3; n++) {
//     somme = somme + n;
// }
// console.log(somme); // 6
// let stock = 4;
// stock++; // équivaut à stock = stock + 1
// console.log(stock); // 5
// let record = 12;
// let score = 15;
// if (score > record) {
//     record = score;
// }
// console.log(record); // 15
// let premierEvenement = null; // aucune valeur mémorisée pour l'instant
// console.log(premierEvenement === null); // true

console.log(
  "Exercice : les valeurs sont provisoires tant que les TODO ne sont pas complétés.",
);

// 3A. Rappel : essayez une boucle simple avant de lancer le modèle.
// La boucle commence à 1, continue tant que le test est vrai, puis augmente le compteur.
for (let numero = 1; numero <= 5; numero++) {
  console.log("Rappel : tour", numero);
}

const population = 1000;
const infectesInitiaux = 10;
const beta = 0.3;
const gamma = 0.1;
let S = population - infectesInitiaux;
let I = infectesInitiaux;
let R = 0;

// 3B. Commencez par 5 jours. Après vérification, remplacez 5 par 30.
const duree = 30;
const tauxHospitalisation = 0.1;
const capaciteHospitaliere = 20;

// 3C. Le maximum initial est le nombre d'infectés au jour 0.
let maximum = I;
let jourPic = 0;

// 3D. null signifie qu'aucun dépassement n'a encore été constaté.
let premierJour = null;
let joursSaturation = 0;
const litsJourZero = Math.ceil(I * tauxHospitalisation);
if (litsJourZero > capaciteHospitaliere) {
  premierJour = 0;
}
console.log(
  "Jour",
  0,
  "S",
  S.toFixed(2),
  "I",
  I.toFixed(2),
  "R",
  R.toFixed(2),
  "Lits",
  litsJourZero,
);

// 3B. Complétez d'abord la boucle et les cinq calculs SIR ; testez avant 3C et 3D.
for (let jour = 1; jour <= duree; jour++) {
  const nouvellesInfections = beta * I * (S / population);
  const nouveauxRetraits = I * gamma;
  S = S - nouvellesInfections;
  I = I + (nouvellesInfections - nouveauxRetraits);
  R = R + nouveauxRetraits;
  const lits = Math.ceil(I * tauxHospitalisation);
  console.log(
    "Jour",
    jour,
    "S",
    S.toFixed(2),
    "I",
    I.toFixed(2),
    "R",
    R.toFixed(2),
    "Lits",
    lits,
  );

  // 3C. Comparez le jour courant au record mémorisé. Gardez le premier jour en cas d'égalité.
  if (I > maximum) {
    jourPic = jour;
    maximum = I;
  }

  // 3D. Un compteur augmente d'une unité à chaque événement compté.
  if (lits > capaciteHospitaliere) {
    joursSaturation++;
    if (premierJour === null) {
      premierJour = jour;
    }
  }
}
console.log("Pic", maximum.toFixed(2), "Jour du pic", jourPic);
console.log(
  "Premier jour de saturation",
  premierJour,
  "Jours de saturation",
  joursSaturation,
);
