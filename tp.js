let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

// 1. Types
console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

// 2. Addition
console.log(prix + quantite);

// 3. Multiplication
console.log(prix * quantite);

// 4. Conversion explicite
prix = Number(prix);
quantite = Number(quantite);


// 5. Calculs
const montantHT = prix * quantite;
const montantTVA = montantHT * tauxTVA;
const montantTTC = montantHT + montantTVA; 
console.log("Montant HT :", montantHT);
console.log("Montant TVA :", montantTVA);
console.log("Montant TTC :", montantTTC);

// ex 3


const produit = {
  id: 1,
  nom: "Clavier",
  prix: 250,
  quantite: 2,
  categorie: "Informatique"
};


console.log(produit);


produit.prix = 280;


produit.disponible = true;


produit.description = null;


delete produit.categorie;

console.log(produit);
