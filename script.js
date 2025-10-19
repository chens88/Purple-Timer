let timer;
let isRunning = false;
let timeLeft = 30 * 60; // Default 

const timerDisplay = document.getElementById('timer');
const startWorkButton = document.getElementById('start-work');
const startBreakButton = document.getElementById('start-break');
const resetButton = document.getElementById('reset');
const soundToggle = document.getElementById('sound-toggle');
const taskList = document.getElementById('task-list');
const newTaskInput = document.getElementById('new-task');
const addTaskButton = document.getElementById('add-task');
const workSound = document.getElementById('break-sound');
const breakSound = document.getElementById('break-sound');

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

}

function startTimer(duration) {
  if (isRunning) {
    clearInterval(timer); // Stop the current timer if running
  }
  isRunning = true;
  timeLeft = duration;
  updateTimer();
  timer = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft === 0) {
      clearInterval(timer);
        if (duration === 30 * 60) {
          workSound.play().then(() => {
            console.log('Good work! Time for a short break!');
          }).catch((error) => {
            console.error('Error playing work sound:', error);
          });
        } else {
          breakSound.play().then(() => {
            console.log('Break is over! Time to get back to work!');
          }).catch((error) => {
            console.error('Error playing break sound:', error);
          });
        }
    
      alert(duration === 1 * 60 ? 'Work time is over!' : 'Break time is over!');
      isRunning = false;
    }
  }, 1000);
}

startWorkButton.addEventListener('click', () => startTimer(50 * 60));
startBreakButton.addEventListener('click', () => startTimer(10 * 60));
resetButton.addEventListener('click', resetTimer);

// Task List Functionality
addTaskButton.addEventListener('click', () => {
  const taskText = newTaskInput.value.trim();
  if (taskText) {
    const li = document.createElement('li');
    li.innerHTML = `<input type="checkbox"> ${taskText}`;
    taskList.appendChild(li);
    newTaskInput.value = '';
  }
});

taskList.addEventListener('change', (e) => {
  if (e.target.type === 'checkbox') {
    e.target.parentElement.style.textDecoration = e.target.checked ? 'line-through' : 'none';
  }
});

updateTimer();