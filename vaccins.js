const fs = require("node:fs");

function classifierEfficacite(titre, description) {
  const titreMin = (titre ?? "").toLowerCase();
  const texte = `${titre ?? ""} ${description ?? ""}`.toLowerCase();

  if (titreMin.includes("hospitalization")) {
    return "HOSPITALISATION";
  }

  if (titreMin.includes("severe")) {
    return "FORME_GRAVE";
  }

  if (
    texte.includes("symptoms") ||
    texte.includes("ili definition") ||
    texte.includes("ma-lrti")
  ) {
    return "SYMPTOMES";
  }

  if (titreMin.includes("against sars-cov-2 infection")) {
    return "INFECTION";
  }

  return "INDETERMINEE";
}

async function recupererVaccins(maladie) {
  let pageToken = null;
  const resultats = [];

  do {
    let url = `https://clinicaltrials.gov/api/v2/studies?query.cond=${encodeURIComponent(maladie)}&query.intr=vaccine&query.term=efficacy&filter.advanced=AREA%5BHasResults%5Dtrue%20AND%20AREA%5BPhase%5DPHASE3&pageSize=10&format=json`;

    if (pageToken) {
      url += `&pageToken=${encodeURIComponent(pageToken)}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status} pour ${maladie}`);
    }

    const data = await response.json();
    console.log(maladie, ":", data.studies?.length, "études sur cette page");

    for (const vaccin of data.studies) {
      const mesures =
        vaccin.resultsSection?.outcomeMeasuresModule?.outcomeMeasures ?? [];
      const interventions =
        vaccin.protocolSection?.armsInterventionsModule?.interventions ?? [];

      const vaccinsCandidats = interventions.filter(
        (intervention) =>
          intervention.type === "BIOLOGICAL" &&
          (intervention.name.toLowerCase().includes("vaccine") ||
            (intervention.description ?? "")
              .toLowerCase()
              .includes("vaccine")) &&
          !intervention.name.toLowerCase().includes("comparator") &&
          !intervention.name.toLowerCase().includes("placebo"),
      );

      for (const mesure of mesures) {
        const title = mesure.title ?? "";
        if (
          title.toLowerCase().includes("efficacy") &&
          Array.isArray(mesure.analyses)
        ) {
          for (const analyse of mesure.analyses) {
            const type = analyse.paramType ?? "";
            if (
              (type.toLowerCase().includes("vaccine efficacy") ||
                type.toLowerCase().includes("absolute efficacy")) &&
              vaccinsCandidats.length === 1
            ) {
              const resultat = {
                idEtude: vaccin.protocolSection.identificationModule.nctId,
                titre: mesure.title,
                efficacite: Number(analyse.paramValue),
                intervalleMin: Number(analyse.ciLowerLimit),
                intervalleMax: Number(analyse.ciUpperLimit),
                nomVaccin: vaccinsCandidats[0].name,
                typeVaccin: vaccinsCandidats[0].type,
                maladies: vaccin.protocolSection.conditionsModule.conditions,
                description: mesure.description,
                typeMesure: mesure.type,
                typeAnalyse: analyse.paramType,
                niveauConfiance: analyse.ciPctValue,
                cibleEfficacite: classifierEfficacite(
                  mesure.title,
                  mesure.description,
                ),
              };

              if (
                typeof analyse.paramValue === "string" &&
                analyse.paramValue.trim() !== "" &&
                Number.isFinite(resultat.efficacite) &&
                resultat.efficacite >= 0 &&
                resultat.efficacite <= 100
              ) {
                resultats.push(resultat);
              }
            }
          }
        }
      }
    }

    pageToken = data.nextPageToken ?? null;
  } while (pageToken);

  return resultats;
}

async function genererJson() {
  const maladies = [
    "Influenza",
    "COVID-19",
    "Rotavirus",
    "Respiratory Syncytial Virus",
    "Human Papillomavirus",
    "Hepatitis B",
    "Hepatitis A",
    "Varicella",
    "Measles",
    "Dengue",
  ];

  const tousResultats = [];

  for (const maladie of maladies) {
    try {
      const resultats = await recupererVaccins(maladie);
      console.log(maladie, ":", resultats.length, "résultats");
      tousResultats.push(...resultats);
    } catch (error) {
      console.error(maladie, ":", error.message);
    }
  }

  console.table(
    tousResultats.map((r) => ({
      vaccin: r.nomVaccin,
      efficacite: r.efficacite,
      cible: r.cibleEfficacite,
    })),
  );

  const vaccinsJson = JSON.stringify(tousResultats, null, 2);
  fs.writeFileSync("vaccins.json", vaccinsJson, "utf8");
}

genererJson();
