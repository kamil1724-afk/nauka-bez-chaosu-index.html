const CHECKOUT_URL = 'https://www.naffy.io/kamil-ohx5g/nauka-bez-chaosu-3th';
document.querySelectorAll('[data-checkout]').forEach(link => {
  link.href = CHECKOUT_URL;
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add('is-visible'));

document.querySelector('#year').textContent = new Date().getFullYear();
