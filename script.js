// ===== CONFETTI + BUBBLES =====
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth; canvas.height = innerHeight;
const COLORS = ['#FFD700','#FF2E3B','#0FB4BD','#27F543','#593189','#ffe44d','#ff5a63'];
const particles = Array.from({length: 100}, () => ({
  x: Math.random() * canvas.width,
  y: canvas.height + Math.random() * 300,
  r: Math.random() * 5 + 2,
  speed: Math.random() * 2 + 0.5,
  dx: Math.random() * 1.5 - 0.75,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  opacity: Math.random() * 0.5 + 0.15,
  type: Math.random() > 0.5 ? 'bubble' : 'confetti',
  rot: Math.random() * 360,
  rotS: Math.random() * 4 - 2
}));
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = p.opacity;
    if (p.type === 'bubble') {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.8);
    }
    ctx.restore();
    p.y -= p.speed; p.x += p.dx; p.rot += p.rotS;
    if (p.y < -20) { p.y = canvas.height + 20; p.x = Math.random() * canvas.width; }
  });
  requestAnimationFrame(draw);
}
draw();
addEventListener('resize', () => { canvas.width = innerWidth; canvas.height = innerHeight; });

// ===== AGE GATE =====
document.getElementById('ageYes').addEventListener('click', () => {
  const g = document.getElementById('ageGate');
  g.classList.add('hidden');
  setTimeout(() => g.style.display = 'none', 500);
});
document.getElementById('ageNo').addEventListener('click', () => {
  location.href = 'https://www.google.com';
});

// ===== NAVBAR =====
addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 50);
  document.getElementById('backToTop').classList.toggle('visible', scrollY > 400);
});
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

// ===== SCROLL REVEAL =====
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.lata-card,.carn-card,.pepino-fact,.combo-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = `opacity .5s ease ${i * 0.08}s, transform .5s ease ${i * 0.08}s`;
  revObs.observe(el);
});

// ===== 3D HOVER ON LATA CARDS =====
document.querySelectorAll('.lata-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-10px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    card.style.transition = 'none';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = '.4s';
  });
});

// ===== COMBO BUTTONS =====
document.querySelectorAll('.combo-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = '¡Agregado! 🎊';
    btn.style.background = 'linear-gradient(135deg, #27F543, #0FB4BD)';
    setTimeout(() => {
      btn.textContent = '¡Lo Quiero!';
      btn.style.background = '';
    }, 2000);
  });
});

// ===== NEWSLETTER =====
document.getElementById('newsletter-btn').addEventListener('click', () => {
  const input = document.getElementById('newsletter-email');
  if (input.value && input.value.includes('@')) {
    input.value = '¡Suscrito! 🍺🎭';
    input.disabled = true;
    setTimeout(() => { input.value = ''; input.disabled = false; }, 3000);
  }
});

// ===== HERO STATIC IMAGE TRANSITION =====
const heroMainImg = document.getElementById('heroMainImg');
if (heroMainImg) {
  heroMainImg.style.transition = 'transform 0.5s ease';
  heroMainImg.addEventListener('mouseenter', () => {
    heroMainImg.style.transform = 'scale(1.05) rotate(1deg)';
  });
  heroMainImg.addEventListener('mouseleave', () => {
    heroMainImg.style.transform = '';
  });
}
