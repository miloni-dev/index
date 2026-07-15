const startBtn = document.getElementById("startBtn");
const giftBtn = document.getElementById("giftBtn");
const welcome = document.querySelector(".welcome");
const main = document.querySelector(".main");
const typing = document.getElementById("typing");
const music = document.getElementById("music");

// Birthday Message
const message = `🎉 Happy Birthday Bestie ❤️

I don't know how to express how grateful I am to have you in my life.

You always make people smile,
you spread happiness everywhere,
and today is your special day.

May all your dreams come true.
May your smile never fade.

Thank you for being the amazing person you are.

Enjoy your day...
Because today belongs to YOU! ❤️🎂✨`;

startBtn.onclick = () => {

    welcome.classList.add("hidden");
    main.classList.remove("hidden");

    music.play();

    typeMessage();

    createHearts();

    createBalloons();

}

// Typing Animation
let i = 0;

function typeMessage(){

    if(i < message.length){

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeMessage,40);

    }

}

// Floating Hearts
function createHearts(){

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize=Math.random()*25+20+"px";

heart.style.animation="float 6s linear";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

},500);

}

// Balloons
function createBalloons(){

const colors=["🎈","🎈","🎈","🎈"];

setInterval(()=>{

const balloon=document.createElement("div");

balloon.innerHTML=colors[Math.floor(Math.random()*colors.length)];

balloon.style.position="fixed";

balloon.style.left=Math.random()*100+"vw";

balloon.style.bottom="-40px";

balloon.style.fontSize="45px";

balloon.style.animation="float 8s linear";

document.body.appendChild(balloon);

setTimeout(()=>{
balloon.remove();
},8000);

},700);

}

// Final Gift
giftBtn.onclick=()=>{

alert("🎁 Surprise!! ❤️\n\nYou are the best friend anyone could ever ask for.\n\nHappy Birthday! 🎂🎉");

}