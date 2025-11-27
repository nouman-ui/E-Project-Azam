<!-- 💬 Cartoon Fun Bot Popup -->
<div id="funBot" style="display:none;">
  <div class="bot-box">
    <img src="https://cdn-icons-png.flaticon.com/512/616/616408.png" alt="cartoon bot" class="bot-img">
    <div class="bot-msg" id="botMsg">Hey there! 👋 Ready for some fun?</div>
    <button id="botBtn">Let's Go!</button>
  </div>
</div>



<script>
// 🌟 FunBot Questions
const questions = [
  "What's your favorite fun activity?",
  "Do you like racing games or adventure rides?",
  "Do you enjoy arcades or food stalls more?",
  "Would you come with friends or family?",
  "Ready to start your Fun Zone adventure?"
];

let i = 0;
const bot = document.getElementById("funBot");
const msg = document.getElementById("botMsg");
const btn = document.getElementById("botBtn");

// show bot after few seconds
setTimeout(()=>{ bot.style.display='block'; }, 2000);

btn.addEventListener("click", ()=>{
  if(i < questions.length){
    msg.textContent = questions[i];
    btn.textContent = "Next";
    i++;
  } else {
    msg.textContent = "🎉 Hurray! Let's have fun!";
    btn.style.display = "none";
    launchConfetti();
    setTimeout(()=>{ bot.style.display='none'; }, 6000);
  }
});

// 🎊 Confetti Animation
function launchConfetti(){
  for(let j=0; j<100; j++){
    const conf = document.createElement("div");
    conf.classList.add("confetti");
    conf.style.left = Math.random()*100 + "vw";
    conf.style.animationDelay = Math.random()*3 + "s";
    document.body.appendChild(conf);
    setTimeout(()=>conf.remove(), 4000);
  }
}

const style = document.createElement('style');
style.textContent = `
.confetti {
  position: fixed;
  width: 8px;
  height: 8px;
  background-color: hsl(${Math.random()*360}, 100%, 60%);
  top: -10px;
  animation: fall 3s linear infinite;
}
@keyframes fall {
  to {
    transform: translateY(100vh) rotate(360deg);
  }
}`;
document.head.appendChild(style);
</script>
