/* ===========================
   LIVE CLOCK
=========================== */

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-GB");

    document.getElementById("clock").innerHTML = time;
}

setInterval(updateClock,1000);

updateClock();


/* ===========================
TERMINAL TYPING
=========================== */

const terminal = document.getElementById("terminal");

const lines = [

"> Booting Cyber OS...",
"> Loading Security Module...",
"> Connecting AI Core...",
"> Establishing Network...",
"> Loading Database...",
"> Checking Firewall...",
"> Encrypting Connection...",
"> CPU Online ✔",
"> RAM Online ✔",
"> GPU Online ✔",
"> Internet Connected ✔",
"> System Stable ✔",
"",
"> Welcome Tamim",
"> Cyber Dashboard Activated...",
"> Have a Nice Coding Session 🚀"

];

let line = 0;
let character = 0;

function typeTerminal(){

    if(line >= lines.length) return;

    if(character < lines[line].length){

        terminal.innerHTML += lines[line].charAt(character);

        character++;

        setTimeout(typeTerminal,40);

    }

    else{

        terminal.innerHTML += "<br>";

        line++;

        character=0;

        terminal.scrollTop=terminal.scrollHeight;

        setTimeout(typeTerminal,250);

    }

}

typeTerminal();


/* ===========================
CPU RAM UPDATE
=========================== */

function randomNumber(min,max){

return Math.floor(Math.random()*(max-min+1))+min;

}

setInterval(()=>{

document.getElementById("cpu").innerHTML=randomNumber(15,88)+"%";

document.getElementById("ram").innerHTML=randomNumber(25,95)+"%";

},2000);


/* ===========================
NETWORK STATUS
=========================== */

const network=document.getElementById("network");

const status=[

"Connected",

"Scanning...",

"Secured",

"Encrypted",

"Stable"

];

let index=0;

setInterval(()=>{

network.innerHTML=status[index];

index++;

if(index>=status.length){

index=0;

}

},1500);


/* ===========================
GRAPH
=========================== */

const canvas=document.getElementById("graph");

const ctx=canvas.getContext("2d");

canvas.width=350;
canvas.height=220;

let points=[];

for(let i=0;i<40;i++){

points.push(Math.random()*150);

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.strokeStyle="#00ffff";

ctx.lineWidth=2;

ctx.beginPath();

for(let i=0;i<points.length;i++){

let x=i*9;

let y=200-points[i];

if(i==0){

ctx.moveTo(x,y);

}else{

ctx.lineTo(x,y);

}

}

ctx.stroke();

points.shift();

points.push(Math.random()*150);

requestAnimationFrame(draw);

}

draw();