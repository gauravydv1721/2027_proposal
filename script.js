// Change the captions and wishes here
const captions = ["Cake wali hasi","Pehla bite tumhara","Tumhare liye ghutno par","Haan bolo na","Sirf hum dono","Sabse pyaari jhappi","Saath saath","Partner in everything","Meri favourite smile","Hamesha aise hi"];
const wishes = ["Tumhari hasi kabhi kam na ho 😊","Tumhara har sapna poora ho ✨","Sehat aur sukoon hamesha saath rahe 🌸","Aur hamara saath aur gehra ho ❤️"];

const $ = id => document.getElementById(id);
const pages = [...document.querySelectorAll("section")];
let page = 0;
function show(n) {
  pages[page].classList.remove("on");
  page = n;
  pages[n].classList.add("on");
  window.scrollTo(0, 0);
  if (n === 1) countdown();
  if (n === 2) fireworks(7);
}
document.querySelectorAll("[data-next]").forEach(b => b.onclick = () => show(page + 1));

function countdown() {
  let t = 10;
  $("num").textContent = t;
  const timer = setInterval(() => {
    $("num").textContent = --t;
    if (t === 0) { clearInterval(timer); show(2); }
  }, 1000);
}

let i = 0;
function photo() {
  $("photo").src = `photos/${i + 1}.jpg`;
  $("cap").textContent = captions[i];
  $("pos").textContent = `${i + 1} of ${captions.length}`;
}
$("more").onclick = $("card").onclick = () => { i = (i + 1) % captions.length; photo(); };
photo();

const colors = ["#ff7aa8", "#ffd580", "#8ee3ff", "#b79cff"];
wishes.forEach((w, n) => {
  const b = document.createElement("button");
  b.style.background = colors[n];
  b.style.animationDelay = n * .4 + "s";
  b.setAttribute("aria-label", "Balloon " + (n + 1));
  b.onclick = () => { $("wish").textContent = w; b.disabled = true; fireworks(1); };
  $("balloons").append(b);
});

$("gift").onclick = () => { $("gift").hidden = true; $("letter").hidden = false; fireworks(4); };
$("again").onclick = () => location.reload();

const c = $("sky"), x = c.getContext("2d");
let bits = [];
function size() { c.width = innerWidth; c.height = innerHeight; }
addEventListener("resize", size); size();
function fireworks(count) {
  for (let k = 0; k < count; k++) setTimeout(() => {
    const px = Math.random() * c.width, py = Math.random() * c.height * .6;
    const color = colors[k % 4];
    for (let j = 0; j < 70; j++) {
      const a = Math.random() * 6.28, s = Math.random() * 5 + 1;
      bits.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 80, color });
    }
  }, k * 450);
}
(function draw() {
  x.clearRect(0, 0, c.width, c.height);
  bits = bits.filter(p => p.life-- > 0);
  for (const p of bits) {
    p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .98;
    x.globalAlpha = p.life / 80;
    x.fillStyle = p.color;
    x.fillRect(p.x, p.y, 3, 3);
  }
  requestAnimationFrame(draw);
})();
