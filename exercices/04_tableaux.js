// EXEMPLES : un tableau, un objet, puis un tableau d'objets.
// let notes = [12, 15, 10];
// console.log(notes[0]); // 12 : le premier indice est 0
// notes[1] = 16;        // modifier le deuxième élément
// notes.push(14);       // ajouter une valeur à la fin
// console.log(notes.length); // 4
// for (let i = 0; i < notes.length; i++) {
//     console.log(notes[i]);
// }
// const livre = { titre: "JavaScript", pages: 100 };
// console.log(livre.titre); // JavaScript
// livre.pages = 120; // modifier une propriété (const interdit de réaffecter livre)
// const livres = [livre, { titre: "SQL", pages: 80 }];
// console.log(livres[1].titre); // SQL
// for (let i = 0; i < livres.length; i++) {
//     console.log(livres[i].pages); // 120 puis 80
// }

console.log(
  "Exercice : les valeurs sont provisoires tant que les TODO ne sont pas complétés.",
);

// Rappel indépendant : un tableau de nombres, puis un objet, puis un tableau d'objets.
const temperatures = [18, 21, 19];
console.log(
  "Première température",
  temperatures[0],
  "Taille",
  temperatures.length,
);
const mesure = { heure: 8, temperature: 18 };
console.log("Heure", mesure.heure);
const mesures = [];
mesures.push(mesure);
console.log("Première mesure", mesures[0].temperature);
// Fin du rappel. Réutilisez votre code SIR de l'étape 3 ci-dessous.

const population = 1000;
const infectesInitiaux = 10;
const beta = 0.3;
const gamma = 0.1;
let S = population - infectesInitiaux;
let I = infectesInitiaux;
let R = 0;

const duree = 30;
const tauxHospitalisation = 0.1;
const capaciteHospitaliere = 20;

// Un tableau range des valeurs dans l'ordre. L'indice 0 désigne le premier élément.
// .length donne le nombre d'éléments. push() ajoute une valeur à la fin.
const historique = [];

// Un objet regroupe des valeurs nommées. Ici, resultat.jour lit la propriété jour.
const resultatInitial = {
  jour: 0,
  S: S,
  I: I,
  R: R,
  lits: Math.ceil(I * tauxHospitalisation),
};
historique.push(resultatInitial);

for (let jour = 1; jour <= duree; jour++) {
  // Les deux flux utilisent les effectifs du début de la journée.
  const nouvellesInfections = beta * I * (S / population);
  const nouveauxRetraits = I * gamma;
  S = S - nouvellesInfections;
  I = I + (nouvellesInfections - nouveauxRetraits);
  R = R + nouveauxRetraits;
  const lits = Math.ceil(I * tauxHospitalisation);

  const resultat = {
    jour,
    S,
    I,
    R,
    lits,
  };

  historique.push(resultat);
}

console.table(
  historique.map((n) => ({
    ...n,
    S: n.S.toFixed(2),
    I: n.I.toFixed(2),
    R: n.R.toFixed(2),
  })),
);

if (historique.length > 0) {
  let pic = historique[0];
  let joursSaturation = 0;

  // index désigne la position dans le tableau. La propriété jour vient de l'objet.
  for (let index = 0; index < historique.length; index++) {
    const resultat = historique[index];

    if (resultat.I > pic.I) {
      pic = resultat;
    }

    if (resultat.lits > capaciteHospitaliere) {
      joursSaturation++;
    }
  }

  console.log("Jour du pic", pic.jour, "Infectés au pic", pic.I.toFixed(2));
  console.log("Jours de saturation", joursSaturation);
}
