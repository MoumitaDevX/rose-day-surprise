let index = 0;
let petalsStarted = false;
let musicPlaying = false;

const text = [
  "Since the day you came into my life...",
  "Everything feels warmer.",
  "Thank you for being you.",
  "Always yours, Moumita 🌷"
];

function openSurprise() {
  document.querySelector(".overlay").style.display = "none";
  document.querySelector(".main").classList.remove("hidden");
  typeMessage();
  if (!petalsStarted) startPetals();
}

function typeMessage() {
  if (index < text.length) {
    const p = document.createElement("p");
    p.innerText = text[index];
    document.getElementById("message").appendChild(p);
    index++;
    setTimeout(typeMessage, 1500);
  } else {
    setTimeout(showPopup, 1200);
  }
}

function showPopup() {
  document.getElementById("lovePopup").classList.add("active");
}

function closePopup() {
  document.getElementById("lovePopup").classList.remove("active");
}

/* 🌹 PETALS */
function startPetals() {
  petalsStarted = true;
  setInterval(() => {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.innerHTML = "🌹";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = Math.random() * 14 + 12 + "px";
    petal.style.animationDuration = Math.random() * 5 + 6 + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
  }, 500);
}

/* 🎵 MUSIC */
function playMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.querySelector(".music-btn");

  // Force audio context resume (mobile fix)
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (AudioContext) {
    const audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  if (!musicPlaying) {
    music.currentTime = 0;
    music.volume = 1;   // full volume
    music.loop = true;

    music.play().then(() => {
      btn.innerText = "⏸ Pause";
      musicPlaying = true;
    }).catch(() => {
      alert("Please tap Play again 🔊");
    });

  } else {
    music.pause();
    btn.innerText = "🎵 Play Music";
    musicPlaying = false;
  }
}


/* 🌙 NIGHT MODE */
function toggleNight() {
  document.body.classList.toggle("night");
}
