const formulaire = document.getElementById("parametres");
const etat = document.getElementById("etat");
const champPopulation = document.getElementById("population");
const button = document.getElementById("lancer");

function lancerSimulation() {
  if (!formulaire.reportValidity()) {
    return;
  }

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

async function chargerVaccins() {
  const selectVirus = document.getElementById("virus");
  const selectVaccin = document.getElementById("vaccin");
  const champEfficacite = document.getElementById("efficacite-vaccin");
  const sourceVaccin = document.getElementById("source-vaccin");

  try {
    const response = await fetch("./vaccins.json");

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    const virus = [...new Set(data.flatMap((vaccin) => vaccin.maladies))];

    for (const maladie of virus) {
      const option = document.createElement("option");
      option.value = maladie;
      option.textContent = maladie;
      selectVirus.appendChild(option);
    }

    selectVirus.addEventListener("change", () => {
      selectVaccin.innerHTML =
        '<option value="">Sélectionner un vaccin</option>';
      sourceVaccin.textContent = "";
      champEfficacite.value = "";
      champEfficacite.readOnly = false;
      selectVaccin.disabled = true;

      const maladieSelectionnee = selectVirus.value;

      if (maladieSelectionnee === "") {
        return;
      }

      const vaccinsCorrespondants = data.filter((vaccin) =>
        vaccin.maladies.includes(maladieSelectionnee),
      );

      for (const vaccin of vaccinsCorrespondants) {
        const option = document.createElement("option");
        option.value = data.indexOf(vaccin);
        option.textContent = `${vaccin.nomVaccin} — ${vaccin.efficacite} % (${vaccin.cibleEfficacite})`;
        selectVaccin.appendChild(option);
      }

      selectVaccin.disabled = vaccinsCorrespondants.length === 0;
    });

    selectVaccin.addEventListener("change", () => {
      if (selectVaccin.value === "") {
        champEfficacite.value = "";
        sourceVaccin.textContent = "";
        champEfficacite.readOnly = false;
        return;
      }

      const vaccin = data[Number(selectVaccin.value)];
      sourceVaccin.textContent =
        `Source : ClinicalTrials.gov. ` +
        `Estimation utilisée à titre pédagogique.`;
      champEfficacite.value = vaccin.efficacite;
      champEfficacite.readOnly = true;
    });
  } catch (error) {
    sourceVaccin.textContent =
      "Données vaccinales indisponibles. Utilisez la saisie manuelle.";
    console.error(error);
  }
}

chargerVaccins();
