document.addEventListener("DOMContentLoaded", function () {

// =====================================
// 1. RECUPERATION DES ELEMENTS HTML
// =====================================

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

const subjectSelect = document.getElementById("subjectSelect");
const chapterSelect = document.getElementById("chapterSelect");

const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const sendMessage = document.getElementById("sendMessage");

const suggestionButtons = document.querySelectorAll(".suggestion-btn");


// =====================================
// 2. DONNEES DES MATIERES ET CHAPITRES
// =====================================

const lessonsData = {

    "Mathématiques": [
        "Les nombres entiers",
        "Les fractions",
        "Les nombres décimaux",
        "Les opérations",
        "La géométrie",
        "Les mesures"
    ],

    "Français": [
        "La grammaire",
        "La conjugaison",
        "L'orthographe",
        "Le vocabulaire",
        "La compréhension de texte",
        "La rédaction"
    ],

    "Sciences": [
        "Le corps humain",
        "Les animaux",
        "Les végétaux",
        "L'eau et ses états",
        "L'environnement",
        "L'hygiène et la santé"
    ],

    "Histoire-Géographie": [
        "La Côte d'Ivoire",
        "Les régions de Côte d'Ivoire",
        "Les grandes périodes historiques",
        "Les continents",
        "Les populations"
    ],

    "Anglais": [
        "Greetings",
        "Numbers",
        "Family members",
        "Days and months",
        "Animals",
        "Daily activities"
    ],

    "Éducation civique": [
        "Les droits de l'enfant",
        "Les devoirs du citoyen",
        "Le respect",
        "Les symboles de la Côte d'Ivoire",
        "La vie en société"
    ]

};


// =====================================
// 3. REPONSES DE DEMONSTRATION DE SENKU
// =====================================

const responsesData = {

    "Mathématiques": {

        resume: "Les mathématiques nous permettent de compter, de calculer et de résoudre des problèmes. Pour réussir, il faut bien connaître les nombres et les opérations comme l'addition, la soustraction, la multiplication et la division.",

        explanation: "En mathématiques, il faut avancer étape par étape. Lis attentivement la question, repère les informations importantes et choisis l'opération adaptée. Ensuite, effectue ton calcul et vérifie ton résultat.",

        example: "Exemple : Awa possède 15 mangues. Elle en donne 6 à son frère. Pour savoir combien il lui en reste, on effectue une soustraction : 15 - 6 = 9. Il lui reste donc 9 mangues.",

        default: "Les mathématiques deviennent plus faciles quand tu comprends les étapes du raisonnement. Dis-moi quelle notion te pose problème et nous allons la travailler ensemble."

    },

    "Français": {

        resume: "Le français nous aide à communiquer, lire, écrire et comprendre des textes. Il comprend plusieurs domaines : la grammaire, la conjugaison, l'orthographe, le vocabulaire et l'expression écrite.",

        explanation: "Pour mieux comprendre une leçon de français, lis attentivement les exemples. Repère les mots importants et observe comment les phrases sont construites.",

        example: "Exemple : Dans la phrase « Awa mange une mangue », le mot Awa est le sujet, le mot mange est le verbe et une mangue est le complément.",

        default: "Je peux t'aider en grammaire, conjugaison, orthographe ou compréhension de texte. Quelle notion veux-tu travailler ?"

    },

    "Sciences": {

        resume: "Les sciences permettent de découvrir le monde qui nous entoure. Elles nous apprennent à connaître le corps humain, les animaux, les végétaux, l'eau et l'environnement.",

        explanation: "Pour comprendre les sciences, observe les phénomènes autour de toi. Pose-toi des questions et cherche à comprendre pourquoi les choses se produisent.",

        example: "Exemple : Les plantes ont besoin d'eau, de lumière et d'air pour grandir. Une plante privée d'eau pendant longtemps peut finir par se faner.",

        default: "Les sciences sont partout autour de nous ! Dis-moi ce que tu souhaites découvrir et je vais te donner une explication simple."

    },

    "Histoire-Géographie": {

        resume: "L'histoire nous permet de connaître les événements du passé. La géographie nous aide à comprendre les lieux, les populations et les paysages de notre planète.",

        explanation: "Pour comprendre une leçon d'histoire ou de géographie, retiens les noms importants, les lieux, les dates utiles et les événements principaux.",

        example: "Exemple : La Côte d'Ivoire est un pays situé en Afrique de l'Ouest. Sa capitale politique est Yamoussoukro et sa capitale économique est Abidjan.",

        default: "Je peux t'aider à découvrir l'histoire de la Côte d'Ivoire, ses régions et les différents espaces géographiques."

    },

    "Anglais": {

        resume: "L'anglais est une langue utilisée dans de nombreux pays. Pour progresser, il faut apprendre du vocabulaire, connaître les expressions courantes et pratiquer régulièrement.",

        explanation: "Pour apprendre l'anglais, commence par des mots simples. Répète leur prononciation et essaie de les utiliser dans de petites phrases.",

        example: "Exemple : Hello signifie Bonjour. My name is Awa signifie Je m'appelle Awa. Thank you signifie Merci.",

        default: "Let's learn English! Je peux t'aider à apprendre les mots, les phrases et les expressions de base."

    },

    "Éducation civique": {

        resume: "L'éducation civique nous apprend à vivre ensemble, à respecter les autres, à connaître nos droits et à accomplir nos devoirs.",

        explanation: "Être un bon citoyen, c'est respecter les règles, aider les autres, protéger son environnement et participer positivement à la vie de sa communauté.",

        example: "Exemple : À l'école, respecter ses camarades, écouter son enseignant et prendre soin du matériel sont des comportements responsables.",

        default: "L'éducation civique nous aide à devenir des personnes responsables. Quelle notion souhaites-tu comprendre ?"

    }

};


// =====================================
// 4. MENU HAMBURGER
// =====================================

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = sidebar.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 768 &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            sidebar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            sidebar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    sidebar.querySelectorAll(".nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            sidebar.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =====================================
// 5. SELECTION DE LA MATIERE
// =====================================

if (subjectSelect && chapterSelect) {

    subjectSelect.addEventListener("change", function () {

        const selectedSubject = subjectSelect.value;

        chapterSelect.innerHTML = "";

        if (!selectedSubject || !lessonsData[selectedSubject]) {

            chapterSelect.disabled = true;

            chapterSelect.innerHTML = `
                <option value="">Choisir d'abord une matière</option>
            `;

            return;

        }


        chapterSelect.disabled = false;

        chapterSelect.innerHTML = `
            <option value="">Choisir un chapitre</option>
        `;


        lessonsData[selectedSubject].forEach(function (chapter) {

            const option = document.createElement("option");

            option.value = chapter;
            option.textContent = chapter;

            chapterSelect.appendChild(option);

        });


        addMessage(
            "assistant",
            "Très bien ! Tu as choisi " + selectedSubject +
            ". Sélectionne maintenant un chapitre pour commencer."
        );

    });

}


// =====================================
// 6. AFFICHER UN MESSAGE
// =====================================

function addMessage(sender, message) {

    const messageElement = document.createElement("div");

    messageElement.classList.add("message");


    if (sender === "user") {

        messageElement.classList.add("user-message");

    } else {

        messageElement.classList.add("assistant-message");

    }


    const avatar = document.createElement("div");

    avatar.classList.add("message-avatar");


    const avatarIcon = document.createElement("i");

    avatarIcon.className = sender === "user"
        ? "fas fa-user"
        : "fas fa-robot";

    avatar.appendChild(avatarIcon);


    const content = document.createElement("div");

    content.classList.add("message-content");


    const author = document.createElement("div");

    author.classList.add("message-author");

    author.textContent = sender === "user" ? "TOI" : "SENKU";


    const bubble = document.createElement("div");

    bubble.classList.add("message-bubble");

    // textContent évite d'interpréter le texte comme du HTML.
    bubble.textContent = message;


    content.appendChild(author);
    content.appendChild(bubble);

    messageElement.appendChild(avatar);
    messageElement.appendChild(content);

    chatMessages.appendChild(messageElement);


    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// =====================================
// 7. ANIMATION DE REFLEXION
// =====================================

function showTyping() {

    const typingElement = document.createElement("div");

    typingElement.classList.add(
        "message",
        "assistant-message"
    );

    typingElement.id = "senkuTyping";


    typingElement.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>

        <div class="message-content">

            <div class="message-author">
                SENKU
            </div>

            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>

        </div>
    `;


    chatMessages.appendChild(typingElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


function removeTyping() {

    const typingElement = document.getElementById("senkuTyping");

    if (typingElement) {

        typingElement.remove();

    }

}


// =====================================
// 8. GENERER UNE REPONSE
// =====================================

function generateResponse(question) {

    const subject = subjectSelect.value;
    const chapter = chapterSelect.value;

    if (!subject) {

        return "Avant de commencer, choisis une matière dans la liste située au-dessus de notre discussion.";

    }


    if (!chapter) {

        return "Tu as choisi " + subject +
            ". Sélectionne maintenant un chapitre pour que je puisse mieux t'aider.";

    }


    const responses = responsesData[subject];

    const normalizedQuestion = question.toLowerCase();


    // Demande de résumé

    if (
        normalizedQuestion.includes("résumé") ||
        normalizedQuestion.includes("resume") ||
        normalizedQuestion.includes("résumer")
    ) {

        return "📘 Résumé du chapitre : " + chapter +
            "\n\n" + responses.resume +
            "\n\nRetiens les idées principales de cette leçon. Relis-les pour bien les mémoriser !";

    }


    // Demande d'explication

    if (
        normalizedQuestion.includes("explique") ||
        normalizedQuestion.includes("comprendre") ||
        normalizedQuestion.includes("simplement")
    ) {

        return "💡 Explication du chapitre : " + chapter +
            "\n\n" + responses.explanation;

    }


    // Demande d'exemple

    if (
        normalizedQuestion.includes("exemple") ||
        normalizedQuestion.includes("illustration")
    ) {

        return "✏️ Voici un exemple pour le chapitre : " + chapter +
            "\n\n" + responses.example;

    }


    // Réponse générale

    return "📚 Parlons du chapitre : " + chapter +
        "\n\n" + responses.default;

}


// =====================================
// 9. ENVOYER UN MESSAGE
// =====================================

function sendUserMessage(message) {

    const cleanMessage = message.trim();

    if (!cleanMessage) {

        return;

    }


    addMessage("user", cleanMessage);

    messageInput.value = "";

    sendMessage.disabled = true;


    showTyping();


    // Simulation d'une réflexion de SENKU

    setTimeout(function () {

        removeTyping();


        const response = generateResponse(cleanMessage);

        addMessage("assistant", response);


        sendMessage.disabled = false;

        messageInput.focus();

    }, 1200);

}


// =====================================
// 10. FORMULAIRE DE DISCUSSION
// =====================================

if (chatForm) {

    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (sendMessage.disabled) {

            return;

        }

        sendUserMessage(messageInput.value);

    });

}


// =====================================
// 11. BOUTONS DE SUGGESTION
// =====================================

suggestionButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (sendMessage.disabled) {

            return;

        }


        const suggestedMessage = button.dataset.message;

        sendUserMessage(suggestedMessage);

    });

});


// =====================================
// 12. INITIALISATION
// =====================================

if (messageInput) {

    messageInput.focus();

}

});