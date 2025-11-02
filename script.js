let timer;
let running = false;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let lapCounter = 1;

function start() {
  if (!running) {
    running = true;
    timer = setInterval(updateTime, 10);
    document.getElementById("startBtn").disabled = true;
  }
}

function stop() {
  running = false;
  clearInterval(timer);
  document.getElementById("startBtn").disabled = false;
}

function reset() {
  running = false;
  clearInterval(timer);
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  lapCounter = 1;

  document.getElementById("hours").classList.add("hidden");
  document.getElementById("hours").textContent = "00:";
  document.getElementById("time").textContent = "00:00";
  document.getElementById("milliseconds").textContent = ".00";
  document.getElementById("laps").innerHTML = "";

  document.getElementById("startBtn").disabled = false;
}

function updateTime() {
  milliseconds += 10;

  if (milliseconds >= 1000) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds >= 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes >= 60) {
    minutes = 0;
    hours++;

    // Show hour section when 1 hour is reached
    if (hours === 1) {
      document.getElementById("hours").classList.remove("hidden");
    }
  }

  display();
}

function display() {
  const h = hours.toString().padStart(2, "0");
  const m = minutes.toString().padStart(2, "0");
  const s = seconds.toString().padStart(2, "0");
  const ms = Math.floor(milliseconds / 10).toString().padStart(2, "0");

  document.getElementById("hours").textContent = `${h}:`;
  document.getElementById("time").textContent = `${m}:${s}`;
  document.getElementById("milliseconds").textContent = `.${ms}`;
}

function recordLap() {
  if (running) {
    const hourVisible = !document.getElementById("hours").classList.contains("hidden");
    const lapTime = `${hourVisible ? document.getElementById("hours").textContent : ""}${document.getElementById("time").textContent}${document.getElementById("milliseconds").textContent}`;
    const lapsDiv = document.getElementById("laps");
    const lapItem = document.createElement("div");
    lapItem.className = "lap-item";
    lapItem.innerHTML = `<span>Lap ${lapCounter}</span><span>${lapTime}</span>`;
    lapsDiv.insertBefore(lapItem, lapsDiv.firstChild);
    lapCounter++;
  }
}
