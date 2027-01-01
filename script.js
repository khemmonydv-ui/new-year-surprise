/* =========================
   ELEMENTS
========================= */

const flowerButton = document.getElementById("flowerButton");

const welcomeScreen = document.getElementById("welcomeScreen");

const surpriseScreen = document.getElementById("surpriseScreen");

const fireworksButton = document.getElementById("fireworksButton");


/* =========================
   SWIPER INITIALIZATION
========================= */

let memorySwiperInstance = null;

function initializeMemorySwiper() {

  if (typeof Swiper === "undefined") {
    console.error("Swiper library was not loaded.");
    return;
  }

  const gallery = document.querySelector(".memorySwiper");

  if (!gallery) return;

  // Prevent duplicate initialization.
  if (memorySwiperInstance) {
    memorySwiperInstance.destroy(true, true);
  }

  memorySwiperInstance = new Swiper(".memorySwiper", {

    loop: true,

    grabCursor: true,

    centeredSlides: true,

    slidesPerView: 1,

    spaceBetween: 20,

    speed: 800,

    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },

    pagination: {
      el: ".memory-pagination",
      clickable: true,
    },

    keyboard: {
      enabled: true,
    },

  });

}


/* =========================
   OPEN SURPRISE
========================= */

flowerButton.addEventListener("click", function () {

  // Hide the welcome screen.
  welcomeScreen.classList.add("hidden");

  // Show the surprise.
  surpriseScreen.classList.remove("hidden");

  // Start the photo gallery after it becomes visible.
  initializeMemorySwiper();

  // Scroll to the top.
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  // Start the first fireworks.
  startFireworks();

});


/* =========================
   FIREWORKS SYSTEM
========================= */

const canvas = document.getElementById("fireworksCanvas");

const ctx = canvas.getContext("2d");

let fireworks = [];

let particles = [];

let fireworksAnimationId = null;

let fireworksRunning = false;


function resizeCanvas() {

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * pixelRatio;

  canvas.height = window.innerHeight * pixelRatio;

  canvas.style.width = window.innerWidth + "px";

  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


/* =========================
   FIREWORK COLORS
========================= */

const fireworkColors = [

  "#FFD700",
  "#FF69B4",
  "#A78BFA",
  "#00E5FF",
  "#7CFFB2",
  "#FFFFFF",
  "#FF8C42",
  "#7AA2FF"

];


/* =========================
   FIREWORK CLASS
========================= */

class Firework {

  constructor(startX, startY, targetX, targetY) {

    this.x = startX;

    this.y = startY;

    this.targetX = targetX;

    this.targetY = targetY;

    this.speed = 5;

    this.angle = Math.atan2(
      targetY - startY,
      targetX - startX
    );

    this.color = fireworkColors[
      Math.floor(Math.random() * fireworkColors.length)
    ];

    this.distance = Math.hypot(
      targetX - startX,
      targetY - startY
    );

    this.traveled = 0;

  }


  update() {

    const velocityX = Math.cos(this.angle) * this.speed;

    const velocityY = Math.sin(this.angle) * this.speed;

    this.x += velocityX;

    this.y += velocityY;

    this.traveled += Math.hypot(velocityX, velocityY);

    if (this.traveled >= this.distance) {

      createExplosion(this.x, this.y, this.color);

      return false;

    }

    return true;

  }


  draw() {

    ctx.beginPath();

    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);

    ctx.fillStyle = this.color;

    ctx.fill();

  }

}


/* =========================
   PARTICLE CLASS
========================= */

class Particle {

  constructor(x, y, color) {

    this.x = x;

    this.y = y;

    this.color = color;

    this.angle = Math.random() * Math.PI * 2;

    this.speed = Math.random() * 5 + 1;

    this.friction = 0.96;

    this.gravity = 0.07;

    this.alpha = 1;

    this.decay = Math.random() * 0.015 + 0.008;

    this.size = Math.random() * 2.5 + 1;

  }


  update() {

    this.speed *= this.friction;

    this.x += Math.cos(this.angle) * this.speed;

    this.y += Math.sin(this.angle) * this.speed;

    this.y += this.gravity;

    this.alpha -= this.decay;

    return this.alpha > 0;

  }


  draw() {

    ctx.save();

    ctx.globalAlpha = this.alpha;

    ctx.beginPath();

    ctx.arc(
      this.x,
      this.y,
      this.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = this.color;

    ctx.shadowBlur = 10;

    ctx.shadowColor = this.color;

    ctx.fill();

    ctx.restore();

  }

}


/* =========================
   CREATE EXPLOSION
========================= */

function createExplosion(x, y, color) {

  const particleCount = 65;

  for (let i = 0; i < particleCount; i++) {

    particles.push(
      new Particle(x, y, color)
    );

  }

}


/* =========================
   CREATE FIREWORK
========================= */

function createFirework() {

  const startX = Math.random() * window.innerWidth;

  const startY = window.innerHeight;

  const targetX =
    Math.random() * window.innerWidth;

  const targetY =
    Math.random() * (window.innerHeight * 0.55) + 50;

  fireworks.push(
    new Firework(
      startX,
      startY,
      targetX,
      targetY
    )
  );

}


/* =========================
   ANIMATION LOOP
========================= */

function animateFireworks() {

  if (!fireworksRunning) return;

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  // Update rockets.
  fireworks = fireworks.filter((firework) => {

    const active = firework.update();

    if (active) {
      firework.draw();
    }

    return active;

  });


  // Update particles.
  particles = particles.filter((particle) => {

    const active = particle.update();

    if (active) {
      particle.draw();
    }

    return active;

  });


  fireworksAnimationId = requestAnimationFrame(
    animateFireworks
  );

}


/* =========================
   START FIREWORKS
========================= */

let fireworksInterval = null;

function startFireworks() {

  if (fireworksRunning) return;

  fireworksRunning = true;

  animateFireworks();

  // Launch fireworks every 700ms.
  fireworksInterval = setInterval(() => {

    createFirework();

  }, 700);

}


/* =========================
   STOP FIREWORKS
========================= */

function stopFireworks() {

  fireworksRunning = false;

  clearInterval(fireworksInterval);

  cancelAnimationFrame(fireworksAnimationId);

  ctx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

}


/* =========================
   CELEBRATION BUTTON
========================= */

fireworksButton.addEventListener("click", function () {

  // Add several fireworks for a bigger celebration.
  for (let i = 0; i < 8; i++) {

    setTimeout(() => {

      createFirework();

    }, i * 250);

  }

});


/* =========================
   CLEANUP
========================= */

// Stop fireworks if the page is hidden.
document.addEventListener("visibilitychange", function () {

  if (document.hidden) {

    stopFireworks();

  } else if (!surpriseScreen.classList.contains("hidden")) {

    startFireworks();

  }

});