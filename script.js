const wordBank = {
  "genel": [
    "Şemsiye",
    "Köprü",
    "Rüzgar",
    "Çınar",
    "Kütüphane",
    "Müze",
    "Pencere",
    "Bardak",
    "Telefon",
    "Tiyatro",
    "Bisiklet",
    "Kulaklık",
    "Kahkaha",
    "Bulmaca",
    "Yıldırım",
    "Çilek",
    "Karpuz",
    "Kırmızı",
    "Mavi",
    "Defter",
    "Kalem",
    "Fırça"
  ],
  "yiyecek": [
    "Biber",
    "Çikolata",
    "Patlıcan",
    "Mercimek",
    "Karnabahar",
    "Mandalina",
    "Limonata",
    "Peynir",
    "Köfte",
    "Dolma",
    "Kumpir",
    "Hamburger",
    "Zeytinyağı",
    "Aşure",
    "Makarna",
    "Tost",
    "Menemen",
    "Sarma"
  ],
  "teknoloji": [
    "Mikrofon",
    "İşlemci",
    "Algoritma",
    "Yazılım",
    "Donanım",
    "Sunucu",
    "Klavye",
    "Ekran",
    "Kulaklık",
    "Şarj",
    "Kablosuz",
    "Veritabanı",
    "Kriptoloji",
    "Uygulama",
    "Sensör",
    "Tornavida",
    "Robotik",
    "Uydu"
  ],
  "doğa": [
    "Orman",
    "Dalgıç",
    "Gökyüzü",
    "Kelebek",
    "Akvaryum",
    "Pusula",
    "Yıldız",
    "Yıldırım",
    "Volkan",
    "Çöl",
    "Okyanus",
    "Fırtına",
    "Yağmur",
    "Şelale",
    "Dağcı",
    "Kutup",
    "Kanyon",
    "Tundra"
  ],
  "spor": [
    "Futbol",
    "Basketbol",
    "Voleybol",
    "Maraton",
    "Antrenman",
    "Hakem",
    "Smaç",
    "Pas",
    "Şampiyon",
    "Tribün",
    "Stadyum",
    "Yüzme",
    "Kayak",
    "Bisiklet",
    "Tırmanış",
    "Madalya",
    "Raket",
    "Güreş"
  ]
};

const refs = {
  setupPanel: document.getElementById("setupPanel"),
  gamePanel: document.getElementById("gamePanel"),
  resultPanel: document.getElementById("resultPanel"),
  startBtn: document.getElementById("startBtn"),
  teamAInput: document.getElementById("teamAInput"),
  teamBInput: document.getElementById("teamBInput"),
  roundTimeInput: document.getElementById("roundTimeInput"),
  targetScoreInput: document.getElementById("targetScoreInput"),
  categoryInput: document.getElementById("categoryInput"),
  difficultyInput: document.getElementById("difficultyInput"),
  speedModeInput: document.getElementById("speedModeInput"),
  activeTeam: document.getElementById("activeTeam"),
  timer: document.getElementById("timer"),
  teamAName: document.getElementById("teamAName"),
  teamBName: document.getElementById("teamBName"),
  scoreA: document.getElementById("scoreA"),
  scoreB: document.getElementById("scoreB"),
  wordCard: document.querySelector(".word-card"),
  wordText: document.getElementById("wordText"),
  correctBtn: document.getElementById("correctBtn"),
  skipBtn: document.getElementById("skipBtn"),
  pauseBtn: document.getElementById("pauseBtn"),
  endRoundBtn: document.getElementById("endRoundBtn"),
  resultTitle: document.getElementById("resultTitle"),
  resultText: document.getElementById("resultText"),
  restartBtn: document.getElementById("restartBtn")
};

const state = {
  teams: ["Takım A", "Takım B"],
  scores: [0, 0],
  activeTeamIndex: 0,
  roundTime: 60,
  targetScore: 10,
  category: "genel",
  difficulty: "orta",
  speedModeEnabled: true,
  timerLeft: 60,
  timerId: null,
  currentWord: "",
  usedWords: new Set(),
  isPaused: false,
  roundActive: false
};

function updateTimerEffects() {
  refs.timer.classList.remove("fast", "ultra", "paused");
  refs.wordCard?.classList.remove("fast", "ultra");

  if (state.isPaused) {
    refs.timer.classList.add("paused");
    return;
  }

  if (!state.speedModeEnabled) return;

  if (state.timerLeft <= 10) {
    refs.timer.classList.add("ultra");
    refs.wordCard?.classList.add("ultra");
    return;
  }

  if (state.timerLeft <= 20) {
    refs.timer.classList.add("fast");
    refs.wordCard?.classList.add("fast");
  }
}

function startTimerLoop() {
  clearTimer();
  state.timerId = setInterval(() => {
    if (state.isPaused || !state.roundActive) return;

    state.timerLeft -= 1;
    state.timerLeft = Math.max(0, state.timerLeft);
    refs.timer.textContent = String(state.timerLeft);
    updateTimerEffects();

    if (state.timerLeft <= 0) {
      endRound();
    }
  }, 1000);
}

