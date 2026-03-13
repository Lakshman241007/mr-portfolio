const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
let shootingStar = null;

// ⭐ Star Class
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

    // Reset star when off screen
    if (this.y > canvas.height) {
      this.y = 0;
      this.x = Math.random() * canvas.width;
    }

    // Twinkle effect
    this.alpha += this.alphaChange;
    if (this.alpha <= 0 || this.alpha >= 1) {
      this.alphaChange = -this.alphaChange;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(157,78,221,${this.alpha})`; // Purple stars
    ctx.fill();
  }
}

// 🌠 Shooting Star Class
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

    ctx.strokeStyle = "#f72585"; // Pink glow
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#f72585";
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}

// Initialize stars
function init() {
  stars = [];
  for (let i = 0; i < 300; i++) {
    stars.push(new Star());
  }
}

// Animation loop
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

// Shooting star every 5 seconds
setInterval(() => {
  shootingStar = new ShootingStar();
}, 5000);

// Resize fix
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
});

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

const form = document.getElementById("feedbackForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.send("service_2pmep0d", "template_dr8kwcd", {
      from_name: this[0].value,
      from_email: this[1].value,
      message: this[2].value
    }).then(() => {
      document.getElementById("formMessage").innerText = "Message sent successfully 🚀";
      this.reset();
    }).catch((error) => {
      document.getElementById("formMessage").innerText = "Error: " + error.text;
      console.error("FULL ERROR:", error);
    });

  });
}


