// js/ui.js

const UI = {
    scenarioText: document.getElementById('scenario-text'),
    choicesArea: document.getElementById('choices-area'),
    feedbackArea: document.getElementById('feedback-area'),
    gaugeNird: document.querySelector('.gauge[data-indicator="nird"] .bar'),
    gaugeValue: document.querySelector('.gauge[data-indicator="nird"] .value'),

    typingInterval: null,
    currentChoicesData: [],
    areSkillsLocked: false,

    // Pour gérer l'apparition unique du terminal
    terminalInitialized: false,

    // --- COMPÉTENCES ---
    skills: { scan: 1, patch: 1, boost: 2 },
    activeBoost: false,

    // --- INITIALISATION ---
    initGauges: function() {
        this.updateGauges(0);
        this.initSkills();
        // NOTE: On ne lance plus le logger ici pour éviter qu'il s'affiche pendant l'intro
    },

    // --- GESTION DE L'AFFICHAGE UI
    showTerminal: function() {
        // 1. Le Terminal
        const term = document.getElementById('sys-terminal');
        if (term && !this.terminalInitialized) {
            term.style.display = 'flex';
            term.classList.add('pop-in');
            this.initLogger();
            this.terminalInitialized = true;
        }

        // 2. Le Bouton ECO-VISION
        const ecoBtn = document.getElementById('eco-toggle');
        if (ecoBtn) {
            ecoBtn.style.display = 'flex';
            ecoBtn.classList.add('pop-in');
        }

        // 3. Le CHATBOT (Jean Mich)
        const chatBtn = document.getElementById('chatbot-button');
        if (chatBtn) {
            chatBtn.style.display = 'flex'; // On l'affiche en flex pour centrer l'icône
            chatBtn.classList.add('pop-in'); // Petite animation d'entrée
        }
    },

    toggleTerminal: function() {
        const term = document.getElementById('sys-terminal');
        if(term) {
            term.classList.toggle('minimized');
            // Change le texte du bouton
            const btn = term.querySelector('.term-btn');
            if(btn) btn.innerText = term.classList.contains('minimized') ? '[ + ]' : '[ _ ]';
        }
    },

    initLogger: function() {
        const randomLogs = [
            "Sync NIRD Protocol...",
            "Checking CPU Temps...",
            "Ping Gateway: 4ms",
            "Refreshing UI Assets...",
            "Analyzing User Input...",
            "Secure Connection: ACTIVE",
            "Waiting for command..."
        ];

        // Logs automatiques (Bleu/Neutre)
        setInterval(() => {
            const msg = randomLogs[Math.floor(Math.random() * randomLogs.length)];
            this.addLog(msg, "system");
        }, 5000);
    },

    addLog: function(message, type = "system") {
        const terminal = document.getElementById('terminal-logs');
        if(!terminal) return;

        const line = document.createElement('div');
        // Mapping des classes CSS
        let cssClass = 'log-system';
        if(type === 'error') cssClass = 'log-error';
        if(type === 'warn') cssClass = 'log-warn';
        if(type === 'success') cssClass = 'log-success';

        line.className = `log-line ${cssClass}`;

        const time = new Date().toLocaleTimeString('fr-FR', {hour12: false});
        line.innerText = `> ${time} : ${message}`;

        terminal.appendChild(line);

        if(terminal.children.length > 7) {
            terminal.removeChild(terminal.firstChild);
        }
    },

    // --- MISE À JOUR VISUELLE ---
    updateGauges: function(diff = 0) {
        let currentScore = gameState.scores.nird;
        let width = Math.min(100, Math.max(0, currentScore));

        if(this.gaugeNird) {
            this.gaugeNird.style.width = `${width}%`;

            const app = document.getElementById('app-container');
            if(currentScore < 30) {
                this.gaugeNird.style.backgroundColor = '#e74c3c';
                this.gaugeNird.style.boxShadow = '0 0 10px #e74c3c';
                if(app) app.classList.add('screen-glitch');

                this.addLog("ALERTE: NIVEAU ETHIQUE CRITIQUE !", "error");
            } else {
                this.gaugeNird.style.backgroundColor = '#27ae60';
                this.gaugeNird.style.boxShadow = 'none';
                if(app) app.classList.remove('screen-glitch');
            }
        }

        if(this.gaugeValue) this.gaugeValue.innerText = Math.round(currentScore);

        const gaugeElement = document.querySelector('.gauge[data-indicator="nird"]');
        if (diff !== 0 && gaugeElement) this.spawnFloatingText(diff, gaugeElement);

        // Logs réactifs
        if (diff < 0) {
            const app = document.getElementById('app-container');
            if(app) {
                app.classList.remove('damage-effect');
                void app.offsetWidth;
                app.classList.add('damage-effect');

                // SI C'EST UN GROS DÉGÂT (genre -20 ou plus à cause du boost)
                if (diff <= -20) {
                    this.addLog(`[CRITICAL] SURCHARGE SYSTÈME (${diff}) !!`, "error");
                    // On fait trembler plus fort ou plus longtemps
                    document.body.style.animation = "shake 0.5s cubic-bezier(.36,.07,.19,.97) both";
                    setTimeout(() => document.body.style.animation = "", 500);
                } else {
                    this.addLog(`IMPACT NEGATIF DETECTE (${diff})`, "error");
                }
            }
        } else if (diff > 0) {
            this.spawnDigitalParticles(gaugeElement, 10);
            this.addLog(`OPTIMISATION REUSSIE (+${diff})`, "success");
        }
    },

    // --- RESTE DU CODE (SKILLS, ETC.) ---

    spawnFloatingText: function(amount, element) {
        const floater = document.createElement('div');
        floater.className = `floating-score ${amount > 0 ? 'score-plus' : 'score-minus'}`;
        floater.innerText = amount > 0 ? `+${amount}` : amount;
        const rect = element.getBoundingClientRect();
        floater.style.left = `${rect.left + rect.width / 2}px`;
        floater.style.top = `${rect.top}px`;
        document.body.appendChild(floater);
        setTimeout(() => floater.remove(), 1500);
    },

    spawnDigitalParticles: function(element, count) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        for (let i = 0; i < count; i++) {
            const bit = document.createElement('div');
            bit.classList.add('digital-particle');
            bit.innerText = Math.random() > 0.5 ? '1' : '0';
            bit.style.left = `${centerX}px`;
            bit.style.top = `${centerY}px`;
            const angle = Math.random() * Math.PI * 2;
            const velocity = 50 + Math.random() * 100;
            bit.style.setProperty('--tx', `${Math.cos(angle) * velocity}px`);
            bit.style.setProperty('--ty', `${Math.sin(angle) * velocity}px`);
            document.body.appendChild(bit);
            setTimeout(() => bit.remove(), 1000);
        }
    },

    typeText: function(element, text, speed = 10, callback) {
        if(!element) return;
        element.innerHTML = "";
        let i = 0;
        if(this.typingInterval) clearInterval(this.typingInterval);
        const plainText = text.replace(/<br>/g, '\n').replace(/<[^>]*>/g, '');

        // --- ACTIVATION ANIMATION AVATAR ---
        const avatarContainer = document.querySelector('.avatar-container');
        if(avatarContainer) avatarContainer.classList.add('speaking');
        // -----------------------------------

        this.typingInterval = setInterval(() => {
            if (i < plainText.length) {
                if(plainText.charAt(i) === '\n') element.innerHTML += '<br>';
                else element.innerHTML += plainText.charAt(i);
                i++;
                element.scrollTop = element.scrollHeight;
            } else {
                clearInterval(this.typingInterval);

                // --- ARRET ANIMATION AVATAR ---
                if(avatarContainer) avatarContainer.classList.remove('speaking');
                // ------------------------------

                if(callback) callback();
            }
        }, speed);
    },

    toggleSkillsLock: function(locked) {
        this.areSkillsLocked = locked;
        const hud = document.getElementById('skills-hud');
        if(hud) {
            if(locked) hud.classList.add('hud-locked');
            else hud.classList.remove('hud-locked');
        }
    },

    initSkills: function() {
        const hud = document.getElementById('skills-hud');
        if(!hud) return;
        hud.innerHTML = `
            <div class="skill-btn" id="skill-scan" onclick="UI.useSkill('scan')">
                <span class="icon">🔍</span><span class="label">SCAN</span><span class="count">${this.skills.scan}</span>
            </div>
            <div class="skill-btn" id="skill-patch" onclick="UI.useSkill('patch')">
                <span class="icon">💊</span><span class="label">PATCH</span><span class="count">${this.skills.patch}</span>
            </div>
            <div class="skill-btn" id="skill-boost" onclick="UI.useSkill('boost')">
                <span class="icon">⚡</span><span class="label">BOOST</span><span class="count">${this.skills.boost}</span>
            </div>
        `;
        this.toggleSkillsLock(true);
    },

    useSkill: function(type) {
        if (this.areSkillsLocked) return;
        if (this.skills[type] <= 0) {
            const btn = document.getElementById(`skill-${type}`);
            btn.classList.add('shake-deny');
            setTimeout(() => btn.classList.remove('shake-deny'), 500);
            return;
        }

        this.skills[type]--;
        this.updateSkillCount(type);
        const btn = document.getElementById(`skill-${type}`);

        this.addLog(`CMD: EXEC ${type.toUpperCase()}.EXE`, "warn");

        if (type === 'scan') {
            this.triggerHackingEffect();
        }
        else if (type === 'patch') {
            gameState.scores.nird += 15;
            this.updateGauges(15);
            document.getElementById('app-container').classList.add('heal-flash');
            setTimeout(() => document.getElementById('app-container').classList.remove('heal-flash'), 500);
        }
        else if (type === 'boost') {
            this.activeBoost = true;
            btn.classList.add('active-glow');
            this.spawnFloatingText("X2 ACTIVÉ", btn);
        }
    },

    updateSkillCount: function(type) {
        const countSpan = document.querySelector(`#skill-${type} .count`);
        if(countSpan) countSpan.innerText = this.skills[type];
        if(this.skills[type] === 0) document.getElementById(`skill-${type}`).classList.add('disabled');
    },

    triggerHackingEffect: function() {
        const buttons = document.querySelectorAll('#choices-area button');
        buttons.forEach(b => b.classList.add('scanning'));
        let bestIndex = 0;
        let maxScore = -9999;
        if (this.currentChoicesData && this.currentChoicesData.length > 0) {
            this.currentChoicesData.forEach((choice, index) => {
                if (choice.effects && choice.effects.nird > maxScore) {
                    maxScore = choice.effects.nird;
                    bestIndex = index;
                }
            });
        }
        setTimeout(() => {
            buttons.forEach(b => b.classList.remove('scanning'));
            if(buttons[bestIndex]) {
                buttons[bestIndex].classList.add('scan-success');
                this.spawnFloatingText("OPTIMAL", buttons[bestIndex]);
            }
        }, 1000);
    },

    renderScenario: function(scenario) {
        // --- C'EST ICI QUE LE TERMINAL S'AFFICHE ---
        // S'il n'est pas déjà affiché, on le lance maintenant (début du jeu)
        if (!this.terminalInitialized) {
            this.showTerminal();
        }

        this.currentChoicesData = scenario.choices;
        this.toggleSkillsLock(true);
        const gameArea = document.getElementById('game-area');
        this.choicesArea.innerHTML = '';
        this.choicesArea.style.opacity = '0';
        const fullText = `${scenario.title.toUpperCase()}\n\n${scenario.description}`;
        this.typeText(this.scenarioText, fullText, 10, () => {
            this.showChoices(scenario.choices);
            this.toggleSkillsLock(false);
        });
        const avatar = document.getElementById('npc-avatar');
        if(avatar) {
            avatar.classList.remove('animate-talk');
            void avatar.offsetWidth;
            avatar.classList.add('animate-talk');
        }
    },

    // DANS L'OBJET UI :

    // Nouvelle fonction pour l'interrupteur
    toggleEcoMode: function() {
        document.body.classList.toggle('eco-active');

        // Petit son ou log pour faire style
        if(document.body.classList.contains('eco-active')) {
            this.addLog("ACTIVATION ANALYSE SPECTRAL...", "success");
        } else {
            this.addLog("ARRET SYSTEME VISUEL.", "warn");
        }
    },

    // On modifie LÉGÈREMENT showChoices pour ajouter les stats cachées
    showChoices: function(choices) {
        this.choicesArea.innerHTML = '';
        choices.forEach(choice => {
            const btn = document.createElement('button');
            btn.className = 'action-button pop-in';

            // --- C'est ici la magie ---
            // On invente une stat écologique fictive basée sur le score NIRD
            // Si le choix est mauvais (points négatifs), on affiche "CO2 HIGH"
            // Sinon on affiche "OPTIMIZED"
            let hiddenTag = "";
            if (choice.effects && choice.effects.nird < 0) {
                hiddenTag = `<span class="hidden-stat">⚠️ IMPACT CO2: ÉLEVÉ</span>`;
            } else {
                hiddenTag = `<span class="hidden-stat">✔ CONSO: OPTIMISÉE</span>`;
            }

            // On met le label ET le tag caché
            btn.innerHTML = `${choice.label} ${hiddenTag}`;

            btn.addEventListener('click', () => handleChoice(choice));
            this.choicesArea.appendChild(btn);
        });

        this.choicesArea.style.opacity = '1';
        this.choicesArea.style.transition = 'opacity 0.5s';
    },

    showFeedback: function(message, callback) {
        this.toggleSkillsLock(true);
        this.feedbackArea.style.display = 'block';
        this.feedbackArea.innerHTML = '';
        const content = document.createElement('div');
        content.className = "feedback-content glitch-border";
        const textP = document.createElement('p');
        const nextBtn = document.createElement('button');
        nextBtn.id = 'next-btn';
        nextBtn.className = 'action-button hidden';
        nextBtn.innerText = 'CONTINUER >>';
        content.appendChild(textP);
        content.appendChild(nextBtn);
        this.feedbackArea.appendChild(content);
        this.typeText(textP, message, 10, () => {
            nextBtn.classList.remove('hidden');
            nextBtn.classList.add('pop-in');
        });
        nextBtn.addEventListener('click', () => {
            this.feedbackArea.style.display = 'none';
            if(callback) callback();
        });
    },

    showEndScreen: function() {
        this.toggleSkillsLock(true);
        this.scenarioText.innerHTML = "";
        const endMessage = `JEU TERMINÉ.\n\nSCORE FINAL NIRD : ${gameState.scores.nird}\n\n${gameState.scores.nird > 50 ? "MISSION RÉUSSIE : Système Optimisé." : "ÉCHEC CRITIQUE : Empreinte trop élevée."}`;
        this.typeText(this.scenarioText, endMessage, 30, () => {
            this.choicesArea.innerHTML = `<button onclick="location.reload()" class="action-button pop-in">INITIALISER REBOOT SYSTEME</button>`;
            this.choicesArea.style.opacity = '1';
        });
    }
};