import { pageMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectAreas, services } from '@/data/content';
import { ProjectVisual } from '@/components/visuals';
import { ContactBand } from '@/components/chrome';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';
import { HeroAurora } from '@/components/hero-aurora';
import { ProjectHandoff } from '@/components/project-handoff';

const [manufacturing, ...otherAreas] = projectAreas;
const explore = (slug: string) =>
  services.find((s) => s.slug === slug)?.explore;

// The manufacturing story. Only the delivery itself is published fact; the
// handoff and what it lets an operator do are marked as illustrative until
// the team approves project details. No performance figures.
const story: Array<[string, string, boolean?]> = [
  [
    'THE HANDOFF',
    'A finished run moves from the production line into stock and planning.',
    true,
  ],
  ['SYSTEMS INVOLVED', 'The shop floor and the business ERP.'],
  [
    'WHAT LAKSHYA DELIVERED',
    'An ERP implementation for cable manufacturing operations.',
  ],
  [
    'WHAT THE OPERATOR CAN DO',
    'Record a finished run once, where it happens, and leave stock and planning to work from that entry.',
    true,
  ],
];

const contexts = {
  workflow: [
    'Make multi-step internal processes easier to manage.',
    'Role-based workflows, automation and audit trails.',
    'Clearer handoffs, responsibilities and process visibility.',
  ],
  healthcare: [
    'Bring operational information into a usable view.',
    'Dashboards and monitoring for medical operations.',
    'Help teams understand and follow operational activity.',
  ],
};

export default function Work() {
  return (
    <main id="main">
      <section className="page-hero wrap story-hero">
        <HeroAurora />
        <HeroArt variant="resolve" />
        <span className="eyebrow">DELIVERY EXPERIENCE</span>
        <h1>
          <Curtain>
            Real challenges.
            <br />
            <span className="muted">Purposeful technology.</span>
          </Curtain>
        </h1>
        <p>
          Follow three operational challenges from the original workflow to the
          engineering decisions behind the solution.
        </p>
      </section>
      <section className="section wrap work-list">
        <article
          className="work-story"
          id={manufacturing.type}
          aria-labelledby="story-title"
        >
          <header className="work-story-head" data-reveal>
            <span className="eyebrow">{manufacturing.category}</span>
            <h2 id="story-title">{manufacturing.title}</h2>
            <p>{manufacturing.text}</p>
          </header>
          <div data-reveal>
            <ProjectHandoff />
          </div>
          <dl className="work-story-facts" data-reveal-grid>
            {story.map(([label, text, illustrative]) => (
              <div key={label} data-reveal>
                <dt>{label}</dt>
                <dd>
                  {text}
                  {illustrative && (
                    <span className="work-story-flag">Illustrative</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="work-story-foot" data-reveal>
            <p>
              The workflow is redrawn for this page. It is not a client screen
              and holds no client data. Items marked illustrative await project
              approval, and no performance figures are published.
            </p>
            <Link
              className="text-link"
              href={`/services/${manufacturing.service}/`}
            >
              {explore(manufacturing.service)}{' '}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
        {otherAreas.map((p) => (
          <article className="work-row" id={p.type} key={p.type} data-reveal>
            <div className="work-media" data-editorial-zoom>
              <ProjectVisual type={p.type} />
            </div>
            <div>
              <span className="eyebrow">{p.category}</span>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
              <dl className="project-story">
                {['THE CHALLENGE', 'DELIVERY FOCUS', 'INTENDED VALUE'].map(
                  (label, index) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{contexts[p.type][index]}</dd>
                    </div>
                  ),
                )}
              </dl>
              <span className="tag">
                Project area · detailed case study forthcoming
              </span>
              <br />
              <Link className="text-link" href={`/services/${p.service}/`}>
                {explore(p.service)}{' '}
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
        <div className="industry-card">
          <span className="eyebrow">MORE DELIVERY AREAS</span>
          <h3 style={{ marginTop: 16 }}>
            People, inventory and enterprise operations.
          </h3>
          <p>
            Our experience also includes HRMS and payroll applications, Zoho
            Inventory implementation for furniture operations, and enterprise
            cloud services.
          </p>
          <Link className="text-link" href="/contact/">
            Talk about a similar challenge <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}

export const metadata = pageMetadata(
  'Our work',
  'Explore Lakshya delivery areas in manufacturing ERP, workflow automation and healthcare monitoring.',
  '/work/',
);
