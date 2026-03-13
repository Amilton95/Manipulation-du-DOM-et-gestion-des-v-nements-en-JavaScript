// Fonction appelée au clic sur le bouton "palindrome"
function palindrome() {
    // Récupère le mot saisi par l'utilisateur
    let motSaisi = document.getElementById("id-mot-saisi").value;

    // Met le mot en minuscules pour comparer sans tenir compte des majuscules
    let motMinuscule = motSaisi.toLowerCase();

    // Inverse le mot : on le découpe en tableau de lettres, on inverse, puis on recolle
    let motInverse = motMinuscule.split("").reverse().join("");

    // Récupère le paragraphe où afficher le résultat
    let resultat = document.getElementById("resultat");

    // Compare le mot original (en minuscules) avec le mot inversé
    if (motMinuscule === motInverse) {
        resultat.innerText = '"' + motSaisi + '" est un palindrome !';
    } else {
        resultat.innerText = '"' + motSaisi + '" n\'est pas un palindrome.';
    }
}
