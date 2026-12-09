// Blocos com data-reveal entram com um fade curto quando chegam à tela (estilo pi.dev). Sem
// IntersectionObserver, ou com movimento reduzido, aparecem de uma vez. Sem JS o CSS nem os esconde.
const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const show = (el: Element) => el.classList.add('is-in');

if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
  blocks.forEach(show);
} else {
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      show(entry.target);
      seen.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  blocks.forEach(el => seen.observe(el));
}
