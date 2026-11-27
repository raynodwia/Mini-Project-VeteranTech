// Only ONE film video plays at a time: the section most visible in the viewport.
const sections = [...document.querySelectorAll('.film')];
const videos = sections.map(s => s.querySelector('.bg-video'));
let muted = true;
let current = -1;
let navigating = false; // true while a navbar click is smooth-scrolling

function visibleHeight(el) {
  const r = el.getBoundingClientRect();
  return Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
}

function update() {
  if (navigating) return; // don't start videos we are only passing by
  let best = -1, bestH = 0;
  sections.forEach((s, i) => {
    const h = visibleHeight(s);
    if (h > bestH) { bestH = h; best = i; }
  });
  // Require a decent part of the section to be visible, otherwise play nothing (e.g. hero/about)
  if (bestH < window.innerHeight * 0.35) best = -1;
  if (best === current) return;
  current = best;
  videos.forEach((v, i) => {
    if (i === current) {
      v.muted = muted;
      v.play().catch(() => {});
    } else {
      v.pause();
      v.muted = true; // safety: a paused or inactive video can never make sound
    }
  });
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}
window.addEventListener('scroll', onScroll, { passive: true });

// Smooth scroll ONLY when a navbar / in-page link is clicked
let idleTimer;
function finishNav() { navigating = false; update(); }
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    navigating = true;
    videos.forEach(v => { v.pause(); v.muted = true; }); // silence everything while travelling
    current = -1;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', a.getAttribute('href'));
  });
});
// Detect when the smooth scroll has finished, then start only the destination video
window.addEventListener('scroll', () => {
  if (!navigating) return;
  clearTimeout(idleTimer);
  idleTimer = setTimeout(finishNav, 120);
}, { passive: true });
window.addEventListener('scrollend', () => { if (navigating) finishNav(); });
window.addEventListener('resize', onScroll);
window.addEventListener('load', update);
update();

// Sound toggle (browsers only allow sound after a click). Only affects the active video.
const soundBtn = document.getElementById('soundBtn');
soundBtn.addEventListener('click', () => {
  muted = !muted;
  if (current >= 0) videos[current].muted = muted;
  soundBtn.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
  soundBtn.setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
});
