// js/state.js

// L'état global du jeu
const gameState = {
    currentScenarioIndex: 0, // On commence au scénario 0
    scores: {
        nird: 0,
        autonomie: 0,
        ecologie: 0,
        inclusivite: 0
    }
};

// Fonction pour initialiser/reset le jeu
function initGame() {
    gameState.currentScenarioIndex = 0;
    gameState.scores = {
        nird: 0,
        autonomie: 0,
        ecologie: 0,
        inclusivite: 0
    };
    console.log("Jeu initialisé");
}

// Fonction pour mettre à jour les scores
function updateScores(effects) {
    gameState.scores.nird += effects.nird || 0;
    gameState.scores.autonomie += effects.autonomie || 0;
    gameState.scores.ecologie += effects.ecologie || 0;
    gameState.scores.inclusivite += effects.inclusivite || 0;
}
