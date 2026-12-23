import {
  ABOUT_FACTS,
  ABOUT_HIRING_PREVIEW,
  ABOUT_OFFICES,
  ABOUT_TEAM,
  ABOUT_VALUES,
} from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';

export function AboutPage({ onNavigate }) {
  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="About hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">About</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>We build voices</span>
                <br />
                <span className="dt-text-dim">that pick up.</span>
              </h1>
              <p className="dt-subpage-intro">
                CallAnswerDesk started in a dental office where the phone never stopped ringing. Today 48
                people in San Francisco and Lisbon make sure no small business misses a call.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Large Hero Image */}
      <section className="dt-co-hero-media-wrap">
        <div className="dt-co-hero-media">
          <img
            src="/images/about-hero.jpg"
            alt="CallAnswerDesk team working together at a laptop in the San Francisco office"
          />
        </div>
      </section>

      {/* Our story */}
      <section className="dt-split-section" data-framer-name="Our story">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Our story</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Born at a busy</span>
                <br />
                <span className="dt-text-dim">front desk.</span>
              </h2>

              <div className="dt-about-story-grid">
                <div className="dt-about-story-copy">
                  <p>
                    Our founder Maya Ellis grew up answering the phone at her parents’ dental
                    practice. She saw how many patients hung up after four rings and never called
                    back.
                  </p>
                  <p>
                    In 2024 she teamed up with voice researchers from Lisbon to build an agent that
                    sounds calm, knows the business and never puts anyone on hold. Two years later
                    it answers more than 18 million calls for 2,400 teams.
                  </p>
                  <blockquote className="dt-about-callout">
                    Every missed call is a person who needed help. That is the problem we wake up
                    for.
                  </blockquote>
                </div>

                <dl className="dt-co-facts-card">
                  {ABOUT_FACTS.map((fact) => (
                    <div key={fact.label} className="dt-co-fact-row">
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="dt-split-section" data-framer-name="Values">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Values</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>What we</span>
                <br />
                <span className="dt-text-dim">care about.</span>
              </h2>

              <div className="dt-co-num-grid">
                {ABOUT_VALUES.map((val) => (
                  <article key={val.num} className="dt-co-num-card">
                    <span className="dt-co-num">{val.num}</span>
                    <div className="dt-co-num-body">
                      <h3>{val.title}</h3>
                      <p className="dt-text-dim">{val.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="dt-split-section" data-framer-name="Team">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Team</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>The people behind</span>
                <br />
                <span className="dt-text-dim">the voice.</span>
              </h2>

              <div className="dt-about-team-grid">
                {ABOUT_TEAM.map((person) => (
                  <article key={person.name} className="dt-about-member">
                    <div className="dt-about-member-photo">
                      <img src={person.src} alt={`${person.name}, ${person.role} at CallAnswerDesk`} />
                    </div>
                    <h3>{person.name}</h3>
                    <p className="dt-text-dim">{person.role}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="dt-split-section" data-framer-name="Offices">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Offices</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Two cities,</span>
                <br />
                <span className="dt-text-dim">one calm voice.</span>
              </h2>

              <div className="dt-about-offices-grid">
                {ABOUT_OFFICES.map((office) => (
                  <article key={office.city} className="dt-about-office-card">
                    <img src={office.src} alt={office.alt} />
                    <div className="dt-about-office-glass">
                      <h3>{office.city}</h3>
                      <p>{office.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Open Roles Band */}
      <section className="dt-step-card dt-step-03 dt-band-section" data-framer-name="Hiring band">
        <div className="dt-step-top">
          <h2 className="dt-step-h3">
            Help us answer
            <br />
            every call.
          </h2>
          <p className="dt-step-num" aria-hidden="true">
            12
          </p>
        </div>

        <div className="dt-step-details-wrap">
          <div className="dt-step-details">
            <div className="dt-step-col-left">
              <p className="dt-step-eyebrow">Open roles</p>
              <p className="dt-step-lead">
                <span>Remote friendly, </span>
                <span className="dt-step-lead-muted">offices in SF and Lisbon.</span>
              </p>
            </div>
            <div className="dt-step-col-right">
              <p className="dt-step-eyebrow">Equity for everyone who joins</p>
            </div>
          </div>
          <div className="dt-step-cta-row">
            <a
              href="/careers"
              className="dt-cta-pill dt-cta-white-s"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/careers');
              }}
            >
              See open roles
            </a>
          </div>
        </div>

        <div className="dt-step-glass">
          <div className="dt-band-webhooks">
            <div className="dt-band-webhooks-head">
              <h3>Hiring now</h3>
              <p>Across engineering, voice and sales</p>
            </div>
            <div className="dt-band-event-list">
              {ABOUT_HIRING_PREVIEW.map((role) => (
                <a
                  key={role.title}
                  href="/careers"
                  className="dt-band-event-row dt-band-link-row"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/careers');
                  }}
                >
                  <div>
                    <strong className="dt-band-role-title">{role.title}</strong>
                    <p className="dt-band-event-detail">{role.location}</p>
                  </div>
                  <span className="dt-band-code-pill">{role.badge}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
