// ============ Tema (oscuro / claro) ============
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(theme){
  root.setAttribute('data-theme', theme);
  themeBtn.textContent = theme === 'dark' ? 'Modo día' : 'Modo noche';
  localStorage.setItem('magali-theme', theme);
}

const savedTheme = localStorage.getItem('magali-theme') || 'dark';
applyTheme(savedTheme);

themeBtn.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') || 'dark';
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ============ Hilo de progreso ============
const fill = document.getElementById('thread-fill');
function updateThread(){
  const scrolled = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const pct = height > 0 ? (scrolled / height) * 100 : 0;
  fill.style.height = pct + '%';
}
window.addEventListener('scroll', updateThread, { passive: true });
updateThread();

// ============ Revelado al hacer scroll ============
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============ Texto oculto ============
document.getElementById('hidden-toggle').addEventListener('click', () => {
  document.getElementById('hidden-text').classList.toggle('open');
});

// ============ Carrusel de galería ============
const track = document.getElementById('carousel-track');
const slides = Array.from(track.children);
const dotsWrap = document.getElementById('carousel-dots');
const prevBtn = document.getElementById('carousel-prev');
const nextBtn = document.getElementById('carousel-next');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Ir a foto ' + (i + 1));
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = Array.from(dotsWrap.children);

function goTo(index){
  current = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === current));
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

// swipe táctil
let startX = 0;
track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 40) diff < 0 ? goTo(current + 1) : goTo(current - 1);
}, { passive: true });
