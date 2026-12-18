document.addEventListener("DOMContentLoaded", function () {

// =====================================
// 1. ELEMENTS HTML
// =====================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const backButton = document.getElementById("backButton");

const searchCourse = document.getElementById("searchCourse");
const subjectCards = document.querySelectorAll(".subject-card");
const filterButtons = document.querySelectorAll(".filter-btn");

const emptyState = document.getElementById("emptyState");
const subjectsCount = document.getElementById("subjectsCount");

// MATIERES

const subjectsGrid = document.getElementById("subjectsGrid");

// CHAPITRES

const chaptersSection = document.getElementById("chaptersSection");
const chaptersGrid = document.getElementById("chaptersGrid");
const selectedSubject = document.getElementById("selectedSubject");
const backToSubjects = document.getElementById("backToSubjects");

// LECONS

const lessonsSection = document.getElementById("lessonsSection");
const lessonsGrid = document.getElementById("lessonsGrid");
const backToChapters = document.getElementById("backToChapters");

const lessonSubject = document.getElementById("lessonSubject");
const selectedChapter = document.getElementById("selectedChapter");

// LECTEUR DE COURS

const lessonViewerSection = document.getElementById("lessonViewerSection");
const backToLessons = document.getElementById("backToLessons");

const viewerSubject = document.getElementById("viewerSubject");
const viewerLessonTitle = document.getElementById("viewerLessonTitle");
const viewerChapter = document.getElementById("viewerChapter");

const downloadLesson = document.getElementById("downloadLesson");
const askSenku = document.getElementById("askSenku");
const pdfPlaceholder = document.getElementById("pdfPlaceholder");

// AUTRES ELEMENTS

const coursesTools = document.querySelector(".courses-tools");
const sectionHeading = document.querySelector(".section-heading");
const recentCourses = document.querySelector(".recent-courses");


// =====================================
// 2. DONNEES DES CHAPITRES
// =====================================

const subjectsData = {

    "Mathématiques": [
        {
            title: "Les nombres entiers",
            description: "Comprendre et utiliser les grands nombres.",
            icon: "fa-calculator",
            lessons: 4
        },
        {
            title: "Les fractions",
            description: "Découvrir et manipuler les fractions.",
            icon: "fa-divide",
            lessons: 3
        },
        {
            title: "Les opérations",
            description: "Addition, soustraction, multiplication et division.",
            icon: "fa-square-root-variable",
            lessons: 5
        },
        {
            title: "La géométrie",
            description: "Étudier les figures géométriques.",
            icon: "fa-shapes",
            lessons: 4
        },
        {
            title: "Les mesures",
            description: "Apprendre à mesurer les longueurs et les masses.",
            icon: "fa-ruler",
            lessons: 3
        }
    ],

    "Français": [
        {
            title: "La grammaire",
            description: "Comprendre les règles de la langue française.",
            icon: "fa-book",
            lessons: 4
        },
        {
            title: "La conjugaison",
            description: "Apprendre à conjuguer les verbes.",
            icon: "fa-pen",
            lessons: 5
        },
        {
            title: "L'orthographe",
            description: "Améliorer son écriture.",
            icon: "fa-spell-check",
            lessons: 3
        },
        {
            title: "La compréhension de texte",
            description: "Lire et comprendre différents textes.",
            icon: "fa-book-open",
            lessons: 4
        }
    ],

    "Sciences": [
        {
            title: "Le corps humain",
            description: "Découvrir le fonctionnement du corps humain.",
            icon: "fa-heart-pulse",
            lessons: 3
        },
        {
            title: "Les plantes",
            description: "Comprendre la vie des végétaux.",
            icon: "fa-seedling",
            lessons: 3
        },
        {
            title: "Les animaux",
            description: "Explorer le monde animal.",
            icon: "fa-paw",
            lessons: 4
        },
        {
            title: "L'environnement",
            description: "Comprendre et protéger la nature.",
            icon: "fa-leaf",
            lessons: 3
        }
    ],

    "Histoire-Géographie": [
        {
            title: "La Côte d'Ivoire",
            description: "Découvrir son histoire et sa géographie.",
            icon: "fa-map",
            lessons: 4
        },
        {
            title: "Les continents",
            description: "Explorer les continents du monde.",
            icon: "fa-earth-africa",
            lessons: 3
        },
        {
            title: "Les grandes périodes historiques",
            description: "Découvrir les grandes périodes de l'histoire.",
            icon: "fa-landmark",
            lessons: 4
        }
    ],

    "Anglais": [
        {
            title: "Greetings",
            description: "Apprendre à saluer en anglais.",
            icon: "fa-comments",
            lessons: 3
        },
        {
            title: "Numbers and colors",
            description: "Découvrir les nombres et les couleurs.",
            icon: "fa-palette",
            lessons: 3
        },
        {
            title: "Daily activities",
            description: "Parler des activités quotidiennes.",
            icon: "fa-calendar-day",
            lessons: 4
        }
    ],

    "Éducation civique": [
        {
            title: "Les droits de l'enfant",
            description: "Découvrir les droits fondamentaux.",
            icon: "fa-child-reaching",
            lessons: 3
        },
        {
            title: "Les devoirs du citoyen",
            description: "Comprendre ses responsabilités.",
            icon: "fa-scale-balanced",
            lessons: 3
        },
        {
            title: "Le respect et le vivre-ensemble",
            description: "Apprendre les valeurs de la vie en société.",
            icon: "fa-handshake",
            lessons: 4
        }
    ]

};


// =====================================
// 3. MENU HAMBURGER
// =====================================

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("show");
    });

}


