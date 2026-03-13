// Récupère le texte du paragraphe "citation"
let citation = document.getElementById("citation").innerText;

// Supprime les caractères spéciaux (ponctuation) pour ne garder que les lettres et espaces
let citationPropre = citation.replace(/[^a-zA-ZÀ-ÿ ]/g, "");

// Découpe la phrase en tableau de mots grâce aux espaces
let tableauMots = citationPropre.split(" ");

// On part du principe que le premier mot est le plus long
let motLePlusLong = tableauMots[0];

// On parcourt tous les mots du tableau
for (let i = 1; i < tableauMots.length; i++) {
    // Si le mot actuel est plus long que le mot enregistré, on le remplace
    if (tableauMots[i].length > motLePlusLong.length) {
        motLePlusLong = tableauMots[i];
    }
}

// Affiche le mot le plus long dans le paragraphe "motPlusLong"
document.getElementById("motPlusLong").innerText = "Le mot le plus long est : " + motLePlusLong;
