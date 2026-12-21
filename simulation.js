// EXEMPLE : une fonction peut retourner un objet.
// function mesurerRectangle(largeur, hauteur) {
//     let aire = largeur * hauteur;
//     let perimetre = (largeur + hauteur) * 2;
//     return { aire: aire, perimetre: perimetre };
// }
// const mesure = mesurerRectangle(3, 4);
// console.log(mesure.aire); // 12
// console.log(mesure.perimetre); // 14

// function déclare un calcul réutilisable. Les paramètres reçoivent les valeurs
// passées à l'appel. S, I, R et historique sont des variables locales à simuler.
// Une variable déclarée dans un bloc { } avec let ou const reste dans ce bloc.
// return remet le résultat à l'appelant, qui peut le stocker dans sa propre variable.
function simuler(
  population,
  infectesInitiaux,
  beta,
  gamma,
  duree,
  tauxHospitalisation,
  tauxVaccination = 0.4,
  efficaciteVaccin = 0.8,
) {
  let V = population * tauxVaccination;
  let S = population - infectesInitiaux - V;
  let I = infectesInitiaux;
  let R = 0;

  if (S < 0) {
    throw new Error(
      "Le nombre de vaccinés et d'infectés initiaux dépasse la population totale.",
    );
  }
  const historique = [];
  const lits = Math.ceil(I * tauxHospitalisation);

  const resultat = {
    jour: 0,
    S,
    I,
    R,
    V,
    lits,
  };

  historique.push(resultat);

  for (let jour = 1; jour <= duree; jour++) {
    // Les deux flux utilisent les effectifs du début de la journée.
    const nouvellesInfections = beta * I * (S / population);
    const nouvellesInfectionsVaccines =
      beta * I * (V / population) * (1 - efficaciteVaccin);
    const nouveauxRetraits = I * gamma;
    S = S - nouvellesInfections;
    I =
      I +
      (nouvellesInfections + nouvellesInfectionsVaccines - nouveauxRetraits);
    R = R + nouveauxRetraits;
    V = V - nouvellesInfectionsVaccines;
    const lits = Math.ceil(I * tauxHospitalisation);

    const resultat = {
      jour,
      S,
      I,
      R,
      V,
      lits,
    };

    historique.push(resultat);
  }
  return historique;
}

function trouverPic(historique) {
  if (historique.length === 0) {
    return null;
  }
  let maximum = historique[0].I;
  let jourPic = historique[0].jour;
  for (let index = 0; index < historique.length; index++) {
    const resultat = historique[index];

    if (resultat.I > maximum) {
      maximum = resultat.I;
      jourPic = resultat.jour;
    }
  }
  return { maximum: maximum, jourPic: jourPic };
}

function analyserSaturation(historique, capaciteHospitaliere) {
  let premierJour = null;
  let joursSaturation = 0;
  let besoinMax = 0;
  for (let index = 0; index < historique.length; index++) {
    const resultat = historique[index];
    if (resultat.lits > besoinMax) {
      besoinMax = resultat.lits;
    }

    if (resultat.lits > capaciteHospitaliere) {
      joursSaturation++;
      if (premierJour === null) {
        premierJour = resultat.jour;
      }
    }
  }
  return {
    premierJour: premierJour,
    joursSaturation: joursSaturation,
    besoinMax: besoinMax,
  };
}

function calculerPourcentageInfectes(historique, population) {
  if (historique.length === 0) {
    return null;
  }
  // Le dernier indice vaut longueur - 1. Les infectés initiaux font partie du total.
  const dernierJour = historique[historique.length - 1];
  const totalInfectes = population - (dernierJour.S + dernierJour.V);
  return (totalInfectes / population) * 100;
}
