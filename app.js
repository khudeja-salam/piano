let piano;
let started = false;

const noteMap = {
  C: "C4",
  Csharp: "C#4",
  D: "D4",
  Dsharp: "D#4",
  E: "E4",
  F: "F4",
  Fsharp: "F#4",
  G: "G4",
  Gsharp: "G#4",
  A: "A4",
  Asharp: "A#4",
  B: "B4"
};

const startBtn = document.getElementById("startBtn");
const pianoEl = document.querySelector(".piano");

async function startAudio() {
  if (started) return;

  await Tone.start();

  piano = new Tone.Sampler({
    urls: {
      C4: "C4.mp3",
      "C#4": "Cs4.mp3",
      D4: "D4.mp3",
      "D#4": "Ds4.mp3",
      E4: "E4.mp3",
      F4: "F4.mp3",
      "F#4": "Fs4.mp3",
      G4: "G4.mp3",
      "G#4": "Gs4.mp3",
      A4: "A4.mp3",
      "A#4": "As4.mp3",
      B4: "B4.mp3"
    },
    baseUrl: "https://tonejs.github.io/audio/salamander/"
  }).toDestination();

  await piano.loaded;

  started = true;
  pianoEl.classList.remove("disabled");
  startBtn.textContent = "Piano Ready 🎶";
}

startBtn.addEventListener("click", startAudio);

pianoEl.addEventListener("click", (e) => {
  if (!started) return;

  const key = e.target.closest(".key");
  if (!key) return;

  const noteName = key.dataset.note;
const note = noteMap[noteName];

console.log(noteName, note); // <--- Add this for debugging

if (!note) return;

piano.triggerAttackRelease(note, "8n");

});
