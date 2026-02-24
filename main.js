alert("welcome dear alexandria >-< 💕");

// ---------- Small Calculator ----------
function calculate() {
  let number1 = Number(document.getElementById("num1").value);
  let number2 = Number(document.getElementById("num2").value);
  document.getElementById("result").innerHTML = ">-< The right answer is: " + (number1 + number2);
}

// ---------- Rock Paper Scissors ----------
function playRPSCountdown(playerChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const emojis = { rock:'✊', paper:'🖐', scissors:'✌️' };
  const flashTimes = 10;
  let count = 0;
  const flashDiv = document.getElementById('rps-flash');
  const resultDiv = document.getElementById('rps-result');

  resultDiv.innerHTML = '';
  flashDiv.innerHTML = 'Opponent is thinking...';

  const interval = setInterval(() => {
    const randomChoice = choices[Math.floor(Math.random() * 3)];
    flashDiv.innerHTML = `Opponent: ${emojis[randomChoice]}`;
    count++;
    if(count >= flashTimes) {
      clearInterval(interval);
      const computerChoice = choices[Math.floor(Math.random() * 3)];
      let result = '';
      if(playerChoice === computerChoice) result = `Tie 😭 ${emojis[playerChoice]}`;
      else if(
        (playerChoice==='rock' && computerChoice==='scissors') ||
        (playerChoice==='paper' && computerChoice==='rock') ||
        (playerChoice==='scissors' && computerChoice==='paper')
      ) result = `You win 😎 ${emojis[playerChoice]} vs ${emojis[computerChoice]}`;
      else result = `You lose 🥲 ${emojis[playerChoice]} vs ${emojis[computerChoice]}`;
      flashDiv.innerHTML = '';
      resultDiv.innerHTML = result;
    }
  }, 200);
}

// ---------- Drag Advisor ----------
const img = document.querySelector("#img1");
img.style.position = "absolute"; // make draggable
img.onmousedown = function(e){
  let shiftX = e.clientX - img.getBoundingClientRect().left;
  let shiftY = e.clientY - img.getBoundingClientRect().top;
  function moveAt(pageX,pageY){ 
    img.style.left = pageX-shiftX+'px'; 
    img.style.top = pageY-shiftY+'px'; 
  }
  function onMouseMove(e){ moveAt(e.pageX,e.pageY); }
  document.addEventListener('mousemove',onMouseMove);
  img.onmouseup = function(){ 
    document.removeEventListener('mousemove',onMouseMove); 
    img.onmouseup=null; 
  };
};
img.ondragstart = () => false;

// ---------- Floating Scrapbook Images ----------
function floatImages(){
  const container = document.querySelector('.scrapbook-container');
  const imgs = container.querySelectorAll('.float-img');
  const maxX = container.clientWidth;
  const maxY = container.clientHeight;

  imgs.forEach(img=>{
    if(!img.matches(':hover')){ // freeze when hovered
      const x = Math.random() * (maxX - img.width);
      const y = Math.random() * (maxY - img.height);
      const angle = (Math.random()*20-10);
      img.style.setProperty('--x',x+'px');
      img.style.setProperty('--y',y+'px');
      img.style.setProperty('--angle',angle+'deg');
      img.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
    }
  });
}
document.getElementById("joinBtn").onclick = () => {
  document.getElementById("joinMsg").innerText =
    "Yay! HUMSS is excited to have you 🥰";
};

// ---------- Start Floating ----------
window.onload = () => {
  floatImages();
  setInterval(floatImages, 60000); // move every 60s for snail speed 🐌
};