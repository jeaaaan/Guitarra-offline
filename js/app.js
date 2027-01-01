// ===== Guitarra Offline App =====

function drawChordSVG(frets, size = 80) {
  // frets: array of 6 values from string 6 (low E) to string 1 (high e)
  const w = size;
  const h = size * 1.15;
  const padX = w * 0.18;
  const padY = h * 0.22;
  const gridW = w - padX * 2;
  const gridH = h - padY * 1.5;
  const strGap = gridW / 5;
  const fretGap = gridH / 4;

  // Find starting fret if barre-like (min fret > 0)
  let nums = frets.filter(f => typeof f === "number" && f > 0);
  let baseFret = nums.length ? Math.min(...nums) : 1;
  if (baseFret === 1) baseFret = 1;
  // For open chords show frets 1-4; for higher, show relative
  const showBase = baseFret > 1;

  let dots = "";
  let mutes = "";
  let opens = "";

  frets.forEach((f, i) => {
    const x = padX + i * strGap;
    if (f === "x") {
      mutes += `<text x="${x}" y="${padY - 8}" text-anchor="middle" fill="#e94560" font-size="${size*0.14}" font-weight="bold">×</text>`;
    } else if (f === 0) {
      opens += `<circle cx="${x}" cy="${padY - 10}" r="${size*0.05}" fill="none" stroke="#e8e8f0" stroke-width="1.5"/>`;
    } else if (typeof f === "number") {
      const fretPos = showBase ? (f - baseFret + 1) : f;
      if (fretPos >= 1 && fretPos <= 4) {
        const y = padY + (fretPos - 0.5) * fretGap;
        dots += `<circle cx="${x}" cy="${y}" r="${size*0.07}" fill="#e94560"/>`;
      }
    }
  });

  // Nut or fret number
  let nut = showBase
    ? `<text x="${padX - 10}" y="${padY + fretGap * 0.7}" fill="#9898b0" font-size="${size*0.12}">${baseFret}</text>`
    : `<line x1="${padX}" y1="${padY}" x2="${padX + gridW}" y2="${padY}" stroke="#e8e8f0" stroke-width="3"/>`;

  // Strings
  let strings = "";
  for (let i = 0; i < 6; i++) {
    const x = padX + i * strGap;
    strings += `<line x1="${x}" y1="${padY}" x2="${x}" y2="${padY + gridH}" stroke="#9898b0" stroke-width="1"/>`;
  }
  // Frets
  let fretLines = "";
  for (let i = 1; i <= 4; i++) {
    const y = padY + i * fretGap;
    fretLines += `<line x1="${padX}" y1="${y}" x2="${padX + gridW}" y2="${y}" stroke="#9898b0" stroke-width="1"/>`;
  }

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    ${nut}${strings}${fretLines}${opens}${mutes}${dots}
  </svg>`;
}

function renderSongs(filter = "", level = "all") {
  const list = document.getElementById("songs-list");
  const q = filter.toLowerCase();
  const filtered = SONGS.filter(s => {
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q);
    const matchL = level === "all" || s.level === level;
    return matchQ && matchL;
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="empty">No se encontraron canciones</div>`;
    return;
  }

  list.innerHTML = filtered.map(s => `
    <div class="song-card" data-id="${s.id}">
      <div>
        <h3>${s.title}</h3>
        <div class="artist">${s.artist}</div>
      </div>
      <span class="level ${s.level}">${s.level}</span>
    </div>
  `).join("");
}

function renderChords(cat = "all") {
  const grid = document.getElementById("chords-grid");
  const keys = Object.keys(CHORDS).filter(k => cat === "all" || CHORDS[k].cat === cat);

  grid.innerHTML = keys.map(k => {
    const c = CHORDS[k];
    return `
      <div class="chord-card" data-chord="${k}">
        <div class="name">${c.name}</div>
        <div class="chord-mini">${drawChordSVG(c.frets, 70)}</div>
      </div>
    `;
  }).join("");
}

