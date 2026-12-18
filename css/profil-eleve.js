document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // =====================================

    const profileForm = document.getElementById("profileForm");

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const studentLevel = document.getElementById("studentLevel");

    const displayName = document.getElementById("displayName");
    const displayClass = document.getElementById("displayClass");
    const displayEmail = document.getElementById("displayEmail");

    const profileAvatar = document.getElementById("profileAvatar");

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");


    // =====================================
    // 2. MENU HAMBURGER
    // =====================================

    if (menuToggle && sidebar) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {

            const isOpen = sidebar.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }


    // =====================================
    // 3. MISE À JOUR DU PROFIL
    // =====================================

    function updateProfile() {

        // Vérification des champs

        if (!firstName || !lastName || !email || !studentLevel) {
            return;
        }

        const first = firstName.value.trim();
        const last = lastName.value.trim();
        const mail = email.value.trim();
        const level = studentLevel.value;

        const fullName = `${first} ${last}`.trim();

        // Mise à jour du nom

        if (displayName) {
            displayName.textContent = fullName || "Nom de l'élève";
        }

        // Mise à jour de la classe

        if (displayClass) {
            displayClass.textContent = level
                ? "Élève en " + level
                : "Classe non renseignée";
        }

        // Mise à jour de l'adresse e-mail

        if (displayEmail) {
            displayEmail.textContent = mail || "Adresse e-mail non renseignée";
        }

        // Calcul des initiales

        const initials = (
            first.charAt(0) + last.charAt(0)
        ).toUpperCase();

        // Mise à jour de l'avatar principal

        if (profileAvatar) {
            profileAvatar.textContent = initials || "?";
        }

        // Mise à jour du nom dans la barre latérale

        const sidebarName = document.querySelector(".profile-info h3");

        if (sidebarName) {
            sidebarName.textContent = fullName || "Nom de l'élève";
        }

        // Mise à jour du nom dans la barre supérieure

        const topbarName = document.querySelector(".topbar-profile-info strong");

        if (topbarName) {
            topbarName.textContent = fullName || "Nom de l'élève";
        }

        // Mise à jour de l'avatar supérieur

        const topbarAvatar = document.querySelector(".topbar-avatar");

        if (topbarAvatar) {
            topbarAvatar.textContent = initials || "?";
        }

        // Mise à jour de l'avatar dans la sidebar

        const sidebarAvatar = document.querySelector(".profile-avatar");

        if (sidebarAvatar) {
            sidebarAvatar.textContent = initials || "?";
        }

    }


    // =====================================
    // 4. ENREGISTREMENT DU FORMULAIRE
    // =====================================

    if (profileForm) {

        profileForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Vérification des champs obligatoires

            if (!profileForm.checkValidity()) {

                profileForm.reportValidity();

                return;

            }

            updateProfile();

            showMessage(
                "Ton profil a été mis à jour avec succès !",
                "success"
            );

        });


        // =====================================
        // 5. BOUTON ANNULER
        // =====================================

        profileForm.addEventListener("reset", function () {

            setTimeout(function () {

                updateProfile();

                showMessage(
                    "Les modifications ont été annulées.",
                    "info"
                );

            }, 0);

        });

    }


    // =====================================
    // 6. MESSAGE DE CONFIRMATION
    // =====================================

    function showMessage(message, type) {

        let notification = document.getElementById("profileNotification");

        // Création de la notification si nécessaire

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "profileNotification";

            notification.setAttribute("role", "status");
            notification.setAttribute("aria-live", "polite");

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        // Style de la notification

        notification.style.position = "fixed";
        notification.style.top = "20px";
        notification.style.right = "20px";
        notification.style.maxWidth = "calc(100% - 40px)";
        notification.style.padding = "15px 22px";
        notification.style.borderRadius = "10px";
        notification.style.fontSize = "13px";
        notification.style.fontWeight = "600";
        notification.style.zIndex = "2000";
        notification.style.boxShadow = "0 5px 20px rgba(0,0,0,0.12)";
        notification.style.color = "#FFFFFF";

        notification.style.background =
            type === "success" ? "#4A7C59" : "#1E3A5F";

        notification.style.opacity = "1";

        // Suppression après quelques secondes

        clearTimeout(window.profileNotificationTimer);

        window.profileNotificationTimer = setTimeout(function () {

            notification.style.opacity = "0";

        }, 3000);

    }

});