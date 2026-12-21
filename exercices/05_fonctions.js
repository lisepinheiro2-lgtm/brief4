// EXEMPLES : définir une fonction, l'appeler et récupérer sa valeur.
// function doubler(nombre) {
//     let resultat = nombre * 2; // variable locale à la fonction
//     return resultat;
// }
// let valeur = doubler(5); // 5 est l'argument, nombre est le paramètre
// console.log(valeur); // 10
// console.log(doubler(7)); // 14 : réutiliser le même calcul
// Ne pas utiliser resultat hors de la fonction : sa portée est locale.

console.log(
  "Exercice : les valeurs sont provisoires tant que les TODO ne sont pas complétés.",
);

// Rappel : une fonction reçoit des paramètres et renvoie une valeur avec return.
function calculerPrix(prix, quantite) {
  return prix * quantite;
}
console.log("Exemple de fonction", calculerPrix(3, 4));

// Complétez simulation.js (dans le dossier parent), puis rechargez cette page.
// Ces objets contiennent les paramètres de départ des trois scénarios.
const scenarios = [
  { nom: "Optimiste", beta: 0.15, gamma: 0.2 },
  { nom: "Intermédiaire", beta: 0.3, gamma: 0.1 },
  { nom: "Pessimiste", beta: 0.5, gamma: 0.08 },
];
const population = 1000;
const infectesInitiaux = 10;
const duree = 90;
const tauxHospitalisation = 0.1;
const capaciteHospitaliere = 20;

for (let index = 0; index < scenarios.length; index++) {
  const scenario = scenarios[index];
  const historique = simuler(
    population,
    infectesInitiaux,
    scenario.beta,
    scenario.gamma,
    duree,
    tauxHospitalisation,
  );

  if (historique.length === duree + 1) {
    console.log(scenario.nom);
    const pic = trouverPic(historique);
    console.log("Pic", pic.maximum.toFixed(2), "Jour", pic.jourPic);
    console.log(
      "Hôpital",
      analyserSaturation(historique, capaciteHospitaliere),
    );
    console.log(
      "Pourcentage infecté",
      calculerPourcentageInfectes(historique, population).toFixed(2),
    );
  } else {
    console.log(
      scenario.nom,
      "- complétez le moteur pour obtenir les",
      duree + 1,
      "journées.",
    );
  }
}
