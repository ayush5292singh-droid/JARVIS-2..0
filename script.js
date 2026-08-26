/* ==================================
   JARVIS V2
   NO API REQUIRED
================================== */


const jarvis = document.getElementById("jarvis");

const hiddenScreen =
  document.getElementById("hiddenScreen");

const response =
  document.getElementById("response");

const state =
  document.getElementById("state");

const input =
  document.getElementById("commandInput");

const sendButton =
  document.getElementById("sendButton");

const micButton =
  document.getElementById("micButton");

const showButton =
  document.getElementById("showButton");

const log =
  document.getElementById("log");

const voiceStatus =
  document.getElementById("voiceStatus");

const orb =
  document.getElementById("orb");


/* ==================================
   DISPLAY
================================== */

function display(text){

  response.textContent = text;

}


/* ==================================
   LOG
================================== */

function systemLog(text){

  const line =
    document.createElement("div");

  line.textContent =
    "> " + text;

  log.prepend(line);

}


/* ==================================
   SPEAK
================================== */

function speak(text){

  if(!("speechSynthesis" in window)){

    return;
  }

  speechSynthesis.cancel();

  const speech =
    new SpeechSynthesisUtterance(text);

  speech.rate = .92;

  speech.pitch = .9;

  speech.volume = 1;

  speech.onstart = ()=>{

    state.textContent =
      "SPEAKING";

  };

  speech.onend = ()=>{

    state.textContent =
      "STANDBY";

  };

  speechSynthesis.speak(speech);

}


/* ==================================
   OPEN URL
================================== */

function openURL(url){

  systemLog("Opening: " + url);

  window.open(url,"_blank");

}


/* ==================================
   GOOGLE SEARCH
================================== */

function googleSearch(query){

  if(!query){

    display(
      "What should I search for?"
    );

    speak(
      "What should I search for?"
    );

    return;
  }

  const reply =
    "Searching Google for " + query;

  display(reply);

  systemLog(reply);

  speak(reply);

  const url =
    "https://www.google.com/search?q=" +
    encodeURIComponent(query);

  setTimeout(()=>{

    openURL(url);

  },700);

}


/* ==================================
   WEBSITE OPENING
================================== */

function openWebsite(site){

  site =
    site
      .trim()
      .toLowerCase();

  if(!site){

    speak(
      "Which website should I open?"
    );

    return;
  }


  /*
    Popular website shortcuts
  */

  const websites = {

    "google":
      "https://www.google.com",

    "youtube":
      "https://www.youtube.com",

    "chatgpt":
      "https://chatgpt.com",

    "github":
      "https://github.com",

    "instagram":
      "https://www.instagram.com",

    "facebook":
      "https://www.facebook.com",

    "wikipedia":
      "https://www.wikipedia.org",

    "gmail":
      "https://mail.google.com",

    "google maps":
      "https://maps.google.com",

    "physics wallah":
      "https://www.pw.live",

    "pw":
      "https://www.pw.live",

    "nasa":
      "https://www.nasa.gov",

    "reddit":
      "https://www.reddit.com",

    "amazon":
      "https://www.amazon.in"

  };


  /* DIRECT WEBSITE */

  if(websites[site]){

    display(
      "Opening " + site
    );

    speak(
      "Opening " + site
    );

    openURL(
      websites[site]
    );

    return;
  }


  /*
    If user gives a URL
  */

  if(
    site.includes(".") ||
    site.startsWith("http://") ||
    site.startsWith("https://")
  ){

    let url = site;

    if(
      !url.startsWith("http://") &&
      !url.startsWith("https://")
    ){

      url =
        "https://" + url;

    }

    display(
      "Opening " + site
    );

    speak(
      "Opening " + site
    );

    openURL(url);

    return;
  }


  /*
    Unknown website:
    Search Google for it
  */

  display(
    "Finding " + site + " on Google."
  );

  speak(
    "I will find " + site + " on Google."
  );

  const url =
    "https://www.google.com/search?q=" +
    encodeURIComponent(
      site + " official website"
    );

  setTimeout(()=>{

    openURL(url);

  },800);

}


