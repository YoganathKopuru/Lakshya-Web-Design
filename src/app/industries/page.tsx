import { IndustryProfile } from '@/components/company-profile';
import { IndustryVideo } from '@/components/industry-video';
import { pageMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Factory,
  HeartPulse,
  Landmark,
  Building2,
  ArrowUpRight,
} from 'lucide-react';
import { ContactBand } from '@/components/chrome';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';
import { HeroAurora } from '@/components/hero-aurora';

const industries = [
  {
    name: 'Manufacturing',
    icon: Factory,
    asset: '/industry-factory',
    description:
      'Connect operations with ERP, inventory workflows and business applications.',
    service: 'enterprise-platforms',
  },
  {
    name: 'Healthcare',
    icon: HeartPulse,
    asset: '/industry-health',
    description:
      'Bring operational information together with monitoring systems and dashboards.',
    service: 'software-engineering',
  },
  {
    name: 'Public sector',
    icon: Landmark,
    asset: '/industry-civic',
    description:
      'Simplify internal processes with role-based workflows, automation and auditing.',
    service: 'software-engineering',
  },
  {
    name: 'Enterprise & business services',
    icon: Building2,
    asset: '/engineering-team',
    description:
      'Support people and operations with HRMS, payroll, CRM and cloud services.',
    service: 'enterprise-platforms',
  },
];
export default function Industries() {
  return (
    <main id="main">
      <section className="page-hero wrap story-hero">
        <HeroAurora />
        <HeroArt variant="skyline" />
        <span className="eyebrow">INDUSTRIES</span>
        <h1>
          <Curtain>
            Technology in context.
            <br />
            <span className="muted">Your world, understood.</span>
          </Curtain>
        </h1>
        <p>
          Every industry has its own complexity. We begin with your operations
          and build around the people who use your systems.
        </p>
      </section>
      <IndustryProfile />
      <div className="wrap industry-intro">
        <span className="eyebrow">IN DAY-TO-DAY OPERATIONS</span>
        <h2 id="industries-list">How that looks in practice.</h2>
      </div>
      <section
        className="section wrap industry-grid"
        aria-labelledby="industries-list"
        data-reveal-grid
      >
        {industries.map(({ name, icon: Icon, description, service, asset }) => (
          <article className="industry-card" key={name} data-reveal>
            <IndustryVideo asset={asset} />
            <Icon size={30} strokeWidth={1.3} />
            <h3>{name}</h3>
            <p>{description}</p>
            <Link className="text-link" href={`/services/${service}/`}>
              Explore relevant services <ArrowUpRight size={17} />
            </Link>
          </article>
        ))}
      </section>
      <ContactBand />
    </main>
  );
}

export const metadata = pageMetadata(
  'Industries',
  'Explore Lakshya’s focus sectors: semiconductor, healthcare, oil & gas, BFSI and e-Governance, with technology and talent for each.',
  '/industries/',
);
