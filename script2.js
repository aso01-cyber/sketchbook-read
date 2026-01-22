var SpeechRecognition = SpeechRecognition || webkitSpeechRecognition; 
var SpeechRecognitionEvent = SpeechRecognitionEvent || webkitSpeechRecognitionEvent; 

recognition.lang = "en-US"; 

var months = [ 
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December" 
]; 

var journalImages = { 
  "January": "jan1.PNG",
  "February": "feb.PNG", 
  "March": "march.PNG", 
  "April": "april.png", 
  "May": "may.png", 
  "June": "june.png", 
  "July": "july.png", 
  "August": "aug.jpg", 
  "September": "sep.png", 
  "October": "oct.png", 
  "November": "nov.png", 
  "December": "december.png" 
}; 

const recognition = new SpeechRecognition(); 
recognition.continuous = false; 
recognition.interimResults = false; 
recognition.maxAlternatives = 1; 

const diagnostic = document.querySelector(".output"); 
const journalDisplay = document.querySelector(".journal"); 
const hints = document.querySelector(".hints"); 
const startBtn = document.querySelector("button"); 
const clearBtn = document.getElementById("clearText"); 

let monthsHTML = ""; 
months.forEach(function (v, i, a) {
  console.log(v, i); 
}); 

hints.innerHTML = "Press the button then say a month to show a journal entry, from me to you. Try: " + monthsHTML; 

startBtn.onclick = function () { 
  recognition.start(); 
  console.log("Ready to receive a month command."); 
}; 

recognition.onresult = function (event) { 
  const month = event.results[0][0].transcript.trim(); 
  diagnostic.textContent = "You said: " + month; 

  if (journalImages[month]) { 
    const img = document.createElement("img"); 
    img.src = journalImages[month]; 
    img.alt = "Journal " + month; 
    img.style.maxWidth = "700px"; 
    img.style.display = "block"; 
    img.style.margin = "auto";
    
    journalDisplay.innerHTML = ""; 
    journalDisplay.appendChild(img); 
    console.log("Showing journal image for " + month); 
  } else { 
    journalDisplay.innerHTML = ""; 
    diagnostic.textContent = "No journal entry found for: " + month; 
  } 

  console.log("Confidence: " + event.results[0][0].confidence); 
}; 

recognition.onspeechend = function () { 
  recognition.stop(); 
};