// =====================================
// 4. FERMETURE DU MENU SUR MOBILE
// =====================================

document.addEventListener("click", function (event) {

    if (!sidebar || !menuToggle) {
        return;
    }

    const clickOutside =
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target);

    if (clickOutside) {
        sidebar.classList.remove("show");
    }

});


// =====================================
// 5. BOUTON RETOUR DU NAVIGATEUR
// =====================================

if (backButton) {

    backButton.addEventListener("click", function () {

        if (
            document.referrer &&
            new URL(document.referrer).origin === window.location.origin &&
            document.referrer !== window.location.href
        ) {

            window.history.back();

        } else {

            window.location.href = "dashboard-eleve.html";

        }

    });

}


// =====================================
// 6. VARIABLES DE FILTRAGE
// =====================================

let currentFilter = "all";


// =====================================
// 7. NORMALISATION DE LA RECHERCHE
// =====================================

function normalizeText(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


// =====================================
// 8. FILTRAGE DES MATIERES
// =====================================

function filterSubjects() {

    if (!searchCourse || !subjectsCount || !emptyState) {
        return;
    }

    const searchValue = normalizeText(searchCourse.value);

    let visibleCount = 0;

    subjectCards.forEach(function (card) {

        const subjectName = normalizeText(
            card.dataset.matiere || ""
        );

        const subjectText = normalizeText(card.textContent);

        const isAvailable = card.dataset.disponible === "true";
        const isNew = card.dataset.nouveau === "true";

        const matchesSearch =
            subjectName.includes(searchValue) ||
            subjectText.includes(searchValue);

        let matchesFilter = true;

        if (currentFilter === "available") {
            matchesFilter = isAvailable;
        }

        if (currentFilter === "new") {
            matchesFilter = isNew;
        }

        if (matchesSearch && matchesFilter) {

            card.style.display = "flex";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    subjectsCount.textContent = visibleCount + " matière(s)";

    emptyState.style.display =
        visibleCount === 0 ? "block" : "none";

}


// =====================================
// 9. RECHERCHE
// =====================================

if (searchCourse) {

    searchCourse.addEventListener("input", function () {
        filterSubjects();
    });

}


// =====================================
// 10. BOUTONS DE FILTRE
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
// 11. AFFICHER LES CHAPITRES
// =====================================

function showChapters(subjectName) {

    if (
        !subjectsGrid ||
        !chaptersSection ||
        !chaptersGrid ||
        !selectedSubject
    ) {
        return;
    }

    const chapters = subjectsData[subjectName];

    if (!chapters) {
        return;
    }

    selectedSubject.textContent = subjectName;

    chaptersGrid.innerHTML = "";

    chapters.forEach(function (chapter, index) {

        const chapterCard = document.createElement("button");

        chapterCard.type = "button";
        chapterCard.className = "chapter-card";

        chapterCard.innerHTML = `

            <div class="chapter-number">
                Chapitre ${index + 1}
            </div>

            <div class="chapter-icon">
                <i class="fas ${chapter.icon}"></i>
            </div>

            <h3>${chapter.title}</h3>

            <p>${chapter.description}</p>

            <div class="chapter-footer">

                <span>
                    <i class="fas fa-book"></i>
                    ${chapter.lessons} leçons
                </span>

                <span class="chapter-discover">
                    Découvrir
                    <i class="fas fa-arrow-right"></i>
                </span>

            </div>

        `;

        chapterCard.addEventListener("click", function () {
            showLessons(subjectName, chapter);
        });

        chaptersGrid.appendChild(chapterCard);

    });

    subjectsGrid.style.display = "none";

    if (coursesTools) {
        coursesTools.style.display = "none";
    }

    if (sectionHeading) {
        sectionHeading.style.display = "none";
    }

    if (emptyState) {
        emptyState.style.display = "none";
    }

    if (recentCourses) {
        recentCourses.style.display = "none";
    }

    if (lessonsSection) {
        lessonsSection.style.display = "none";
    }

    if (lessonViewerSection) {
        lessonViewerSection.style.display = "none";
    }

    chaptersSection.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 12. AFFICHER LES LECONS
// =====================================

function showLessons(subjectName, chapter) {

    if (
        !lessonsSection ||
        !lessonsGrid ||
        !lessonSubject ||
        !selectedChapter ||
        !chaptersSection
    ) {
        return;
    }

    lessonSubject.textContent = subjectName;
    selectedChapter.textContent = chapter.title;

    lessonsGrid.innerHTML = "";

    for (let i = 1; i <= chapter.lessons; i++) {

        const lessonCard = document.createElement("button");

        lessonCard.type = "button";
        lessonCard.className = "lesson-card";

        const lessonTitle = chapter.title + " - Partie " + i;

        lessonCard.innerHTML = `

            <div class="lesson-icon">
                <i class="fas fa-file-pdf"></i>
            </div>

            <div class="lesson-content">

                <span>LEÇON ${i}</span>

                <h3>${lessonTitle}</h3>

                <p>
                    Découvre les notions essentielles
                    de cette leçon.
                </p>

            </div>

            <div class="lesson-action">
                <i class="fas fa-arrow-right"></i>
            </div>

        `;

        // OUVRIR LA LEÇON

        lessonCard.addEventListener("click", function () {

            showLessonViewer(
                subjectName,
                chapter.title,
                lessonTitle
            );

        });

        lessonsGrid.appendChild(lessonCard);

    }

    chaptersSection.style.display = "none";

    if (lessonViewerSection) {
        lessonViewerSection.style.display = "none";
    }

    lessonsSection.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 13. AFFICHER LE LECTEUR DE COURS
// =====================================

function showLessonViewer(subjectName, chapterTitle, lessonTitle) {

    if (
        !lessonViewerSection ||
        !viewerSubject ||
        !viewerLessonTitle ||
        !viewerChapter
    ) {
        console.error("Le lecteur de cours est introuvable dans le HTML.");
        return;
    }

    // REMPLIR LES INFORMATIONS

    viewerSubject.textContent = subjectName;
    viewerLessonTitle.textContent = lessonTitle;
    viewerChapter.textContent = chapterTitle;

    // AFFICHER LE MESSAGE DU PDF

    if (pdfPlaceholder) {

        pdfPlaceholder.style.display = "block";

        pdfPlaceholder.innerHTML = `

            <i class="fas fa-file-pdf"></i>

            <h3>Votre cours apparaîtra ici</h3>

            <p>
                Le document PDF sera disponible
                dès que votre enseignant l'aura publié.
            </p>

        `;

    }

    // MASQUER LA LISTE DES LECONS

    lessonsSection.style.display = "none";

    // AFFICHER LE LECTEUR

    lessonViewerSection.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// 14. CLIC SUR UNE MATIERE
// =====================================

subjectCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const subjectName = card.dataset.matiere;

        showChapters(subjectName);

    });

});


// =====================================
// 15. RETOUR AUX MATIERES
// =====================================

if (backToSubjects) {

    backToSubjects.addEventListener("click", function () {

        chaptersSection.style.display = "none";

        if (lessonsSection) {
            lessonsSection.style.display = "none";
        }

        if (lessonViewerSection) {
            lessonViewerSection.style.display = "none";
        }

        subjectsGrid.style.display = "grid";

        if (coursesTools) {
            coursesTools.style.display = "flex";
        }

        if (sectionHeading) {
            sectionHeading.style.display = "flex";
        }

        if (recentCourses) {
            recentCourses.style.display = "block";
        }

        filterSubjects();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 16. RETOUR AUX CHAPITRES
// =====================================

if (backToChapters) {

    backToChapters.addEventListener("click", function () {

        lessonsSection.style.display = "none";

        if (lessonViewerSection) {
            lessonViewerSection.style.display = "none";
        }

        chaptersSection.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 17. RETOUR AUX LECONS
// =====================================

if (backToLessons) {

    backToLessons.addEventListener("click", function () {

        lessonViewerSection.style.display = "none";

        lessonsSection.style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 18. BOUTON TELECHARGER
// =====================================

if (downloadLesson) {

    downloadLesson.addEventListener("click", function () {

        alert(
            "Le téléchargement sera disponible lorsque le document PDF sera publié par votre enseignant."
        );

    });

}


// =====================================
// 19. BOUTON DEMANDER A SENKU
// =====================================

if (askSenku) {

    askSenku.addEventListener("click", function () {

        alert(
            "SENKU sera bientôt disponible pour vous expliquer cette leçon et répondre à vos questions."
        );

    });

}


// =====================================
// 20. INITIALISATION
// =====================================

// CACHER LES SECTIONS SECONDAIRES AU DEMARRAGE

if (chaptersSection) {
    chaptersSection.style.display = "none";
}

if (lessonsSection) {
    lessonsSection.style.display = "none";
}

if (lessonViewerSection) {
    lessonViewerSection.style.display = "none";
}

// AFFICHER LES MATIERES

if (subjectsGrid) {
    subjectsGrid.style.display = "grid";
}

filterSubjects();

console.log(
    "EDUSIRA | Matières, chapitres, leçons et lecteur initialisés avec succès."
);

});