let timeInput = document.getElementById('timeInput');
let setBtn = document.getElementById('setBtn');
let stopBtn = document.getElementById('stopBtn');
let audio = document.querySelector('audio');
let alarmText = document.querySelector('h1.text-red-600'); 

let alarmTime = null;
let alarmInterval = null;

let savedAlarm = localStorage.getItem('alarmTime');
if (savedAlarm) {
  alarmTime = savedAlarm;
  timeInput.value = alarmTime;
  alarmText.classList.remove('hidden');
  startAlarmChecker(); 
}

setBtn.addEventListener('click', () => {
  let val = timeInput.value;
  if (!val) return; 

  alarmTime = val;
  localStorage.setItem('alarmTime', alarmTime); 

  alarmText.classList.remove('hidden');
  startAlarmChecker();
});


stopBtn.addEventListener('click', () => {
  stopAlarm();
});


function startAlarmChecker() {

  if (alarmInterval) clearInterval(alarmInterval);

  alarmInterval = setInterval(() => {
    let now = new Date();
    let currentHours = now.getHours().toString().padStart(2, '0');
    let currentMinutes = now.getMinutes().toString().padStart(2, '0');
    let currentTime = `${currentHours}:${currentMinutes}`;

    if (currentTime === alarmTime) {
      playAudio();
      clearInterval(alarmInterval);
    }
  }, 1000);
}


function playAudio() {
  audio.currentTime = 0;
  audio.play().catch(() => {
  
    audio.play();
  });
}

function stopAlarm() {
  audio.pause();
  audio.currentTime = 0;
  clearInterval(alarmInterval);
  alarmTime = null;
  alarmText.classList.add('hidden');
  localStorage.removeItem('alarmTime');
}
