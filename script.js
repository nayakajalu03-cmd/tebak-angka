// ============== GAME TEBAK ANGKA ==============
let angkaBenar = Math.floor(Math.random() * 10) + 1;
const btnTebak = document.getElementById("btnTebak");
const hasil = document.getElementById("hasil");

const popup = document.getElementById("popup");
const btnClose = document.getElementById("btnClose");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = 350;
canvas.height = 180;

let particles = [];
let animationId = null;

// ============== POPUP FUNGSI ==============
function showPopup() {
  popup.classList.remove("hidden");
  createFirework();
  animate();
}

btnClose.addEventListener("click", () => {
  popup.classList.add("hidden");
  cancelAnimationFrame(animationId);
  particles = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  angkaBenar = Math.floor(Math.random() * 10) + 1; // reset angka baru
  hasil.innerHTML = "🎮 Coba lagi!";
});

// ============== LOGIKA TEBAK ==============
btnTebak.addEventListener("click", function () {
  const tebakan = document.getElementById("tebakan").value;

  if (tebakan === "") {
    hasil.innerHTML = "⚠️ Masukkan angka dulu!";
    return;
  }

  if (tebakan == angkaBenar) {
    hasil.innerHTML = "🎉 Tebakan kamu BENAR!";
    showPopup();
  } else if (tebakan < angkaBenar) {
    hasil.innerHTML = "🔽 Terlalu kecil!";
  } else {
    hasil.innerHTML = "🔼 Terlalu besar!";
  }
});

// ============== FIREWORKS ANIMATION ==============
function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework() {
  const x = random(50, canvas.width - 50);
  const y = random(50, canvas.height / 2);
  for (let i = 0; i < 60; i++) {
    particles.push({
      x,
      y,
      color: `hsl(${random(0, 360)}, 100%, 60%)`,
      radius: random(2, 3),
      speedX: random(-4, 4),
      speedY: random(-4, 4),
      alpha: 1,
    });
  }
}

function drawFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.speedX;
    p.y += p.speedY;
    p.alpha -= 0.02;
    if (p.alpha <= 0) particles.splice(i, 1);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Tambah efek terus
  if (particles.length < 50) createFirework();
}

function animate() {
  drawFireworks();
  animationId = requestAnimationFrame(animate);
}
