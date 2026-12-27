// js/main.js

document.addEventListener('DOMContentLoaded', () => {
    console.log("Main.js chargé !");

    // Initialisation du jeu
    if (typeof initGame === "function") initGame();

    // Initialisation de l'Interface et des Skills
    if (typeof UI !== "undefined") {
        UI.initGauges();
        // C'est important d'appeler ça pour voir la barre de skills !
        if(typeof UI.initSkills === "function") UI.initSkills();
    }

    const startBtn = document.getElementById('start-button');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            loadNextScenario();
        });
    }
});

// --- LOGIQUE CENTRALE ---

function handleChoice(choice) {
    // 1. On sauvegarde le score AVANT le choix
    const oldScore = gameState.scores.nird;

    // 2. Gestion du BOOST (Skill)
    // On clone l'objet effects pour ne pas modifier le scénario original
    let effectsToApply = { ...choice.effects };

    if (UI.activeBoost) {
        // --- NOUVELLE LOGIQUE BOOST ---
        // On double TOUT : le positif comme le négatif !
        // Si c'est +10, ça devient +20.
        // Si c'est -10, ça devient -20.
        if (effectsToApply.nird !== 0) {
            effectsToApply.nird *= 2;
        }

        // On signale visuellement si c'était un bon ou un mauvais pari
        const boostBtn = document.getElementById('skill-boost');
        if(boostBtn) {
            boostBtn.classList.remove('active-glow');

            // Feedback différent selon le résultat
            if(effectsToApply.nird > 0) {
                UI.spawnFloatingText("PARI GAGNÉ ! (X2)", boostBtn);
                // Petit son de succès si tu veux
            } else {
                UI.spawnFloatingText("AÏE ! DÉGÂTS DOUBLÉS !", boostBtn);
                // Le joueur va sentir la douleur
            }
        }

        // Désactivation du boost après usage
        UI.activeBoost = false;
    }

    // 3. On applique les effets modifiés
    updateScores(effectsToApply);

    // 4. On calcule la différence réelle
    const diff = gameState.scores.nird - oldScore;

    // 5. On met à jour l'UI (Jauges + Animations)
    UI.updateGauges(diff);

    // 6. On affiche la suite
    UI.showFeedback(choice.feedback, () => {
        gameState.currentScenarioIndex++;
        loadNextScenario();
    });
}

function loadNextScenario() {
    if (gameState.currentScenarioIndex < scenarios.length) {
        const scenario = scenarios[gameState.currentScenarioIndex];
        UI.renderScenario(scenario);
    } else {
        UI.showEndScreen();
    }
}

// Fonction de secours si state.js n'est pas chargé (pour éviter les crashs)
function updateScores(effects) {
    if(!gameState) return;
    if (effects.nird) gameState.scores.nird += effects.nird;
    // Ajoute ici d'autres scores si besoin (budget, temps...)
}