import Link from 'next/link';
import {
  ArrowUpRight,
  Banknote,
  ChartLine,
  ClipboardCheck,
  Cog,
  Cpu,
  Fuel,
  Handshake,
  HeartPulse,
  Landmark,
  MapPin,
  Plus,
  UserRoundCheck,
  Workflow,
} from 'lucide-react';
import {
  capabilities,
  certifications,
  coreStrengths,
  countries,
  emails,
  figures,
  inline,
  offices,
  overview,
  positioning,
  topClients,
} from '@/data/company';
import { strengths } from '@/data/strengths';
import { caseStudies } from '@/data/case-studies';
import { OpenFromHash } from './open-from-hash';
import styles from './company-profile.module.css';

function Stats() {
  return (
    <dl className={styles.stats}>
      {[
        [figures.countries, 'Countries', countries],
        [figures.professionals, 'Professionals'],
        [figures.certifications, 'ISO certifications'],
      ].map(([value, label, note]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
          {note && <dd className={styles.statNote}>{note}</dd>}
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
              decoding="async"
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
      <span className="eyebrow">COMPANY PROFILE</span>
      <h2>Company overview</h2>
      <div className={styles.split}>
        <div>
          <p className={styles.intro}>{overview}</p>
          <Stats />
        </div>
        <div className={styles.locations}>
          <h3>Global locations</h3>
          <ul>
            {offices.map(({ country, place }) => (
              <li key={country}>
                <Link href="/contact/#offices">
                  <MapPin size={17} aria-hidden />
                  {place}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.strengths}>
        <h3>Our core technology strengths</h3>
        <ul>
          {coreStrengths.map((strength) => (
            <li key={strength}>{strength}</li>
          ))}
        </ul>
      </div>
      <div className={styles.subsection} id="certifications">
        <h2>Partners, memberships &amp; certifications</h2>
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
        <Marks title="Certifications" items={certifications} />
      </div>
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
        Weighted toward AI/ML, data engineering and digital delivery — talent is
        one part of a broader technology partnership.
      </p>
      <div className={styles.portfolio}>
        <div
          aria-hidden
          className={styles.ring}
          style={{ backgroundImage: `conic-gradient(${segments.join(',')})` }}
        >
          <span>
            Capability mix
            <small>by delivery focus</small>
          </span>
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

const sectors = [
  {
    name: 'Semiconductor',
    icon: Cpu,
    text: 'Chip design, embedded systems, VLSI & fabrication talent',
  },
  {
    name: 'Healthcare',
    icon: HeartPulse,
    text: 'Healthcare technology, data & analytics, AI/ML, digital health & specialized talent',
  },
  {
    name: 'Oil & Gas',
    icon: Fuel,
    text: 'Upstream, downstream, drilling & subsurface',
  },
  {
    name: 'BFSI',
    icon: Banknote,
    text: 'Banking, financial services & insurance talent & tech',
  },
  {
    name: 'e-Governance',
    icon: Landmark,
    text: 'Digital platforms, smart governance & public sector technology solutions',
  },
];

export function IndustryProfile() {
  return (
    <section className={`wrap ${styles.section}`} id="sectors">
      <span className="eyebrow">CROSS-DOMAIN EXPERTISE</span>
      <h2>Our focus sectors</h2>
      <p className={styles.intro}>
        Cross-domain expertise, from engineering and IT to specialized
        industrial verticals.
      </p>
      <ul className={styles.sectors} data-reveal-grid>
        {sectors.map(({ name, icon: Icon, text }) => (
          <li key={name} data-reveal>
            <Icon size={34} strokeWidth={1.4} aria-hidden />
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <div className={styles.also}>
        <p>
          Also serving Automotive, Railways, Healthcare and Engineering clients
          globally.
        </p>
        <Link className="text-link" href="/contact/">
          Discuss your sector <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
      <div id="healthcare-technology" className={styles.subsection}>
        <span className="eyebrow">HEALTHCARE</span>
        <h2>Healthcare technology capability alignment</h2>
        <p className={styles.intro}>{positioning}</p>
        <p>{inline(capabilities)}</p>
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

const highlights = [
  {
    title: 'Structured & Scalable Delivery',
    icon: Cog,
    text: 'Industry best practices ensuring consistency and reliability',
  },
  {
    title: 'SPOC-Led Engagement Model',
    icon: UserRoundCheck,
    text: 'Dedicated ownership with seamless coordination and governance',
  },
  {
    title: 'Data-Driven Talent Strategy',
    icon: ChartLine,
    text: 'Insight-led hiring aligned to evolving business needs',
  },
  {
    title: 'Advanced Recruitment Ecosystem',
    icon: Workflow,
    text: 'RMS & ATS platforms enabling speed and transparency',
  },
  {
    title: 'Specialized Sourcing & Screening',
    icon: ClipboardCheck,
    text: 'Expert recruiters and domain-led evaluation approach',
  },
  {
    title: 'Client-Centric Approach',
    icon: Handshake,
    text: 'Tailored solutions focused on long-term workforce success',
  },
];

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
      <ul className={styles.highlights} data-reveal-grid>
        {highlights.map(({ title, icon: Icon, text }) => (
          <li key={title} data-reveal>
            <Icon size={26} strokeWidth={1.5} aria-hidden />
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <div className={styles.subsection} id="usp">
        <span className="eyebrow">LAKSHYA USP</span>
        <h2>What sets Lakshya apart</h2>
        <dl className={styles.usp}>
          {strengths.map(([title, text]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ProjectStories() {
  return (
    <section className={`wrap ${styles.section}`} id="case-studies">
      <span className="eyebrow">CASE STUDIES</span>
      <h2>Government, data and AI projects</h2>
      <OpenFromHash />
      {caseStudies.map((study, index) => (
        <details
          key={study.id}
          id={study.id}
          className={styles.details}
          open={index === 0}
        >
          <summary>
            <span>
              <small>USE CASE {index + 1}</small>
              {study.title}
            </span>
            <Plus aria-hidden />
          </summary>
          <div className={styles.story}>
            {[study.sections.slice(0, 3), study.sections.slice(3)].map(
              (sections, side) => (
                <div key={side}>
                  {sections.map(({ title, points }) => (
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
              ),
            )}
          </div>
        </details>
      ))}
      <div className={styles.subsection} id="clients">
        <h2>Clients &amp; testimonials</h2>
        <Marks title="Top clients" items={topClients} />
        <h3>What our clients say</h3>
      </div>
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
      <a href={`mailto:${emails.partners}`} className="text-link">
        {emails.partners} <ArrowUpRight size={16} aria-hidden />
      </a>
      <dl className={styles.rows}>
        {offices.map(({ country, label, address }) => (
          <div key={country}>
            <dt>{label}</dt>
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
