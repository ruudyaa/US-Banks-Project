const slider = document.getElementById('lendingSlider');
if (!slider) throw new Error('Lending slider not found');

const slides = slider.querySelectorAll('.lending__slide');
const dots   = document.querySelectorAll('.lending__dot');

function isMobile() {
  return window.innerWidth <= 767;
}

function getActiveIndex() {
  return [...slides].findIndex(s => s.classList.contains('is-active'));
}

function applyVisibility(activeIndex) {
  slides.forEach((slide, i) => {
    if (isMobile()) {
      slide.style.display = i === activeIndex ? 'block' : 'none';
    } else {
      slide.style.display = '';
    }
    slide.classList.toggle('is-active', i === activeIndex);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('is-active', i === activeIndex);
  });
}

// ── Dot clicks ──
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => applyVisibility(i));
});

// ── Swipe ──
let touchStartX = 0;
let touchStartY = 0;

slider.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

slider.addEventListener('touchend', e => {
  if (!isMobile()) return;

  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dy) > Math.abs(dx)) return;
  if (Math.abs(dx) < 40) return;

  const current = getActiveIndex();
  if (dx < 0 && current < slides.length - 1) {
    applyVisibility(current + 1);
  } else if (dx > 0 && current > 0) {
    applyVisibility(current - 1);
  }
}, { passive: true });

// ── Init ──
applyVisibility(0);

window.addEventListener('resize', () => {
  applyVisibility(getActiveIndex() >= 0 ? getActiveIndex() : 0);
});
