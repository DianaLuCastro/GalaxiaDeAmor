/* =====================================================
   GALAXIA DEL AMOR
   PARTE 1 DEL JAVASCRIPT
===================================================== */

const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* ============================
   Frases románticas
============================ */

const phrases = [
    "Eres la estrella más brillante de mi universo. ✨",
    "Si el universo es infinito, mi amor también lo es. ❤️",
    "Cada latido de mi corazón encuentra su hogar en ti. 💖",
    "Entre millones de estrellas, siempre elegiría encontrarte. 🌌",
    "Cada noche el cielo me recuerda lo inmenso que es este amor. 🌠",
    "Nuestro amor tiene el brillo de una galaxia eterna. 💜",
    "No importa la distancia, siempre brillaremos bajo el mismo cielo. 🌙",
    "Tu luz ilumina hasta el rincón más oscuro del universo. ✨",
    "Eres mi lugar favorito en todo el universo. ❤️",
    "Te amaré hasta que la última estrella deje de brillar. 💫"
];

const phraseElement = document.getElementById("phrase");

let currentPhrase = 0;

setInterval(() => {

    currentPhrase++;

    if(currentPhrase >= phrases.length){
        currentPhrase = 0;
    }

    phraseElement.style.opacity = 0;

    setTimeout(() => {
        phraseElement.textContent = phrases[currentPhrase];
        phraseElement.style.opacity = 1;
    },500);

},6000);

/* ============================
   Estrellas
============================ */

const stars = [];

const STAR_COUNT = 1800;

for(let i=0;i<STAR_COUNT;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        radius:Math.random()*1.8,

        alpha:Math.random(),

        speed:(Math.random()*0.25)+0.05,

        twinkle:Math.random()*0.02

    });

}

/* ============================
   Dibujar estrellas
============================ */

function drawStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(const star of stars){

        star.alpha += star.twinkle;

        if(star.alpha>=1 || star.alpha<=0.15){

            star.twinkle *= -1;

        }

        star.y += star.speed;

        if(star.y>canvas.height){

            star.y = -5;
            star.x = Math.random()*canvas.width;

        }

        ctx.beginPath();

        ctx.arc(

            star.x,

            star.y,

            star.radius,

            0,

            Math.PI*2

        );

        ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "white";

        ctx.fill();

    }

}

/* ============================
   Animación principal
============================ */

/*function animate(){

    drawStars();

    requestAnimationFrame(animate);

}

animate();*/


/* =====================================================
   GALAXIA DEL AMOR
   PARTE 2 DEL JAVASCRIPT
=====================================================*/

/* ============================
   Corazones flotantes
============================ */

const heartsContainer = document.getElementById("hearts");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (18 + Math.random()*35) + "px";

    heart.style.animationDuration = (6 + Math.random()*5) + "s";

    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },11000);

}

setInterval(createHeart,350);

/* ============================
   Estrellas fugaces
============================ */

const shootingContainer = document.getElementById("shootingStars");

function shootingStar(){

    const star = document.createElement("div");

    star.className = "shooting";

    star.style.left = Math.random()*window.innerWidth + "px";

    star.style.top = Math.random()*250 + "px";

    shootingContainer.appendChild(star);

    setTimeout(()=>{
        star.remove();
    },1500);

}

setInterval(shootingStar,2800);

/* ============================
   Lluvia de corazones
============================ */

const button = document.getElementById("loveButton");

button.addEventListener("click",()=>{

    for(let i=0;i<120;i++){

        setTimeout(()=>{

            createHeart();

        },i*40);

    }

});

/* ============================
   Música
============================ */

const music = document.getElementById("music");

let musicStarted = false;

document.addEventListener("click",()=>{

    if(!musicStarted){

        music.play().catch(()=>{});

        musicStarted = true;

    }

},{once:true});

/* ============================
   Brillo del corazón
============================ */

const heart = document.getElementById("heart");

setInterval(()=>{

    heart.style.filter =
        "drop-shadow(0 0 " +
        (20 + Math.random()*30) +
        "px #ff5ca8)";

},600);

/* ============================
   Destellos aleatorios
============================ */

setInterval(()=>{

    const index = Math.floor(Math.random()*stars.length);

    stars[index].radius = 3 + Math.random()*2;

    setTimeout(()=>{

        stars[index].radius = Math.random()*1.8;

    },300);

},120);

/* =====================================================
   GALAXIA DEL AMOR
   PARTE 3 DEL JAVASCRIPT
   Pegar al final de script.js
=====================================================*/

/* ============================
   Partículas de luz
============================ */

