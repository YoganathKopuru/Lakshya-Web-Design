'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './hero-film.module.css';

/**
 * The film that follows the hero. The footage is hidden between the words
 * of "Technology, with purpose.": scrolling parts the words around a capsule
 * of film, opens the capsule into a near-full-screen frame as the two halves
 * meet again over the footage, then closes it all back into the line before
 * the page moves on. The scene is tied to scroll position
 * (start-scroll-motion.ts drives --reveal and --grow), so scrolling back up
 * plays it the same way: from either side, the line comes first.
 *
 * The film is "Instruments" (design/match-cut-film/): twenty-two
 * public-domain and CC0 images from The Met, the Smithsonian, the Library of
 * Congress, NASA and Wikimedia Commons, fast match cuts on one circle, from a
 * 1462 astrolabe through engines, reactors, DNA, neurons, the Sun and a
 * black hole to Hyderabad's ring road seen from orbit. The narrow opening
 * holds on the astrolabe; the film starts as the frame widens, plays while
 * any of it shows, and starts from the astrolabe again each time it has been
 * fully hidden. Tall screens get the separately framed 9:16 version. Reduced
 * motion shows the open frame with the opening still.
 */
const WIDE = '/instruments';
const TALL = '/instruments-portrait';
const TALL_QUERY = '(max-aspect-ratio: 1/1)';

export function HeroFilm() {
  const [allowMotion, setAllowMotion] = useState(false);
  const [cut, setCut] = useState(WIDE);
  const film = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAllowMotion(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const tall = window.matchMedia(TALL_QUERY);
    const update = () => setCut(tall.matches ? TALL : WIDE);
    update();
    tall.addEventListener('change', update);
    return () => tall.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const section = film.current;
    const media = video.current;
    if (!allowMotion || !section || !media) return;

    // The scroll scene marks the section data-showing while any of the film
    // is open between the words, and data-opening once the frame widens.
    let started = false;
    const sync = () => {
      const showing = section.hasAttribute('data-showing');
      if (section.hasAttribute('data-opening')) started = true;
      if (!showing) started = false;
      if (showing && started && !document.hidden) {
        void media.play().catch(() => {
          // A blocked autoplay keeps the poster available.
        });
      } else {
        media.pause();
        // Fully hidden: the next opening starts on the astrolabe again.
        if (!showing && media.currentTime > 0) media.currentTime = 0;
      }
    };
    // Fetch the footage as the section approaches, so the capsule opens on
    // moving film rather than its poster.
    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        media.preload = 'auto';
        approach.disconnect();
      },
      { rootMargin: '100% 0px' },
    );
    approach.observe(section);
    const showing = new MutationObserver(sync);
    showing.observe(section, {
      attributes: true,
      attributeFilter: ['data-showing', 'data-opening'],
    });
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      approach.disconnect();
      showing.disconnect();
      document.removeEventListener('visibilitychange', sync);
      media.pause();
    };
    // A change of cut (a rotated screen) swaps the source: sync again.
  }, [allowMotion, cut]);

  return (
    <section
      ref={film}
      className={styles.film}
      aria-labelledby="film-heading"
      data-film
    >
      <div className={styles.stage}>
        <div className={styles.aperture} aria-hidden="true">
          {allowMotion ? (
            <video
              key={cut}
              ref={video}
              className={styles.media}
              src={`${cut}.mp4`}
              poster={`${cut}.webp`}
              preload="none"
              muted
              loop
              playsInline
            />
          ) : (
            <picture>
              <source media={TALL_QUERY} srcSet={`${TALL}.webp`} />
              <img
                className={styles.media}
                src={`${WIDE}.webp`}
                alt=""
                width={1920}
                height={1080}
                loading="lazy"
              />
            </picture>
          )}
          <span className={styles.shade} />
          <span className={styles.credit}>
            Public domain &amp; CC0: The Met · Smithsonian · Library of Congress
            · NASA · Wikimedia Commons
          </span>
        </div>
        <h2 id="film-heading" className={styles.line} data-curtain-skip>
          <span className={styles.before}>Technology,</span>{' '}
          <span className={styles.after}>with purpose.</span>
        </h2>
        <p className={styles.caption}>
          People have always built instruments to understand their world. We
          still do.
        </p>
      </div>
    </section>
  );
}
