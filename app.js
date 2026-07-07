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
let flyInterval = null;
let isPaused = false;
let flyMoveInterval = null;



if (state){
  onclick

}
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

  flyInterval = setInterval(() => {
  console.log("fly");
}, 5000);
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
const pauseTimer = () => {
  if (!isPaused) {
    // ---- PAUSE ----
    clearInterval(myInterval);
    clearInterval(flyInterval);

    breakBtn.textContent = "Resume Timer";
    isPaused = true;
  } else {
    // ---- RESUME ----
    myInterval = setInterval(updateSeconds, 1000);

    flyInterval = setInterval(() => {
      console.log("fly");
    }, 5000);

    breakBtn.textContent = "Take Break";
    isPaused = false;
  }
};


//end timer func
const endTimer = () => {
  clearInterval(myInterval);
  clearInterval(flyInterval); //stop fly log if timer ends
  state = true;
  resetProgress();
};

//progress update func
function updateProgress(elapsed, total) {
  const progress = Math.min((elapsed / total) * 100, 100);
  progressBars.forEach((bar) => {
    bar.style.width = `${progress}%`;
    bar.style.transition = "width 1s linear";
  });
}

// reset prog bar
function resetProgress() {
  progressBars.forEach((bar) => {
    bar.style.transition = "0s";
    bar.style.width = "0%";
  });

  session.textContent = originalSession;
  const secondDiv = document.querySelector(".seconds");
  secondDiv.textContent = "00";
}

startBtn.addEventListener("click", appTimer);
breakBtn.addEventListener("click", pauseTimer);
endTimerBtn.addEventListener("click", endTimer);



//fly random move
function moveFlySmoothly() {
  const fly = document.querySelector(".fly");

  const maxX = window.innerWidth - 100;
  const maxY = window.innerHeight - 50;

  // Smaller random “step” movement
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  // Slight rotation
  const randomRotation = (Math.random() * 40) - 20;

  fly.style.left = randomX + "px";
  fly.style.top = randomY + "px";
  fly.style.transform = `rotate(${randomRotation}deg)`;
}
