document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // 1. DONNÉES DES QUIZ
    // =====================================

    const quizData = {

        maths: {

            id: "maths",

            title: "Mathématiques",

            questions: [

                {
                    q: "Quelle est la valeur de 3/4 + 1/4 ?",

                    options: ["1/2", "1", "4/8", "2"],

                    answer: 1
                },

                {
                    q: "Combien font 12 × 8 ?",

                    options: ["84", "96", "104", "88"],

                    answer: 1
                }

            ]

        },


        francais: {

            id: "francais",

            title: "Français",

            questions: [

                {
                    q: "Quel est le pluriel de « cheval » ?",

                    options: ["chevals", "chevaux", "chevaus", "chevax"],

                    answer: 1
                },

                {
                    q: "Dans « Il mange une pomme », quel est le verbe ?",

                    options: ["Il", "mange", "une", "pomme"],

                    answer: 1
                }

            ]

        },


        histgeo: {

            id: "histgeo",

            title: "Histoire-Géographie",

            questions: [

                {
                    q: "Quel est le plus grand continent du monde ?",

                    options: ["Afrique", "Amérique", "Asie", "Europe"],

                    answer: 2
                },

                {
                    q: "Quelle est la capitale politique de la Côte d'Ivoire ?",

                    options: ["Abidjan", "Bouaké", "Yamoussoukro", "San-Pédro"],

                    answer: 2
                }

            ]

        }

    };


    // =====================================
    // 2. VARIABLES DU QUIZ
    // =====================================

    let currentSubject = null;

    let currentIndex = 0;

    let score = 0;

    let answerSelected = false;


    // =====================================
    // 3. RÉCUPÉRATION DES ÉLÉMENTS HTML
    // =====================================

    const selectionEl = document.getElementById("subject-selection");

    const quizBoxEl = document.getElementById("quiz-box");

    const resultBoxEl = document.getElementById("result-box");

    const quizTitle = document.getElementById("quiz-title");

    const questionCounter = document.getElementById("question-counter");

    const questionText = document.getElementById("question-text");

    const optionsContainer = document.getElementById("options-container");

    const progressFill = document.getElementById("progress-fill");

    const progressPercentage = document.getElementById("progress-percentage");

    const quizFeedback = document.getElementById("quiz-feedback");

    const nextQuestionBtn = document.getElementById("next-question-btn");

    const quitQuizBtn = document.getElementById("quit-quiz-btn");

    const restartBtn = document.getElementById("restart-btn");

    const retryBtn = document.getElementById("retry-btn");

    const finalScore = document.getElementById("final-score");

    const resultPercentage = document.getElementById("result-percentage");

    const resultMessage = document.getElementById("result-message");


    // =====================================
    // 4. MENU HAMBURGER
    // =====================================

    const menuToggle = document.getElementById("menuToggle");

    const sidebar = document.getElementById("sidebar");

    if (menuToggle && sidebar) {

        menuToggle.addEventListener("click", function () {

            const isOpen = sidebar.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }


    // =====================================
    // 5. SÉLECTION D'UN QUIZ
    // =====================================

    document.querySelectorAll(".quiz-card[data-subject]").forEach(function (card) {

        card.addEventListener("click", function (event) {

            if (event.target.closest("button")) {

                startQuiz(card.dataset.subject);

            } else {

                startQuiz(card.dataset.subject);

            }

        });

    });


    // =====================================
    // 6. DÉMARRER UN QUIZ
    // =====================================

    function startQuiz(subject) {

        if (!quizData[subject]) {
            return;
        }

        currentSubject = quizData[subject];

        currentIndex = 0;

        score = 0;

        answerSelected = false;

        selectionEl.classList.add("hidden");

        resultBoxEl.classList.add("hidden");

        quizBoxEl.classList.remove("hidden");

        quizTitle.textContent = currentSubject.title;

        showQuestion();

        window.scrollTo(0, 0);

    }


    // =====================================
    // 7. AFFICHER UNE QUESTION
    // =====================================

    function showQuestion() {

        const question = currentSubject.questions[currentIndex];

        const total = currentSubject.questions.length;

        answerSelected = false;

        questionCounter.textContent =
            `Question ${currentIndex + 1} / ${total}`;

        const percentage = Math.round(
            (currentIndex / total) * 100
        );

        progressFill.style.width = percentage + "%";

        progressPercentage.textContent = percentage + " %";

        questionText.textContent = question.q;

        optionsContainer.innerHTML = "";

        quizFeedback.className = "quiz-feedback hidden";

        quizFeedback.textContent = "";

        nextQuestionBtn.classList.add("hidden");


        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "option-btn";

            button.textContent = option;

            button.addEventListener("click", function () {

                selectAnswer(button, index, question.answer);

            });

            optionsContainer.appendChild(button);

        });

    }


    // =====================================
    // 8. SÉLECTION D'UNE RÉPONSE
    // =====================================

    function selectAnswer(button, selected, correct) {

        if (answerSelected) {
            return;
        }

        answerSelected = true;

        const buttons = optionsContainer.querySelectorAll(".option-btn");

        buttons.forEach(function (btn) {

            btn.disabled = true;

        });


        if (selected === correct) {

            button.classList.add("correct");

            score++;

            quizFeedback.textContent =
                "Bravo ! C'est la bonne réponse.";

            quizFeedback.className =
                "quiz-feedback correct-feedback";

        } else {

            button.classList.add("wrong");

            buttons[correct].classList.add("correct");

            quizFeedback.textContent =
                "Ce n'est pas la bonne réponse. La bonne réponse est : " +
                currentSubject.questions[currentIndex].options[correct] + ".";

            quizFeedback.className =
                "quiz-feedback wrong-feedback";

        }


        nextQuestionBtn.classList.remove("hidden");

        if (currentIndex === currentSubject.questions.length - 1) {

            nextQuestionBtn.innerHTML =
                'Voir mes résultats <i class="fas fa-arrow-right"></i>';

        } else {

            nextQuestionBtn.innerHTML =
                'Question suivante <i class="fas fa-arrow-right"></i>';

        }

    }


    // =====================================
    // 9. PASSER À LA QUESTION SUIVANTE
    // =====================================

    nextQuestionBtn.addEventListener("click", function () {

        if (!answerSelected) {
            return;
        }

        currentIndex++;

        if (currentIndex < currentSubject.questions.length) {

            showQuestion();

        } else {

            showResult();

        }

    });


    // =====================================
    // 10. AFFICHER LES RÉSULTATS
    // =====================================

    function showResult() {

        quizBoxEl.classList.add("hidden");

        resultBoxEl.classList.remove("hidden");

        const total = currentSubject.questions.length;

        const percentage = Math.round((score / total) * 100);

        progressFill.style.width = "100%";

        progressPercentage.textContent = "100 %";

        finalScore.textContent = score + " / " + total;

        resultPercentage.textContent =
            "Tu as obtenu " + percentage + " % de réussite.";


        if (percentage === 100) {

            resultMessage.textContent =
                "Excellent travail ! Tu as répondu correctement à toutes les questions.";

        } else if (percentage >= 50) {

            resultMessage.textContent =
                "Bon travail ! Continue à t'entraîner pour progresser davantage.";

        } else {

            resultMessage.textContent =
                "Ne te décourage pas ! Revois tes cours et essaie encore.";

        }


        const payload = {

            matiere: currentSubject.id,

            nomMatiere: currentSubject.title,

            score: score,

            total: total,

            pourcentage: percentage,

            date: new Date().toISOString()

        };


        saveQuizResultLocal(payload);

        window.scrollTo(0, 0);

    }


    // =====================================
    // 11. ENREGISTRER LES RÉSULTATS
    // =====================================

    function saveQuizResultLocal(payload) {

        try {

            const history = JSON.parse(

                localStorage.getItem("edusira_quiz_results") || "[]"

            );

            history.push(payload);

            localStorage.setItem(

                "edusira_quiz_results",

                JSON.stringify(history)

            );

        } catch (error) {

            console.error(
                "Impossible d'enregistrer le résultat du quiz :",
                error
            );

        }

    }


    // =====================================
    // 12. QUITTER LE QUIZ
    // =====================================

    quitQuizBtn.addEventListener("click", function () {

        const confirmation = confirm(
            "Veux-tu vraiment quitter ce quiz ? Ta progression actuelle sera perdue."
        );

        if (confirmation) {

            resetQuiz();

        }

    });


    // =====================================
    // 13. REVENIR AUX AUTRES QUIZ
    // =====================================

    restartBtn.addEventListener("click", function () {

        resetQuiz();

    });


    // =====================================
    // 14. RECOMMENCER LE MÊME QUIZ
    // =====================================

    retryBtn.addEventListener("click", function () {

        if (currentSubject) {

            startQuiz(currentSubject.id);

        }

    });


    // =====================================
    // 15. RÉINITIALISER LE QUIZ
    // =====================================

    function resetQuiz() {

        currentSubject = null;

        currentIndex = 0;

        score = 0;

        answerSelected = false;

        quizBoxEl.classList.add("hidden");

        resultBoxEl.classList.add("hidden");

        selectionEl.classList.remove("hidden");

        window.scrollTo(0, 0);

    }

});