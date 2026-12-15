/* DEMO: wklej tutaj pełny adres strony koszyka z Naffy, Easycart lub innej platformy. */
const CHECKOUT_URL = '';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Otwórz menu' : 'Zamknij menu');
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Otwórz menu');
  }));
}

const checkoutNote = document.querySelector('.checkout-note');
document.querySelectorAll('[data-checkout]').forEach(button => button.addEventListener('click', event => {
  if (CHECKOUT_URL.trim()) {
    event.preventDefault();
    window.location.assign(CHECKOUT_URL.trim());
    return;
  }
  event.preventDefault();
  if (checkoutNote) {
    checkoutNote.textContent = 'Sprzedaż demonstracyjna: właściciel strony musi wkleić link do bezpiecznego koszyka w pliku script.js. Zakup nie jest tutaj przetwarzany.';
    checkoutNote.classList.add('notice');
  }
}));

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
