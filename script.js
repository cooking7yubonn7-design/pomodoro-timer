const DURATIONS = {
  work: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const CIRCUMFERENCE = 2 * Math.PI * 45;

let mode = "work";
let totalSeconds = DURATIONS[mode];
let remaining = totalSeconds;
let timerId = null;
let sessionCount = 0;

const timeDisplay = document.getElementById("timeDisplay");
const progressCircle = document.querySelector(".progress");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const sessionCountEl = document.getElementById("sessionCount");
const modeButtons = document.querySelectorAll(".mode-btn");
const alarmSound = document.getElementById("alarmSound");

progressCircle.style.strokeDasharray = CIRCUMFERENCE;

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function render() {
  timeDisplay.textContent = formatTime(remaining);
  const ratio = remaining / totalSeconds;
  progressCircle.style.strokeDashoffset = CIRCUMFERENCE * (1 - ratio);
  document.title = `${formatTime(remaining)} - ポモドーロタイマー`;
}

function setMode(newMode) {
  mode = newMode;
  totalSeconds = DURATIONS[mode];
  remaining = totalSeconds;
  stopTimer();
  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
  document.body.classList.remove("mode-work", "mode-short", "mode-long");
  document.body.classList.add(`mode-${mode}`);
  render();
}

function tick() {
  remaining--;
  if (remaining <= 0) {
    stopTimer();
    alarmSound.play().catch(() => {});
    if (mode === "work") {
      sessionCount++;
      sessionCountEl.textContent = sessionCount;
    }
    remaining = 0;
    render();
    return;
  }
  render();
}

function startTimer() {
  if (timerId) return;
  timerId = setInterval(tick, 1000);
  startBtn.textContent = "一時停止";
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = "開始";
}

startBtn.addEventListener("click", () => {
  if (timerId) {
    stopTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener("click", () => {
  stopTimer();
  remaining = totalSeconds;
  render();
});

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

// タスクリスト
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask(text) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  const delBtn = document.createElement("button");
  delBtn.textContent = "✕";
  delBtn.addEventListener("click", () => li.remove());
  li.addEventListener("click", (e) => {
    if (e.target !== delBtn) li.classList.toggle("done");
  });
  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  addTask(text);
  taskInput.value = "";
});

document.body.classList.add("mode-work");
render();
