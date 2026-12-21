// EXEMPLES : comparer deux valeurs et choisir une action.
// let age = 17;
// console.log(age >= 18); // false ; = affecte, === compare
// if (age >= 18) {
//     console.log("Majeur");
// } else {
//     console.log("Mineur");
// }
// console.log(5 === 5);  // true
// console.log(5 !== 3);  // true
// console.log(3 < 5);    // true
// console.log(age >= 12 && age < 18); // true : les deux tests sont vrais
// console.log(Math.ceil(2.4)); // 3 : entier supérieur

console.log(
  "Exercice : les valeurs sont provisoires tant que les TODO ne sont pas complétés.",
);

// Modifiez I pour tester plusieurs observations, par exemple 11.97, 200 et 205.
let I = 205;
const seuilAlerte = 15;
const tauxHospitalisation = 0.1;
const capaciteHospitaliere = 20;

// Une comparaison produit un booléen (boolean), true ou false.
// > signifie « strictement supérieur ». >= inclut l'égalité. === teste l'égalité stricte.
// if exécute son bloc si la condition est vraie. else s'exécute dans l'autre cas.
if (I > seuilAlerte) {
  console.log("Alerte : le seuil d'infectés est dépassé.");
} else {
  console.log("Le seuil d'infectés est respecté.");
}

// Math.ceil arrondit vers l'entier supérieur. Par exemple Math.ceil(3.2) donne 4.
const lits = Math.ceil(I * tauxHospitalisation);
console.log("Lits nécessaires", lits);

if (lits > capaciteHospitaliere) {
  console.log("Capacité hospitalière dépassée.");
} else {
  console.log("Capacité hospitalière respectée.");
}
