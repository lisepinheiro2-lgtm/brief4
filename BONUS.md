# Missions d'évolution au choix

Choisis une mission, puis définis une petite amélioration réalisable et un test avec le formateur. Les exemples ci-dessous sont des pistes, pas des sous-tâches obligatoires. Tu peux commencer une mission adaptée à l'étape atteinte ou en proposer une autre. Le JSON reste facultatif.

## B1. Améliorer les indicateurs (conditions, boucles, tableaux)
Exemples : ajouter plusieurs niveaux d'alerte, estimer les lits manquants, trouver la plus longue période de saturation ou d'autres indicateurs utiles. Tester au moins un cas avec et un cas sans saturation.

## B2. Améliorer l'interface et la visualisation (HTML, CSS, DOM)
Exemples : messages colorés, tableau journalier, choix d'un scénario, courbe hospitalière, ergonomie mobile. Réutiliser les résultats du moteur et tester un changement de paramètres.

## B3. Comparer ou échanger des scénarios (fonctions, objets, JSON facultatif)
Exemples : comparer deux scénarios automatiquement, lire des paramètres depuis un fichier JSON ou exporter les résultats. Vérifier la cohérence entre les paramètres et les résultats affichés. Pour un JSON, utiliser les propriétés nom, population, infectesInitiaux, beta, gamma, duree, capaciteHospitaliere, tauxHospitalisation (taux entre 0 et 1).

## B4. Faire évoluer le modèle (algorithmique)
Exemples : vaccination initiale, confinement à partir d'un jour donné, recherche d'un taux évitant la saturation, tranches d'âge fictives. Expliciter les hypothèses, comparer au modèle initial et vérifier la conservation de la population. Si la vaccination est modélisée, ne pas compter les vaccinés non infectés comme des infections.