/* ==================================
   HIDE JARVIS
================================== */

function hideJarvis(){

  jarvis.style.display =
    "none";

  hiddenScreen.style.display =
    "flex";

  speechSynthesis.cancel();

}


/* ==================================
   SHOW JARVIS
================================== */

function showJarvis(){

  hiddenScreen.style.display =
    "none";

  jarvis.style.display =
    "flex";

  display(
    "JARVIS systems restored."
  );

  speak(
    "JARVIS systems restored."
  );

}


/* ==================================
   GO BACK
================================== */

function goBack(){

  display(
    "Going back."
  );

  speak(
    "Going back."
  );

  setTimeout(()=>{

    history.back();

  },600);

}


/* ==================================
   COMMAND PROCESSOR
================================== */

function processCommand(command){

  let text =
    command
      .toLowerCase()
      .trim();


  if(!text){

    return;
  }


  systemLog(
    "Command: " + command
  );


  /* ------------------------------
     WAKE WORD
  ------------------------------ */

  text =
    text.replace(
      /^hey jarvis[,\s]*/,
      ""
    );

  text =
    text.replace(
      /^jarvis[,\s]*/,
      ""
    );


  /* ------------------------------
     HELLO
  ------------------------------ */

  if(
    text === "hello" ||
    text === "hi" ||
    text === "hello there"
  ){

    const reply =
      "Hello. All systems are operational.";

    display(reply);

    speak(reply);

    return;
  }


  /* ------------------------------
     OPEN WEBSITE
  ------------------------------ */

  if(
    text.startsWith("open ")
  ){

    const site =
      text.substring(5);

    openWebsite(site);

    return;
  }


  /* ------------------------------
     SEARCH GOOGLE
  ------------------------------ */

  if(
    text.startsWith(
      "search google "
    )
  ){

    const query =
      text.substring(
        "search google ".length
      );

    googleSearch(query);

    return;
  }


  if(
    text.startsWith("search ")
  ){

    const query =
      text.substring(7);

    googleSearch(query);

    return;
  }


  /* ------------------------------
     SEARCH WEB
  ------------------------------ */

  if(
    text.startsWith(
      "search the web "
    )
  ){

    const query =
      text.substring(
        "search the web ".length
      );

    googleSearch(query);

    return;
  }


  /* ------------------------------
     TIME
  ------------------------------ */

  if(
    text.includes("what time") ||
    text === "time"
  ){

    const now =
      new Date();

    const time =
      now.toLocaleTimeString(
        [],
        {
          hour:"2-digit",
          minute:"2-digit"
        }
      );

    const reply =
      "The current time is " +
      time;

    display(reply);

    speak(reply);

    return;
  }


  /* ------------------------------
     DATE
  ------------------------------ */

  if(
    text.includes("what date") ||
    text === "date" ||
    text.includes("today's date")
  ){

    const date =
      new Date().toLocaleDateString(
        [],
        {
          weekday:"long",
          year:"numeric",
          month:"long",
          day:"numeric"
        }
      );

    const reply =
      "Today is " + date;

    display(reply);

    speak(reply);

    return;
  }


  /* ------------------------------
     CALCULATOR
  ------------------------------ */

  if(
    text.startsWith("calculate ")
  ){

    const expression =
      text.substring(10);

    calculate(expression);

    return;
  }


  /* ------------------------------
     GO BACK
  ------------------------------ */

  if(
    text === "go back" ||
    text === "back"
  ){

    goBack();

    return;
  }


  /* ------------------------------
     HIDE
  ------------------------------ */

  if(
    text === "disappear" ||
    text === "hide yourself" ||
    text === "go away"
  ){

    hideJarvis();

    return;
  }


  /* ------------------------------
     SHOW
  ------------------------------ */

  if(
    text === "show yourself" ||
    text === "come back"
  ){

    showJarvis();

    return;
  }


  /* ------------------------------
     STOP
  ------------------------------ */

  if(
    text === "stop" ||
    text === "stop speaking"
  ){

    speechSynthesis.cancel();

    state.textContent =
      "STANDBY";

    display(
      "Voice output stopped."
    );

    return;
  }


  /* ------------------------------
     HELP
  ------------------------------ */

  if(
    text === "help" ||
    text === "what can you do"
  ){

    const reply =
      "I can open websites, search Google, tell you the time and date, calculate simple expressions, go back, hide myself, and respond to voice commands.";

    display(reply);

    speak(reply);

    return;
  }


  /* ------------------------------
     UNKNOWN
  ------------------------------ */

  const reply =
    "I don't have that command yet. Try saying open, search, calculate, go back, or disappear.";

  display(reply);

  speak(reply);

}


