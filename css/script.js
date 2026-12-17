console.log("NAWOKI : JavaScript est chargé !");
// FONCTION D'INSCRIPTION

const formulaire = document.getElementById("inscriptionForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmation = document.getElementById("confirm-password").value;
    const profil = document.getElementById("profil").value;

    if (password !== confirmation) {
        alert("Les mots de passe ne correspondent pas !");
        return;
    }

    alert("Les informations sont correctes !");

});


// FONCTION POUR AFFICHER LE MOT DE PASSE

function voirMotDePasse(id, oeil) {

    const champ = document.getElementById(id);

    if (champ.type === "password") {
        champ.type = "text";
        oeil.textContent = "🙈";
    } else {
        champ.type = "password";
        oeil.textContent = "👁️";
    }

}
// RÉCUPÉRER LES ÉLÉMENTS HTML

const profil = document.getElementById("profil");

const blocNiveauEleve = document.getElementById("blocNiveauEleve");

const blocNiveauEnseignant = document.getElementById("blocNiveauEnseignant");
// FONCTION POUR AFFICHER LES NIVEAUX SELON LE PROFIL

profil.addEventListener("change", function() {

    if (profil.value === "eleve") {

        blocNiveauEleve.hidden = false;
        blocNiveauEnseignant.hidden = true;

    } 
    
    else if (profil.value === "enseignant") {

        blocNiveauEleve.hidden = true;
        blocNiveauEnseignant.hidden = false;

    } 
    
    else {

        blocNiveauEleve.hidden = true;
        blocNiveauEnseignant.hidden = true;

    }

});