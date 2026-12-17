import Link from 'next/link';
import { topClients } from '@/data/company';
import styles from './client-showcase.module.css';

export function ClientShowcase() {
  return (
    <section className={styles.section} aria-labelledby="client-heading">
      <div className="wrap">
        <div className={styles.heading} data-reveal>
          <span className={styles.kicker}>Top clients</span>
          <h2 id="client-heading">Connections that move ideas forward.</h2>
          <p>Enterprises and public institutions among our top clients.</p>
        </div>
        <div
          className={styles.viewport}
          aria-label="Client showcase"
          role="region"
          tabIndex={0}
        >
          <div className={styles.track}>
            {[false, true].map((duplicate) => (
              <ul
                className={styles.group}
                aria-hidden={duplicate || undefined}
                key={String(duplicate)}
                role="list"
              >
                {topClients.map(([file, name]) => (
                  <li className={styles.item} key={name}>
                    <img
                      src={`/images/profile/${file}.webp`}
                      alt={duplicate ? '' : name}
                      width={480}
                      height={264}
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className={styles.followup}>
          <Link href="/work/#clients">Read what our clients say ↗</Link>
          <Link href="/services/quality-managed-services/">
            Explore our quality framework ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
