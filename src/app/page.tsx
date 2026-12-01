import { pageMetadata } from '@/lib/site-metadata';
import { HomeHero } from '@/components/home-hero';
import { HeroFilm } from '@/components/hero-film';
import { ServicePlacards } from '@/components/service-placards';
import { ContactBand } from '@/components/chrome';
import { DeliveryExperience } from '@/components/delivery-experience';
import { CareersInvitation } from '@/components/careers-invitation';
import { AiWorkflow } from '@/components/ai-workflow';
import { ClientShowcase } from '@/components/client-showcase';
import { DeliveryJourney } from '@/components/delivery-journey';
import { Manifesto } from '@/components/manifesto';

export default function Home() {
  return (
    <main id="main">
      <HomeHero />
      <HeroFilm />
      <Manifesto />
      <section className="section wrap" id="expertise">
        <div className="section-head" data-reveal>
          <div>
            <span className="eyebrow" data-reveal-part>
              01 — OUR EXPERTISE
            </span>
            <h2 data-reveal-part>
              Start with the part
              <br />
              <span className="muted">that needs attention.</span>
            </h2>
          </div>
          <p data-reveal-part>
            Explore eight disciplines spanning silicon, software, operations,
            and technical teams.
          </p>
        </div>
        <ServicePlacards />
      </section>
      <ClientShowcase />
      <AiWorkflow />
      <DeliveryExperience />
      <DeliveryJourney />
      <CareersInvitation />
      <ContactBand />
    </main>
  );
}

export const metadata = pageMetadata(
  'Lakshya | Technology, with purpose.',
  'Explore AI, software engineering, enterprise platforms and technology services from Lakshya Software Technologies in Hyderabad.',
  '/',
);
