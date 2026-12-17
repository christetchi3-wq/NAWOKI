document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. ELEMENTS HTML
    // =====================================

    const coursesGrid = document.getElementById("coursesGrid");
    const emptyCourses = document.getElementById("emptyCourses");

    const addCourseBtn = document.getElementById("addCourseBtn");
    const courseSearch = document.getElementById("courseSearch");
    const subjectFilter = document.getElementById("subjectFilter");
    const levelFilter = document.getElementById("levelFilter");

    const totalCourses = document.getElementById("totalCourses");
    const publishedCourses = document.getElementById("publishedCourses");
    const draftCourses = document.getElementById("draftCourses");
    const totalLevels = document.getElementById("totalLevels");

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarCloseBtn = document.querySelector(".sidebar-header button");

    // Panneau
    const coursePanel = document.getElementById("coursePanel");
    const panelOverlay = document.getElementById("panelOverlay");
    const closePanelBtn = document.getElementById("closePanelBtn");
    const cancelCourseBtn = document.getElementById("cancelCourseBtn");
    const courseForm = document.getElementById("courseForm");

    // Champs
    const courseName = document.getElementById("courseName");
    const courseSubject = document.getElementById("courseSubject");
    const courseLevel = document.getElementById("courseLevel");
    const courseChapter = document.getElementById("courseChapter");
    const courseLesson = document.getElementById("courseLesson");
    const courseDescription = document.getElementById("courseDescription");
    const courseStatus = document.getElementById("courseStatus");

    // Gestion PDF
    const coursePDF = document.getElementById("coursePDF");
    const pdfFileName = document.getElementById("pdfFileName");

    // Vérification : un id manquant dans le HTML est signalé clairement
    const required = {
        coursesGrid, emptyCourses, addCourseBtn, courseSearch, subjectFilter,
        levelFilter, totalCourses, publishedCourses, draftCourses, totalLevels,
        coursePanel, panelOverlay, closePanelBtn, cancelCourseBtn, courseForm,
        courseName, courseSubject, courseLevel, courseChapter, courseLesson,
        courseDescription, courseStatus, coursePDF, pdfFileName
    };

    const missing = Object.keys(required).filter(key => !required[key]);

    if (missing.length > 0) {
        console.error("Éléments HTML introuvables (vérifie les id) :", missing.join(", "));
        return;
    }


    // =====================================
    // 2. CONFIGURATION
    // =====================================

    const STORAGE_KEY = "edusiraCourses";
    const NO_FILE_TEXT = "Aucun fichier sélectionné.";

    const allowedSubjects = [
        "Mathématiques",
        "Français",
        "Sciences",
        "Histoire-Géographie"
    ];

    const allowedLevels = [
        "CP1", "CP2", "CE1", "CE2", "CM1", "CM2"
    ];

    const allowedStatuses = ["published", "draft"];

    const subjectIcons = {
        "Mathématiques": "📐",
        "Français": "📖",
        "Sciences": "🔬",
        "Histoire-Géographie": "🌍"
    };


    // =====================================
    // 3. MENU MOBILE
    // =====================================

    function setSidebar(open) {

        sidebar.classList.toggle("show", open);

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", String(open));
        }

    }

    if (menuToggle && sidebar) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            setSidebar(!sidebar.classList.contains("show"));

        });

        // Bouton de fermeture dans la barre latérale
        if (sidebarCloseBtn) {
            sidebarCloseBtn.addEventListener("click", function () {
                setSidebar(false);
            });
        }

        // Clic en dehors de la barre latérale
        document.addEventListener("click", function (event) {

            if (
                sidebar.classList.contains("show") &&
                !sidebar.contains(event.target)
            ) {
                setSidebar(false);
            }

        });

        // Retour en affichage ordinateur
        window.addEventListener("resize", function () {

            if (window.innerWidth > 900) setSidebar(false);

        });

    }


    // =====================================
    // 4. GESTION DU PANNEAU
    // =====================================

    function openPanel() {

        coursePanel.classList.add("active");
        panelOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

        courseName.focus();

    }

    function closePanel() {

        coursePanel.classList.remove("active");
        panelOverlay.classList.remove("active");

        document.body.style.overflow = "";

        courseForm.reset();

        pdfFileName.textContent = NO_FILE_TEXT;

    }

    addCourseBtn.addEventListener("click", openPanel);

    closePanelBtn.addEventListener("click", closePanel);

    cancelCourseBtn.addEventListener("click", closePanel);

    panelOverlay.addEventListener("click", closePanel);

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        if (coursePanel.classList.contains("active")) closePanel();

        if (sidebar) setSidebar(false);

    });


    // =====================================
    // 5. GESTION DU FICHIER PDF
    // =====================================

    function isPDFFile(file) {

        return (
            file.type === "application/pdf" ||
            file.name.toLowerCase().endsWith(".pdf")
        );

    }

    coursePDF.addEventListener("change", function () {

        const file = coursePDF.files[0];

        if (!file) {

            pdfFileName.textContent = NO_FILE_TEXT;

            return;

        }

        if (!isPDFFile(file)) {

            alert("Veuillez sélectionner un fichier PDF valide.");

            coursePDF.value = "";

            pdfFileName.textContent = NO_FILE_TEXT;

            return;

        }

        pdfFileName.textContent = "📄 " + file.name;

    });


    // =====================================
    // 6. CHARGEMENT DES COURS
    // =====================================

    function loadCourses() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return [];

            const parsed = JSON.parse(saved);

            if (!Array.isArray(parsed)) return [];

            return parsed.filter(course =>

                course &&
                typeof course === "object" &&
                typeof course.id === "string" &&
                typeof course.title === "string" &&
                allowedSubjects.includes(course.subject) &&
                allowedLevels.includes(course.level) &&
                allowedStatuses.includes(course.status)

            );

        } catch (error) {

            console.error("Erreur de chargement :", error);

            return [];

        }

    }

    let courses = loadCourses();


    // =====================================
    // 7. SAUVEGARDE
    // =====================================

    function saveCourses() {

        try {

            localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));

            return true;

        } catch (error) {

            alert("Impossible de sauvegarder les cours.");

            console.error(error);

            return false;

        }

    }


    // =====================================
    // 8. STATISTIQUES
    // =====================================

    function updateStats() {

        totalCourses.textContent = courses.length;

        publishedCourses.textContent =
            courses.filter(c => c.status === "published").length;

        draftCourses.textContent =
            courses.filter(c => c.status === "draft").length;

        totalLevels.textContent =
            new Set(courses.map(c => c.level)).size;

    }


    // =====================================
    // 9. CREATION DES ELEMENTS
    // =====================================

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) element.textContent = text;

        return element;

    }


    // =====================================
    // 10. CREATION DES CARTES
    // =====================================

    function createCourseCard(course) {

        const card = createElement("article", "course-card");

        const banner = createElement(
            "div",
            "course-banner",
            course.icon || subjectIcons[course.subject] || "📚"
        );

        const info = createElement("div", "course-info");

        const parts = [
            createElement("h3", "", course.title),
            createElement("p", "", course.subject),
            createElement("p", "", "Chapitre : " + (course.chapter || "Non renseigné")),
            createElement("p", "", "Leçon : " + (course.lesson || "Non renseignée"))
        ];

        if (course.description) {
            parts.push(createElement("p", "", course.description));
        }

        if (course.pdfName) {
            parts.push(createElement("p", "", "📄 " + course.pdfName));
        }

        // Niveau et statut
        const level = createElement("span", "course-level", course.level);

        const status = createElement(
            "span",
            "course-status " + course.status,
            course.status === "published" ? "Publié" : "Brouillon"
        );

        const meta = createElement("div", "course-meta");

        meta.append(level, status);

        parts.push(meta);

        // Actions
        const actions = createElement("div", "course-actions");

        const toggleBtn = createElement(
            "button",
            "edit-course",
            course.status === "published" ? "Dépublier" : "Publier"
        );

        toggleBtn.type = "button";

        toggleBtn.addEventListener("click", function () {

            const previous = course.status;

            course.status = previous === "published" ? "draft" : "published";

            if (saveCourses()) {
                render();
            } else {
                course.status = previous; // annule si la sauvegarde échoue
            }

        });

        const deleteBtn = createElement("button", "delete-course", "Supprimer");

        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function () {

            if (!confirm("Voulez-vous vraiment supprimer ce cours ?")) return;

            const backup = courses;

            courses = courses.filter(c => c.id !== course.id);

            if (saveCourses()) {
                render();
            } else {
                courses = backup; // annule si la sauvegarde échoue
            }

        });

        actions.append(toggleBtn, deleteBtn);

        parts.push(actions);

        info.append(...parts);

        card.append(banner, info);

        return card;

    }


    // =====================================
    // 11. FILTRES
    // =====================================

    function getFilteredCourses() {

        const search = courseSearch.value.trim().toLowerCase();

        const subject = subjectFilter.value;

        const level = levelFilter.value;

        return courses.filter(course =>

            (
                course.title.toLowerCase().includes(search) ||
                (course.chapter || "").toLowerCase().includes(search) ||
                (course.lesson || "").toLowerCase().includes(search)
            ) &&

            (!subject || subject === "all" || course.subject === subject) &&

            (!level || level === "all" || course.level === level)

        );

    }


    // =====================================
    // 12. AFFICHAGE
    // =====================================

    function render() {

        const filtered = getFilteredCourses();

        coursesGrid.replaceChildren();

        filtered.forEach(course => {

            coursesGrid.appendChild(createCourseCard(course));

        });

        emptyCourses.style.display =
            filtered.length === 0 ? "block" : "none";

        updateStats();

    }


    // =====================================
    // 13. AJOUT D'UN COURS
    // =====================================

    courseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = courseName.value.trim();
        const subject = courseSubject.value;
        const level = courseLevel.value;
        const chapter = courseChapter.value.trim();
        const lesson = courseLesson.value.trim();
        const description = courseDescription.value.trim();
        const status = courseStatus.value;

        if (!title) {

            alert("Veuillez saisir le nom du cours.");

            courseName.focus();

            return;

        }

        if (!allowedSubjects.includes(subject)) {

            alert("Veuillez choisir une matière valide.");

            courseSubject.focus();

            return;

        }

        if (!allowedLevels.includes(level)) {

            alert("Veuillez choisir un niveau valide.");

            courseLevel.focus();

            return;

        }

        if (!allowedStatuses.includes(status)) {

            alert("Veuillez choisir un statut valide.");

            courseStatus.focus();

            return;

        }

        const pdfFile = coursePDF.files[0];

        if (!pdfFile) {

            alert("Veuillez sélectionner le document PDF du cours.");

            coursePDF.focus();

            return;

        }

        if (!isPDFFile(pdfFile)) {

            alert("Le document doit être au format PDF.");

            coursePDF.value = "";

            pdfFileName.textContent = NO_FILE_TEXT;

            coursePDF.focus();

            return;

        }

        const newCourse = {

            id: (window.crypto && crypto.randomUUID)
                ? crypto.randomUUID()
                : "course-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),

            title: title,
            subject: subject,
            level: level,
            chapter: chapter,
            lesson: lesson,
            description: description,
            status: status,

            icon: subjectIcons[subject] || "📚",
            createdAt: new Date().toISOString(),

            // Informations du PDF (le fichier lui-même n'est pas stocké)
            pdfName: pdfFile.name,
            pdfType: pdfFile.type,
            pdfSize: pdfFile.size

        };

        courses.push(newCourse);

        if (!saveCourses()) {

            courses.pop();

            return;

        }

        closePanel();

        render();

    });


    // =====================================
    // 14. EVENEMENTS DES FILTRES
    // =====================================

    courseSearch.addEventListener("input", render);

    subjectFilter.addEventListener("change", render);

    levelFilter.addEventListener("change", render);


    // =====================================
    // 15. AFFICHAGE INITIAL
    // =====================================

    render();

});