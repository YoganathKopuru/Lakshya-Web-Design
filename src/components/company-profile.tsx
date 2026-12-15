import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { strengths } from '@/data/strengths';
import { caseStudies } from '@/data/case-studies';
import styles from './company-profile.module.css';

const overview =
  'Lakshya is a global technology, consulting and workforce solutions partner enabling organizations to build scalable digital, data and AI capabilities.';

const offices = [
  [
    'India (HQ)',
    'Hyderabad, India',
    '3rd Floor, Plot No.14, Rohini Layout Road, Madhapur, Hyderabad, Telangana 500081',
  ],
  [
    'UAE',
    'Dubai Silicon Oasis, UAE',
    'Dubai Silicon Oasis, DDP, Building A1, Dubai',
  ],
  [
    'UK',
    'Uxbridge, England, UK',
    'Office 317 Boundary House, Cricket Field Road, Uxbridge, England, UB8 1QG',
  ],
  [
    'USA',
    'Livonia, Michigan, USA',
    '39111 Six Mile Rd, Ste 165, Livonia, MI 48152',
  ],
  [
    'Singapore',
    'Vision Exchange, Singapore',
    '2 Venture Drive, #19-21, Vision Exchange, Singapore 608526',
  ],
];

function Stats() {
  return (
    <dl className={styles.stats}>
      {[
        ['5', 'Countries'],
        ['350+', 'Professionals'],
        ['4', 'ISO certifications'],
      ].map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProfileIndex() {
  return (
    <section className={`wrap ${styles.section}`} id="profile">
      <div className={styles.split}>
        <div>
          <span className="eyebrow">COMPANY PROFILE</span>
          <h2>Technology &amp; Digital Transformation</h2>
          <p className={styles.intro}>{overview}</p>
          <Stats />
        </div>
        <nav aria-label="Company profile" className={styles.directory}>
          {[
            ['Company overview', '/company/#overview'],
            ['Technology & workforce portfolio', '/services/#portfolio'],
            ['Healthcare technology', '/industries/#healthcare-technology'],
            ['Data, AI & analytics talent', '/services/ai-data/#talent'],
            ['Workforce & engagement models', '/why-lakshya/#workforce'],
            ['Case studies & clients', '/work/#case-studies'],
            ['Global offices', '/contact/#offices'],
          ].map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
              <ArrowUpRight size={18} aria-hidden />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

function Marks({ title, items }: { title: string; items: string[][] }) {
  return (
    <div className={styles.marks}>
      <h3>{title}</h3>
      <div>
        {items.map(([file, label]) => (
          <div key={file}>
            <img
              loading="lazy"
              src={`/images/profile/${file}.webp`}
              alt={label}
              width={176}
              height={80}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompanyOverview() {
  return (
    <section className={`wrap ${styles.section}`} id="overview">
      <span className="eyebrow">GLOBAL LOCATIONS</span>
      <h2>Company overview</h2>
      <div className={styles.split}>
        <div>
          <p className={styles.intro}>{overview}</p>
          <Stats />
        </div>
        <div className={styles.locationList}>
          {offices.map(([country, location]) => (
            <Link key={country} href="/contact/#offices">
              {location}
              {country === 'India (HQ)' ? ' (HQ)' : ''}{' '}
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          ))}
        </div>
      </div>
      <h3>Our core technology strengths</h3>
      <p className={styles.intro}>
        AI &amp; ML · Data Engineering · Analytics · Digital Engineering · Cloud
        · Automation · Cybersecurity · Technology Workforce
      </p>
      <Marks
        title="Partners"
        items={[
          ['london', 'London & Partners'],
          ['microsoft-cloud', 'Microsoft Cloud Solution Provider'],
          ['techuk', 'techUK'],
        ]}
      />
      <Marks
        title="Memberships"
        items={[
          ['nasscom', 'NASSCOM member'],
          ['chamber', 'London Chamber of Commerce and Industry'],
          ['duns', 'Dun & Bradstreet D-U-N-S Registered'],
        ]}
      />
      <Marks
        title="Certifications"
        items={[
          ['27001', 'ISO 27001:2022'],
          ['9001', 'ISO 9001:2015'],
          ['45001', 'ISO 45001:2018'],
          ['tc260', 'ISO/TC-260'],
        ]}
      />
    </section>
  );
}

const portfolio = [
  [
    30,
    'Data, AI & Analytics',
    'Data Engineering · AI/ML · Generative AI · NLP · Predictive Analytics · BI & Reporting',
    '#0b57c9',
  ],
  [
    20,
    'Digital Engineering',
    'Application Development · Application Modernization · API Development · QA & Testing · Application Support',
    '#00a99d',
  ],
  [
    20,
    'Cloud, DevOps & Security',
    'Cloud Engineering · DevOps · Automation · Cybersecurity · DevSecOps',
    '#18a957',
  ],
  [
    10,
    'Capability Engineering',
    'CoE Setup · Skill Development · Competency Development · Technology Capability Building',
    '#6d5bd0',
  ],
  [
    20,
    'Technology Workforce Solutions',
    'Resource Augmentation · Contract Staffing · Permanent Hiring · Dedicated Teams',
    '#94a3b8',
  ],
] as const;

export function CapabilityPortfolio() {
  let start = 0;
  const segments = portfolio.map(([value, , , color]) => {
    const end = start + value;
    const segment = `${color} ${start}% ${end}%`;
    start = end;
    return segment;
  });
  return (
    <section className={`wrap ${styles.section}`} id="portfolio">
      <span className="eyebrow">DELIVERY FOCUS</span>
      <h2>Technology &amp; workforce capability portfolio</h2>
      <p className={styles.intro}>
        Weighted toward AI/ML, data engineering and digital delivery. Talent is
        one part of a broader technology partnership.
      </p>
      <div className={styles.portfolio}>
        <div
          aria-hidden
          className={styles.ring}
          style={{ backgroundImage: `conic-gradient(${segments.join(',')})` }}
        >
          <span>Capability mix</span>
        </div>
        <dl>
          {portfolio.map(([value, title, text, color]) => (
            <div key={title}>
              <dt>
                <span style={{ borderColor: color }}>{value}%</span>
                {title}
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Disciplines({ items }: { items: string[][] }) {
  return (
    <div className={styles.disciplines}>
      {items.map(([title, ...lines]) => (
        <article key={title}>
          <h3>{title}</h3>
          <ul>
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function IndustryProfile() {
  return (
    <section className={`wrap ${styles.section}`} id="sectors">
      <span className="eyebrow">CROSS-DOMAIN EXPERTISE</span>
      <h2>Our focus sectors</h2>
      <p className={styles.intro}>
        From engineering and IT to specialized industrial verticals.
      </p>
      <dl className={styles.rows}>
        {[
          [
            'Semiconductor',
            'Chip design, embedded systems, VLSI & fabrication talent',
          ],
          [
            'Healthcare',
            'Healthcare technology, data & analytics, AI/ML, digital health & specialized talent',
          ],
          ['Oil & Gas', 'Upstream, downstream, drilling & subsurface'],
          ['BFSI', 'Banking, financial services & insurance talent & tech'],
          [
            'e-Governance',
            'Digital platforms, smart governance & public sector technology solutions',
          ],
        ].map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p>
        Also serving Automotive, Railways, Healthcare and Engineering clients
        globally.
      </p>
      <div id="healthcare-technology" className={styles.subsection}>
        <span className="eyebrow">HEALTHCARE</span>
        <h2>Healthcare technology capability alignment</h2>
        <p className={styles.intro}>
          Powering Data, AI, Digital Engineering &amp; Technology Talent for
          Next-Generation Healthcare
        </p>
        <p>
          AI/ML · Data Engineering · Analytics · Cloud · Automation · Digital
          Engineering · Technology Workforce
        </p>
        <Disciplines
          items={[
            [
              'Healthcare Data',
              'Data Engineering',
              'Data Integration',
              'ETL / ELT',
              'Data Warehousing',
              'Data Quality',
              'Data Analytics',
            ],
            [
              'AI & Advanced Analytics',
              'Machine Learning',
              'Generative AI',
              'NLP',
              'Predictive Analytics',
              'Data Science',
              'Intelligent Automation',
            ],
            [
              'Digital Health Technology',
              'Application Development',
              'Application Modernization',
              'Cloud Engineering',
              'API & Microservices',
              'DevOps',
              'QA & Automation',
            ],
            [
              'Healthcare Operations Technology',
              'Workflow Automation',
              'Reporting & BI',
              'Operational Analytics',
              'Process Digitization',
              'Decision Support',
            ],
          ]}
        />
        <p>
          Technology capabilities applicable to healthcare operations and
          digital transformation.
        </p>
      </div>
    </section>
  );
}

function Distribution({
  title,
  entries,
}: {
  title: string;
  entries: [string, number][];
}) {
  const maximum = 40;
  return (
    <div className={styles.distribution}>
      <h3>{title}</h3>
      <dl>
        {entries.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value}
              <span aria-hidden className={styles.track}>
                <span style={{ width: `${(100 * value) / maximum}%` }} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function EngineeringTalent() {
  return (
    <section className={`wrap ${styles.section}`} id="talent">
      <span className="eyebrow">TEAM PROFILE</span>
      <h2>Data, AI &amp; analytics engineering talent</h2>
      <div className={styles.split}>
        <Distribution
          title="Our team competency spread"
          entries={[
            ['Business Analysts', 12],
            ['Data Engineers', 28],
            ['Data Analyst', 15],
            ['AI/ML Engineers', 30],
            ['GenAI Engineers', 15],
          ]}
        />
        <Distribution
          title="Nature of problems solved"
          entries={[
            ['AI/ML (NLP, Deep Learning)', 40],
            ['Data Analysis Trends', 20],
            ['Reporting/Dashboard', 15],
            ['Data Monetization – ELT', 15],
            ['Risk/Financial Models', 10],
          ]}
        />
      </div>
    </section>
  );
}

export function Workforce() {
  return (
    <section className={`wrap ${styles.section}`} id="workforce">
      <span className="eyebrow">WHY LAKSHYA</span>
      <h2>Technology and talent</h2>
      <p className={styles.intro}>
        Combining technology capability with scalable talent delivery to support
        healthcare transformation.
      </p>
      <Disciplines
        items={[
          [
            'Data & Analytics',
            'Data Engineering',
            'Data Analytics',
            'BI & Reporting',
            'Data Pipelines',
            'Predictive Analytics',
          ],
          [
            'AI & Automation',
            'AI/ML',
            'Generative AI',
            'NLP',
            'Deep Learning',
            'Intelligent Automation',
          ],
          [
            'Digital Engineering',
            'Application Development',
            'Cloud',
            'DevOps',
            'API & Integration',
            'QA & Testing',
          ],
          [
            'Technology Talent',
            'Specialized Hiring',
            'Resource Augmentation',
            'Dedicated Teams',
            'Contract Staffing',
            'Flexible Workforce',
          ],
        ]}
      />
      <h2>Lakshya workforce highlights</h2>
      <dl className={styles.rows}>
        {[
          [
            'Structured & Scalable Delivery',
            'Industry best practices ensuring consistency and reliability',
          ],
          [
            'SPOC-Led Engagement Model',
            'Dedicated ownership with seamless coordination and governance',
          ],
          [
            'Data-Driven Talent Strategy',
            'Insight-led hiring aligned to evolving business needs',
          ],
          [
            'Advanced Recruitment Ecosystem',
            'RMS & ATS platforms enabling speed and transparency',
          ],
          [
            'Specialized Sourcing & Screening',
            'Expert recruiters and domain-led evaluation approach',
          ],
          [
            'Client-Centric Approach',
            'Tailored solutions focused on long-term workforce success',
          ],
        ].map(([title, text]) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <details className={styles.details}>
        <summary>
          What sets Lakshya apart
          <Plus aria-hidden />
        </summary>
        <dl className={styles.rows}>
          {strengths.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}

export function ProjectStories() {
  return (
    <section className={`wrap ${styles.section}`} id="case-studies">
      <span className="eyebrow">CASE STUDIES</span>
      <h2>Government, data and AI projects</h2>
      {caseStudies.map((study) => (
        <details key={study.title} className={styles.details}>
          <summary>
            {study.title}
            <Plus aria-hidden />
          </summary>
          <div className={styles.story}>
            {study.sections.map(({ title, points }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      ))}
      <Marks
        title="Top clients"
        items={[
          ['microsoft', 'Microsoft'],
          ['procurement', 'Procurement Partners'],
          ['ap-government', 'Andhra Pradesh State Government'],
          ['reliance', 'Reliance Industries Limited'],
          ['amd', 'AMD'],
          ['atos', 'Atos'],
          ['arx', 'ARX Smart Minds'],
          ['italferr', 'Italferr'],
          ['epragati', 'ePragati'],
        ]}
      />
      <h2>What our clients say</h2>
      <div className={styles.quotes}>
        {[
          [
            "I'm very happy with the services rendered by Lakshya and hope to continue the same in future.",
            'Srinivasa Murthy',
            'Project Director, Financial Product (French Company)',
          ],
          [
            'Good work Team-Lakshya. Congratulations and thanks for your effort. Looking forward to onboarding your team at the earliest.',
            'T. Velan',
            'Project Director, Embedded & VLSI (AMD)',
          ],
          [
            'I really want to congratulate Lakshya team for their remarkable performance.',
            'Srikanth',
            'Director of ePragati (E-Governance Project)',
          ],
        ].map(([quote, name, role]) => (
          <figure key={name}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              <strong>{name}</strong>
              {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function GlobalOffices() {
  return (
    <section className={`wrap ${styles.section}`} id="offices">
      <h2>Global offices</h2>
      <p className={styles.intro}>
        Thank you for your interest in Lakshya. We look forward to working with
        you.
      </p>
      <a href="mailto:partner@lakshya-soft.com" className="text-link">
        partner@lakshya-soft.com <ArrowUpRight size={16} aria-hidden />
      </a>
      <dl className={styles.rows}>
        {offices.map(([country, , address]) => (
          <div key={country}>
            <dt>{country}</dt>
            <dd>{address}</dd>
          </div>
        ))}
      </dl>
      <a className="text-link" href="https://www.lakshya-soft.com/">
        www.lakshya-soft.com <ArrowUpRight size={16} aria-hidden />
      </a>
    </section>
  );
}
