// ===============================
// JARVIS - COMPLETE SCRIPT
// ===============================

const jarvis = document.getElementById("jarvis");
const hiddenScreen = document.getElementById("hiddenScreen");

const response = document.getElementById("response");
const state = document.getElementById("state");
const input = document.getElementById("commandInput");

const sendButton = document.getElementById("sendButton");
const micButton = document.getElementById("micButton");
const showButton = document.getElementById("showButton");

const log = document.getElementById("log");
const voiceStatus = document.getElementById("voiceStatus");
const orb = document.getElementById("orb");


// ===============================
// DISPLAY
// ===============================

function display(text) {
    response.textContent = text;
}


// ===============================
// LOG
// ===============================

function systemLog(text) {

    const line = document.createElement("div");

    line.textContent = "> " + text;

    log.prepend(line);
}


// ===============================
// SPEAK
// ===============================

function speak(text) {

    if (!window.speechSynthesis) return;

    speechSynthesis.cancel();

    const voice = new SpeechSynthesisUtterance(text);

    voice.rate = 0.9;
    voice.pitch = 0.9;
    voice.volume = 1;

    voice.onstart = function () {
        state.textContent = "SPEAKING";
    };

    voice.onend = function () {
        state.textContent = "STANDBY";
    };

    speechSynthesis.speak(voice);
}


// ===============================
// GOOGLE SEARCH
// ===============================

function searchGoogle(query) {

    query = query.trim();

    if (!query) {

        display("Tell me what to search.");
        speak("Tell me what to search.");

        return;
    }

    display("Searching Google for " + query);

    systemLog("Google search: " + query);

    speak("Searching Google for " + query);

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);

    setTimeout(function () {

        window.open(url, "_blank");

    }, 600);
}


// ===============================
// OPEN WEBSITE
// ===============================

function openWebsite(site) {

    site = site.trim();

    if (!site) {

        display("Which website should I open?");
        speak("Which website should I open.");

        return;
    }

    const name = site.toLowerCase();

    const websites = {

        "google": "https://www.google.com",
        "youtube": "https://www.youtube.com",
        "chatgpt": "https://chatgpt.com",
        "github": "https://github.com",
        "instagram": "https://www.instagram.com",
        "facebook": "https://www.facebook.com",
        "wikipedia": "https://www.wikipedia.org",
        "gmail": "https://mail.google.com",
        "reddit": "https://www.reddit.com",
        "nasa": "https://www.nasa.gov",
        "physics wallah": "https://www.pw.live",
        "pw": "https://www.pw.live",
        "amazon": "https://www.amazon.in"

    };


    // Known website
    if (websites[name]) {

        display("Opening " + site);

        systemLog("Opening " + site);

        speak("Opening " + site);

        setTimeout(function () {

            window.open(websites[name], "_blank");

        }, 600);

        return;
    }


    // Direct URL
    if (
        name.includes(".") ||
        name.startsWith("http://") ||
        name.startsWith("https://")
    ) {

        let url = site;

        if (
            !url.startsWith("http://") &&
            !url.startsWith("https://")
        ) {

            url = "https://" + url;

        }

        display("Opening " + site);

        systemLog("Opening " + url);

        speak("Opening " + site);

        setTimeout(function () {

            window.open(url, "_blank");

        }, 600);

        return;
    }


    // Unknown website → Google
    display("Finding " + site);

    speak("Finding " + site);

    const searchURL =
        "https://www.google.com/search?q=" +
        encodeURIComponent(site + " official website");

    setTimeout(function () {

        window.open(searchURL, "_blank");

    }, 700);
}


// ===============================
// CALCULATOR
// ===============================

function calculate(expression) {

    expression = expression.trim();

    if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {

        display("I can only calculate basic numbers.");

        speak("I can only calculate basic numbers.");

        return;
    }

    try {

        const answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        display(expression + " = " + answer);

        speak(
            expression + " equals " + answer
        );

    } catch {

        display("I couldn't calculate that.");

        speak("I couldn't calculate that.");

    }
}


// ===============================
// HIDE JARVIS
// ===============================

function hideJarvis() {

    speechSynthesis.cancel();

    jarvis.style.display = "none";

    hiddenScreen.style.display = "flex";
}


// ===============================
// SHOW JARVIS
// ===============================

function showJarvis() {

    hiddenScreen.style.display = "none";

    jarvis.style.display = "flex";

    display("JARVIS systems restored.");

    speak("JARVIS systems restored.");
}


// ===============================
// GO BACK
// ===============================

function goBack() {

    display("Going back.");

    speak("Going back.");

    setTimeout(function () {

        history.back();

    }, 500);
}


// ===============================
// COMMAND PROCESSOR
// ===============================

