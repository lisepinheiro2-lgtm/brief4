// Rappels facultatifs : ces exemples sont déjà complets et indépendants du SIR.
// Ouvrez la console avec F12, observez les résultats puis modifiez une valeur.
// Les accolades délimitent chaque exemple et permettent de réutiliser les noms.

// R1. Variables, affectation, types et calculs
{
    let prix = 4; // déclarer et affecter une valeur
    const quantite = 3; // constante : pas de nouvelle affectation
    console.log("Prix initial", prix);
    prix = 5; // modifier la valeur d'une variable existante
    let total = prix * quantite;
    console.log("Total", total); // 15
    let produit = "Cahier"; // chaîne de caractères
    let disponible = true; // booléen
    console.log(produit, disponible, typeof total);
    console.log(10 + 2, 10 - 2, 10 * 2, 10 / 2); // 12, 8, 20, 5
    // À vous : changez le prix et vérifiez le total.
}

// R2. Conditions et comparaisons
{
    let age = 17;
    console.log(age >= 18); // false
    if (age >= 18) {
        console.log("Majeur");
    } else {
        console.log("Mineur");
    }
    console.log(5 === 5); // true : égalité stricte
    console.log(5 !== 3); // true : différence
    console.log(age >= 12 && age < 18); // true : les deux conditions sont vraies
    console.log(Math.ceil(3.2)); // 4
    // À vous : testez les âges 18 et 20. Que se passe-t-il ?
}

// R3. Boucles et compteurs
{
    let compteur = 0;
    for (let n = 1; n <= 5; n++) {
        console.log(n);
        if (n > 3) {
            compteur = compteur + 1;
        }
    }
    console.log("Nombre de valeurs supérieures à 3", compteur); // 2
    let record = 12;
    let score = 15;
    if (score > record) {
        record = score;
    }
    console.log("Record", record); // 15
    // À vous : affichez de 1 à 10 et comptez les nombres supérieurs à 5.
}

// R4. Tableaux et indices
{
    const prenoms = ["Lina", "Sam", "Noa"];
    console.log(prenoms[0]); // Lina
    prenoms[1] = "Alex";
    prenoms.push("Mia");
    console.log(prenoms.length); // 4
    for (let i = 0; i < prenoms.length; i++) {
        console.log(prenoms[i]);
    }
    // À vous : ajoutez un prénom et affichez le dernier élément.
}

// R5. Objets et tableaux d'objets
{
    const personne = { nom: "Lina", age: 23 };
    console.log(personne.nom); // Lina
    personne.age = 24; // modifier une propriété
    const personnes = [];
    personnes.push(personne);
    personnes.push({ nom: "Sam", age: 20 });
    console.log(personnes[1].nom); // Sam
    for (let i = 0; i < personnes.length; i++) {
        console.log(personnes[i].nom, personnes[i].age);
    }
    // À vous : ajoutez une personne et affichez son âge.
}

// R6. Fonctions, paramètres, retour et portée
{
    function additionner(a, b) {
        let resultat = a + b; // variable locale
        return resultat;
    }
    let somme = additionner(3, 5);
    console.log(somme); // 8
    console.log(additionner(10, 2)); // 12
    // À vous : créez une fonction qui multiplie deux nombres.
}

// R7. DOM, valeurs des champs et événements
{
    const champ = document.getElementById("prenom");
    const message = document.getElementById("message");
    const bouton = document.getElementById("bonjour");
    function saluer() {
        message.textContent = "Bonjour " + champ.value;
    }
    bouton.addEventListener("click", saluer);
    console.log(Number("12") + 1); // 13 : conversion en nombre
    // À vous : changez le texte affiché lors du clic.
}
