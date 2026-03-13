// Fonction appelée au clic sur le bouton "Afficher votre pyramide"
function construirePyramide() {
    // Récupère le nombre de lignes saisi par l'utilisateur et le convertit en nombre entier
    let nbLignes = parseInt(document.getElementById("ligne-pyramide").value);

    // Chaîne qui va contenir toute la pyramide
    let pyramide = "";

    // La chaîne de base contenant tous les symboles possibles
    let symboles = "*".repeat(nbLignes * 2 - 1);

    // On boucle pour chaque ligne de la pyramide
    for (let i = 1; i <= nbLignes; i++) {
        // On prend les i premiers symboles avec slice(0, i)
        let ligne = symboles.slice(0, i);

        // On ajoute la ligne + un saut de ligne à la pyramide
        pyramide += ligne + "\n";
    }

    // Affiche la pyramide dans le paragraphe "pyramide"
    // On utilise <pre> pour respecter les sauts de ligne
    document.getElementById("pyramide").innerHTML = "<pre>" + pyramide + "</pre>";
}
