// script.js
// मुख्य प्रँक लॉजिक (Main Prank Logic in Vanilla JavaScript)

const startBtn = document.getElementById('start-btn');
const introScreen = document.getElementById('intro-screen');
const hackingScreen = document.getElementById('hacking-screen');
const consoleOutput = document.getElementById('console-output');
const progressFill = document.getElementById('progress-fill');
const progressPct = document.getElementById('progress-pct');
const glassAlert = document.getElementById('glass-alert');
const fakeHomeScreen = document.getElementById('fake-home-screen');
const jumpScare = document.getElementById('jump-scare');
const appGrid = document.getElementById('app-grid');

// ऑडिओ फाइल्स (Audio files)
// Using song.mp3 as requested.
const alarmAudio = new Audio('song.mp3');
alarmAudio.loop = true;

// Loud buzzer sound when fake icons are clicked
const jumpScareAudio = new Audio('https://actions.google.com/sounds/v1/alarms/buzzer_alarm.ogg');

// फसव्या टर्मिनलच्या ओळी (Fake terminal simulation logs lines in Marathi)
const logLines = [
    "हार्ड ड्राईव्ह फॉरमॅट होत आहे...",
    "सर्व खाजगी फोटो क्लाउडवर अपलोड केले जात आहेत...",
    "सिस्टम क्रॅश झाली आहे!",
    "बँक खात्याची माहिती डिक्रिप्ट केली जात आहे...",
    "तुमचे पासवर्ड्स हॅक होत आहेत...",
    "रिमोट सर्व्हरशी सुरक्षित कनेक्शन स्थापित होत आहे...",
    "सिस्टमच्या महत्त्वाच्या फायली नष्ट होत आहेत...",
    "तुमचा सर्व डेटा चोरीला गेला आहे!"
];

let logIndex = 0;
let progress = 0;
let prankActive = false;

// 1. Entry Trigger: Start prank when user clicks (bypasses browser autoplay policy)
startBtn.addEventListener('click', startPrank);

/**
 * प्रँक सुरू करण्याची मुख्य फंक्शन (Main function to start the prank)
 */
