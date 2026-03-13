const canvas = document.getElementById("starCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

if (canvas && ctx) {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let stars = [];
  let shootingStar = null;

  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.radius = Math.random() * 1.5;
      this.speed = Math.random() * 0.5 + 0.2;
      this.alpha = Math.random();
      this.alphaChange = Math.random() * 0.02 + 0.005;
    }

    update() {
      this.y += this.speed;

      if (this.y > canvas.height) {
        this.y = 0;
        this.x = Math.random() * canvas.width;
      }

      this.alpha += this.alphaChange;
      if (this.alpha <= 0 || this.alpha >= 1) {
        this.alphaChange = -this.alphaChange;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(157,78,221,${this.alpha})`;
      ctx.fill();
    }
  }

  class ShootingStar {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = 0;
      this.length = Math.random() * 100 + 50;
      this.speed = Math.random() * 10 + 8;
      this.active = true;
    }

    update() {
      this.x += this.speed;
      this.y += this.speed;

      if (this.x > canvas.width || this.y > canvas.height) {
        this.active = false;
      }
    }

    draw() {
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x - this.length, this.y - this.length);
      ctx.strokeStyle = "#f72585";
      ctx.lineWidth = 2;
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#f72585";
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  function init() {
    stars = [];
    for (let i = 0; i < 300; i++) {
      stars.push(new Star());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
      star.update();
      star.draw();
    });

    if (shootingStar) {
      shootingStar.update();
      shootingStar.draw();
      if (!shootingStar.active) shootingStar = null;
    }

    requestAnimationFrame(animate);
  }

  init();
  animate();

  setInterval(() => {
    shootingStar = new ShootingStar();
  }, 5000);

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
  });
}

const texts = [
  "Frontend Developer 🚀",
  "Backend in Progress ⚙️",
  "Full-Stack Journey 🌌"
];

let index = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing-text");

function typeEffect() {
  if (!typingElement) return;

  const currentText = texts[index];

  if (isDeleting) {
    charIndex = Math.max(0, charIndex - 1);
  } else {
    charIndex = Math.min(currentText.length, charIndex + 1);
  }

  typingElement.textContent = currentText.substring(0, charIndex);

  let delay = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentText.length) {
    delay = 1200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    index = (index + 1) % texts.length;
    delay = 500;
  }

  setTimeout(typeEffect, delay);
}

if (typingElement) typeEffect();

const cursor = document.querySelector(".cursor");

if (cursor) {
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  const hoverElements = document.querySelectorAll("a, button");

  hoverElements.forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });
}



const loaderCanvas = document.getElementById("loaderStars");
const lctx = loaderCanvas.getContext("2d");

loaderCanvas.width = window.innerWidth;
loaderCanvas.height = window.innerHeight;

let loaderStarsArray = [];

class LoaderStar {
  constructor() {
    this.x = Math.random() * loaderCanvas.width;
    this.y = Math.random() * loaderCanvas.height;
    this.radius = Math.random() * 2;
    this.speed = Math.random() * 2 + 1;
  }

  update() {
    this.y += this.speed;
    if (this.y > loaderCanvas.height) {
      this.y = 0;
      this.x = Math.random() * loaderCanvas.width;
    }
  }

  draw() {
    lctx.beginPath();
    lctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    lctx.fillStyle = "#9d4edd";
    lctx.fill();
  }
}

for (let i = 0; i < 200; i++) {
  loaderStarsArray.push(new LoaderStar());
}

function animateLoaderStars() {
  lctx.clearRect(0, 0, loaderCanvas.width, loaderCanvas.height);
  loaderStarsArray.forEach(star => {
    star.update();
    star.draw();
  });
  requestAnimationFrame(animateLoaderStars);
}

animateLoaderStars();


const launchText = document.getElementById("launchText");
const launchMessage = "Preparing Interstellar Portfolio... 🚀";

let i = 0;

function typeLaunch() {
  if (i < launchMessage.length) {
    launchText.textContent += launchMessage.charAt(i);
    i++;
    setTimeout(typeLaunch, 50);
  }
}

typeLaunch();


window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.transform = "scale(1.5)";
    loader.style.opacity = "0";
    
    setTimeout(() => {
      loader.style.display = "none";
    }, 1500);

  }, 3500);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");



if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.classList.remove("active");
    });
  });
}




