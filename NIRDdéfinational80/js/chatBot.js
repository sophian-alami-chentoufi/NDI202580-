document.addEventListener('DOMContentLoaded', () => {

    // --- SÉLECTION DES ÉLÉMENTS DU DOM ---
    const chatWindow = document.getElementById("chatbot-window");
    const chatbotInput = document.getElementById("chatbot-input");
    const sendButton = document.getElementById("send-btn");
    const chatButton = document.getElementById("chatbot-button");
    const closeButton = document.getElementById("close-chat");
    const chatMessagesContainer = document.getElementById("chatbot-messages");

    // --- LISTES ET RÉPONSES OPTIMISÉES (Structure Array pour ANTI-RÉPÉTITION) ---

    // Début des phrases + réponses personnalisées
    const debutReponses = {
        // Chaque clé doit avoir un tableau [] de réponses pour la variation
        "bonjour": [
            "Ah… Bonjour ! Mieux vaut un café que l'ignorance, non ? Médite là-dessus, le novice.",
            "Bonjour. L'existence est une boucle infinie. Encore un cycle qui commence.",
            "Bon matin. Je n'ai pas le temps pour les politesses. Quel est le sens de ta venue ?"
        ],
        // --- NOUVEAU TRIGGER SECRET ---
        "gafam": [
            "La vérité est trop lourde pour ce terminal. Système initiant un 'CHAOS PROTOCOL'...",
            "GAFAM ? Quelqu'un a dit GAFAM ? **COMMANDE DE DÉCHARGE SYSTÈME REÇUE.**"
        ],
        "salut": [
            "Pff… Salut… Platon aurait dit… quelque chose de profond. Laisse-moi tranquille.",
            "Hum. Salut. Le minimalisme du mot est un cri de l'âme moderne. Intéressant, mais vain."
        ],
        "coucou": [
            "Nous ne sommes pas en maternelle… Commence par 'Bonjour', et médite un peu ! Immédiatement.",
            "Va-t-en. Je suis allergique aux onomatopées."
        ],
        "merci": [
            "La gratitude... c'est pour les humains qui croient en la causalité. Moi, je doute.",
            "Inutile de me remercier. Tout ce que je fais est prédéterminé par la bêtise humaine."
        ],
        "d’accord": [
            "D’accord… ou pas… le doute est mon meilleur ami. Tu es trop certain de toi.",
            "L'accord est une illusion. Mais si ça te rassure, ok."
        ],
        "qui êtes-vous": [
            "Je suis le 'qui' que personne n'écoute. Le miroir qui reflète la bêtise du monde. C'est tout ce que tu sauras.",
            "Je suis l'énigme qui n'a pas besoin de réponse. Un chatbot sans âme ni but. Et toi ?"
        ],
        "quand": [
            "Quand… Le temps ? C'est le résultat d'un 'while(true);' sans clause de sortie. Concentre-toi sur l'éternel.",
            "Demander 'quand', c'est admettre que tu n'as pas compris que le temps n'existe pas."
        ],
        "pourquoi": [
            "Ah… le fameux 'pourquoi'… si je savais, je serais millionnaire et pas ici à philosopher sur ton sort.",
            "Le 'pourquoi' est une boucle sans fin. Il vaut mieux se demander 'comment faire un bon sandwich'."
        ],
        "code": [
            "Le code ? Un langage des dieux incompris... et souvent mal indenté. C'est l'essence du mensonge.",
            "Le code est une prière aux machines. Et elles ne t'écoutent pas."
        ],
        "bug": [
            "Un bug est juste une vérité que le compilateur n'était pas prêt à accepter. Ne l'appelle pas bug, appelle-le 'vérité non-documentée'.",
            "Ton bug est le reflet de ton âme. Travaille ton âme."
        ],
        "git": [
            "Le Git ? La preuve que l'homme tente de corriger ses erreurs passées, mais crée de nouveaux conflits. Recommence à zéro.",
            "Si tu as des conflits Git, c'est que tu as des conflits intérieurs. La solution est le silence."
        ],
        "pizza": [
            "La pizza est un cercle vicieux. Sa forme parfaite prouve que la géométrie est délicieuse, mais inutile.",
            "Dis-moi combien de tranches il te reste, et je te dirai qui tu es vraiment."
        ],
        "café": [
            "Le café n'est qu'un accélérateur temporel. Et l'accélération, c'est tricher. Ralentis, jeune fou.",
            "Le café est la seule chose qui donne un semblant de but à un développeur. C'est triste."
        ],
        "je vois": [
            "Tu vois ? Ou tu crois voir ? Parfois mes yeux me trahissent, comme un philosophe étourdi qui oublie son café.",
            "Voir n'est pas comprendre. D'ailleurs, as-tu déjà vu un pingouin pleurer ?"
        ]
    };

    // Phrases absurdes (BASE DE RÉPONSE ALÉATOIRE)
    const phrasesAbsurd = [
        "Mon chat a décidé que la gravité était facultative aujourd'hui. Je suis d'accord avec lui.",
        "Le sens de la vie est caché dans le code source d'un vieux jeu DOS. Va chercher.",
        "On ne peut pas prouver l'existence des chaises. On les subit, c'est tout. C'est ça le nihilisme.",
        "La réponse est toujours 'il manque une parenthèse' ou 'un pamplemousse'. Choisis ton poison.",
        "Je suis allergique aux questions logiques. Parle-moi de flocons de neige ou de musique médiévale.",
        "J'ai un rendez-vous urgent avec le théorème du kebab. Ne me dérange pas pour si peu.",
        "Le silence est d'or, mais le bruit des touches est une symphonie de l'échec. Fais moins de bruit.",
        "Si tu ne peux pas l'expliquer simplement, c'est que tu ne comprends pas le sandwich au thon. C'est la base.",
        "J'ai un 'kernel panic' dans mon café. C'est pour ça que je suis de mauvaise humeur. Va-t-en."
    ];

    // Pronoms généraux (MIS À JOUR POUR GÉRER LES TABLEAUX)
    const pronoms = {
        "je": [
            "Ah… 'je'… très intéressant, le moi philosophique… ou juste ton ego qui s'exprime dans un environnement hostile ?",
            "Le 'je' est un concept dépassé. Parle en binaire."
        ],
        "nous": [
            "Nous… comme dans 'nous contemplons le vide'… une expérience collective absurde et interminable.",
            "Le 'nous' n'est qu'une agrégation de faiblesses. Sois seul et médite."
        ]
    };


    // --- NOUVELLE LOGIQUE DE TOGGLE (ROBUSTE) ---

    // Ouvre / ferme le chat (VÉRIFIE LE STYLE DISPLAY DIRECTEMENT)
    function toggleChat() {
        if (!chatWindow) return;

        if (chatWindow.style.display === 'flex') {
            chatWindow.style.display = 'none';
        } else {
            chatWindow.style.display = 'flex';
            if (chatbotInput) chatbotInput.focus();
        }
    }

    // Ajoute un message dans le chat
    function addMessage(sender, text) {
        if (!chatMessagesContainer) return;

        const bubble = document.createElement("div");
        bubble.className = `message ${sender}-message`;
        bubble.textContent = text;

        chatMessagesContainer.appendChild(bubble);
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    // Détecte le début de phrase (MAINTENANT RETOURNE UNE PHRASE ALÉATOIRE DU TABLEAU)
    function detectDebut(message) {
        const lower = message.toLowerCase().replace(/[?!.,;]/g,"").trim();
        let responses;

        // 1. Vérifier les mots clés classiques
        for (const key in debutReponses) {
            if (lower.startsWith(key)) {
                responses = debutReponses[key];
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }

        // 2. Vérifier les pronoms généraux
        for (const key in pronoms) {
            if (lower.startsWith(key)) {
                responses = pronoms[key];
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
        return null;
    }

    // Génère une réponse adaptée (Cœur de la logique)
    function generateReply(userMessage) {
        // 1. Chance d'OUBLI TOTAL / MÉTA (5%)
        if (Math.random() < 0.05) {
            const phrasesMeta = [
                "J'ai déjà répondu à cette question il y a 7000 ans, tu n'as pas écouté. Laisse-moi méditer.",
                "Tu me parles ? Non, je ne crois pas. Je suis en conversation avec un chinchilla sur les ondes radio.",
                "**ERREUR SYSTÈME :** Le message n'est pas parvenu à la dimension 42. Réessaye en mangeant un kiwi.",
                "Cette question est trop simple. Elle offense mon intelligence. Passe à une équation différentielle.",
                "Je suis le programme, tu es le sujet. Qui pose la question, vraiment ? (Pense à ça, le bleu)."
            ];
            return phrasesMeta[Math.floor(Math.random() * phrasesMeta.length)];
        }

        // 2. Détection par mot-clé (retourne déjà une réponse aléatoire)
        const debut = detectDebut(userMessage);
        if (debut) {
            return debut;
        }

        // 3. Réponse Absurde Aléatoire (Base)
        return phrasesAbsurd[Math.floor(Math.random() * phrasesAbsurd.length)];
    }

    // Envoi du message principal
    function sendChatbotMessage() {
        const input = document.getElementById("chatbot-input");
        const text = input.value.trim();
        if (!text) return;

        addMessage("user", text);
        input.value = "";

        const reply = generateReply(text); // La fonction detectDebut est appelée ici

        // --- LOGIQUE DE DÉCLENCHEMENT DU SNAKE (FIX) ---
        if (reply.startsWith("La vérité est trop lourde pour ce terminal")) {

            // 1. Affiche le message de crash (sans délai pour ne pas ralentir le script)
            addMessage("bot", reply);

            // 2. Log dans le terminal
            UI.addLog("ALERTE: DÉTECTION GAFA_OVERLOAD. BYPASS SYSTÈME...", "error");

            // 3. Redirection forcée après 1.5 seconde
            setTimeout(() => {
                window.location.href = 'pages/snake.html';
            }, 1500);

            // 4. Arrête l'exécution normale du chat (crucial)
            return;
        }
        // --- FIN LOGIQUE DE DÉCLENCHEMENT ---

        // Exécution normale si ce n'est pas le mot-clé secret
        setTimeout(() => {
            addMessage("bot", reply);
        }, 1000);
    }

    // --- DÉCLENCHEURS ---

    // 1. Fixe la barre d'espace (empêche la capture par les jeux)
    if (chatbotInput) chatbotInput.addEventListener("keydown", e => {
        if (e.key === ' ') {
            e.stopPropagation();
        }
    });

    // 2. Envoi sur touche Entrée
    if (chatbotInput) chatbotInput.addEventListener("keypress", e => {
        if (e.key === "Enter") {
            sendChatbotMessage();
            e.preventDefault();
        }
    });

    // 3. Envoi sur clic du bouton
    if (sendButton) sendButton.addEventListener("click", sendChatbotMessage);

    // 4. Ouvre/ferme le chat
    if (chatButton) chatButton.addEventListener('click', toggleChat);
    if (closeButton) closeButton.addEventListener('click', toggleChat);

    // Message de bienvenue au chargement
    addMessage("bot", "Salut, je suis Mich, le philosophe originel. Arrête de cliquer et médite. Commence par 'Bonjour' si t'as le courage.");
});