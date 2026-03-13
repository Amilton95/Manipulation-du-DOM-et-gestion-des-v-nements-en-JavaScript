// Tableau contenant la liste des mangas (document 5)
let mangas = ["Naruto", "One Piece", "DBZ", "Bleach", "HxH", "JJK", "Spy x Family", "Sakamoto Days", "JJBA", "HnK", "Boruto"];

// Fonction appelée au clic sur le bouton "Tirage au sort"
function tirage() {
    // Génère un nombre aléatoire entre 0 et la longueur du tableau - 1
    let indexAleatoire = Math.floor(Math.random() * mangas.length);

    // Récupère l'élément tiré au sort grâce à l'index aléatoire
    let mangaTire = mangas[indexAleatoire];

    // Affiche le manga tiré au sort dans le paragraphe "aleatoire"
    document.getElementById("aleatoire").innerText = "Le manga tiré au sort est : " + mangaTire;

    // Affiche aussi l'index pour info dans le paragraphe "affichage"
    document.getElementById("affichage").innerText = "Numéro tiré : " + (indexAleatoire + 1) + " / " + mangas.length;
}
