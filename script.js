const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Typing effect
const words = ["Administrator", "Developer"];
const typed = document.getElementById("typed");
let wordIndex = 0;
let length = words[0].length;
let deleting = true;

function type() {
  length += deleting ? -1 : 1;
  typed.textContent = words[wordIndex].slice(0, length);
  let delay = deleting ? 50 : 95;

  if (length === words[wordIndex].length) {
    deleting = true;
    delay = 1700;
  } else if (length === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 300;
  }

  setTimeout(type, delay);
}

// 2. Gold dust rising in the background
const canvas = document.getElementById("sparks");
const context = canvas.getContext("2d");

const sparks = Array.from({ length: 90 }, () => ({
  x: Math.random(),
  y: Math.random(),
  size: Math.random() * 2 + 0.6,
  speed: Math.random() * 0.0008 + 0.0002,
}));

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function drawSparks() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#e8b84a";

  sparks.forEach((spark) => {
    if (!reduceMotion) spark.y = (spark.y - spark.speed + 1) % 1;

    context.globalAlpha = 0.25 + spark.size / 4;
    context.beginPath();
    context.arc(spark.x * canvas.width, spark.y * canvas.height, spark.size, 0, Math.PI * 2);
    context.fill();
  });

  if (!reduceMotion) requestAnimationFrame(drawSparks);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  if (reduceMotion) drawSparks();
});

resizeCanvas();
drawSparks();

if (!reduceMotion) setTimeout(type, 2000);
