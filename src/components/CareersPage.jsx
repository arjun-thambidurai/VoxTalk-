import { CAREERS_BENEFITS, CAREERS_TEAMS } from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';

export function CareersPage({ onNavigate }) {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Careers hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Careers</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Help every business</span>
                <br />
                <span className="dt-text-dim">answer every call.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  We are 48 people in San Francisco, Lisbon and remote, building the calmest voice
                  on the phone. Come build it with us.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="#open-roles"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={scrollTo('open-roles')}
                  >
                    See open roles
                  </a>
                  <a
                    href="#benefits"
                    className="dt-cta-pill dt-cta-outline"
                    onClick={scrollTo('benefits')}
                  >
                    Life at CallAnswerDesk
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Photo */}
      <section className="dt-co-hero-media-wrap">
        <div className="dt-co-hero-media">
          <img
            src="/images/careers-hero.jpg"
            alt="Three CallAnswerDesk teammates talking around a meeting table"
          />
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="dt-split-section" data-framer-name="Benefits">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Benefits</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Looked after,</span>
                <br />
                <span className="dt-text-dim">like our callers.</span>
              </h2>

              <div className="dt-co-num-grid">
                {CAREERS_BENEFITS.map((item) => (
                  <article key={item.num} className="dt-co-num-card">
                    <span className="dt-co-num">{item.num}</span>
                    <div className="dt-co-num-body">
                      <h3>{item.title}</h3>
                      <p className="dt-text-dim">{item.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="open-roles" className="dt-split-section" data-framer-name="Open roles">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Open roles</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Eight roles,</span>
                <br />
                <span className="dt-text-dim">three teams.</span>
              </h2>

              <div className="dt-careers-teams">
                {CAREERS_TEAMS.map((group) => (
                  <div key={group.team} className="dt-careers-group">
                    <div className="dt-careers-group-head">
                      <h3>{group.team}</h3>
                      <span className="dt-int-cat-pill">{group.count}</span>
                    </div>

                    <div className="dt-careers-role-list">
                      {group.roles.map((role) => (
                        <a
                          key={role.title}
                          href="/demo"
                          className="dt-careers-role-row"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/demo');
                          }}
                        >
                          <div className="dt-careers-role-title">
                            <span>{role.title}</span>
                            {role.isNew && <b className="dt-careers-new-pill">New</b>}
                          </div>
                          <span className="dt-careers-role-loc dt-text-dim">{role.location}</span>
                          <span className="dt-int-cat-pill">{role.type}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote feature */}
      <section className="dt-product-section dt-bento-top-gap" data-framer-name="Quote">
        <div className="dt-uc-feature-quote">
          <div className="dt-uc-feature-photo">
            <img src="/images/team-leo.jpg" alt="Leo Martins, Engineering lead at CallAnswerDesk in Lisbon" />
          </div>
          <div className="dt-uc-feature-copy">
            <blockquote className="dt-uc-feature-text">
              <span>I came for the voice research. </span>
              <span className="dt-text-dim">
                I stayed because the team cares about every small business we answer for.
              </span>
            </blockquote>
            <div className="dt-uc-feature-author">
              <strong>Leo Martins</strong>
              <span className="dt-text-dim">Engineering lead, Lisbon</span>
            </div>
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
