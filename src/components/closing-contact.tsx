import Link from 'next/link';
import { ArrowUpRight, Code2, Layers3, Mail } from 'lucide-react';
import { SilkLines } from './silk-lines';
import styles from './closing-contact.module.css';

const startingPoints = [
  { label: 'Explore careers', href: '/careers/', icon: Code2 },
  {
    label: 'Discuss a partnership',
    href: '/contact/?service=other',
    icon: Layers3,
  },
];

export function ClosingContact() {
  return (
    <section
      className={`wrap halftone ${styles.band}`}
      id="start-a-conversation"
      data-reveal
    >
      <div className={styles.silk} aria-hidden="true">
        <SilkLines sides={['right']} fade="left" />
      </div>
      <div className={styles.ambient} aria-hidden="true">
        <svg viewBox="0 0 900 420" fill="none">
          <path d="M150 410C230 410 270 80 580 80S820 250 950-20" />
          <path d="M190 450C290 400 340 115 615 115S830 280 970 30" />
          <path d="M210 490C330 430 395 150 650 150S850 310 990 80" />
          <circle cx="580" cy="80" r="4" />
          <circle cx="650" cy="150" r="3" />
        </svg>
      </div>
      <div className={styles.top}>
        <div className={styles.copy} data-reveal-part>
          <span className={styles.eyebrow}>YOUR NEXT CHAPTER</span>
          <h2>
            Have a challenge?
            <br />
            Let’s build what’s next.
          </h2>
          <p>
            An idea to explore. A system to improve.
            <br />A conversation is a good place to start.
          </p>
        </div>
        <div className={styles.action} data-reveal-part>
          <Link className={styles.primary} href="/contact/">
            <span>Start a conversation</span>
            <span className={styles.arrow}>
              <ArrowUpRight size={25} />
            </span>
          </Link>
          <a
            href="mailto:contact@lakshya-soft.com"
            className={`${styles.email} closing-email`}
          >
            <Mail size={13} />
            contact@lakshya-soft.com
          </a>
        </div>
      </div>
      <div className={styles.paths} data-reveal-part>
        <span>What are you exploring?</span>
        <div>
          {startingPoints.map(({ label, href, icon: Icon }) => (
            <Link href={href} key={label}>
              <Icon size={15} strokeWidth={1.5} />
              {label}
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
