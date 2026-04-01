// Intersection Observer for Scroll Reveal
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Once visible, stop observing
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

// Subtle Parallax Effect for the Bottle Placeholder
window.addEventListener('scroll', () => {
  const bottle = document.querySelector('.glass-bottle-placeholder');
  const scrollValue = window.scrollY;
  if (bottle) {
    bottle.style.transform = `translateY(${scrollValue * 0.05}px) rotate(${scrollValue * 0.005}deg)`;
  }
});

// Smooth Scroll for CTA buttons
document.querySelectorAll('.cta-button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Console Log for Premium Feel (Developer easter egg)
console.log('%c LUMINAETHER ', 'color: #d4af37; font-size: 20px; font-weight: bold; background: #0f172a; padding: 10px;');
console.log('Experience the light from within.');
