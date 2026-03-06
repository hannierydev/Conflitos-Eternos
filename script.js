/* ════════════════════════════════════════════════
   CONFLITOS ETERNOS — script.js
   VoidPixel Studios © 2026
════════════════════════════════════════════════ */

/* ════════════════════ LOADER ════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2400);
});

/* ════════════════════ CUSTOM CURSOR ════════════════════ */
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
});

(function animRing() {
  rx += (mx - rx - 16) * .12;
  ry += (my - ry - 16) * .12;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .card, .fab').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width   = '50px';
    ring.style.height  = '50px';
    ring.style.opacity = '.9';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width   = '32px';
    ring.style.height  = '32px';
    ring.style.opacity = '.6';
  });
});

/* ════════════════════ PARTICLES ════════════════════ */
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x    = Math.random() * W;
    this.y    = H + 20;
    this.vy   = -(Math.random() * 0.6 + 0.2);
    this.vx   = (Math.random() - .5) * 0.3;
    this.size = Math.random() * 2 + .5;
    this.life = Math.random() * .5 + .1;
    this.col  = Math.random() < .7
      ? `rgba(200,0,26,${this.life})`
      : `rgba(201,168,76,${this.life * 0.7})`;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= .0005;
    if (this.y < -20 || this.life <= 0) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.col;
    ctx.fill();
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

(function animP() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animP);
})();

/* ════════════════════ SCROLL REVEAL ════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('active');
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ════════════════════ MODAL ════════════════════ */
function openModal(title, text) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalText').innerText  = text;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

// Fechar modal clicando fora
document.getElementById('modal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal')) closeModal();
});

// Fechar modal com ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ════════════════════ MUSIC ════════════════════ */
let playing = false;
const music    = document.getElementById('music');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', () => {
  if (playing) {
    music.pause();
    musicBtn.textContent = '🎵 Música';
  } else {
    music.play();
    musicBtn.textContent = '⏸ Pausar';
  }
  playing = !playing;
});

/* ════════════════════ TO TOP BUTTON ════════════════════ */
const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
  // Mostrar/esconder botão de topo
  topBtn.style.display = window.scrollY > 500 ? 'block' : 'none';

  // Atualizar fundo da nav ao rolar
  const nav = document.getElementById('mainNav');
  nav.style.background = window.scrollY > 60
    ? 'rgba(0,0,0,.97)'
    : 'linear-gradient(180deg, rgba(0,0,0,.96) 0%, transparent 100%)';
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ════════════════════ ACTIVE NAV LINK ════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: .35 });

sections.forEach(s => navObserver.observe(s));
