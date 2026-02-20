let startTime = 0;
let elapsed = 0;
let running = false;
let interval;

const timeDisplay = document.getElementById("time");
const startStopBtn = document.getElementById("startStop");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("laps");

const ring = document.querySelector(".ring");
const circumference = 2 * Math.PI * 100;

function updateTime() {
    const now = Date.now();
    elapsed = now - startTime;

    let totalMs = elapsed;
    let seconds = Math.floor(totalMs / 1000);
    let minutes = Math.floor(seconds / 60);
    let ms = Math.floor((totalMs % 1000) / 10);

    seconds %= 60;
    
    timeDisplay.textContent =
        `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}.${String(ms).padStart(2,"0")}`;

    const progress = (totalMs / 1000) % 60;
    const offset = circumference - (progress / 60) * circumference;
    ring.style.strokeDashoffset = offset;
}

startStopBtn.addEventListener("click", () => {
    if (!running) {
        running = true;
        startTime = Date.now() - elapsed;
        interval = setInterval(updateTime, 10);
        startStopBtn.textContent = "⏸";
    } else {
        running = false;
        clearInterval(interval);
        startStopBtn.textContent = "▶";
    }
});

resetBtn.addEventListener("click", () => {
    running = false;
    clearInterval(interval);

    elapsed = 0;
    timeDisplay.textContent = "00:00.00";
    startStopBtn.textContent = "▶";
    lapsList.innerHTML = "";

    ring.style.strokeDashoffset = circumference;
});

lapBtn.addEventListener("click", () => {
    if (!running) return;

    const li = document.createElement("li");
    li.innerHTML = `<span>Lap</span> <span>${timeDisplay.textContent}</span>`;
    lapsList.prepend(li);
});

