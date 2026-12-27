// js/intro.js
// Version : Start Screen + Musique Douce + Typing + IMPACT + FADE OUT MUSIQUE + ESPACE/CLIC INSTANTANÉ

// --- REGLAGES VOLUMES ---
const VOL_MUSIQUE_MAX = 0.10; // 10% (Musique douce)
const VOL_TYPING = 0.02;      // 2%  (Bruitage écriture)
const VOL_IMPACT = 0.8;       // 80% (Fort pour l'impact final)

// --- CONFIGURATION ---
let currentSlideIndex = 0;
let typingTimeout;
let fadeInterval; // Important pour gérer les fondus

// AJOUT : Variables pour gérer l'interaction (Espace/Clic)
let isTyping = false;
let currentFullText = "";

const introSlides = [
    {
        img: "assets/img1.jpg",
        text: "Il y a fort longtemps, deux peuples régnaient sur la Terre : les <span class='highlight'>HUMAINS</span> et les <span class='highlight'>GAFAM</span>."
    },
    {
        img: "assets/img2.jpg",
        text: "Un jour, une guerre éclata. Les GAFAM, armés de licences propriétaires, scellèrent les humains dans le Cloud."
    },
    {
        img: "assets/img3.jpg",
        text: "Bien des années plus tard... <br> COLLÈGE PAUL ELUARD, 2025."
    },
    {
        img: "assets/img4.jpg",
        text: "Les légendes racontent que ceux qui tentent d'installer Linux ici... ne reviennent jamais."
    }
];

// --- SÉLECTION DOM ---
const startScreen = document.getElementById('start-screen');
const overlay = document.getElementById('intro-overlay');
const introText = document.getElementById('intro-text');
const introImg = document.getElementById('intro-img');
const introContentDiv = document.querySelector('.intro-content');
const skipBtn = document.getElementById('skip-intro');
const appContainer = document.getElementById('app-container');

// Audio
const introMusic = document.getElementById('intro-music');
const typingSound = document.getElementById('typing-sound');
const impactSound = document.getElementById('impact-sound');

// --- INITIALISATION ---
function initIntro() {
    console.log("Système prêt.");
    overlay.style.opacity = "0";

    // 1. GESTION DU START SCREEN
    if (startScreen) {
        startScreen.addEventListener('click', () => {
            playMusicSequence();
            startScreen.style.display = 'none';
            overlay.style.opacity = "1";
            updateContent(0);
        });
    }

    // 2. Navigation Intro (CLIC) - MODIFIÉ pour utiliser handleInteraction
    overlay.addEventListener('click', (e) => {
        if(e.target === skipBtn || skipBtn.contains(e.target)) return;
        handleInteraction(e);
    });

    // AJOUT : Navigation Intro (CLAVIER - ESPACE)
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            handleInteraction(e);
        }
    });

    // 3. Bouton Passer
    skipBtn.addEventListener('click', endIntro);
}

// AJOUT : Fonction centrale d'interaction (Clic ou Espace)
function handleInteraction(e) {
    // Si c'est l'espace, on empêche le scroll de la page
    if (e.type === 'keydown' && e.code === 'Space') {
        e.preventDefault();
    }

    // Si l'intro est invisible ou finie, on ne fait rien
    if (overlay.style.display === 'none' || overlay.classList.contains('fade-out')) return;

    if (isTyping) {
        // CAS 1 : Texte en cours d'écriture -> On finit instantanément
        clearTimeout(typingTimeout);
        introText.innerHTML = currentFullText; // Affiche tout le texte
        isTyping = false;
        // On arrête le son du clavier
        if (typingSound) typingSound.pause();
    } else {
        // CAS 2 : Texte fini -> On passe à la slide suivante
        nextSlide();
    }
}

// --- GESTION MUSIQUE (Fade In) ---
function playMusicSequence() {
    if (!introMusic) return;

    introMusic.volume = 0;
    introMusic.play().then(() => {
        let vol = 0;
        // On nettoie tout intervalle précédent
        clearInterval(fadeInterval);

        fadeInterval = setInterval(() => {
            if (vol < VOL_MUSIQUE_MAX) {
                vol += 0.002;
                introMusic.volume = vol;
            } else {
                clearInterval(fadeInterval);
            }
        }, 50);
    }).catch(e => console.error("Erreur audio:", e));
}

