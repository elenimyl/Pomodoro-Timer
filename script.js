let pomodoro = document.getElementById('pomodoro-timer');
let shortTimer = document.getElementById('short-timer');
let longTimer = document.getElementById('long-timer');
let timers = document.querySelectorAll('.timer-display');
let session = document.getElementById('pomodoro-session');
let shortBreak = document.getElementById('short-break');
let longBreak = document.getElementById('long-break');
let startBtn = document.getElementById('start');
let pauseBtn = document.getElementById('pause');
let resetBtn = document.getElementById('reset');
let timerMsg = document.getElementById('timer-message');
let body = document.body;

let currentTimer = pomodoro; 
let timerInterval = null;

function defaultTimer() {
    pomodoro.style.display = 'block';
    shortTimer.style.display = 'none';
    longTimer.style.display = 'none';
    body.className = 'work-bg';
}
defaultTimer();

function hideAllTimers() {
    timers.forEach((timer) => {
        timer.style.display = 'none';
    });
}

function updateTabTitle(timeString, status) {
    document.title = `${timeString} - ${status}`;
}

function resetTimerFunc() {
    if (timerInterval) clearInterval(timerInterval);
    
    // convert the raw duration into a user-friendly time format
    let initialDuration = currentTimer.getAttribute('data-duration');
    let displayTime = initialDuration.replace('.', ':');
    
    // format time to always be 5 chars
    if(displayTime.length === 4) displayTime = "0" + displayTime;

    currentTimer.querySelector('.time').textContent = displayTime;
    timerMsg.textContent = "Timer reset.";
    document.title = "Pomodoro Timer";
}

function changeMode(timerElement, activeBtn, bgClass) {
    if (timerInterval) clearInterval(timerInterval);
    hideAllTimers();
    timerElement.style.display = 'block';
    currentTimer = timerElement;
    body.className = bgClass;
    
    [session, shortBreak, longBreak].forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
    
    resetTimerFunc();
}

session.addEventListener('click', () => changeMode(pomodoro, session, 'work-bg'));
shortBreak.addEventListener('click', () => changeMode(shortTimer, shortBreak, 'short-bg'));
longBreak.addEventListener('click', () => changeMode(longTimer, longBreak, 'long-bg'));

function startTimer(timerDisplay) {
    if (timerInterval) clearInterval(timerInterval);

    let timerDuration = parseFloat(timerDisplay.getAttribute('data-duration'));
    let durationinms = timerDuration * 60 * 1000;
    let endTime = Date.now() + durationinms;

    timerInterval = setInterval(function () {
        let remainingTime = endTime - Date.now();
        
        if (remainingTime <= 0) {
            clearInterval(timerInterval);
            timerDisplay.querySelector('.time').textContent = '00:00';
            timerMsg.textContent = 'Time is up!';
            updateTabTitle('00:00', "Done!");
        } else {
            let minutes = Math.floor(remainingTime / (60 * 1000));
            let seconds = Math.floor((remainingTime % (60 * 1000)) / 1000);
            let timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            timerDisplay.querySelector('.time').textContent = timeString;
            
            let status = body.classList.contains('work-bg') ? "Focus" : "Break";
            updateTabTitle(timeString, status);
        }
    }, 1000);
}

startBtn.addEventListener('click', () => {
    if (currentTimer) {
        startTimer(currentTimer);
        timerMsg.textContent = 'Focusing...';
    }
});

pauseBtn.addEventListener('click', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerMsg.textContent = 'Paused';
        let currentTime = currentTimer.querySelector('.time').textContent;
        updateTabTitle(currentTime, "Paused");
    }
});

resetBtn.addEventListener('click', resetTimerFunc);