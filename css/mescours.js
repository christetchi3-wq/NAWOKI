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


    // =====================================
    // 2. CONFIGURATION
    // =====================================

    const STORAGE_KEY = "edusiraCourses";

    const allowedSubjects = [
        "Mathématiques",
        "Français",
        "Sciences",
        "Histoire-Géographie"
    ];

    const allowedLevels = [
        "CP1", "CP2", "CE1", "CE2", "CM1", "CM2"
    ];

    const subjectIcons = {
        "Mathématiques": "📐",
        "Français": "📖",
        "Sciences": "🔬",
        "Histoire-Géographie": "🌍"
    };


    // =====================================
    // 3. MENU MOBILE
    // =====================================

    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function () {

            const isOpen = sidebar.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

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

    }

    addCourseBtn.addEventListener("click", openPanel);

    closePanelBtn.addEventListener("click", closePanel);

    cancelCourseBtn.addEventListener("click", closePanel);

    panelOverlay.addEventListener("click", closePanel);

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && coursePanel.classList.contains("active")) {
            closePanel();
        }

    });


    // =====================================
    // 5. CHARGEMENT DES COURS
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
                ["published", "draft"].includes(course.status)

            );

        } catch (error) {

            console.error("Erreur de chargement :", error);

            return [];

        }

    }

    let courses = loadCourses();


    // =====================================
    // 6. SAUVEGARDE
    // =====================================

    function saveCourses() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(courses)
            );

            return true;

        } catch (error) {

            alert("Impossible de sauvegarder les cours.");

            console.error(error);

            return false;

        }

    }


    // =====================================
    // 7. STATISTIQUES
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
    // 8. CREATION DES ELEMENTS
    // =====================================

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) element.className = className;

        if (text !== undefined) element.textContent = text;

        return element;

    }


    // =====================================
    // 9. CREATION DES CARTES
    // =====================================

    function createCourseCard(course) {

        const card = createElement("article", "course-card");

        const banner = createElement(
            "div",
            "course-banner",
            course.icon || subjectIcons[course.subject] || "📚"
        );

        const info = createElement("div", "course-info");

        const title = createElement("h3", "", course.title);

        const subject = createElement("p", "", course.subject);

        const chapter = createElement(
            "p",
            "",
            "Chapitre : " + (course.chapter || "Non renseigné")
        );

        const lesson = createElement(
            "p",
            "",
            "Leçon : " + (course.lesson || "Non renseignée")
        );

        const level = createElement(
            "span",
            "course-level",
            course.level
        );

        const status = createElement(
            "span",
            "course-status " + course.status,
            course.status === "published" ? "Publié" : "Brouillon"
        );

        const meta = createElement("div", "course-meta");

        meta.append(level, status);


        // Actions

        const actions = createElement("div", "course-actions");

        const toggleBtn = createElement(
            "button",
            "edit-course",
            course.status === "published" ? "Dépublier" : "Publier"
        );

        toggleBtn.type = "button";

        toggleBtn.addEventListener("click", function () {

            course.status =
                course.status === "published" ? "draft" : "published";

            if (saveCourses()) render();

        });


        const deleteBtn = createElement(
            "button",
            "delete-course",
            "Supprimer"
        );

        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function () {

            if (confirm("Voulez-vous vraiment supprimer ce cours ?")) {

                courses = courses.filter(c => c.id !== course.id);

                if (saveCourses()) render();

            }

        });

        actions.append(toggleBtn, deleteBtn);

        info.append(
            title,
            subject,
            chapter,
            lesson,
            course.description
                ? createElement("p", "", course.description)
                : document.createDocumentFragment(),
            meta,
            actions
        );

        card.append(banner, info);

        return card;

    }


    // =====================================
    // 10. FILTRES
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
    // 11. AFFICHAGE
    // =====================================

    function render() {

        const filtered = getFilteredCourses();

        coursesGrid.innerHTML = "";

        filtered.forEach(course => {

            coursesGrid.appendChild(createCourseCard(course));

        });

        emptyCourses.style.display =
            filtered.length === 0 ? "block" : "none";

        updateStats();

    }


    // =====================================
    // 12. AJOUT D'UN COURS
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

        // Validation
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

        if (!["published", "draft"].includes(status)) {
            alert("Veuillez choisir un statut valide.");
            courseStatus.focus();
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
            icon: subjectIcons[subject] || "📚"
        };

        courses.push(newCourse);

        // Si la sauvegarde échoue, on annule l'ajout
        if (!saveCourses()) {
            courses.pop();
            return;
        }

        closePanel();
        render();

    });


    // =====================================
    // 13. EVENEMENTS DES FILTRES
    // =====================================

    courseSearch.addEventListener("input", render);
    subjectFilter.addEventListener("change", render);
    levelFilter.addEventListener("change", render);


    // =====================================
    // 14. AFFICHAGE INITIAL
    // =====================================

    render();

});