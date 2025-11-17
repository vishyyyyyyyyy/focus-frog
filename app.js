const startBtn = document.querySelector(".new-timer");
const session = document.querySelector(".minutes");
const progressBars = document.querySelectorAll(".progress");
const breakBtn = document.querySelector(".take-break");
const endTimerBtn = document.querySelector(".end-timer");


const originalSession = session.textContent; 

let myInterval;
let state = true;
let totalSeconds;
let elapsedSeconds = 0;

// MAIN TIMER FUNCTION
const appTimer = () => {
  if (!state) {
    alert("Please end the current session to start a new one :)");
    return;
  }
  
  state = false;

  const sessionAmount = Number.parseInt(session.textContent);
  totalSeconds = sessionAmount * 60;
  elapsedSeconds = 0;

  // Start the countdown
  myInterval = setInterval(updateSeconds, 1000);
};

// TICK FUNCTION
const updateSeconds = () => {
  const minuteDiv = document.querySelector(".minutes");
  const secondDiv = document.querySelector(".seconds");

  totalSeconds--;
  elapsedSeconds++;

  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  minuteDiv.textContent = minutesLeft;
  secondDiv.textContent = secondsLeft < 10 ? "0" + secondsLeft : secondsLeft;

  // Update progress bar
  updateProgress(elapsedSeconds, totalSeconds + elapsedSeconds);

  if (minutesLeft === 0 && secondsLeft === 0) {
    clearInterval(myInterval);
    state = true;
    resetProgress();
  }
};

//pause func
let pauseIndex = 0;
const pauseTimer = () => {

  if (pauseIndex % 2 === 0) {
  clearInterval(myInterval); // stop ticking
  breakBtn.textContent = "Resume Timer";  
  state = true;              // allow restarting
  }
  else{
   breakBtn.textContent = "Take Break"; 
   myInterval = setInterval(updateSeconds, 1000);
  }
  
pauseIndex = (pauseIndex + 1) % 2;
};

//end timer func
const endTimer = () => {
  clearInterval(myInterval);
  state = true;
  resetProgress();
};

// PROGRESS UPDATE (ROTATE MAX 180°)
function updateProgress(elapsed, total) {
  const rotation = (elapsed / total) * 180; // map elapsed → 0–180 degrees
  progressBars.forEach((bar) => {
    bar.style.transform = `rotate(270deg) rotate(${rotation}deg)`;
    bar.style.transition = "transform 1s linear"; // smooth each tick
  });
}

// RESET GREEN ARC
function resetProgress() {
  progressBars.forEach((bar) => {
    bar.style.transition = "0s";
    bar.style.transform = "rotate(90deg)";
  });

  session.textContent = originalSession;
  const secondDiv = document.querySelector(".seconds");
  secondDiv.textContent = "00";
}

startBtn.addEventListener("click", appTimer);
breakBtn.addEventListener("click", pauseTimer);
endTimerBtn.addEventListener("click", endTimer);

