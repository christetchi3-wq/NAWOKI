document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MENU HAMBURGER
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("show");
    });


    // =====================================
    // 2. ELEMENTS HTML
    // =====================================

    const searchCourse = document.getElementById("searchCourse");

    const subjectCards = document.querySelectorAll(".subject-card");

    const filterButtons = document.querySelectorAll(".filter-btn");

    const emptyState = document.getElementById("emptyState");

    const subjectsCount = document.getElementById("subjectsCount");


    // =====================================
    // 3. VARIABLES
    // =====================================

    let currentFilter = "all";


    // =====================================
    // 4. FONCTION DE FILTRAGE
    // =====================================

    function filterSubjects() {

        const searchValue = searchCourse.value.toLowerCase().trim();

        let visibleCount = 0;


        subjectCards.forEach(function (card) {

            const subjectName = card.dataset.matiere.toLowerCase();

            const subjectText = card.textContent.toLowerCase();

            const isAvailable = card.dataset.disponible === "true";

            const isNew = card.dataset.nouveau === "true";


            // RECHERCHE

            const matchesSearch =
                subjectName.includes(searchValue) ||
                subjectText.includes(searchValue);


            // FILTRES

            let matchesFilter = true;

            if (currentFilter === "available") {
                matchesFilter = isAvailable;
            }

            if (currentFilter === "new") {
                matchesFilter = isNew;
            }


            // AFFICHAGE

            if (matchesSearch && matchesFilter) {

                card.style.display = "flex";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });


        // COMPTEUR

        subjectsCount.textContent = visibleCount + " matière(s)";


        // MESSAGE VIDE

        if (visibleCount === 0) {

            emptyState.style.display = "block";

        } else {

            emptyState.style.display = "none";

        }

    }


    // =====================================
    // 5. RECHERCHE
    // =====================================

    searchCourse.addEventListener("input", function () {

        filterSubjects();

    });


    // =====================================
    // 6. BOUTONS DE FILTRE
    // =====================================

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentFilter = button.dataset.filter;

            filterSubjects();

        });

    });


    // =====================================
    // 7. INITIALISATION
    // =====================================

    filterSubjects();


});