function renderLessons() {
  const list = document.getElementById("lessons-list");
  list.innerHTML = LESSONS.map(l => `
    <div class="lesson-card" data-id="${l.id}">
      <div class="lesson-num">Lección ${l.num}</div>
      <h3>${l.title}</h3>
      <p>${l.summary}</p>
    </div>
  `).join("");
}

function openSong(id) {
  const s = SONGS.find(x => x.id === id);
  if (!s) return;

  document.getElementById("song-title").textContent = s.title;
  document.getElementById("song-artist").textContent = s.artist;
  document.getElementById("song-meta").innerHTML = `
    <span>🎚️ ${s.level}</span>
    <span>🔑 ${s.key}</span>
    ${s.capo ? `<span>📎 Capo: traste ${s.capo}</span>` : ""}
  `;

  // Chord diagrams used
  const legend = document.getElementById("song-chords-used");
  legend.innerHTML = s.chords.map(name => {
    const c = CHORDS[name];
    if (!c) return `<div class="chord-legend-item"><div class="cn">${name}</div></div>`;
    return `<div class="chord-legend-item"><div class="cn">${c.name}</div>${drawChordSVG(c.frets, 64)}</div>`;
  }).join("");

  // Format body: lines that look like chords stay highlighted
  const body = document.getElementById("song-body");
  const lines = s.body.trim().split("\n");
  body.innerHTML = lines.map(line => {
    const trimmed = line.trim();
    // Heuristic: if line has mostly chord names
    const words = trimmed.split(/\s+/).filter(Boolean);
    const chordish = words.length > 0 && words.every(w => /^[A-G][#b]?(m|maj|min|dim|aug|sus|add)?[0-9]?(\/[A-G][#b]?)?$/.test(w) || w === "");
    if (chordish && trimmed) {
      return `<div class="chord-line">${escapeHtml(line)}</div>`;
    }
    return `<div class="lyric-line">${escapeHtml(line) || "&nbsp;"}</div>`;
  }).join("");

  const strum = document.getElementById("strum-section");
  strum.innerHTML = `
    <h4>Rasgueo sugerido</h4>
    <div class="strum-pattern">${escapeHtml(s.strum)}</div>
    <p style="margin-top:8px;font-size:0.85rem;color:var(--muted)">↓ = abajo &nbsp; ↑ = arriba</p>
    <div class="strum-actions">
      <button class="btn-sm" id="play-song-strum">▶ Escuchar rasgueo</button>
      <button class="btn-sm secondary" id="open-metro-from-song">⏱️ Metrónomo</button>
    </div>
  `;
  document.getElementById("play-song-strum").onclick = () => {
    const btn = document.getElementById("play-song-strum");
    if (StrumPlayer.playing && StrumPlayer.currentId === "song") {
      StrumPlayer.stop();
      return;
    }
    playSongStrumPattern(s.strum, Metronome.bpm);
    btn.classList.add("playing");
    btn.textContent = "⏹ Detener";
  };
  document.getElementById("open-metro-from-song").onclick = () => {
    document.getElementById("song-view").classList.remove("active");
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    document.querySelector('.tab[data-tab="practice"]').classList.add("active");
    document.getElementById("practice-tab").classList.add("active");
  };

  document.getElementById("song-view").classList.add("active");
}

function openChord(name) {
  const c = CHORDS[name];
  if (!c) return;
  document.getElementById("chord-name").textContent = c.name + " — " + c.full;
  document.getElementById("chord-detail").innerHTML = `
    <div class="big-diagram">${drawChordSVG(c.frets, 160)}</div>
    <div class="fingering">Cuerdas (6→1): ${c.fingers || c.frets.join("-")}</div>
  `;
  document.getElementById("chord-tips").innerHTML = `<p><strong>Consejo:</strong> ${c.tip}</p>`;
  document.getElementById("chord-view").classList.add("active");
}

function openLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  document.getElementById("lesson-title").textContent = l.title;
  document.getElementById("lesson-body").innerHTML = l.content;
  // Inject chord diagrams if lesson 2
  if (id === "acordes-abiertos") {
    const row = document.getElementById("lesson-chords-2");
    if (row) {
      ["Em", "G", "C", "D", "Am"].forEach(n => {
        const c = CHORDS[n];
        if (c) {
          const div = document.createElement("div");
          div.className = "chord-legend-item";
          div.innerHTML = `<div class="cn">${c.name}</div>${drawChordSVG(c.frets, 70)}`;
          div.style.cursor = "pointer";
          div.onclick = () => openChord(n);
          row.appendChild(div);
        }
      });
    }
  }
  document.getElementById("lesson-view").classList.add("active");
}

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}


