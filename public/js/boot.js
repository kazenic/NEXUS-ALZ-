/* =========================================
   NEXUS ALZ
   BOOT V2
========================================= */

const terminal = document.getElementById("terminal");
const bar = document.getElementById("bar");

const access = document.getElementById("access");
const panel = document.querySelector(".panel");
const enter = document.getElementById("enter");
const footer = document.querySelector(".footer");

const logo = document.querySelector(".logo-box");

const rec = document.querySelector(".dot");

const timer = document.getElementById("timer");

const scan = document.getElementById("scanline");

/* =========================================
BOOT DATA
========================================= */

const bootLines = [

"> Initializing Tactical Core",

"> Loading Encryption",

"> Loading Camera Driver",

"> Verifying Operator",

"> Synchronizing Interface",

"> Mounting Secure Kernel",

"> Initializing Cyber Engine",

"> Deploying Tactical UI",

"> Connection Stable",

"> Boot Completed"

];

let currentLine = 0;

let progress = 0;

let seconds = 0;

/* =========================================
REC TIMER
========================================= */

setInterval(()=>{

seconds++;

const h = String(Math.floor(seconds/3600)).padStart(2,"0");

const m = String(Math.floor((seconds%3600)/60)).padStart(2,"0");

const s = String(seconds%60).padStart(2,"0");

timer.textContent=`${h}:${m}:${s}`;

},1000);

/* =========================================
REC BLINK
========================================= */

setInterval(()=>{

rec.style.opacity=

rec.style.opacity=="0"?"1":"0";

},700);

/* =========================================
SCANLINE
========================================= */

function scanLoop(){

scan.style.transition="none";

scan.style.top="-120px";

setTimeout(()=>{

scan.style.transition="2.3s linear";

scan.style.top="110%";

},40);

setTimeout(

scanLoop,

Math.random()*5000+2500

);

}

scanLoop();

/* =========================================
OPENING CINEMATIC
========================================= */

const intro = [

"NO SIGNAL",

"Searching Signal...",

"SIGNAL FOUND",

"CONNECTING...",

"STARTING BOOT"

];

function showIntro(index = 0){

if(index >= intro.length){

startBoot();

return;

}

terminal.innerHTML = "";

const line = document.createElement("p");

line.style.fontSize = "22px";
line.style.textAlign = "center";
line.style.letterSpacing = "2px";

terminal.appendChild(line);

let text = intro[index];

let i = 0;

const typing = setInterval(()=>{

line.textContent = text.substring(0,i);

i++;

if(i > text.length){

clearInterval(typing);

setTimeout(()=>{

showIntro(index+1);

},1000);

}

},45);

}

/* =========================================
BOOT START
========================================= */

function startBoot(){

terminal.innerHTML="";

logo.style.opacity="0";

logo.style.display="flex";

logo.animate([

{

opacity:0,

transform:"scale(.92)"

},

{

opacity:1,

transform:"scale(1)"

}

],{

duration:900,

fill:"forwards"

});

setTimeout(()=>{

typeBootLine();

},900);

}

/* =========================================
TERMINAL BOOT
========================================= */

function typeBootLine(){

if(currentLine >= bootLines.length){

finishBoot();

return;

}

const p = document.createElement("p");

terminal.appendChild(p);

const text = bootLines[currentLine];

let i = 0;

const typing = setInterval(()=>{

p.textContent = text.substring(0,i);

i++;

if(i > text.length){

clearInterval(typing);

terminal.scrollTop = terminal.scrollHeight;

/* Progress sinkron */

progress += Math.floor(100/bootLines.length);

if(progress > 100) progress = 100;

bar.style.width = progress + "%";

currentLine++;

setTimeout(typeBootLine,250);

}

},28);

}

/* =========================================
BOOT FINISH
========================================= */

function finishBoot(){

bar.style.width="100%";

setTimeout(()=>{

access.style.display="block";

access.animate([

{

opacity:0,

transform:"scale(.9)"

},

{

opacity:1,

transform:"scale(1)"

}

],{

duration:500,

fill:"forwards"

});

},500);

setTimeout(()=>{

panel.style.display="block";

panel.animate([

{

opacity:0,

transform:"translateY(40px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:700,

fill:"forwards"

});

},1300);

setTimeout(()=>{

enter.style.display="block";

footer.style.display="block";

enter.animate([

{

opacity:0,

transform:"translateY(20px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:600,

fill:"forwards"

});

},2200);

}

/* =========================================
START
========================================= */

window.onload = ()=>{

showIntro();

};

/* =========================================
CAMERA SHAKE
========================================= */

function cameraShake(){

const frame=document.querySelector(".frame");

frame.animate([

{

transform:"translate(0,0)"

},

{

transform:"translate(-2px,1px)"

},

{

transform:"translate(2px,-1px)"

},

{

transform:"translate(0,0)"

}

],{

duration:180

});

}

/* =========================================
AUTO FOCUS
========================================= */

function autoFocus(){

document.body.animate([

{

filter:"blur(3px)"

},

{

filter:"blur(0px)"

}

],{

duration:500,

fill:"forwards"

});

}

/* =========================================
LOGO GLITCH
========================================= */

function logoGlitch(){

logo.animate([

{

transform:"translateX(-2px)"

},

{

transform:"translateX(2px)"

},

{

transform:"translateY(-1px)"

},

{

transform:"translateY(1px)"

},

{

transform:"translate(0)"

}

],{

duration:120,

iterations:4

});

}

/* =========================================
BODYCAM RANDOM FLICKER
========================================= */

setInterval(()=>{

document.body.animate([

{

opacity:1

},

{

opacity:.97

},

{

opacity:1

}

],{

duration:90

});

},Math.random()*12000+5000);

/* =========================================
PATCH
========================================= */

const oldStartBoot=startBoot;

startBoot=function(){

cameraShake();

autoFocus();

logoGlitch();

oldStartBoot();

};

/* =========================================
ENTER BUTTON
========================================= */

enter.onclick = () => {

    document.body.style.pointerEvents = "none";

    document.body.animate(
        [
            {
                opacity:1
            },
            {
                opacity:0
            }
        ],
        {
            duration:700,
            fill:"forwards"
        }
    );

    setTimeout(() => {

        window.location.href = "login.html";

    },700);

};
