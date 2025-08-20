let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

let selectedVoice = null;

// ---------- LOAD FEMALE VOICE ----------
function loadVoices() {
  let voices = window.speechSynthesis.getVoices();
  selectedVoice =
    voices.find(v => v.name.includes("Female")) ||
    voices.find(v => v.name.includes("Google UK English Female")) ||
    voices.find(v => v.name.includes("Google US English")) ||
    voices.find(v => v.name.includes("Microsoft Zira")) ||
    voices[0]; // fallback
}

// Some browsers load voices async
window.speechSynthesis.onvoiceschanged = loadVoices;

// ---------- SPEAK FUNCTION ----------
function speak(text) {
  if (!selectedVoice) loadVoices(); // ensure voice is set
  let text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.pitch = 1;
  text_speak.volume = 1;
  if (selectedVoice) {
    text_speak.voice = selectedVoice;
  }
  window.speechSynthesis.speak(text_speak);
}

// ---------- WISHING FUNCTION ----------
function wishMe() {
  let day = new Date();
  let hours = day.getHours();

  if (hours >= 0 && hours < 12) {
    speak("Good Morning Ma'am");
  } else if (hours >= 12 && hours < 16) {
    speak("Good Afternoon Ma'am");
  } else {
    speak("Good Evening Ma'am");
  }
}

window.addEventListener("load", () => {
  loadVoices();
  wishMe();
});

// ---------- VOICE RECOGNITION ----------
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = "en-US"; // try "en-IN" if accent mismatch

recognition.onresult = (event) => {
  let transcript = event.results[event.resultIndex][0].transcript;
  console.log("Heard:", transcript);
  content.innerText = transcript;
  takeCommand(transcript.toLowerCase());
};

recognition.onerror = (event) => {
  console.log("Recognition error:", event.error);
  speak("Sorry, I couldn't hear you properly.");
  btn.style.display = "flex";
  voice.style.display = "none";
};

recognition.onend = () => {
  console.log("Recognition stopped");
  btn.style.display = "flex";
  voice.style.display = "none";
};

// ---------- START LISTENING ----------
btn.addEventListener("click", () => {
  recognition.start();
  btn.style.display = "none";
  voice.style.display = "block";
});

// ---------- COMMAND HANDLER ----------
function takeCommand(message) {
  btn.style.display = "flex";
  voice.style.display = "none";

  if (message.includes("hello") || message.includes("hey")) {
    speak("Hello Ma'am, what can I help you with?");
  } 
  else if (message.includes("who are you")) {
    speak("I am Auri, your virtual assistant created by Saniya.");
  } 
  else if (message.includes("how are you")) {
    speak("I am fine, what about you?");
  } 
  else if (message.includes("tell")) {
    speak("Jai Shree Ram");
  } 
  else if (message.includes("open youtube")) {
    speak("Opening YouTube");
    window.open("https://www.youtube.com/", "_blank");
  } 
  else if (message.includes("open google")) {
    speak("Opening Google");
    window.open("https://www.google.com/", "_blank");
  } 
  else if (message.includes("open instagram")) {
    speak("Opening Instagram");
    window.open("https://www.instagram.com/", "_blank");
  } 
  else if (message.includes("open linkedin")) {
    speak("Opening LinkedIn");
    window.open("https://www.linkedin.com/", "_blank");
  } 
  else if (message.includes("open github")) {
    speak("Opening GitHub");
    window.open("https://www.github.com/", "_blank");
  } 
  else if (message.includes("open twitter")) {
    speak("Opening Twitter");
    window.open("https://www.twitter.com/", "_blank");
  } 
  else if (message.includes("open spotify")) {
    speak("Opening Spotify");
    window.open("https://www.spotify.com/", "_blank");
  } 
  else {
    speak(`This is what I found on the internet regarding ${message}`);
    window.open(`https://www.google.com/search?q=${message}`, "_blank");
  }
}
