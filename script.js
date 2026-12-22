
/* =================================
   GENERATE 15 CSS-DRAWN TULIPS
================================= */

const tulipGarden = document.getElementById("tulipGarden");
const stemGarden = document.getElementById("stemGarden");
const leafGarden = document.getElementById("leafGarden");

const tulips = [
    {x:4,   y:65,  size:.78, angle:-12},
    {x:66,  y:24,  size:.91, angle:-5},
    {x:133, y:52,  size:.82, angle:3},
    {x:198, y:20,  size:.94, angle:7},
    {x:260, y:66,  size:.78, angle:13},

    {x:28,  y:125, size:.84, angle:-10},
    {x:91,  y:105, size:.92, angle:-3},
    {x:157, y:120, size:.88, angle:4},
    {x:225, y:119, size:.86, angle:11},

    {x:3,   y:183, size:.78, angle:-14},
    {x:65,  y:174, size:.91, angle:-6},
    {x:130, y:185, size:.96, angle:0},
    {x:198, y:174, size:.91, angle:6},
    {x:263, y:183, size:.78, angle:14},

    {x:132, y:5, size:.75, angle:0}
];

/* CREATE STEMS */

tulips.forEach((flowerData) => {
    const stem = document.createElement("div");
    stem.className = "tulip-stem";

    const centerX = flowerData.x + 34;
    const stemHeight = Math.max(95,280-flowerData.y-65);

    stem.style.setProperty("--x",centerX+"px");
    stem.style.setProperty("--height",stemHeight+"px");
    stem.style.setProperty("--angle",flowerData.angle+"deg");

    stemGarden.appendChild(stem);
});

/* CREATE LEAVES */

const leaves = [
    {x:35,b:155,w:92,h:29,a:-35},
    {x:208,b:165,w:95,h:30,a:210},
    {x:82,b:120,w:88,h:26,a:-24},
    {x:174,b:128,w:90,h:27,a:210},
    {x:120,b:205,w:75,h:25,a:-38},
    {x:45,b:215,w:76,h:24,a:-48},
    {x:225,b:220,w:78,h:25,a:220},
    {x:140,b:105,w:82,h:26,a:205}
];

leaves.forEach(data => {
    const leaf = document.createElement("div");
    leaf.className = "tulip-leaf";

    leaf.style.setProperty("--x",data.x+"px");
    leaf.style.setProperty("--bottom",data.b+"px");
    leaf.style.setProperty("--width",data.w+"px");
    leaf.style.setProperty("--height",data.h+"px");
    leaf.style.setProperty("--angle",data.a+"deg");

    leafGarden.appendChild(leaf);
});

/* CREATE TULIP PETALS */

tulips.forEach((data,index) => {
    const flower = document.createElement("div");
    flower.className = "tulip";

    if(index % 4 === 1) flower.classList.add("shade-two");
    if(index % 4 === 2) flower.classList.add("shade-three");
    if(index % 4 === 3) flower.classList.add("shade-four");

    flower.style.setProperty("--left",data.x+"px");
    flower.style.setProperty("--top",data.y+"px");
    flower.style.setProperty("--size",data.size);
    flower.style.setProperty("--angle",data.angle+"deg");
    flower.style.setProperty("--speed",(3+Math.random()*2)+"s");
    flower.style.setProperty("--delay",(-Math.random()*4)+"s");

    const petalClasses = [
        "petal-back-left",
        "petal-back-right",
        "petal-left",
        "petal-right",
        "petal-center"
    ];

    petalClasses.forEach(className => {
        const petal = document.createElement("div");
        petal.className = "tulip-petal "+className;
        flower.appendChild(petal);
    });

    const calyx = document.createElement("div");
    calyx.className = "tulip-calyx";
    flower.appendChild(calyx);

    tulipGarden.appendChild(flower);
});

/* =================================
   PAGE NAVIGATION
================================= */

function openEnvelope() {
    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("envelopePage").classList.remove("hidden");
    window.scrollTo(0,0);
}

function revealLetter() {
    document.getElementById("envelope").classList.add("open");

    document.getElementById("envelopeHint").textContent =
        "A little message from the heart ♡";

    document.getElementById("openLetterButton").classList.add("hidden");

    setTimeout(() => {
        document.getElementById("letterContent").classList.remove("hidden");
        window.scrollTo(0,document.body.scrollHeight);
    },1700);
}

function showFlowers() {
    document.getElementById("envelopePage").classList.add("hidden");
    document.getElementById("flowers").classList.remove("hidden");
    window.scrollTo(0,0);
}

function celebrate() {
    document.getElementById("flowers").classList.add("hidden");
    document.getElementById("final").classList.remove("hidden");

    window.scrollTo(0,0);

    for(let i=0;i<40;i++) {
        setTimeout(createFloat,i*80);
    }
}

function restart() {
    document.getElementById("final").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");
    window.scrollTo(0,0);
}

/* FLOATING HEARTS AND PETALS */

function createFloat() {
    const item = document.createElement("div");
    item.className = "float";

    const symbols = ["♡","♥","✧","💕","❀","✿","🌸"];

    item.textContent =
        symbols[Math.floor(Math.random()*symbols.length)];

    item.style.left = Math.random()*100+"vw";
    item.style.fontSize = (15+Math.random()*20)+"px";
    item.style.color = "#d47b9f";
    item.style.animationDuration = (5+Math.random()*5)+"s";

    document.body.appendChild(item);

    setTimeout(() => item.remove(),10000);
}

setInterval(createFloat,1500);
