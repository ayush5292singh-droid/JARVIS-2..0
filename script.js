/* ==================================
   IMPROVED VOICE SYSTEM
================================== */

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;
let listening = false;

if (SpeechRecognition) {

  recognition = new SpeechRecognition();

  // Better listening
  recognition.continuous = false;
  recognition.interimResults = true;

  // English
  recognition.lang = "en-IN";

  recognition.maxAlternatives = 3;


  recognition.onstart = () => {

    listening = true;

    jarvis.classList.add("listening");

    state.textContent = "LISTENING";

    voiceStatus.textContent = "LISTENING";

    display("I'm listening...");

    systemLog("Microphone activated.");

  };


  recognition.onresult = (event) => {

    let finalText = "";
    let interimText = "";

    for (
      let i = event.resultIndex;
      i < event.results.length;
      i++
    ) {

      const result = event.results[i];

      if (result.isFinal) {

        finalText +=
          result[0].transcript;

      } else {

        interimText +=
          result[0].transcript;

      }

    }


    // Show what JARVIS is hearing
    const liveText =
      finalText || interimText;

    input.value = liveText;


    if (interimText) {

      display(
        "Hearing: " + interimText
      );

    }


    // Execute automatically
    if (finalText.trim()) {

      input.value = finalText;

      systemLog(
        "Voice command: " +
        finalText
      );

      processCommand(finalText);

      input.value = "";

    }

  };


  recognition.onerror = (event) => {

    console.log(
      "Voice error:",
      event.error
    );

    listening = false;

    jarvis.classList.remove(
      "listening"
    );

    state.textContent =
      "STANDBY";

    voiceStatus.textContent =
      "READY";


    if(event.error === "not-allowed") {

      display(
        "Microphone permission was denied."
      );

    }

    else if(
      event.error === "no-speech"
    ) {

      display(
        "I didn't hear anything. Try again."
      );

    }

    else {

      display(
        "Voice error. Please try again."
      );

    }

  };


  recognition.onend = () => {

    listening = false;

    jarvis.classList.remove(
      "listening"
    );

    state.textContent =
      "STANDBY";

    voiceStatus.textContent =
      "READY";

  };

}


/* ==================================
   START LISTENING
================================== */

function listen() {

  if (!recognition) {

    display(
      "Voice recognition isn't supported in this browser."
    );

    return;
  }


  if (listening) {

    recognition.stop();

    return;
  }


  try {

    recognition.start();

  } catch(error) {

    console.log(error);

  }

}


/* ==================================
   MICROPHONE BUTTON
================================== */

micButton.addEventListener(
  "click",
  listen
);


/* ==================================
   JARVIS CORE
================================== */

orb.addEventListener(
  "click",
  listen
);
