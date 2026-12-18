// =====================================
// 1. MENU HAMBURGER
// =====================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("show");
    });
}


// =====================================
// 2. AFFICHAGE DES COURS
// =====================================

const coursesGrid = document.getElementById("coursesGrid");

const courses = [
    {
        name: "Mathématiques",
        description: "Découvre les nombres et les calculs.",
        icon: "fa-calculator",
        link: "cours-mathematiques.html"
    },
    {
        name: "Français",
        description: "Améliore ta lecture et ton écriture.",
        icon: "fa-book",
        link: "cours-francais.html"
    },
    {
        name: "Sciences",
        description: "Explore le monde qui t'entoure.",
        icon: "fa-flask",
        link: "cours-sciences.html"
    },
    {
        name: "Histoire-Géographie",
        description: "Découvre l'histoire et les pays.",
        icon: "fa-earth-africa",
        link: "cours-histoire.html"
    }
];

if (coursesGrid) {

    courses.forEach(function (course, index) {

        const card = document.createElement("div");

        card.classList.add("course-card");

        card.style.animationDelay = (index * 0.15) + "s";

        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");

        card.innerHTML = `
            <i class="fa-solid ${course.icon}"></i>

            <h3>${course.name}</h3>

            <p>${course.description}</p>

            <span class="course-link">
                Découvrir le cours
                <i class="fa-solid fa-arrow-right"></i>
            </span>
        `;

        function openCourse() {
            window.location.href = course.link;
        }

        card.addEventListener("click", openCourse);

        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                openCourse();
            }
        });

        coursesGrid.appendChild(card);

    });

}


// =====================================
// 3. BOUTON COMMENCER À APPRENDRE
// =====================================

const welcomeBtn = document.querySelector(".welcome-btn");

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", function () {
        window.location.href = "mes-cours-eleve.html";
    });
}


// =====================================
// 4. NAVIGATION SENKU
// =====================================

const senkuButton = document.getElementById("senkuButton");

if (senkuButton) {
    senkuButton.addEventListener("click", function () {
        window.location.href = "senku.html";
    });
}


// =====================================
// 5. NAVIGATION DES OUTILS
// =====================================

const toolButtons = document.querySelectorAll(".tool-card button");

if (toolButtons[0]) {
    toolButtons[0].addEventListener("click", function () {
        window.location.href = "resumes-ia.html";
    });
}

if (toolButtons[1]) {
    toolButtons[1].addEventListener("click", function () {
        window.location.href = "quiz-eleve.html";
    });
}


// =====================================
// 6. ANIMATION DU CERCLE
// =====================================

const progressCircle = document.querySelector(".progress-circle");

const progressValue = 0;

if (progressCircle) {

    progressCircle.style.background = `
        conic-gradient(
            #4A7C59 ${progressValue * 3.6}deg,
            #D7E5D9 ${progressValue * 3.6}deg
        )
    `;

}


// =====================================
// 7. BOUTON RETOUR
// =====================================

const backButton = document.getElementById("backButton");

if (backButton) {

    backButton.addEventListener("click", function () {

        const previousPage = document.referrer;

        if (
            previousPage &&
            new URL(previousPage).origin === window.location.origin &&
            previousPage !== window.location.href
        ) {

            window.history.back();

        } else {

            window.location.href = "dashboard-eleve.html";

        }

    });

}


// =====================================
// 8. RECHERCHE DES COURS
// =====================================

const searchInput = document.querySelector(".search-box input");

if (searchInput && coursesGrid) {

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        const courseCards = coursesGrid.querySelectorAll(".course-card");

        courseCards.forEach(function (card) {

            const courseName = card.querySelector("h3").textContent.toLowerCase();

            const courseDescription = card.querySelector("p").textContent.toLowerCase();

            if (
                courseName.includes(searchValue) ||
                courseDescription.includes(searchValue)
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// =====================================
// 9. MESSAGE DE BIENVENUE
// =====================================

console.log("Bienvenue dans EDUSIRA !");