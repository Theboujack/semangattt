const messages = [
  "Kamu hebat banget loh! 💪",
  "masa iyaaa beso ujian, karena ngirim materi telat jadi nggak modd😏",
  "ayooooo, semanggat dongss biar beso nilainya bagus",
  "Kalau capek, istirahat dulu yaa, bobo nggak di paksa!!",
  "awasss aja kalo dipaksa😤"
];

let i = 0;
const msgEl = document.getElementById("message");

function showMessage() {
  if (i < messages.length) {
    msgEl.textContent = messages[i];
    i++;
    setTimeout(showMessage, 3000);
  }
}
showMessage();

// Partikel love
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function Heart(x, y) {
  this.x = x;
  this.y = y;
  this.size = Math.random() * 10 + 10;
  this.speedY = Math.random() * -1 - 0.5;
  this.opacity = 1;
  
  this.draw = function() {
    ctx.globalAlpha = this.opacity;
    ctx.font = `${this.size}px Arial`;
    ctx.fillStyle = "#ff4d88";
    ctx.fillText("❤", this.x, this.y);
  };
  
  this.update = function() {
    this.y += this.speedY;
    this.opacity -= 0.005;
  };
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  hearts.push(new Heart(Math.random() * canvas.width, canvas.height));
  hearts.forEach((h, index) => {
    h.update();
    h.draw();
    if (h.opacity <= 0) hearts.splice(index, 1);
  });
  
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});