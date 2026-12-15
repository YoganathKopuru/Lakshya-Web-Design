import { ProjectStories } from '@/components/company-profile';
import { pageMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectAreas } from '@/data/content';
import { ProjectVisual } from '@/components/visuals';
import { ContactBand } from '@/components/chrome';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';
import { HeroAurora } from '@/components/hero-aurora';

const contexts = {
  manufacturing: [
    'Connect production and business information.',
    'ERP implementation around manufacturing operations.',
    'A connected view of processes across the business.',
  ],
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
          Explore four projects spanning government services, field surveys and
          AI engineering, then the wider areas where Lakshya delivers.
        </p>
      </section>
      <ProjectStories />
      <section
        className="section wrap work-list"
        aria-labelledby="delivery-areas"
      >
        <div className="section-head">
          <div>
            <span className="eyebrow">DELIVERY AREAS</span>
            <h2 id="delivery-areas">Where our teams deliver.</h2>
          </div>
        </div>
        {projectAreas.map((p) => (
          <article className="work-row" id={p.type} key={p.type} data-reveal>
            <div className="work-media" data-editorial-zoom>
              <ProjectVisual type={p.type} />
            </div>
            <div>
              <span className="eyebrow">{p.category}</span>
              <h3>{p.title}</h3>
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
              <Link className="text-link" href={`/services/${p.service}/`}>
                Explore related expertise <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
        <div className="industry-card">
          <span className="eyebrow">ALSO IN OUR EXPERIENCE</span>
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
  'Read Lakshya case studies in e-Governance, field survey digitization, e-Office analytics and AI/ML engineering, with client testimonials.',
  '/work/',
);
