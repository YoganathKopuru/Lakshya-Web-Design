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
import { services } from '@/data/content';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';
import { HeroAurora } from '@/components/hero-aurora';

const industries = [
  {
    name: 'Manufacturing',
    icon: Factory,
    asset: '/industry-factory',
    description:
      'Connect production, stock, and planning records so teams can trace what happened between the shop floor and the ERP.',
    service: 'enterprise-platforms',
  },
  {
    name: 'Healthcare',
    icon: HeartPulse,
    asset: '/industry-health',
    description:
      'Bring monitoring and operational information into a shared view so staff can see what needs attention and coordinate the next step.',
    service: 'software-engineering',
  },
  {
    name: 'Public sector',
    icon: Landmark,
    asset: '/industry-civic',
    description:
      'Make requests, approvals, and handoffs traceable, with clear responsibilities and an audit trail for each stage.',
    service: 'software-engineering',
  },
  {
    name: 'Enterprise & business services',
    icon: Building2,
    asset: '/engineering-team',
    description:
      'Connect HR, payroll, customer, and finance workflows so teams can follow a record across the business.',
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
      <h2 id="industries-list" className="visually-hidden">
        Industries we serve
      </h2>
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
              {services.find((s) => s.slug === service)?.explore}{' '}
              <ArrowUpRight size={17} aria-hidden="true" />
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
  'Explore Lakshya technology capabilities across manufacturing, healthcare, public services and other industries.',
  '/industries/',
);