function processCommand(command) {

    let text = command.trim();

    if (!text) return;

    systemLog("Command: " + text);


    // Remove Hey Jarvis
    text = text.replace(
        /^hey jarvis[\s,]*/i,
        ""
    );

    text = text.replace(
        /^jarvis[\s,]*/i,
        ""
    );

    const lower = text.toLowerCase();


    // HELLO
    if (
        lower === "hello" ||
        lower === "hi"
    ) {

        display("Hello. All systems are operational.");

        speak(
            "Hello. All systems are operational."
        );

        return;
    }


    // OPEN
    if (lower.startsWith("open ")) {

        openWebsite(
            text.substring(5)
        );

        return;
    }


    // SEARCH GOOGLE
    if (
        lower.startsWith("search google ")
    ) {

        searchGoogle(
            text.substring(14)
        );

        return;
    }


    // SEARCH
    if (lower.startsWith("search ")) {

        searchGoogle(
            text.substring(7)
        );

        return;
    }


    // TIME
    if (
        lower.includes("what time") ||
        lower === "time"
    ) {

        const time =
            new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        display("The current time is " + time);

        speak(
            "The current time is " + time
        );

        return;
    }


    // DATE
    if (
        lower.includes("date") ||
        lower.includes("today")
    ) {

        const date =
            new Date().toLocaleDateString([], {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            });

        display("Today is " + date);

        speak("Today is " + date);

        return;
    }


    // CALCULATE
    if (lower.startsWith("calculate ")) {

        calculate(
            text.substring(10)
        );

        return;
    }


    // BACK
    if (
        lower === "go back" ||
        lower === "back"
    ) {

        goBack();

        return;
    }


    // HIDE
    if (
        lower === "disappear" ||
        lower === "hide yourself" ||
        lower === "go away"
    ) {

        hideJarvis();

        return;
    }


    // SHOW
    if (
        lower === "show yourself" ||
        lower === "come back"
    ) {

        showJarvis();

        return;
    }


    // STOP
    if (
        lower === "stop" ||
        lower === "stop speaking"
    ) {

        speechSynthesis.cancel();

        state.textContent = "STANDBY";

        display("Voice stopped.");

        return;
    }


    // HELP
    if (
        lower === "help" ||
        lower === "what can you do"
    ) {

        const help =
            "I can open websites, search Google, tell the time and date, calculate numbers, go back, and hide myself.";

        display(help);

        speak(help);

        return;
    }


    // UNKNOWN
    display(
        "I don't know that command yet."
    );

    speak(
        "I don't know that command yet."
    );
}


// ===============================
// SEND BUTTON
// ===============================

sendButton.addEventListener(
    "click",
    function () {

        const command = input.value.trim();

        if (!command) return;

        processCommand(command);

        input.value = "";

    }
);


// ===============================
// ENTER KEY
// ===============================

input.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            sendButton.click();

        }

    }
);


// ===============================
// QUICK BUTTONS
// ===============================

document
    .querySelectorAll("[data-command]")
    .forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                processCommand(
                    button.dataset.command
                );

            }
        );

    });


// ===============================
// VOICE → SEARCH BOX
// ===============================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;


if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";

    recognition.continuous = false;

    recognition.interimResults = false;


    recognition.onstart = function () {

        isListening = true;

        jarvis.classList.add("listening");

        state.textContent = "LISTENING";

        voiceStatus.textContent = "LISTENING";

        display("I'm listening...");

        systemLog("Microphone ON");

    };


    recognition.onresult = function (event) {

        const spokenText =
            event.results[0][0].transcript;

        // ⭐ THIS IS THE IMPORTANT PART
        // Voice automatically goes into search box

        input.value = spokenText;

        display(
            "Voice captured. Press SEND."
        );

        systemLog(
            "Voice → " + spokenText
        );

    };


    recognition.onerror = function (event) {

        console.log(
            "Voice error:",
            event.error
        );

        display(
            "I couldn't hear you. Try again."
        );

    };


    recognition.onend = function () {

        isListening = false;

        jarvis.classList.remove("listening");

        state.textContent = "STANDBY";

        voiceStatus.textContent = "READY";

    };

}


// ===============================
// MICROPHONE BUTTON
// ===============================

function startListening() {

    if (!recognition) {

        display(
            "Voice recognition is not supported in this browser."
        );

        return;
    }


    if (isListening) {

        recognition.stop();

        return;
    }


    try {

        recognition.start();

    } catch (error) {

        console.log(error);

    }
}


micButton.addEventListener(
    "click",
    startListening
);


// ===============================
// ORB = MICROPHONE
// ===============================

orb.addEventListener(
    "click",
    startListening
);


// ===============================
// SHOW BUTTON
// ===============================

showButton.addEventListener(
    "click",
    showJarvis
);


// ===============================
// STARTUP
// ===============================

systemLog("JARVIS initialized.");

systemLog("No API required.");

systemLog("Voice system ready.");

display(
    "Good evening. Systems are ready."
);
