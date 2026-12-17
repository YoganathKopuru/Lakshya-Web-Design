import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HalftoneField } from './halftone-field';
import { SilkLines } from './silk-lines';
import { DeliveryConsole } from './delivery-console';
import { Curtain } from './curtain';
import { AuroraShader } from './aurora-shader';
import { HyderabadTime } from './hyderabad-time';
import { capabilities, inline, positioning } from '@/data/company';
import styles from './home-hero.module.css';

/**
 * Homepage hero: a deep indigo-to-blue sky with a living aurora, a pulsing
 * halftone screen and silk threads at the edges, a centred statement with
 * two calls to action, and a delivery console that tilts flat as the page
 * scrolls (see start-scroll-motion.ts). The backdrop fades into the page
 * colour so the console lands on the first light section.
 */
export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="home-heading" data-hero>
      <div className={styles.aurora} aria-hidden="true">
        <AuroraShader keepClear="[data-hero-content] > :not(h1)" />
      </div>
      <div className={styles.backdrop} aria-hidden="true" data-hero-media>
        <HalftoneField className={styles.dots} />
        <SilkLines className={styles.silk} fade="ends" />
      </div>
      <div className={`wrap ${styles.content}`} data-hero-content>
        <p className={styles.badge}>
          <i aria-hidden="true" />
          Lakshya Software Technologies · Hyderabad
          <HyderabadTime className={styles.time} />
        </p>
        <h1 id="home-heading">
          <span className={styles.corporate}>
            <Curtain delay={0.05}>
              <span className={styles.line}>Technology &amp; Digital</span>{' '}
              <span className={styles.line}>
                <em>Transformation</em>
              </span>
            </Curtain>
          </span>
          <span className={styles.standard}>
            <Curtain delay={0.05}>
              <span className={styles.line}>Software, AI &amp;</span>{' '}
              <span className={styles.line}>
                <em>engineering.</em>
              </span>
            </Curtain>
          </span>
        </h1>
        <p className={styles.description}>
          <span className={styles.standard}>
            For businesses modernizing operations, building connected products
            or expanding their technical teams.
          </span>
          <span className={styles.corporate}>{positioning}</span>
        </p>
        <p className={`${styles.capabilities} ${styles.corporate}`}>
          {inline(capabilities, '|')}
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/contact/">
            Discuss your project <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            className={`${styles.secondary} ${styles.corporate}`}
            href="#profile"
          >
            Explore company profile
          </Link>
          <Link
            className={`${styles.secondary} ${styles.standard}`}
            href="/services/"
          >
            Explore expertise
          </Link>
        </div>
      </div>
      <div className={`wrap ${styles.stage}`}>
        <DeliveryConsole />
      </div>
    </section>
  );
}
