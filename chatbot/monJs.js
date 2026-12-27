let chatVisible = false;

// Début des phrases + réponses personnalisées
const debutReponses = {
    "bonjour": "Ah… Bonjour ! Comme disait Socrate… euh… je crois… 'Mieux vaut un café que l'ignorance', non ?",
    "salut": "Pff… Salut… Tu sais, Platon aurait dit… quelque chose de profond, sûrement… je crois.",
    "coucou": "Nous ne sommes pas en maternelle… commence par 'Bonjour', et médite un peu !",
    "hey": "Nous sommes en France, pas aux USA… 'Hey'… quelle insolence philosophique !",
    "bonsoir": "Bonsoir… la lune est belle ce soir, ou peut-être que c’est moi qui brille…",
    "comment ça va": "Très bonne question ! Je me sens comme une chaise vide… pleine de sagesse ?",
    "que puis-je faire pour vous": "Eventuellement me laisser méditer sur la gravité des spaghettis…",
    "comment": "Personnellement je n'aime pas les commanches… enfin, c’est compliqué, la météo décide…",
    "qu’est-ce que": "Je ne sais pas… mais la vie est comme un kiwi : étrange, sucrée, parfois glissante.",
    "quoi": "Non, je ne suis pas un enfant… mais si tu veux, on peut méditer sur 'Feur'.",
    "où": "Je ne suis ni Ulysse, ni Christophe Colomb… je dirais… peut-être sur Terre ?",
    "quand": "Quand… Le temps ? Comme dirait un sage… ou moi… tout est relatif, surtout les cookies.",
    "pourquoi": "Ah… le fameux 'pourquoi'… si je savais, je serais millionnaire et pas ici à philosopher…",
    "qui": "Qui… moi ? Ou toi ? La vraie question philosophique, n’est-ce pas ?",
    "combien": "Combien… comme le nombre de grains de sable que je n’ai jamais comptés.",
    "merci": "Ah… la gratitude… comme un vieux parchemin oublié sous mon lit.",
    "d’accord": "D’accord… ou pas… le doute est mon meilleur ami.",
    "ok": "Ok… philosophiquement parlant, évidemment…",
    "très bien": "Très bien… comme une table de cuisine contemplant le cosmos.",
    "super": "Super… mais la lune ne m’a pas consulté pour ce choix.",
    "ah oui": "Ah oui… ou peut-être non… le doute est une vertu.",
    "je vois": "Je vois… ou je crois voir… parfois mes yeux me trahissent, comme un philosophe étourdi.",
    "intéressant": "Intéressant… comme un escargot portant des lunettes.",
    "je pense que": "Je pense que… ou je devrais penser… mais c’est compliqué, la pensée est un muscle.",
    "selon moi": "Selon moi… mais mon chat n’est pas d’accord, et il a raison.",
    "je crois que": "Je crois que… enfin… je crois… ou pas… La philosophie est fatigante.",
    "j’ai entendu dire que": "J’ai entendu dire que… mais qui écoute réellement un pigeon philosophe ?",
    "il semblerait que": "Il semblerait que… ou pas… la certitude est un leurre des anciens philosophes.",
    "hmm": "Hmm… méditons sur l’inutile",
    "euh": "Euh… laisse-moi réfléchir avec mes orteils",
    "oups": "Oups… mon cerveau a trébuché sur une idée brillante… ou pas.",
    "ah": "Ah… comme l’écho d’une vérité oubliée… ou d’un ballon vide.",
    "attendez": "Attendez… je consulte mon hamster intérieur… philosophiquement parlant.",
    "bon": "Bon… ou mauvais… c’est relatif… et moi je suis relatif…"
};

// Phrases absurdes si aucun mot clé n’est détecté
const phrasesAbsurd = [
    "Désolé ma main me parlait, pouvez-vous répéter ?",
    "Intéressant. Mais avez-vous essayé d’en parler à votre grille-pain ?",
    "Hmm… cette question mérite un coup de baguette magique.",
    "Je comprends… ou peut-être pas. La réalité est difficile.",
    "Selon mes calculs : 42. Toujours 42.",
    "Oups, désolé, j'étais en train de parler à un pigeon philosophe.",
    "Attendez… qu’est-ce qu’on disait déjà ? Oh oui : bananes.",
    "Comme on dit, mieux vaut manger un kiwi qu’en être un !!!",
    "Avec tout le respect du monde… Non",
    "Tu feras attention, t'as oublié un ';' à la fin de ta phrase car sinon ça compile pas",
    "J'ai rien compris mais je suis quand même d'accord",
    "Comme mon ex… excuse-moi j'ai dérivé, tu disais ?",
    "Perso, je pense qu'il faudrait manger 5 fruits et légumes par jour",
    "S'il reste des miettes dans ton assiette, ta mère ne te fera pas ta fête, je te protègerai t’inquiète !",
    "Mieux vaut que tu trébuches sur du goudron, que tu te prennes un ultralaser par un Groudon !",
    "Mieux vaut trouver une fonction qui tend vers + l'infini, plutôt que trouver Simon, 32 ans, sous ton lit",
    "My bad tu peux répéter",
    "Je sais pas, par contre je sais que 1+1 ça fait 2",
    "Ça mérite une réflexion profonde… ou pas."
];

// Pronoms généraux pour début de phrase
const pronoms = {
    "je": "Ah… 'je'… très intéressant, le moi philosophique… ou juste ton ego ?",
    "nous": "Nous… comme dans 'nous contemplons le vide'… ou pas…",
    "on": "On… c’est vague, mais très profond… un vrai mystère existentiel.",
    "tu": "Tu… hum… très direct, presque une injonction philosophique !",
    "il": "Il… ou elle… la tierce personne qui nous échappe toujours…",
    "elle": "Elle… sublime et mystérieuse… ou juste dans mes pensées absurdes."
};

// Ouvre / ferme le chat
function toggleChat() {
    const win = document.getElementById("chatbot-window");
    chatVisible = !chatVisible;
    win.style.display = chatVisible ? "flex" : "none";
}

// Ajoute un message dans le chat
function addMessage(sender, text) {
    const chat = document.getElementById("chatbot-messages");

    const bubble = document.createElement("div");
    bubble.className = `message ${sender}-message`;
    bubble.textContent = text;

    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
}

// Détecte le début de phrase
function detectDebut(message) {
    const lower = message.toLowerCase().replace(/[?!.,]/g,"").trim();

    // Vérifier d'abord les mots clés classiques
    for (const key in debutReponses) {
        if (lower.startsWith(key)) {
            return debutReponses[key];
        }
    }

    // Vérifier les pronoms généraux
    for (const key in pronoms) {
        if (lower.startsWith(key)) {
            return pronoms[key];
        }
    }

    return null;
}

// Génère une réponse adaptée
function generateReply(userMessage) {
    const debut = detectDebut(userMessage);
    if (debut) {
        return debut;
    } else {
        // Phrase absurde aléatoire
        return phrasesAbsurd[Math.floor(Math.random() * phrasesAbsurd.length)];
    }
}

// Envoi du message
function sendChatbotMessage() {
    const input = document.getElementById("chatbot-input");
    const text = input.value.trim();
    if (!text) return;

    addMessage("user", text);
    input.value = "";

    const reply = generateReply(text);
    addMessage("bot", reply);
}

// Envoi sur touche Entrée
document.getElementById("chatbot-input").addEventListener("keypress", e => {
    if (e.key === "Enter") sendChatbotMessage();
});

// Message de bienvenue
addMessage("bot", "Salut, je suis Mich, le philosophe originel");
