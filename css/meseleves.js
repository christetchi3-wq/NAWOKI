document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ÉLÉMENTS HTML
    // =====================================

    const searchInput = document.getElementById("studentSearch");
    const gradeFilter = document.getElementById("gradeFilter");
    const tableBody = document.getElementById("studentsTableBody");

    const totalStudents = document.getElementById("totalStudents");
    const studentsToSupport = document.getElementById("studentsToSupport");
    const averageProgress = document.getElementById("averageProgress");
    const availablePlaces = document.getElementById("availablePlaces");

    const MAX_STUDENTS = 50;


    // =====================================
    // 2. RECHERCHE ET FILTRAGE
    // =====================================

    function filterStudents() {

        const searchValue = searchInput.value.trim().toLowerCase();
        const selectedGrade = gradeFilter.value;

        const rows = tableBody.querySelectorAll("tr");

        rows.forEach(function (row) {

            const studentName = row.cells[0].textContent.toLowerCase();
            const studentGrade = row.cells[1].textContent.trim();

            const nameMatches = studentName.includes(searchValue);

            const gradeMatches =
                selectedGrade === "all" ||
                studentGrade === selectedGrade;

            row.hidden = !(nameMatches && gradeMatches);

        });

    }

    searchInput.addEventListener("input", filterStudents);
    gradeFilter.addEventListener("change", filterStudents);


    // =====================================
    // 3. STATISTIQUES AUTOMATIQUES
    // =====================================

    function updateStatistics() {

        const rows = Array.from(tableBody.querySelectorAll("tr"));

        // Nombre total d'élèves
        const total = rows.length;

        // Élèves à accompagner
        const supportCount = rows.filter(row =>
            row.querySelector(".status-warning")
        ).length;

        // Calcul de la progression moyenne
        let progressTotal = 0;

        rows.forEach(function (row) {

            const progressText = row.querySelector(".student-progress strong");

            if (progressText) {
                progressTotal += parseInt(progressText.textContent) || 0;
            }

        });

        const average = total > 0
            ? Math.round(progressTotal / total)
            : 0;

        // Calcul des places disponibles
        const available = Math.max(0, MAX_STUDENTS - total);

        // Mise à jour de l'affichage
        totalStudents.textContent = total;
        studentsToSupport.textContent = supportCount;
        averageProgress.textContent = average + "%";
        availablePlaces.textContent = available;

    }

    updateStatistics();


    // =====================================
    // 4. MENU MOBILE
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function () {

            const isOpen = sidebar.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }

});