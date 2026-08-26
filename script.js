/* ================================
   VOICE → SEARCH BOX
================================ */

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition;

if (SpeechRecognition) {

  recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = function () {

    state.textContent = "LISTENING";
    voiceStatus.textContent = "LISTENING";

    jarvis.classList.add("listening");

    display("Speak now...");

  };

  recognition.onresult = function (event) {

    const spokenText =
      event.results[0][0].transcript;

    // Put voice text directly into the box
    input.value = spokenText;

    display("Voice command captured.");

    systemLog(
      "Voice → " + spokenText
    );

  };

  recognition.onerror = function () {

    display(
      "I couldn't hear you. Try again."
    );

  };

  recognition.onend = function () {

    jarvis.classList.remove("listening");

    state.textContent = "STANDBY";
    voiceStatus.textContent = "READY";

  };

}


/* ================================
   MICROPHONE BUTTON
================================ */

micButton.addEventListener(
  "click",
  function () {

    if (!recognition) {

      display(
        "Voice recognition is not supported."
      );

      return;
    }

    try {

      recognition.start();

    } catch(error) {

      console.log(error);

    }

  }
);


/* ================================
   ORB ALSO STARTS MICROPHONE
================================ */

orb.addEventListener(
  "click",
  function () {

    if (!recognition) return;

    try {

      recognition.start();

    } catch(error) {

      console.log(error);

    }

  }
);
