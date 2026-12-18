/* =========================================
EDUSIRA - MES RESULTATS ELEVE
Données fictives pour le prototype
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. RECUPERATION DES ELEMENTS HTML
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    const generalAverage = document.getElementById("generalAverage");
    const totalQuizzes = document.getElementById("totalQuizzes");
    const successRate = document.getElementById("successRate");
    const bestScore = document.getElementById("bestScore");

    const subjectProgress = document.getElementById("subjectProgress");

    const subjectFilter = document.getElementById("subjectFilter");
    const resultsTableBody = document.getElementById("resultsTableBody");
    const emptyHistory = document.getElementById("emptyHistory");

    const resultModal = document.getElementById("resultModal");
    const closeModal = document.getElementById("closeModal");
    const modalDetails = document.getElementById("modalDetails");


    // =====================================
    // 2. DONNEES FICTIVES DES EVALUATIONS
    // =====================================

    const resultsData = [

        {
            id: 1,
            title: "Les opérations décimales",
            subject: "Mathématiques",
            date: "18/12/2026",
            score: 18,
            total: 20,
            correctAnswers: 9,
            totalQuestions: 10,
            duration: "12 minutes"
        },

        {
            id: 2,
            title: "La grammaire française",
            subject: "Français",
            date: "16/12/2026",
            score: 15,
            total: 20,
            correctAnswers: 15,
            totalQuestions: 20,
            duration: "15 minutes"
        },

        {
            id: 3,
            title: "Le corps humain",
            subject: "Sciences",
            date: "14/12/2026",
            score: 12,
            total: 20,
            correctAnswers: 6,
            totalQuestions: 10,
            duration: "10 minutes"
        },

        {
            id: 4,
            title: "Les régions de Côte d'Ivoire",
            subject: "Histoire-Géographie",
            date: "12/12/2026",
            score: 17,
            total: 20,
            correctAnswers: 17,
            totalQuestions: 20,
            duration: "18 minutes"
        },

        {
            id: 5,
            title: "English vocabulary",
            subject: "Anglais",
            date: "10/12/2026",
            score: 14,
            total: 20,
            correctAnswers: 7,
            totalQuestions: 10,
            duration: "9 minutes"
        },

        {
            id: 6,
            title: "Les droits et devoirs de l'enfant",
            subject: "Éducation civique",
            date: "08/12/2026",
            score: 9,
            total: 20,
            correctAnswers: 9,
            totalQuestions: 20,
            duration: "14 minutes"
        },

        {
            id: 7,
            title: "Les fractions",
            subject: "Mathématiques",
            date: "05/12/2026",
            score: 16,
            total: 20,
            correctAnswers: 8,
            totalQuestions: 10,
            duration: "11 minutes"
        },

        {
            id: 8,
            title: "La conjugaison",
            subject: "Français",
            date: "02/12/2026",
            score: 13,
            total: 20,
            correctAnswers: 13,
            totalQuestions: 20,
            duration: "13 minutes"
        }

    ];


    // =====================================
    // 3. CONFIGURATION DES MATIERES
    // =====================================

    const subjectsConfig = [

        {
            name: "Mathématiques",
            icon: "fa-calculator",
            className: "math-icon"
        },

        {
            name: "Français",
            icon: "fa-book-open",
            className: "french-icon"
        },

        {
            name: "Sciences",
            icon: "fa-flask",
            className: "science-icon"
        },

        {
            name: "Histoire-Géographie",
            icon: "fa-globe-africa",
            className: "history-icon"
        },

        {
            name: "Anglais",
            icon: "fa-language",
            className: "english-icon"
        },

        {
            name: "Éducation civique",
            icon: "fa-scale-balanced",
            className: "civic-icon"
        }

    ];


    // =====================================
    // 4. FONCTIONS UTILITAIRES
    // =====================================

    // Formater les nombres avec une virgule
    function formatNumber(number) {

        return number.toFixed(1).replace(".", ",");

    }


    // Calculer une moyenne sur 20
    function calculateAverage(results) {

        if (results.length === 0) {
            return 0;
        }

        const total = results.reduce(function (sum, result) {

            if (result.total <= 0) {
                return sum;
            }

            return sum + (result.score / result.total) * 20;

        }, 0);

        return total / results.filter(function (result) {
            return result.total > 0;
        }).length;

    }


    // Calculer le taux de réussite
    function calculateSuccessRate(results) {

        const totalQuestions = results.reduce(function (sum, result) {

            return sum + result.totalQuestions;

        }, 0);

        const correctAnswers = results.reduce(function (sum, result) {

            return sum + result.correctAnswers;

        }, 0);

        if (totalQuestions === 0) {
            return 0;
        }

        return (correctAnswers / totalQuestions) * 100;

    }


    // =====================================
    // 5. AFFICHER LES STATISTIQUES GENERALES
    // =====================================

    function displayStatistics() {

        const average = calculateAverage(resultsData);

        const numberOfQuizzes = resultsData.length;

        const success = calculateSuccessRate(resultsData);

        let best = 0;

        if (resultsData.length > 0) {

            best = Math.max.apply(
                null,
                resultsData.map(function (result) {

                    return result.total > 0
                        ? (result.score / result.total) * 20
                        : 0;

                })
            );

        }

        if (generalAverage) {
            generalAverage.textContent = formatNumber(average) + "/20";
        }

        if (totalQuizzes) {
            totalQuizzes.textContent = numberOfQuizzes;
        }

        if (successRate) {
            successRate.textContent = Math.round(success) + "%";
        }

        if (bestScore) {
            bestScore.textContent = formatNumber(best) + "/20";
        }

    }


    // =====================================
    // 6. AFFICHER LA PROGRESSION PAR MATIERE
    // =====================================

    function displaySubjectProgress() {

        if (!subjectProgress) {
            return;
        }

        subjectProgress.innerHTML = "";

        subjectsConfig.forEach(function (subject) {

            const subjectResults = resultsData.filter(function (result) {

                return result.subject === subject.name;

            });

            const average = calculateAverage(subjectResults);

            const percentage = (average / 20) * 100;

            const numberOfResults = subjectResults.length;

            const card = document.createElement("div");

            card.className = "progress-card";

            card.innerHTML = `

                <div class="progress-card-header">

                    <div class="subject-icon ${subject.className}">
                        <i class="fas ${subject.icon}"></i>
                    </div>

                    <div>

                        <h3>${subject.name}</h3>

                        <p>
                            ${numberOfResults > 0
                                ? numberOfResults + " évaluation(s)"
                                : "Aucune évaluation"}
                        </p>

                    </div>

                    <strong>${Math.round(percentage)}%</strong>

                </div>

                <div
                    class="progress-bar"
                    role="progressbar"
                    aria-label="Progression en ${subject.name}"
                    aria-valuenow="${Math.round(percentage)}"
                    aria-valuemin="0"
                    aria-valuemax="100"
                >

                    <div
                        class="progress-fill"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            `;

            subjectProgress.appendChild(card);

        });

    }


    // =====================================
    // 7. DETERMINER LE STATUT D'UNE NOTE
    // =====================================

    function getResultStatus(result) {

        const score = result.total > 0
            ? (result.score / result.total) * 20
            : 0;

        if (score >= 14) {

            return {
                label: "Très bien",
                className: "success"
            };

        }

        if (score >= 10) {

            return {
                label: "Moyen",
                className: "average"
            };

        }

        return {
            label: "À améliorer",
            className: "low"
        };

    }


    // =====================================
    // 8. AFFICHER L'HISTORIQUE
    // =====================================

    function displayResults(results) {

        if (!resultsTableBody || !emptyHistory) {
            return;
        }

        resultsTableBody.innerHTML = "";

        if (results.length === 0) {

            emptyHistory.hidden = false;

            return;

        }

        emptyHistory.hidden = true;

        results.forEach(function (result) {

            const status = getResultStatus(result);

            const score = result.total > 0
                ? (result.score / result.total) * 20
                : 0;

            const row = document.createElement("tr");

            row.innerHTML = `

                <td>${result.title}</td>

                <td>${result.subject}</td>

                <td>${result.date}</td>

                <td>
                    <span class="score-badge">
                        ${formatNumber(score)}/20
                    </span>
                </td>

                <td>
                    <span class="result-status ${status.className}">
                        ${status.label}
                    </span>
                </td>

                <td>
                    <button
                        type="button"
                        class="details-btn"
                        data-id="${result.id}"
                    >
                        <i class="fas fa-eye"></i>
                        Détails
                    </button>
                </td>

            `;

            resultsTableBody.appendChild(row);

        });

    }


    // =====================================
    // 9. FILTRER LES RESULTATS PAR MATIERE
    // =====================================

    function filterResults() {

        if (!subjectFilter) {
            return;
        }

        const selectedSubject = subjectFilter.value;

        let filteredResults = resultsData;

        if (selectedSubject !== "all") {

            filteredResults = resultsData.filter(function (result) {

                return result.subject === selectedSubject;

            });

        }

        displayResults(filteredResults);

    }


    // =====================================
    // 10. OUVRIR LES DETAILS D'UNE EVALUATION
    // =====================================

    let previousFocusedElement = null;

    function openResultDetails(resultId) {

        if (!resultModal || !modalDetails) {
            return;
        }

        const result = resultsData.find(function (item) {

            return item.id === Number(resultId);

        });

        if (!result) {
            return;
        }

        const score = result.total > 0
            ? (result.score / result.total) * 20
            : 0;

        const status = getResultStatus(result);

        previousFocusedElement = document.activeElement;

        modalDetails.innerHTML = `

            <div class="detail-row">

                <span>Évaluation</span>

                <strong>${result.title}</strong>

            </div>

            <div class="detail-row">

                <span>Matière</span>

                <strong>${result.subject}</strong>

            </div>

            <div class="detail-row">

                <span>Date</span>

                <strong>${result.date}</strong>

            </div>

            <div class="detail-row">

                <span>Note obtenue</span>

                <strong>${formatNumber(score)}/20</strong>

            </div>

            <div class="detail-row">

                <span>Statut</span>

                <strong class="${status.className}">
                    ${status.label}
                </strong>

            </div>

            <div class="detail-row">

                <span>Bonnes réponses</span>

                <strong>
                    ${result.correctAnswers}/${result.totalQuestions}
                </strong>

            </div>

            <div class="detail-row">

                <span>Durée</span>

                <strong>${result.duration}</strong>

            </div>

        `;

        resultModal.classList.add("show");

        resultModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (closeModal) {
            closeModal.focus();
        }

    }


    // =====================================
    // 11. FERMER LA FENETRE DES DETAILS
    // =====================================

    function hideResultModal() {

        if (!resultModal) {
            return;
        }

        resultModal.classList.remove("show");

        resultModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocusedElement) {

            previousFocusedElement.focus();

            previousFocusedElement = null;

        }

    }


    // Fermer avec le bouton
    if (closeModal) {

        closeModal.addEventListener("click", hideResultModal);

    }


    // Fermer en cliquant sur le fond
    if (resultModal) {

        resultModal.addEventListener("click", function (event) {

            if (event.target === resultModal) {

                hideResultModal();

            }

        });

    }


    // =====================================
    // 12. GESTION DE LA TOUCHE ECHAP
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (resultModal && resultModal.classList.contains("show")) {

                hideResultModal();

            }

            closeSidebar();

        }

    });


    // =====================================
    // 13. EVENEMENTS DES BOUTONS DETAILS
    // =====================================

    if (resultsTableBody) {

        resultsTableBody.addEventListener("click", function (event) {

            const button = event.target.closest(".details-btn");

            if (!button) {
                return;
            }

            const resultId = button.dataset.id;

            openResultDetails(resultId);

        });

    }


    // =====================================
    // 14. EVENEMENT DU FILTRE
    // =====================================

    if (subjectFilter) {

        subjectFilter.addEventListener("change", filterResults);

    }


    // =====================================
    // 15. MENU HAMBURGER
    // =====================================

    function closeSidebar() {

        if (!sidebar || !menuToggle) {
            return;
        }

        sidebar.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        if (sidebarOverlay) {
            sidebarOverlay.classList.remove("show");
        }

    }


    function openSidebar() {

        if (!sidebar || !menuToggle) {
            return;
        }

        sidebar.classList.add("show");

        menuToggle.setAttribute("aria-expanded", "true");

        if (sidebarOverlay) {
            sidebarOverlay.classList.add("show");
        }

    }


    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen = sidebar.classList.contains("show");

            if (isOpen) {

                closeSidebar();

            } else {

                openSidebar();

            }

        });


        // Fermer en cliquant sur l'overlay
        if (sidebarOverlay) {

            sidebarOverlay.addEventListener("click", closeSidebar);

        }


        // Fermer après avoir choisi une page
        const sidebarLinks = sidebar.querySelectorAll(".nav-link");

        sidebarLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 768) {

                    closeSidebar();

                }

            });

        });


        // Fermer le menu si on clique en dehors
        document.addEventListener("click", function (event) {

            if (window.innerWidth <= 768) {

                const clickedInsideSidebar = sidebar.contains(event.target);

                const clickedMenuButton = menuToggle.contains(event.target);

                if (!clickedInsideSidebar && !clickedMenuButton) {

                    closeSidebar();

                }

            }

        });


        // Réinitialiser le menu quand on repasse sur ordinateur
        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                closeSidebar();

            }

        });

    }


    // =====================================
    // 16. INITIALISATION DE LA PAGE
    // =====================================

    displayStatistics();

    displaySubjectProgress();

    displayResults(resultsData);

});