// --- TYPEWRITER ---
function typeWriter(text, i = 0) {
    // AJOUT : Mise à jour de l'état "en train d'écrire"
    if (i === 0) {
        introText.innerHTML = "";
        isTyping = true;
    }

    if (i < text.length) {
        let char = text.charAt(i);

        if (char === '<') {
            let tagEnd = text.indexOf('>', i);
            if (tagEnd !== -1) {
                introText.innerHTML += text.substring(i, tagEnd + 1);
                i = tagEnd + 1;
                typeWriter(text, i);
                return;
            }
        }

        introText.innerHTML += char;

        if (typingSound && i % 3 === 0) {
            typingSound.currentTime = 0;
            typingSound.volume = VOL_TYPING;
            typingSound.playbackRate = 0.9 + Math.random() * 0.2;
            typingSound.play().catch(() => {});
        }

        i++;
        const randomSpeed = Math.floor(Math.random() * 30) + 30;
        typingTimeout = setTimeout(() => typeWriter(text, i), randomSpeed);
    } else {
        // AJOUT : Texte terminé
        isTyping = false;
    }
}

// --- NAVIGATION SLIDES ---
function nextSlide() {
    clearTimeout(typingTimeout);

    if (currentSlideIndex >= introSlides.length - 1) {
        triggerTitleDrop();
        return;
    }

    introText.classList.add('content-hidden');
    introImg.classList.add('content-hidden');

    setTimeout(() => {
        currentSlideIndex++;
        updateContent(currentSlideIndex);

        introText.classList.remove('content-hidden');
        introImg.classList.remove('content-hidden');
    }, 500);
}

// --- UPDATE CONTENT ---
function updateContent(index) {
    const slide = introSlides[index];
    if(slide.img) {
        introImg.src = slide.img;
        introImg.style.display = "block";
    }
    clearTimeout(typingTimeout);

    // AJOUT : On sauvegarde le texte complet pour l'affichage instantané
    currentFullText = slide.text;
    typeWriter(slide.text);
}

// --- EFFET FINAL "RÉSISTANCE" ---
function triggerTitleDrop() {
    clearTimeout(typingTimeout);
    overlay.style.pointerEvents = 'none';

    // AJOUT : Le flash blanc sur tout l'écran noir
    overlay.classList.add('screen-flash');

    introContentDiv.innerHTML = '';

    const title = document.createElement('h1');
    title.textContent = "RÉSISTANCE";
    title.className = "intro-title-drop";
    introContentDiv.appendChild(title);

    // 1. SON D'IMPACT
    if (impactSound) {
        impactSound.currentTime = 0;
        impactSound.volume = VOL_IMPACT;
        impactSound.play().catch(e => console.log("Erreur impact:", e));
    }

    // 2. MUSIQUE FADE OUT
    if (introMusic && !introMusic.paused) {
        clearInterval(fadeInterval);
        let vol = introMusic.volume;
        fadeInterval = setInterval(() => {
            if (vol > 0.005) {
                vol -= 0.005;
                introMusic.volume = vol;
            } else {
                introMusic.pause();
                clearInterval(fadeInterval);
            }
        }, 40);
    }

    setTimeout(endIntro, 4000);
}

// --- FIN INTRO ---
function endIntro() {
    clearTimeout(typingTimeout);

    overlay.style.pointerEvents = 'none';
    overlay.classList.add('fade-out');

    // Sécurité : on s'assure que le son continue de baisser si on a cliqué sur "Passer"
    if (introMusic && !introMusic.paused) {
        clearInterval(fadeInterval);
        let vol = introMusic.volume;
        const fadeOutInterval = setInterval(() => {
            if (vol > 0.005) {
                vol -= 0.01;
                introMusic.volume = vol;
            } else {
                introMusic.pause();
                clearInterval(fadeOutInterval);
            }
        }, 50);
    }

    setTimeout(() => {
        overlay.style.display = 'none';
        if (startScreen) startScreen.style.display = 'none';
        appContainer.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.dispatchEvent(new Event('intro-finished'));
    }, 1500);
}

document.addEventListener('DOMContentLoaded', initIntro);