// ===== Audio: Metrónomo + Rasgueos (Web Audio API, offline) =====

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Click del metrónomo
function playClick(isAccent = false) {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.frequency.value = isAccent ? 1000 : 700;
  osc.type = "sine";
  const t = ctx.currentTime;
  gain.gain.setValueAtTime(isAccent ? 0.35 : 0.22, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  osc.start(t);
  osc.stop(t + 0.09);
}

// Sonido tipo “rasgueo” sintético (ruido corto filtrado)
function playStrumSound(isDown = true, volume = 0.25) {
  const ctx = getAudioCtx();
  const duration = isDown ? 0.12 : 0.08;
  const bufferSize = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    const env = 1 - i / bufferSize;
    data[i] = (Math.random() * 2 - 1) * env * env;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = isDown ? 800 : 1400;
  filter.Q.value = 0.8;

  const gain = ctx.createGain();
  gain.gain.value = volume;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

// ===== Metrónomo =====
const Metronome = {
  bpm: 80,
  running: false,
  beat: 0,
  timer: null,
  beatsPerBar: 4,

  setBpm(v) {
    this.bpm = Math.max(40, Math.min(200, v));
    if (this.running) {
      this.stop();
      this.start();
    }
    return this.bpm;
  },

  start() {
    if (this.running) return;
    this.running = true;
    this.beat = 0;
    getAudioCtx();
    this._tick();
  },

  stop() {
    this.running = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.beat = 0;
    document.querySelectorAll("#metro-beats .beat").forEach(b => {
      b.classList.remove("active", "accent");
    });
  },

  toggle() {
    if (this.running) this.stop();
    else this.start();
    return this.running;
  },

  _tick() {
    if (!this.running) return;
    const isAccent = this.beat === 0;
    playClick(isAccent);

    const beats = document.querySelectorAll("#metro-beats .beat");
    beats.forEach(b => b.classList.remove("active", "accent"));
    const current = beats[this.beat];
    if (current) {
      current.classList.add("active");
      if (isAccent) current.classList.add("accent");
    }

    this.beat = (this.beat + 1) % this.beatsPerBar;
    const interval = (60 / this.bpm) * 1000;
    this.timer = setTimeout(() => this._tick(), interval);
  }
};

// ===== Patrones de rasgueo con audio =====
// Cada patrón: array de { down: true/false, rest?: true } por subdivisión de 8 corcheas
const STRUM_PATTERNS = [
  {
    id: "basic4",
    name: "Básico 4 golpes",
    visual: "↓  ↓  ↓  ↓",
    // 4 negras
    steps: [
      { down: true }, {}, {}, {},
      { down: true }, {}, {}, {},
      { down: true }, {}, {}, {},
      { down: true }, {}, {}, {}
    ]
  },
  {
    id: "common",
    name: "El más usado (Wonderwall, Riptide…)",
    visual: "↓  ↓↑  ↑↓↑",
    // Aprox: 1  2&  &4&  en corcheas (8 slots)
    steps: [
      { down: true }, {},           // 1
      { down: true }, { down: false }, // 2 &
      {}, { down: false },          // (3) &
      { down: true }, { down: false }  // 4 &
    ]
  },
  {
    id: "ballad",
    name: "Balada suave",
    visual: "↓  ↓↑ ↓↑",
    steps: [
      { down: true }, {},
      { down: true }, { down: false },
      { down: true }, { down: false },
      {}, {}
    ]
  },
  {
    id: "rock",
    name: "Rock constante",
    visual: "↓↓ ↓↓ ↓↓ ↓↓",
    steps: [
      { down: true }, { down: true },
      { down: true }, { down: true },
      { down: true }, { down: true },
      { down: true }, { down: true }
    ]
  },
  {
    id: "full8",
    name: "8 corcheas",
    visual: "↓↑↓↑↓↑↓↑",
    steps: [
      { down: true }, { down: false },
      { down: true }, { down: false },
      { down: true }, { down: false },
      { down: true }, { down: false }
    ]
  }
];

const StrumPlayer = {
  playing: false,
  timer: null,
  currentId: null,

  play(patternId, bpm = 80) {
    this.stop();
    const pattern = STRUM_PATTERNS.find(p => p.id === patternId);
    if (!pattern) return;

    this.playing = true;
    this.currentId = patternId;
    getAudioCtx();

    const stepMs = (60 / bpm) * 1000 / 2; // corchea
    let i = 0;

    const tick = () => {
      if (!this.playing) return;
      const step = pattern.steps[i % pattern.steps.length];
      if (step && step.down !== undefined) {
        playStrumSound(step.down, step.down ? 0.28 : 0.18);
      }
      i++;
      this.timer = setTimeout(tick, stepMs);
    };
    tick();

    // Auto-stop after ~8 bars
    setTimeout(() => {
      if (this.currentId === patternId) this.stop();
    }, stepMs * pattern.steps.length * 8);
  },

  stop() {
    this.playing = false;
    this.currentId = null;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    document.querySelectorAll(".strum-play-btn").forEach(b => {
      b.classList.remove("playing");
      b.textContent = "▶";
    });
    const songBtn = document.getElementById("play-song-strum");
    if (songBtn) {
      songBtn.classList.remove("playing");
      songBtn.textContent = "▶ Escuchar rasgueo";
    }
  },

  toggle(patternId, bpm = 80) {
    if (this.playing && this.currentId === patternId) {
      this.stop();
      return false;
    }
    this.play(patternId, bpm);
    return true;
  }
};

// Reproducir el patrón de una canción (parsea ↓ ↑ del texto)
function playSongStrumPattern(strumText, bpm = 80) {
  StrumPlayer.stop();
  getAudioCtx();

  // Convertir "↓ ↓↑ ↑↓↑" en secuencia de down/up
  const chars = strumText.replace(/\s+/g, "").split("");
  const steps = [];
  chars.forEach(ch => {
    if (ch === "↓") steps.push({ down: true });
    else if (ch === "↑") steps.push({ down: false });
  });
  if (steps.length === 0) {
    // fallback
    steps.push({ down: true }, {}, { down: true }, { down: false }, {}, { down: false }, { down: true }, { down: false });
  }

  // Rellenar a múltiplo de 8 si hace falta
  while (steps.length < 8) steps.push({});

  StrumPlayer.playing = true;
  StrumPlayer.currentId = "song";
  const stepMs = (60 / bpm) * 1000 / 2;
  let i = 0;

  const tick = () => {
    if (!StrumPlayer.playing) return;
    const step = steps[i % steps.length];
    if (step && step.down !== undefined) {
      playStrumSound(step.down, step.down ? 0.28 : 0.18);
    }
    i++;
    StrumPlayer.timer = setTimeout(tick, stepMs);
  };
  tick();

  setTimeout(() => {
    if (StrumPlayer.currentId === "song") StrumPlayer.stop();
  }, stepMs * steps.length * 6);
}
