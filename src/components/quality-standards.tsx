import Link from 'next/link';
import { certifications } from '@/data/company';

const codes = Object.fromEntries(certifications);
const standards = [
  [
    codes['9001'],
    'Quality management',
    'A framework for consistent services and customer expectations.',
  ],
  [
    codes['27001'],
    'Information security',
    'A management framework for protecting information and managing risks.',
  ],
  [
    codes['45001'],
    'Health and safety',
    'A framework for safer, healthier workplaces.',
  ],
  [
    codes.tc260,
    'Human resource management',
    'A people-focused framework for workforce and talent practices.',
  ],
];
export function QualityStandards() {
  return (
    <section className="section wrap standards">
      <div className="standards-intro">
        <span className="eyebrow">OUR QUALITY FRAMEWORK</span>
        <h2>
          Quality is a practice.
          <br />
          <span className="muted">Trust is built in.</span>
        </h2>
        <p>
          Four certifications support Lakshya’s commitment to quality, security,
          safety and people.
        </p>
      </div>
      <div className="standards-grid">
        {standards.map(([code, title, description], i) => (
          <article key={code}>
            <span className="standards-number">0{i + 1} / STANDARD</span>
            <h3>{code}</h3>
            <strong>{title}</strong>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="content-note">
        Need certificate details for your vendor assessment?{' '}
        <Link href="/contact/">Ask our team</Link> for scope and validity.
      </p>
    </section>
  );
}