function renderStrumPatterns() {
  const el = document.getElementById("strum-patterns");
  if (!el) return;
  el.innerHTML = STRUM_PATTERNS.map(p => `
    <div class="strum-item">
      <div>
        <span class="pattern-name">${p.name}</span>
        <div class="pattern-visual">${p.visual}</div>
      </div>
      <button class="strum-play-btn" data-id="${p.id}">▶</button>
    </div>
  `).join("");

  el.querySelectorAll(".strum-play-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const playing = StrumPlayer.toggle(id, Metronome.bpm);
      el.querySelectorAll(".strum-play-btn").forEach(b => {
        b.classList.remove("playing");
        b.textContent = "▶";
      });
      if (playing) {
        btn.classList.add("playing");
        btn.textContent = "⏹";
      }
    });
  });
}

function setupMetronome() {
  const bpmEl = document.getElementById("metro-bpm");
  const slider = document.getElementById("metro-slider");
  const toggle = document.getElementById("metro-toggle");

  const updateUI = () => {
    bpmEl.textContent = Metronome.bpm;
    slider.value = Metronome.bpm;
  };

  document.getElementById("metro-minus").addEventListener("click", () => {
    Metronome.setBpm(Metronome.bpm - 5);
    updateUI();
  });
  document.getElementById("metro-plus").addEventListener("click", () => {
    Metronome.setBpm(Metronome.bpm + 5);
    updateUI();
  });
  slider.addEventListener("input", () => {
    Metronome.setBpm(parseInt(slider.value));
    updateUI();
  });

  toggle.addEventListener("click", () => {
    const running = Metronome.toggle();
    toggle.textContent = running ? "⏹ Detener" : "▶ Iniciar";
    toggle.classList.toggle("playing", running);
  });
}

function setupEvents() {
  // Tabs
  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab + "-tab").classList.add("active");
    });
  });

  // Search & filter songs
  document.getElementById("search-songs").addEventListener("input", e => {
    const level = document.querySelector("#song-filters .chip.active")?.dataset.level || "all";
    renderSongs(e.target.value, level);
  });
  document.getElementById("song-filters").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll("#song-filters .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderSongs(document.getElementById("search-songs").value, chip.dataset.level);
  });

  // Chord categories
  document.querySelector(".chord-categories").addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    document.querySelectorAll(".chord-categories .chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderChords(chip.dataset.cat);
  });

  // Open song / chord / lesson
  document.getElementById("songs-list").addEventListener("click", e => {
    const card = e.target.closest(".song-card");
    if (card) openSong(card.dataset.id);
  });
  document.getElementById("chords-grid").addEventListener("click", e => {
    const card = e.target.closest(".chord-card");
    if (card) openChord(card.dataset.chord);
  });
  document.getElementById("lessons-list").addEventListener("click", e => {
    const card = e.target.closest(".lesson-card");
    if (card) openLesson(card.dataset.id);
  });

  // Back buttons
  document.getElementById("back-from-song").addEventListener("click", () => {
    StrumPlayer.stop();
    document.getElementById("song-view").classList.remove("active");
  });
  document.getElementById("back-from-chord").addEventListener("click", () => {
    document.getElementById("chord-view").classList.remove("active");
  });
  document.getElementById("back-from-lesson").addEventListener("click", () => {
    document.getElementById("lesson-view").classList.remove("active");
  });
}

function registerSW() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function init() {
  renderSongs();
  renderChords();
  renderLessons();
  renderStrumPatterns();
  setupMetronome();
  setupEvents();
  registerSW();
}

init();
