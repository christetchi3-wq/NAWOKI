document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (!menuToggle || !sidebar) return;

    // OUVRIR ET FERMER LE MENU

    menuToggle.addEventListener("click", function () {

        const isOpen = sidebar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // FERMER LE MENU APRES SELECTION

    const menuLinks = sidebar.querySelectorAll("a");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 768) {

                sidebar.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");

                menuToggle.textContent = "☰";

            }

        });

    });


    // FERMER LE MENU EN CLIQUANT A L'EXTERIEUR

    document.addEventListener("click", function (event) {

        const clickedInsideSidebar = sidebar.contains(event.target);
        const clickedMenuButton = menuToggle.contains(event.target);

        if (
            window.innerWidth <= 768 &&
            !clickedInsideSidebar &&
            !clickedMenuButton
        ) {

            sidebar.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

            menuToggle.textContent = "☰";

        }

    });

});// GESTION DE LA CAPACITÉ D'ACCUEIL

const studentCount = document.getElementById("studentCount");
const availablePlaces = document.getElementById("availablePlaces");
const capacityProgress = document.getElementById("capacityProgress");
const capacityStatus = document.getElementById("capacityStatus");
const capacityMessage = document.getElementById("capacityMessage");

const MAX_STUDENTS = 50;

// Nombre actuel d'élèves
let currentStudents = 0;

function updateCapacity() {

    const percentage = (currentStudents / MAX_STUDENTS) * 100;
    const remainingPlaces = MAX_STUDENTS - currentStudents;

    studentCount.textContent = currentStudents;
    availablePlaces.textContent = remainingPlaces + " places disponibles";

    capacityProgress.style.width = percentage + "%";

    if (currentStudents >= MAX_STUDENTS) {

        capacityStatus.textContent = "Capacité maximale atteinte";
        capacityStatus.style.background = "#FDE8E8";
        capacityStatus.style.color = "#D93025";

        capacityProgress.style.background = "#D93025";

        capacityMessage.textContent =
            "Votre quota est atteint. Aucune nouvelle affectation possible.";

    } else if (currentStudents >= 40) {

        capacityStatus.textContent = "Capacité bientôt atteinte";
        capacityStatus.style.background = "#FFF3CD";
        capacityStatus.style.color = "#A66B00";

        capacityProgress.style.background = "#F4B400";

        capacityMessage.textContent =
            "Attention ! Vous approchez de votre capacité maximale.";

    } else {

        capacityStatus.textContent = "Capacité disponible";
        capacityStatus.style.background = "#E6F7ED";
        capacityStatus.style.color = "#16834A";

        capacityProgress.style.background = "#3A86FF";

        capacityMessage.textContent =
            "Vous pouvez encore accueillir des élèves.";

    }

}

updateCapacity();

// GESTION DE LA LISTE DES ÉLÈVES

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("studentSearch");
    const gradeFilter = document.getElementById("gradeFilter");
    const studentsTableBody = document.getElementById("studentsTableBody");

    if (!searchInput || !gradeFilter || !studentsTableBody) {
        return;
    }

    const studentRows = Array.from(studentsTableBody.querySelectorAll("tr"));

    function filterStudents() {

        const searchValue = searchInput.value.toLowerCase().trim();
        const selectedGrade = gradeFilter.value;

        studentRows.forEach(function (row) {

            const studentName = row.querySelector(".student-identity strong")
                .textContent.toLowerCase();

            const studentGrade = row.cells[1].textContent.trim();

            const matchesName = studentName.includes(searchValue);

            const matchesGrade =
                selectedGrade === "all" || studentGrade === selectedGrade;

            row.style.display =
                matchesName && matchesGrade ? "" : "none";

        });

    }

    searchInput.addEventListener("input", filterStudents);
    gradeFilter.addEventListener("change", filterStudents);

});