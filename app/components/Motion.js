'use client';

import { useEffect } from 'react';

// Scroll reveals, parallax and pointer effects; the page is fully visible without this script.
// Reveals replay: an element that scrolls fully out of view is reset (.pending) and animates in (.in) again
// on its next entry, rising from below when scrolling down and dropping in from above when scrolling up.
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Stats count up from 0 (easing out over 1.2s) each time they arrive; the server-rendered final value
    // stays in place for anyone without this script.
    const counting = new Map();
    const countUp = (el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1200, 1);
        el.textContent = String(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) counting.set(el, requestAnimationFrame(tick));
        else counting.delete(el);
      };
      counting.set(el, requestAnimationFrame(tick));
    };
    const resetCount = (el) => {
      cancelAnimationFrame(counting.get(el));
      counting.delete(el);
      el.textContent = '0';
    };

    // Elements arriving together cascade in order; one arriving alone has no delay.
    const reveal = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, isIntersecting, intersectionRatio, boundingClientRect } of entries) {
        const number = target.querySelector('[data-count]');
        if (!isIntersecting) {
          target.classList.remove('in');
          target.classList.add('pending');
          if (number) resetCount(number);
        } else if (intersectionRatio >= 0.1 && target.classList.contains('pending')) {
          target.dataset.from = boundingClientRect.top < 0 ? 'above' : 'below';
          target.style.setProperty('--stagger', order++);
          target.classList.replace('pending', 'in');
          if (number) countUp(number);
        }
      }
    }, { threshold: [0, 0.1] });
    // Elements already on screen are left as they are; the observer's first report hides the rest.
    for (const el of document.querySelectorAll('.reveal')) reveal.observe(el);

    // Gentle parallax: photos drift a little slower than the page (CSS reads --py).
    const layers = [...document.querySelectorAll('.frame, .hero-art')];
    let frame = 0;
    const parallax = () => {
      frame = 0;
      for (const el of layers) {
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > window.innerHeight) continue;
        const depth = el.classList.contains('hero-art') ? 40 : 16;
        const offset = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.setProperty('--py', `${(offset * -depth).toFixed(1)}px`);
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(parallax); };
    parallax();
    window.addEventListener('scroll', onScroll, { passive: true });

    // 3D tilt and gold spotlight follow a mouse or pen; touch is skipped so scrolling never tilts cards.
    const surfaces = '.card, .tile, .frame, .teach, .award, .callout';
    const pointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const portrait = event.target.closest?.('.hero-art');
      if (portrait) {
        const box = portrait.getBoundingClientRect();
        portrait.style.setProperty('--hero-rx', `${((event.clientY - box.top) / box.height - 0.5) * -7}deg`);
        portrait.style.setProperty('--hero-ry', `${((event.clientX - box.left) / box.width - 0.5) * 7}deg`);
      }
      const surface = event.target.closest?.(surfaces);
      if (surface) {
        const box = surface.getBoundingClientRect();
        surface.style.setProperty('--tilt-x', `${((event.clientY - box.top) / box.height - 0.5) * -4}deg`);
        surface.style.setProperty('--tilt-y', `${((event.clientX - box.left) / box.width - 0.5) * 5}deg`);
        surface.style.setProperty('--mx', `${event.clientX - box.left}px`);
        surface.style.setProperty('--my', `${event.clientY - box.top}px`);
      }
    };
    // pointerout also fires when moving between a card's own children, so only reset on a real exit.
    const pointerOut = (event) => {
      const portrait = event.target.closest?.('.hero-art');
      if (portrait && !portrait.contains(event.relatedTarget)) {
        portrait.style.setProperty('--hero-rx', '0deg');
        portrait.style.setProperty('--hero-ry', '0deg');
      }
      const surface = event.target.closest?.(surfaces);
      if (surface && !surface.contains(event.relatedTarget)) {
        surface.style.setProperty('--tilt-x', '0deg');
        surface.style.setProperty('--tilt-y', '0deg');
      }
    };
    document.addEventListener('pointermove', pointerMove, { passive: true });
    document.addEventListener('pointerout', pointerOut, { passive: true });

    return () => {
      reveal.disconnect();
      counting.forEach((id) => cancelAnimationFrame(id));
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', pointerMove);
      document.removeEventListener('pointerout', pointerOut);
    };
  }, []);

  return null;
}
