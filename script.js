const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let w, h;

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* 温暖粒子 */

const particles = [];
const particleCount = 180;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 5 + 1.5,
    angle: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.006 + 0.002,
    alpha: Math.random() * 0.38 + 0.08
  });
}

let mouse = { x: w / 2, y: h / 2 };
let gather = false;

window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mousedown", () => {
  gather = true;
});

window.addEventListener("mouseup", () => {
  gather = false;
});

function animateParticles() {
  ctx.clearRect(0, 0, w, h);

  particles.forEach(p => {
    if (gather) {
      p.x += (mouse.x - p.x) * 0.025;
      p.y += (mouse.y - p.y) * 0.025;
    } else {
      p.angle += p.speed;
      p.x += Math.cos(p.angle) * 0.35;
      p.y += Math.sin(p.angle) * 0.25 - 0.05;

      if (p.y < -20) p.y = h + 20;
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,215,150,${p.alpha})`;
    ctx.shadowBlur = 32;
    ctx.shadowColor = "rgba(255,196,120,0.9)";
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

/* 字幕淡入 */

const captions = document.querySelectorAll(".caption");

const captionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.35
});

captions.forEach(c => captionObserver.observe(c));

/* 第三幕照片墙 */

const photoCloud = document.getElementById("photoCloud");

const photoPositions = [
  [6, 12, 155, 205, -8],
  [22, 8, 130, 175, 5],
  [39, 16, 150, 190, -4],
  [58, 10, 135, 180, 6],
  [76, 15, 130, 175, -7],

  [10, 38, 135, 180, 4],
  [27, 34, 125, 170, -6],
  [44, 43, 165, 210, 3],
  [64, 36, 135, 180, -5],
  [82, 42, 125, 170, 7],

  [15, 67, 130, 175, -7],
  [33, 62, 160, 205, 5],
  [52, 73, 130, 175, -4],
  [70, 65, 150, 195, 6],
  [87, 70, 125, 170, -6],

  [5, 76, 115, 155, -8],
  [23, 80, 130, 175, 4],
  [47, 80, 120, 165, -5],
  [70, 78, 145, 190, 6],
  [88, 76, 125, 170, -7]
];

for (let i = 1; i <= 20; i++) {
  const img = document.createElement("img");
  img.src = `images/photo${i}.jpg`;
  img.className = "memory-photo";

  const p = photoPositions[i - 1];

  img.style.left = p[0] + "%";
  img.style.top = p[1] + "%";
  img.style.width = p[2] + "px";
  img.style.height = p[3] + "px";
  img.style.setProperty("--rotate", p[4] + "deg");

  photoCloud.appendChild(img);

  setTimeout(() => {
    img.classList.add("show");
  }, i * 90);

  img.addEventListener("click", () => {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightboxImg").src = img.src;
  });
}

/* 灯箱 */

document.getElementById("lightbox").addEventListener("click", () => {
  document.getElementById("lightbox").style.display = "none";
});

/* 第四幕淡入 */

const finalPhoto = document.querySelector(".final-photo");
const finalText = document.querySelector(".final-text");

const finalObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      finalPhoto.classList.add("show");

      setTimeout(() => {
        finalText.classList.add("show");
      }, 700);
    }
  });
}, {
  threshold: 0.4
});

finalObserver.observe(document.querySelector(".finale"));

/* 镜头跟随 */

document.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 8;
  const y = (e.clientY / window.innerHeight - 0.5) * 8;

  document.querySelectorAll(".bg").forEach(bg => {
    bg.style.transform = `scale(1.05) translate(${x}px, ${y}px)`;
  });
});