const particles = [];

for(let i=0;i<250;i++){

    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        r:Math.random()*2+0.5,

        speed:Math.random()*0.3+0.1,

        alpha:Math.random()

    });

}

function drawParticles(){
    for(const p of particles){
        p.y-=p.speed;
        if(p.y<0){
            p.y=canvas.height;
            p.x=Math.random()*canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fillStyle="rgba(255,180,255,"+p.alpha+")";

        ctx.shadowBlur=15;

        ctx.shadowColor="#ff8de1";

        ctx.fill();

    }

}

/* ============================
   Constelaciones
============================ */

function drawConstellations(){

    ctx.strokeStyle="rgba(255,255,255,.08)";

    ctx.lineWidth=1;

    for(let i=0;i<stars.length;i+=25){

        const a=stars[i];
        const b=stars[i+1];

        if(!b) continue;

        ctx.beginPath();

        ctx.moveTo(a.x,a.y);

        ctx.lineTo(b.x,b.y);

        ctx.stroke();

    }

}

/* ============================
   Neblina espacial
============================ */

let nebulaPulse=0;

function drawNebulaGlow(){

    nebulaPulse+=0.01;

    const glow=80+Math.sin(nebulaPulse)*40;

    ctx.beginPath();

    ctx.arc(

        canvas.width/2,

        canvas.height/2,

        220,

        0,

        Math.PI*2

    );

    const gradient=ctx.createRadialGradient(

        canvas.width/2,

        canvas.height/2,

        20,

        canvas.width/2,

        canvas.height/2,

        glow+180

    );

    gradient.addColorStop(0,"rgba(255,120,220,.12)");
    gradient.addColorStop(.5,"rgba(130,80,255,.05)");
    gradient.addColorStop(1,"transparent");

    ctx.fillStyle=gradient;

    ctx.fill();

}

/* ============================
   Reemplazar animate()
============================ */

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawStars();
    drawParticles();
    drawConstellations();
    drawNebulaGlow();
    requestAnimationFrame(animate);
}

/* Reinicia la animación con los nuevos efectos */
animate();

/* =====================================================
   GALAXIA DEL AMOR
   PARTE 4 DEL JAVASCRIPT (FINAL)
=====================================================*/

/* ============================
   Movimiento suave con el mouse
============================ */

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

/* ============================
   Halo alrededor del corazón
============================ */

const centerHeart = document.getElementById("heart");

setInterval(() => {

    const size = 1 + Math.random() * 0.08;

    centerHeart.style.transform =
        `scale(${size})`;

}, 500);

/* ============================
   Fondo que cambia lentamente
============================ */

let hue = 260;

setInterval(() => {

    hue++;

    if (hue > 330) {

        hue = 260;

    }

    document.body.style.background =
        `radial-gradient(circle,
        hsl(${hue},70%,18%),
        #030311,
        #000)`;

}, 200);

/* ============================
   Mensaje al hacer doble clic
============================ */

document.addEventListener("dblclick", () => {

    const msg = document.createElement("div");

    msg.innerHTML = "💖 El amor ilumina hasta la galaxia más lejana 💖";

    msg.style.position = "fixed";
    msg.style.left = "50%";
    msg.style.top = "50%";
    msg.style.transform = "translate(-50%,-50%)";

    msg.style.color = "white";
    msg.style.fontSize = "32px";
    msg.style.fontFamily = "Poppins";

    msg.style.padding = "20px 35px";

    msg.style.borderRadius = "20px";

    msg.style.background = "rgba(0,0,0,.35)";

    msg.style.backdropFilter = "blur(10px)";

    msg.style.zIndex = "9999";

    msg.style.animation = "fadeMessage 4s forwards";

    document.body.appendChild(msg);

    setTimeout(() => {

        msg.remove();

    }, 4000);

});

/* ============================
   Animación del mensaje
============================ */

const style = document.createElement("style");

style.innerHTML = `

@keyframes fadeMessage{

0%{

opacity:0;

transform:translate(-50%,-30%);

}

15%{

opacity:1;

transform:translate(-50%,-50%);

}

85%{

opacity:1;

}

100%{

opacity:0;

transform:translate(-50%,-70%);

}

}

`;

document.head.appendChild(style);

/* ============================
   Mensaje en consola
============================ */

console.log(
"%c💜 Bienvenido a la Galaxia del Amor 💜",
"font-size:22px;color:#ff4da6;font-weight:bold;"
);

console.log(
"Que cada estrella te recuerde que el amor siempre encuentra el camino. ✨"
);