function getFilteredPool() {
  const categoryWords = wordBank[state.category] || wordBank.genel;
  if (state.difficulty === "karışık") return categoryWords;

  const filtered = categoryWords.filter((word) => {
    if (state.difficulty === "kolay") return word.length <= 6;
    if (state.difficulty === "orta") return word.length >= 7 && word.length <= 9;
    return word.length >= 10;
  });

  return filtered.length >= 5 ? filtered : categoryWords;
}

function shufflePool() {
  const basePool = getFilteredPool();
  const available = basePool.filter((w) => !state.usedWords.has(w));
  if (available.length === 0) {
    state.usedWords.clear();
    return basePool.slice();
  }
  return available;
}

function pickWord() {
  const pool = shufflePool();
  let nextWord = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && nextWord === state.currentWord) {
    nextWord = pool.find((word) => word !== state.currentWord) || nextWord;
  }
  state.currentWord = nextWord;
  state.usedWords.add(nextWord);
  refs.wordText.textContent = state.currentWord;
}

function updateScoreUI() {
  refs.teamAName.textContent = state.teams[0];
  refs.teamBName.textContent = state.teams[1];
  refs.scoreA.textContent = state.scores[0];
  refs.scoreB.textContent = state.scores[1];
  refs.activeTeam.textContent = state.teams[state.activeTeamIndex];
}

function setRoundControlsEnabled(enabled) {
  refs.correctBtn.disabled = !enabled;
  refs.skipBtn.disabled = !enabled;
  refs.pauseBtn.disabled = !enabled;
  refs.endRoundBtn.disabled = !enabled;
}

function clearTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function checkWinner() {
  const maxScore = Math.max(...state.scores);
  const winnerIndex = state.scores.findIndex((score) => score === maxScore);
  if (maxScore < state.targetScore) return false;

  refs.gamePanel.classList.add("hidden");
  refs.resultPanel.classList.remove("hidden");
  refs.resultTitle.textContent = "Oyun Bitti";
  refs.resultText.textContent = `${state.teams[winnerIndex]} kazandı (${maxScore} puan).`;
  return true;
}

function endRound() {
  clearTimer();
  state.isPaused = false;
  state.roundActive = false;
  refs.pauseBtn.textContent = "Süreyi Durdur";
  setRoundControlsEnabled(false);

  if (checkWinner()) return;

  state.activeTeamIndex = state.activeTeamIndex === 0 ? 1 : 0;
  updateScoreUI();
  refs.wordText.textContent = "Tur bitti. Yeni turu başlatmak için Başlat butonuna tıkla.";

  refs.startBtn.textContent = "Yeni Turu Başlat";
  refs.startBtn.disabled = false;
  refs.setupPanel.classList.remove("hidden");
  updateTimerEffects();
}

function startRound() {
  state.teams[0] = refs.teamAInput.value.trim() || "Takım A";
  state.teams[1] = refs.teamBInput.value.trim() || "Takım B";
  state.roundTime = Math.max(20, Math.min(180, Number(refs.roundTimeInput.value) || 60));
  state.targetScore = Math.max(3, Math.min(50, Number(refs.targetScoreInput.value) || 10));
  state.category = refs.categoryInput.value;
  state.difficulty = refs.difficultyInput.value;
  state.speedModeEnabled = refs.speedModeInput.value === "acik";
  state.usedWords.clear();
  state.isPaused = false;
  state.roundActive = true;

  state.timerLeft = state.roundTime;
  refs.timer.textContent = String(state.timerLeft);

  refs.setupPanel.classList.add("hidden");
  refs.resultPanel.classList.add("hidden");
  refs.gamePanel.classList.remove("hidden");

  updateScoreUI();
  pickWord();
  setRoundControlsEnabled(true);
  refs.pauseBtn.textContent = "Süreyi Durdur";
  refs.startBtn.disabled = true;
  updateTimerEffects();

  startTimerLoop();
}

refs.startBtn.addEventListener("click", () => {
  startRound();
});

refs.correctBtn.addEventListener("click", () => {
  state.scores[state.activeTeamIndex] += 1;
  updateScoreUI();
  pickWord();
});

refs.skipBtn.addEventListener("click", () => {
  pickWord();
});

refs.pauseBtn.addEventListener("click", () => {
  if (!state.roundActive) return;

  state.isPaused = !state.isPaused;
  refs.pauseBtn.textContent = state.isPaused ? "Devam Et" : "Süreyi Durdur";
  refs.correctBtn.disabled = state.isPaused;
  refs.skipBtn.disabled = state.isPaused;
  updateTimerEffects();
});

refs.endRoundBtn.addEventListener("click", endRound);

refs.restartBtn.addEventListener("click", () => {
  state.scores = [0, 0];
  state.activeTeamIndex = 0;
  state.usedWords.clear();
  state.isPaused = false;
  state.roundActive = false;
  refs.resultPanel.classList.add("hidden");
  refs.setupPanel.classList.remove("hidden");
  refs.startBtn.textContent = "Oyunu Başlat";
  refs.startBtn.disabled = false;
  updateScoreUI();
  refs.wordText.textContent = "Hazır mısın?";
  refs.pauseBtn.textContent = "Süreyi Durdur";
  refs.timer.textContent = String(state.roundTime);
  updateTimerEffects();
});

updateScoreUI();
