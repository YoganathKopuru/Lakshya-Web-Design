import { GlobalOffices } from '@/components/company-profile';
import { pageMetadata } from '@/lib/site-metadata';
import { ArrowUpRight } from 'lucide-react';
import { emails } from '@/data/company';
import { office } from '@/data/content';
import { EnquiryForm } from '@/components/enquiry-form';
import { OfficeMap } from '@/components/office-map';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';

export default function Contact() {
  return (
    <main id="main">
      <section className="page-hero wrap">
        <HeroArt variant="threads" />
        <span className="eyebrow">LET’S CONNECT</span>
        <h1>
          <Curtain>
            Good things start
            <br />
            <span className="muted">with a conversation.</span>
          </Curtain>
        </h1>
        <p>
          An idea to explore, a system to improve, or a team to build. We’d like
          to hear about it.
        </p>
      </section>
      <section className="section wrap">
        <div className="contact-layout" data-reveal-grid>
          <div className="contact-details" data-reveal>
            <span className="eyebrow">TALK TO OUR TEAM</span>
            <h2>What’s your next move?</h2>
            <div data-reveal-part>
              <h3>Business enquiries</h3>
              <p>Tell us about your technology or delivery needs.</p>
              <a className="text-link" href={`mailto:${emails.business}`}>
                {emails.business} <ArrowUpRight size={16} />
              </a>
            </div>
            <div data-reveal-part>
              <h3>Partnerships</h3>
              <p>Explore a partnership with Lakshya in any of our locations.</p>
              <a className="text-link" href={`mailto:${emails.partners}`}>
                {emails.partners} <ArrowUpRight size={16} />
              </a>
            </div>
            <div data-reveal-part>
              <h3>Careers & recruitment</h3>
              <p>Explore opportunities or get in touch with HR.</p>
              <a className="text-link" href={`mailto:${emails.careers}`}>
                {emails.careers} <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <EnquiryForm />
        </div>
        <section
          className="map-panel"
          aria-labelledby="office-heading"
          data-reveal
        >
          <div className="map-info" data-reveal-part>
            <div>
              <h2 id="office-heading">Find us in Madhapur.</h2>
              <p>{office.address}</p>
              <a className="text-link" href="#offices">
                See all global offices <ArrowUpRight size={16} />
              </a>
            </div>
            <a
              className="button button-dark"
              href={office.directions}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={16} />
            </a>
          </div>
          <div data-reveal-part>
            <OfficeMap
              title="Google Maps location of Lakshya’s Hyderabad headquarters"
              src={office.embed}
            />
          </div>
        </section>
      </section>
      <GlobalOffices />
    </main>
  );
}

export const metadata = pageMetadata(
  'Contact us',
  'Discuss your project with Lakshya Software Technologies. Find our Hyderabad headquarters and offices in the UAE, UK, USA and Singapore.',
  '/contact/',
);
