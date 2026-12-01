import { EmployeeVoices } from '@/components/employee-voices';
import { PeopleStory } from '@/components/people-story';
import { pageMetadata } from '@/lib/site-metadata';
import type { Metadata } from 'next';
import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react';
import { ContactBand } from '@/components/chrome';
import { Curtain } from '@/components/curtain';
import { HeroArt } from '@/components/hero-art';
import { HeroAurora } from '@/components/hero-aurora';

export default function Careers() {
  return (
    <main id="main">
      <section className="page-hero wrap story-hero">
        <HeroAurora />
        <HeroArt variant="route" />
        <span className="eyebrow">CAREERS AT LAKSHYA</span>
        <h1>
          <Curtain>
            Bring your curiosity.
            <br />
            <span className="muted">Build what’s next.</span>
          </Curtain>
        </h1>
        <p>
          Tell us which discipline you work in, share a project you contributed
          to, and describe the kind of problem you want to solve next.
        </p>
      </section>
      <section className="section wrap careers-layout">
        <div className="empty-jobs" data-reveal>
          <BriefcaseBusiness size={34} strokeWidth={1.3} />
          <h2>Let’s find your next opportunity.</h2>
          <p>
            Current openings are not displayed on this preview. Contact our HR
            team for available roles, or share your resume and the kind of work
            you’re looking for.
          </p>
          <a
            className="button button-dark"
            href="mailto:hr@lakshya-soft.com?subject=Career%20enquiry%20%7C%20Lakshya"
          >
            Email our HR team <ArrowUpRight size={17} />
          </a>
          <p
            className="content-note"
            style={{ marginTop: 20, marginBottom: 0 }}
          >
            Attach your resume in your email. Applications are handled by our HR
            team.
          </p>
        </div>
        <div className="hiring-steps" data-reveal>
          <span className="eyebrow">FIND YOUR FIT</span>
          <h2>
            Many disciplines.
            <br />
            One shared curiosity.
          </h2>
          <p>
            Connect with us about software engineering, AI and data, enterprise
            platforms, cloud, embedded systems or specialist technical roles.
          </p>
          <div className="steps">
            {[
              [
                'Introduce yourself',
                'Tell us about your experience and interests.',
              ],
              [
                'Explore the fit',
                'Our HR team can guide you through available opportunities.',
              ],
              [
                'Stay connected',
                'Reach out directly with questions about your application.',
              ],
            ].map(([title, text], i) => (
              <div className="step" key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap why-lakshya">
        <div>
          <span className="eyebrow">WHY LAKSHYA</span>
          <h2>
            Bring your ideas.
            <br />
            <span className="muted">Make them matter.</span>
          </h2>
          <p>
            Join people from different disciplines who bring curiosity and a
            shared commitment to their work.
          </p>
        </div>
        <div className="why-cards" data-reveal-grid>
          <article data-reveal>
            <span>01 / THINK</span>
            <h3>Room to imagine</h3>
            <p>
              Bring fresh perspectives and creative thinking to meaningful
              technology challenges.
            </p>
          </article>
          <article data-reveal>
            <span>02 / OWN</span>
            <h3>Make your mark</h3>
            <p>
              Take ownership of your work and contribute ideas from concept
              through delivery.
            </p>
          </article>
          <article data-reveal>
            <span>03 / CONNECT</span>
            <h3>Grow together</h3>
            <p>
              Work alongside people with different skills, experiences and
              points of view.
            </p>
          </article>
        </div>
      </section>
      <PeopleStory variant="careers" />
      <EmployeeVoices />
      <ContactBand />
    </main>
  );
}

export const metadata = pageMetadata(
  'Careers',
  'Explore technology and engineering careers with Lakshya. Contact our HR team about opportunities and your next move.',
  '/careers/',
);
