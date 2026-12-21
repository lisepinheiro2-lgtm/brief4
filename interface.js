// EXEMPLES : modifier le DOM, lire un champ, écouter un clic.
// Ces exemples utilisent les identifiants de la page rappels.html.
// Pour les tester, ouvrez cette page plutôt que l'interface du simulateur.
// HTML : <input id="prenom" value="Lina"><button id="bonjour">Saluer</button>
// HTML : <p id="message">En attente</p>
// const champ = document.getElementById("prenom");
// const texte = document.getElementById("message");
// const boutonExemple = document.getElementById("bonjour");
// function saluerExemple() {
//     texte.textContent = "Bonjour " + champ.value;
// }
// boutonExemple.addEventListener("click", saluerExemple);
// Pour un nombre : Number("12") donne 12. Sans conversion, "12" + 1 donne "121".
// Pour afficher deux décimales : (3.14159).toFixed(2) donne "3.14" (une chaîne).

// Étape 6 : Le DOM représente la page HTML sous forme d'objets manipulables en JavaScript.
// getElementById retrouve un élément par son attribut id. Il retourne null si l'id est introuvable.
const formulaire = document.getElementById("parametres");
const etat = document.getElementById("etat");
const champPopulation = document.getElementById("population");
const button = document.getElementById("lancer");

function lancerSimulation() {
  // Le navigateur vérifie les champs obligatoires, leurs bornes et le pas indiqué en HTML.
  if (!formulaire.reportValidity()) {
    return;
  }

  // .value donne une chaîne, même pour un champ numérique. Number() la convertit en nombre.
  const population = Number(champPopulation.value);
  const infectesInitiaux = Number(
    document.getElementById("infectes-initiaux").value,
  );
  const vaccinees =
    Number(document.getElementById("vaccines-initiaux").value) / 100;
  const tauxEfficacite =
    Number(document.getElementById("efficacite-vaccin").value) / 100;
  const beta = Number(document.getElementById("beta").value);
  const gamma = Number(document.getElementById("gamma").value);
  const duree = Number(document.getElementById("duree").value);
  const capaciteHospitaliere = Number(
    document.getElementById("capacite").value,
  );
  const tauxHospitalisation =
    Number(document.getElementById("taux-hospitalisation").value) / 100;

  if (beta === null || gamma === null) {
    etat.textContent = "Complétez la lecture des taux.";
    return;
  }
  if (infectesInitiaux > population) {
    etat.textContent =
      "Le nombre d’infectés initiaux doit rester inférieur ou égal à la population.";
    return;
  }

  try {
    const historique = simuler(
      population,
      infectesInitiaux,
      beta,
      gamma,
      duree,
      tauxHospitalisation,
      vaccinees,
      tauxEfficacite,
    );

    if (historique.length !== duree + 1) {
      etat.textContent =
        "Le moteur doit retourner le jour 0 et chaque journée de la simulation.";
      return;
    }

    const pic = trouverPic(historique);
    const saturation = analyserSaturation(historique, capaciteHospitaliere);
    const pourcentage = calculerPourcentageInfectes(historique, population);
    if (pic === null || saturation === null || pourcentage === null) {
      etat.textContent = "Complétez les fonctions d’analyse de l’étape 5.";
      return;
    }

    // textContent remplace le texte affiché dans l'élément. toFixed(2) formate l'affichage.
    const elementMaximum = document.getElementById("maximum");
    elementMaximum.textContent = pic.maximum.toFixed(2);
    const jourPic = document.getElementById("jour-pic");
    jourPic.textContent = pic.jourPic;
    const premierJour = document.getElementById("premier-jour");
    premierJour.textContent =
      saturation.premierJour === null
        ? "Aucune saturation."
        : saturation.premierJour;
    const joursSaturation = document.getElementById("jours-saturation");
    joursSaturation.textContent = saturation.joursSaturation;
    const besoinMax = document.getElementById("besoin-max");
    besoinMax.textContent = saturation.besoinMax;
    etat.textContent = "Simulation terminée sur " + duree + " jours.";
    const infectes = document.getElementById("pourcentage");
    infectes.textContent = pourcentage.toFixed(2) + "%";

    tracerGraphique(historique, population);
  } catch (erreur) {
    document.getElementById("etat").textContent = erreur.message;
  }
}

button.addEventListener("click", lancerSimulation);