function startPrank() {
    prankActive = true;

    // लपवा/दाखवा (Replace intro UI with hacking terminal)
    introScreen.classList.add('hidden');
    hackingScreen.classList.remove('hidden');

    // 2. फुल-स्क्रीन फोर्स करणे (Force full-screen on PC and Mobile)
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Fullscreen error: ${err.message}`);
        });
    } else if (document.documentElement.webkitRequestFullscreen) { /* Safari */
        document.documentElement.webkitRequestFullscreen();
    } else if (document.documentElement.msRequestFullscreen) { /* IE11 */
        document.documentElement.msRequestFullscreen();
    }

    // 3. ऑडिओ चालू करणे आणि आवाजाची पातळी १००% राखणे (Start audio and enforce max volume)
    alarmAudio.play().catch(e => console.log('Audio play blocked by browser. User interaction needed.', e));

    // Force volume back to 100% every 10ms so user cannot easily mute it via browser sliders
    setInterval(() => {
        alarmAudio.volume = 1.0;
    }, 10);

    // 4. मोबाईल डिव्हाईससाठी व्हायब्रेशन (Enable continuous vibration for mobile)
    if (navigator.vibrate) {
        // Continuous vibration attack: 500ms on, 200ms off
        setInterval(() => navigator.vibrate([500, 200, 500, 200]), 1400);
    }

    // 4.1 Visual Glitch Effect
    document.body.classList.add('hardware-glitch');

    // टर्मिनल टाईपिंग इफेक्ट सुरू करा (Start scrolling text simulation)
    addLogLine();

    // 5. पॉपअप अलर्ट ५ सेकंदात दाखवा (Show glassmorphism alert after 5 seconds)
    setTimeout(() => {
        glassAlert.classList.remove('hidden');
    }, 5000);

    // 6. १० सेकंदानंतर बनावट होम-स्क्रीन दाखवा (Show fake home screen after 10s)
    setTimeout(() => {
        hackingScreen.classList.add('hidden');
        if (fakeHomeScreen) fakeHomeScreen.classList.remove('hidden');
    }, 10000);
}

/**
 * कन्सोलमध्ये नवीन ओळ जोडणे (Add new line to console output)
 */
function addLogLine() {
    if (logIndex < logLines.length) {
        const p = document.createElement('p');
        p.className = 'log-line';

        // Randomly color some lines red (error) or yellow (warning) to look authentic
        const rand = Math.random();
        if (rand > 0.8) {
            p.classList.add('error-text');
            p.innerText = "[CRITICAL] " + logLines[logIndex];
        } else if (rand > 0.6) {
            p.classList.add('warning-text');
            p.innerText = "[WARNING] " + logLines[logIndex];
        } else {
            p.innerText = ">> " + logLines[logIndex];
        }

        consoleOutput.appendChild(p);

        // Auto-scroll to the bottom of the console
        consoleOutput.scrollTop = consoleOutput.scrollHeight;

        logIndex++;

        // Update progress bar
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress > 100) progress = 100;
        progressFill.style.width = progress + '%';
        progressPct.innerText = progress + '%';

        // Next line at random interval
        setTimeout(addLogLine, Math.random() * 700 + 400);
    } else {
        // Restart lines to keep the terminal continuously active, infinite loop
        logIndex = 0;
        setTimeout(addLogLine, 1500);
    }
}

/**
 * लाऊड बझर आणि जंप-स्केअर ट्रिगर करणे (Trigger loud buzzer scare with ultimate lag)
 */
function triggerJumpScare() {
    if (fakeHomeScreen) fakeHomeScreen.classList.add('hidden');
    if (jumpScare) jumpScare.classList.remove('hidden');

    // DO NOT STOP alarm audio. Let song.mp3 play persistently across screens.
    jumpScareAudio.play().catch(e => console.log('Jump scare audio play failed', e));

    // Enforce volume for jump scare
    setInterval(() => {
        jumpScareAudio.volume = 1.0;
    }, 10);

    // More intense vibration
    if (navigator.vibrate) {
        navigator.vibrate([1000, 100, 1000, 100, 2000]);
    }

    // --- ULTIMATE PHONE LAG & FREEZE LOGIC ---

    // 1. Touch & Click Freeze
    document.body.classList.add('freeze-interaction');

    // 2. Simulated Frame Drop (Jank Logic)
    // Run a heavy, useless while-loop every 50ms to block the main thread and drop frames
    setInterval(() => {
        const start = performance.now();
        while (performance.now() - start < 35) {
            // Block main thread for 35 out of every 50ms (Creates extreme UI lag/unresponsiveness)
            Math.random() * Math.random();
        }
    }, 50);

    // 3. Visual Glitch & Shake Extravaganza
    jumpScare.classList.add('severe-glitch');
    document.body.classList.add('severe-glitch');

    // 4. Audio Stuttering (Simulate hard crash after 5 seconds)
    setTimeout(() => {
        let stutterInterval = setInterval(() => {
            if (alarmAudio) {
                // Instantly scrub audio back 0.05 seconds continuously to make a terrifying buzz/stutter loop
                alarmAudio.currentTime = Math.max(0, alarmAudio.currentTime - 0.05);
            }
        }, 30);
    }, 5000); // Wait 5 seconds before breaking the audio completely
}

// Event listener for the fake app icons clicking
if (appGrid) {
    appGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('app-icon')) {
            triggerJumpScare();
        }
    });
}

// ====================================================
// 7. अँटी-एस्केप रणनीती (Anti-Escape Tactics)
// ====================================================

// Disable right-click context menu
document.oncontextmenu = function (e) {
    if (prankActive) {
        e.preventDefault();
        return false;
    }
};

// Back-button hijack via history pushState loop (infinite history override)
window.addEventListener('popstate', function (event) {
    if (prankActive) {
        // Force back if possible, push state
        history.go(1);
        history.pushState(null, document.title, location.href);

        // Mobile Specific: Short sharp vibration for back navigation attempt
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }

        // Show alert
        alert('बॅक बटन काम करणार नाही! सिस्टम रिकव्हरी पूर्ण होऊ द्या.');

        // Re-trigger strict fullscreen and audio after the alert
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(err => { });
        }
        alarmAudio.play().catch(e => { });
    }
});
// Initial state push
history.pushState(null, document.title, location.href);

// Close tab prevention / scary warning popup in Marathi
window.addEventListener('beforeunload', function (e) {
    if (prankActive) {
        const confirmationMessage = "चेतावणी: सिस्टम क्रिटिकल स्टेटमध्ये आहे! आता पेज बंद केल्यास तुमचा फोन कायमचा लॉक होऊ शकतो. तुम्हाला खात्री आहे?";
        (e || window.event).returnValue = confirmationMessage;

        // Loop exit warnings: Re-trigger mechanics
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(err => { });
        }
        alarmAudio.play().catch(e => { });

        return confirmationMessage;
    }
});

// Prevent common keyboard shortcuts (F12, Ctrl+Shift+I, etc.) conceptually
document.addEventListener('keydown', function (e) {
    if (prankActive) {
        if (e.key === "F12" ||
            (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j")) ||
            (e.ctrlKey && (e.key === "U" || e.key === "u"))) {
            e.preventDefault();
            return false;
        }
    }
});
