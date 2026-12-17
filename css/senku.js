document.addEventListener("DOMContentLoaded", function () {

    const messageInput = document.getElementById("messageInput");
    const sendButton = document.getElementById("sendButton");
    const messagesContainer = document.getElementById("messagesContainer");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const chatArea = document.getElementById("chatArea");

    const newChatButton = document.getElementById("newChat");
    const conversationHistory = document.getElementById("conversationHistory");

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const closeSidebar = document.getElementById("closeSidebar");

    const STORAGE_KEY = "edusira_senku_conversations";

    let conversations = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    let activeConversationId = null;


    // SAUVEGARDER LES CONVERSATIONS
    function saveConversations() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations)
        );

    }


    // AFFICHER L'HISTORIQUE
    function renderHistory() {

        conversationHistory.innerHTML = "";

        if (conversations.length === 0) {

            conversationHistory.innerHTML =
                '<p class="empty-history">Aucune conversation</p>';

            return;
        }

        conversations.forEach(function (conversation) {

            const historyItem = document.createElement("div");
            historyItem.classList.add("history-item");

            if (conversation.id === activeConversationId) {
                historyItem.classList.add("active");
            }

            const title = document.createElement("span");
            title.classList.add("history-title");
            title.textContent = conversation.title;

            const deleteButton = document.createElement("button");
            deleteButton.classList.add("delete-conversation");
            deleteButton.type = "button";
            deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
            deleteButton.title = "Supprimer cette conversation";

            // Ouvrir une conversation
            historyItem.addEventListener("click", function () {

                loadConversation(conversation);

                sidebar.classList.remove("show");

            });

            // Supprimer une conversation
            deleteButton.addEventListener("click", function (event) {

                event.stopPropagation();

                if (!confirm("Supprimer cette conversation ?")) {
                    return;
                }

                conversations = conversations.filter(function (item) {
                    return item.id !== conversation.id;
                });

                if (activeConversationId === conversation.id) {

                    if (conversations.length > 0) {

                        loadConversation(conversations[0]);

                    } else {

                        const newConversation = createConversation();
                        loadConversation(newConversation);

                    }

                }

                saveConversations();
                renderHistory();

            });

            historyItem.appendChild(title);
            historyItem.appendChild(deleteButton);

            conversationHistory.appendChild(historyItem);

        });

    }


    // CRÉER UNE NOUVELLE CONVERSATION
    function createConversation() {

        const conversation = {
            id: Date.now(),
            title: "Nouvelle conversation",
            messages: []
        };

        conversations.unshift(conversation);

        activeConversationId = conversation.id;

        saveConversations();
        renderHistory();

        return conversation;

    }


    // RÉCUPÉRER LA CONVERSATION ACTIVE
    function getActiveConversation() {

        return conversations.find(function (conversation) {
            return conversation.id === activeConversationId;
        });

    }


    // AFFICHER UN MESSAGE
    function displayMessage(text, sender) {

        const messageElement = document.createElement("div");
        messageElement.classList.add("message", sender);

        const avatar = document.createElement("div");
        avatar.classList.add("message-avatar");

        const icon = document.createElement("i");

        if (sender === "user") {
            icon.classList.add("fas", "fa-user");
        } else {
            icon.classList.add("fas", "fa-brain");
        }

        avatar.appendChild(icon);

        const content = document.createElement("div");
        content.classList.add("message-content");
        content.textContent = text;

        messageElement.appendChild(avatar);
        messageElement.appendChild(content);

        messagesContainer.appendChild(messageElement);

        chatArea.scrollTop = chatArea.scrollHeight;

    }


    // AJOUTER ET ENREGISTRER UN MESSAGE
    function addMessage(text, sender) {

        const conversation = getActiveConversation();

        if (!conversation) return;

        conversation.messages.push({
            text: text,
            sender: sender,
            date: new Date().toISOString()
        });

        if (conversation.messages.length === 1 && sender === "user") {
            conversation.title = text.substring(0, 35);
        }

        saveConversations();
        renderHistory();

        displayMessage(text, sender);

    }


    // CHARGER UNE CONVERSATION
    function loadConversation(conversation) {

        activeConversationId = conversation.id;

        messagesContainer.innerHTML = "";
        messageInput.value = "";

        if (conversation.messages.length === 0) {

            welcomeScreen.style.display = "flex";

        } else {

            welcomeScreen.style.display = "none";

            conversation.messages.forEach(function (message) {

                displayMessage(message.text, message.sender);

            });

        }

        renderHistory();

    }


    // ENVOYER UN MESSAGE
    function sendMessage() {

        const message = messageInput.value.trim();

        if (message === "") return;

        if (!activeConversationId) {
            createConversation();
        }

        welcomeScreen.style.display = "none";

        addMessage(message, "user");

        messageInput.value = "";

        // RÉPONSE SIMULÉE DE SENKU
        const conversationId = activeConversationId;

        setTimeout(function () {

            if (activeConversationId !== conversationId) return;

            addMessage(
                "J’ai bien reçu ta question ! Pour le moment, je suis en mode démonstration. Mon intelligence pédagogique sera bientôt activée.",
                "assistant"
            );

        }, 600);

    }


    // BOUTON D'ENVOI
    sendButton.addEventListener("click", sendMessage);


    // ENVOYER AVEC ENTRÉE
    messageInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();
            sendMessage();

        }

    });


    // SUGGESTIONS INTERACTIVES
    const suggestions = document.querySelectorAll(".suggestion-card");

    suggestions.forEach(function (suggestion) {

        suggestion.addEventListener("click", function () {

            const question = suggestion.querySelector("h4").textContent;

            messageInput.value = question;

            sendMessage();

        });

    });


    // NOUVELLE CONVERSATION
    newChatButton.addEventListener("click", function () {

        const conversation = createConversation();

        loadConversation(conversation);

        sidebar.classList.remove("show");

    });


    // MENU MOBILE
    menuToggle.addEventListener("click", function () {

        sidebar.classList.add("show");

    });


    closeSidebar.addEventListener("click", function () {

        sidebar.classList.remove("show");

    });


    const sidebarLinks = sidebar.querySelectorAll(
        "nav a, .sidebar-bottom a"
    );

    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            sidebar.classList.remove("show");

        });

    });


    // RESTAURER LA DERNIÈRE CONVERSATION
    if (conversations.length > 0) {

        loadConversation(conversations[0]);

    } else {

        const conversation = createConversation();

        loadConversation(conversation);

    }

    renderHistory();

});