/* ==================================
   CALCULATOR
================================== */

function calculate(expression){

  /*
    Only allow calculator characters.
    This prevents arbitrary JavaScript
    from being executed.
  */

  if(
    !/^[0-9+\-*/().%\s]+$/
      .test(expression)
  ){

    const reply =
      "I can only calculate numbers and basic mathematical operators.";

    display(reply);

    speak(reply);

    return;
  }


  try{

    const result =
      Function(
        '"use strict";return (' +
        expression +
        ')'
      )();

    const reply =
      expression +
      " equals " +
      result;

    display(reply);

    speak(reply);

  }catch{

    const reply =
      "I couldn't calculate that.";

    display(reply);

    speak(reply);

  }

}


/* ==================================
   TEXT COMMAND
================================== */

function sendCommand(){

  const command =
    input.value.trim();

  if(!command){

    return;
  }

  input.value = "";

  processCommand(command);

}


/* ==================================
   BUTTON
================================== */

sendButton.addEventListener(
  "click",
  sendCommand
);


input.addEventListener(
  "keydown",
  event => {

    if(event.key === "Enter"){

      sendCommand();

    }

  }
);


/* ==================================
   QUICK COMMANDS
================================== */

document
  .querySelectorAll(
    "[data-command]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      ()=>{

        processCommand(
          button.dataset.command
        );

      }
    );

  });


/* ==================================
   SPEECH RECOGNITION
================================== */

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;


if(SpeechRecognition){

  recognition =
    new SpeechRecognition();

  recognition.continuous =
    false;

  recognition.interimResults =
    false;

  recognition.lang =
    "en-US";


  recognition.onstart = ()=>{

    jarvis.classList.add(
      "listening"
    );

    state.textContent =
      "LISTENING";

    voiceStatus.textContent =
      "LISTENING";

    display(
      "I'm listening..."
    );

  };


  recognition.onresult =
    event => {

      const spoken =
        event
          .results[0][0]
          .transcript;

      systemLog(
        "Voice: " + spoken
      );

      processCommand(spoken);

    };


  recognition.onerror =
    event => {

      console.log(
        "Speech error:",
        event.error
      );

      display(
        "I couldn't hear you. Please try again."
      );

    };


  recognition.onend = ()=>{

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
   MIC BUTTON
================================== */

function listen(){

  if(!recognition){

    const reply =
      "Voice recognition is not supported in this browser.";

    display(reply);

    speak(reply);

    return;
  }


  try{

    recognition.start();

  }catch(error){

    console.log(error);

  }

}


micButton.addEventListener(
  "click",
  listen
);


/* ==================================
   ORB = MIC
================================== */

orb.addEventListener(
  "click",
  listen
);


/* ==================================
   SHOW BUTTON
================================== */

showButton.addEventListener(
  "click",
  showJarvis
);


/* ==================================
   STARTUP
================================== */

systemLog(
  "JARVIS initialized."
);

systemLog(
  "No API required."
);

systemLog(
  "Voice system ready."
);

display(
  "Good evening. Systems are ready."
);
