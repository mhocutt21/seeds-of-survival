
// ==============================
// SOUND SYSTEM
// ==============================

let audioContext;
let soundEnabled = true;

const soundEffects = {
    click: [
        [440, 0.07],
        [660, 0.06]
    ],

    purchase: [
        [880, 0.07],
        [1175, 0.07],
        [1568, 0.13]
    ],

    plant: [
        [260, 0.07],
        [520, 0.08]
    ],

    water: [
        [1200, 0.06],
        [900, 0.07],
        [650, 0.08],
        [400, 0.1]
    ],

    nextMonth: [
        [392, 0.1],
        [523, 0.1],
        [659, 0.15]
    ],

    warning: [
        [220, 0.16],
        [165, 0.16],
        [220, 0.2]
    ],

    damage: [
        [330, 0.13],
        [247, 0.13],
        [165, 0.22]
    ],

    harvest: [
        [523, 0.1],
        [659, 0.1],
        [784, 0.1],
        [1047, 0.28]
    ],

    victory: [
        [392, 0.12],
        [523, 0.12],
        [659, 0.12],
        [784, 0.22],
        [659, 0.1],
        [1047, 0.35]
    ]
};

// Play a sound effect

async function playSound(name) {

    if (!soundEnabled || !soundEffects[name]) {
        return;
    }

    try {

        const AudioClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioClass) return;

        if (!audioContext) {
            audioContext = new AudioClass();
        }

        await audioContext.resume();

        if (!soundEnabled) return;

        let time = audioContext.currentTime + 0.02;

        soundEffects[name].forEach(([frequency, duration]) => {

            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = "square";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(0.045, time);

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                time + duration
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start(time);
            oscillator.stop(time + duration);

            time += duration + 0.025;

        });

    } catch (error) {
        console.warn("Sound unavailable:", error);
    }
}

// ==============================
// SOUND TOGGLE
// ==============================

const soundButton = document.getElementById("sound-toggle");

soundButton.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    soundButton.textContent =
        soundEnabled ? "SOUND: ON" : "SOUND: OFF";

    soundButton.setAttribute("aria-pressed", soundEnabled);

    if (soundEnabled) {
        playSound("click");
    }

});

// ==============================
// DEFAULT BUTTON SOUNDS
// ==============================

document.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button || button.disabled) return;

    if (button.id === "sound-toggle") return;

    if (button.closest(".shop-item")) return;

    if (button.closest(".quantity-control")) return;

    if (button.id === "water-button") return;

    if (button.id === "continue-season") return;

    playSound("click");

});
