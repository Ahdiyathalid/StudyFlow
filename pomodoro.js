const timerDisplay =
document.getElementById("timerDisplay");

const startBtn =
document.getElementById("startTimer");

const pauseBtn =
document.getElementById("pauseTimer");

const resetBtn =
document.getElementById("resetTimer");

let timer =
25 * 60;

let interval =
null;

function updateTimer(){

    const minutes =
    Math.floor(timer/60);

    const seconds =
    timer%60;

    timerDisplay.textContent =
    `${minutes
    .toString()
    .padStart(2,"0")}:${
    seconds
    .toString()
    .padStart(2,"0")}`;

}

function startTimer(){

    if(interval) return;

    interval =
    setInterval(()=>{

        timer--;

        updateTimer();

        if(timer <= 0){

            clearInterval(interval);

            interval = null;

            addPomodoroSession();

            showToast(
            "Pomodoro selesai 🎉"
            );

        }

    },1000);

}

function pauseTimer(){

    clearInterval(interval);

    interval = null;

}

function resetTimer(){

    clearInterval(interval);

    interval = null;

    timer = 25 * 60;

    updateTimer();

}

startBtn.addEventListener(
"click",
startTimer
);

pauseBtn.addEventListener(
"click",
pauseTimer
);

resetBtn.addEventListener(
"click",
resetTimer
);

updateTimer();

function addPomodoroSession(){

    let count =
    parseInt(
    localStorage.getItem(
    "pomodoroCount"
    )
    ) || 0;

    count++;

    localStorage.setItem(
    "pomodoroCount",
    count
    );

    document.getElementById(
    "pomodoroCount"
    ).textContent = count;

    let minutes =
    parseInt(
    localStorage.getItem(
    "focusMinutes"
    )
    ) || 0;

    minutes += 25;

    localStorage.setItem(
    "focusMinutes",
    minutes
    );

    document.getElementById(
    "focusMinutes"
    ).textContent =
    minutes;

}

function loadPomodoroStats(){

    document.getElementById(
    "pomodoroCount"
    ).textContent =
    localStorage.getItem(
    "pomodoroCount"
    ) || 0;

    document.getElementById(
    "focusMinutes"
    ).textContent =
    localStorage.getItem(
    "focusMinutes"
    ) || 0;

}

loadPomodoroStats();

document.getElementById(
"alarmSound"
).play();