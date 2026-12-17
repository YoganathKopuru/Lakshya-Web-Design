'use client';

import { useEffect, useRef } from 'react';

const LETTERS = Array.from('lakshya');

/** How far the pointer lifts letters, and how far its widest light shines,
    as fractions of the letters' font size (the light: see globals.css). */
const REACH = 0.95;
const SHINE = 1.05;

/**
 * The footer's large signature, answering the pointer the way the page
 * heroes do: a light glides after the cursor inside the letters, a cooler
 * one trails behind it, and the letters nearest the cursor rise a little.
 * Colours come from each theme (globals.css, theme-*.css).
 *
 * Mouse only, and off for reduced motion. It paints only while something
 * is still moving, and only the letters a light touches, so a resting
 * footer costs nothing and a moving one stays light. The scroll rise
 * (start-scroll-motion.ts) owns the outer span's transform; this only sets
 * custom properties on the letters inside it.
 */
export function FooterWordmark() {
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = word.current;
    const footer = element?.closest('footer');
    if (!element || !footer) return;

    const letters = Array.from(element.children) as HTMLElement[];
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: 0, y: 0 };
    const lead = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let glow = 0;
    let target = 0;
    let frame = 0;
    let last = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      glow = target = 0;
      delete element.dataset.lit;
      letters.forEach((letter) => letter.removeAttribute('style'));
    };

    const tick = (time: number) => {
      // Follow at the same pace whatever the screen's refresh rate.
      const step = last ? Math.min(time - last, 50) / 1000 : 1 / 60;
      last = time;
      const ease = (rate: number) => 1 - Math.exp(-rate * step);
      const box = element.getBoundingClientRect();
      const x = mouse.x - box.left;
      const y = mouse.y - box.top;
      lead.x += (x - lead.x) * ease(9);
      lead.y += (y - lead.y) * ease(9);
      trail.x += (x - trail.x) * ease(3.6);
      trail.y += (y - trail.y) * ease(3.6);
      glow += (target - glow) * ease(target ? 6 : 4);

      // The light is out: stop, wherever the cursor went.
      if (!target && glow < 0.004) {
        clear();
        return;
      }
      const settled =
        target - glow < 0.004 && Math.hypot(x - trail.x, y - trail.y) < 0.5;

      const size = parseFloat(getComputedStyle(element).fontSize);
      const reach = size * REACH;
      const shine = size * SHINE * glow;
      const spots = letters.map((letter) => ({
        left: letter.offsetLeft,
        top: letter.offsetTop,
        right: letter.offsetLeft + letter.offsetWidth,
        middle: letter.offsetLeft + letter.offsetWidth / 2,
        centre: letter.offsetTop + letter.offsetHeight / 2,
      }));
      letters.forEach((letter, index) => {
        const { left, top, right, middle, centre } = spots[index];
        const away = (point: number) => Math.max(left - point, point - right);
        if (away(lead.x) > Math.max(reach, shine) && away(trail.x) > shine) {
          if (letter.style.length) letter.removeAttribute('style');
          return;
        }
        const near = Math.max(
          0,
          1 - Math.hypot(lead.x - middle, (lead.y - centre) * 0.8) / reach,
        );
        const lift = near * near * (3 - 2 * near) * glow;
        const set = (name: string, value: string) =>
          letter.style.setProperty(name, value);
        set('--lead-x', `${(lead.x - left).toFixed(1)}px`);
        set('--lead-y', `${(lead.y - top).toFixed(1)}px`);
        set('--trail-x', `${(trail.x - left).toFixed(1)}px`);
        set('--trail-y', `${(trail.y - top).toFixed(1)}px`);
        set('--glow', glow.toFixed(3));
        set('--lift', lift.toFixed(3));
      });
      frame = target && settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || still.matches) return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (element.dataset.lit === undefined) {
        // Arrive where the cursor is rather than sweeping in from a corner.
        const box = element.getBoundingClientRect();
        lead.x = trail.x = mouse.x - box.left;
        lead.y = trail.y = mouse.y - box.top;
        element.dataset.lit = '';
      }
      target = 1;
      wake();
    };
    const leave = () => {
      target = 0;
      if (element.dataset.lit !== undefined) wake();
    };

    footer.addEventListener('pointermove', move, { passive: true });
    footer.addEventListener('pointerleave', leave);
    still.addEventListener('change', clear);
    return () => {
      footer.removeEventListener('pointermove', move);
      footer.removeEventListener('pointerleave', leave);
      still.removeEventListener('change', clear);
      clear();
    };
  }, []);

  return (
    <div className="footer-mega" aria-hidden="true">
      <span ref={word} className="footer-mega-word" data-footer-mega>
        {LETTERS.map((letter, index) => (
          <span key={index} className="footer-mega-letter">
            {letter}
          </span>
        ))}
      </span>
    </div>
  );
}
