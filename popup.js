const STORAGE_KEY = "timerState";

let timerInterval = null;
let state = {
  elapsedMs: 0,
  isRunning: false,
  startedAt: null,
};

const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status");
const startStopBtn = document.getElementById("startStopBtn");
const resetBtn = document.getElementById("resetBtn");

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    if (
      typeof parsed.elapsedMs === "number" &&
      typeof parsed.isRunning === "boolean" &&
      (typeof parsed.startedAt === "number" || parsed.startedAt === null)
    ) {
      state = parsed;
    }
  } catch (e) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatDuration(totalMs) {
  const totalSeconds = Math.floor(totalMs / 1000);
  const hours = Math.floor(totalSeconds / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = Math.floor((totalSeconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
}

function getElapsedMs() {
  if (!state.isRunning || state.startedAt === null) {
    return state.elapsedMs;
  }
  return state.elapsedMs + (Date.now() - state.startedAt);
}

function updateUI() {
  const elapsed = getElapsedMs();
  timerEl.textContent = formatDuration(elapsed);

  if (state.isRunning) {
    startStopBtn.textContent = "Stop";
    statusEl.textContent = "Running";
  } else if (elapsed > 0) {
    startStopBtn.textContent = "Resume";
    statusEl.textContent = "Paused";
  } else {
    startStopBtn.textContent = "Start";
    statusEl.textContent = "Ready";
  }

  resetBtn.disabled = elapsed === 0 && !state.isRunning;
}

function startTicking() {
  if (timerInterval) return;
  timerInterval = setInterval(updateUI, 250);
}

function stopTicking() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;
}

function handleStartStop() {
  if (state.isRunning) {
    state.elapsedMs = getElapsedMs();
    state.isRunning = false;
    state.startedAt = null;
    stopTicking();
  } else {
    state.isRunning = true;
    state.startedAt = Date.now();
    startTicking();
  }

  saveState();
  updateUI();
}

function handleReset() {
  state = {
    elapsedMs: 0,
    isRunning: false,
    startedAt: null,
  };
  saveState();
  stopTicking();
  updateUI();
}

startStopBtn.addEventListener("click", handleStartStop);
resetBtn.addEventListener("click", handleReset);

loadState();
if (state.isRunning) {
  startTicking();
}
updateUI();
