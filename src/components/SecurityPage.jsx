import {
  SECURITY_CERTS,
  SECURITY_CONTROLS,
  SECURITY_FACTS,
  SECURITY_FAQS,
} from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { FaqsSection } from './FaqsSection';

export function SecurityPage({ onNavigate }) {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Security hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Security</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Trusted with</span>
                <br />
                <span className="dt-text-dim">every call.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  Patient details, card numbers and private conversations pass through CallAnswerDesk every
                  second. We protect them like they are our own.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="/demo"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/demo');
                    }}
                  >
                    Request our SOC 2 report
                  </a>
                  <a
                    href="#practices"
                    className="dt-cta-pill dt-cta-outline"
                    onClick={scrollTo('practices')}
                  >
                    Security docs
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="dt-split-section" data-framer-name="Compliance">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Compliance</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Audited, certified</span>
                <br />
                <span className="dt-text-dim">and checked often.</span>
              </h2>

              <div className="dt-int-grid-4">
                {SECURITY_CERTS.map((cert) => (
                  <article key={cert.title} className="dt-int-card">
                    <div className="dt-int-card-top">
                      <span
                        className="dt-sec-cert-tile"
                        style={{ backgroundColor: cert.bg, color: cert.fg }}
                      >
                        {cert.code}
                      </span>
                      <span className="dt-int-cat-pill">{cert.badge}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p className="dt-text-dim">{cert.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed gradient Controls band */}
      <section className="dt-step-card dt-step-02 dt-band-section" data-framer-name="Encryption">
        <div className="dt-step-top">
          <h2 className="dt-step-h3">
            Your data,
            <br />
            your rules.
          </h2>
          <p className="dt-step-num" aria-hidden="true">
            256
          </p>
        </div>

        <div className="dt-step-details-wrap">
          <div className="dt-step-details">
            <div className="dt-step-col-left">
              <p className="dt-step-eyebrow">Encryption</p>
              <p className="dt-step-lead">
                <span>AES-256 at rest, </span>
                <span className="dt-step-lead-muted">TLS 1.3 in transit, keys rotated daily.</span>
              </p>
            </div>
            <div className="dt-step-col-right">
              <p className="dt-step-eyebrow">Delete any call with one click</p>
            </div>
          </div>
          <div className="dt-step-cta-row">
            <a
              href="/demo"
              className="dt-cta-pill dt-cta-white-s"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/demo');
              }}
            >
              Read the whitepaper
            </a>
          </div>
        </div>

        <div className="dt-step-glass">
          <div className="dt-band-webhooks">
            <div className="dt-band-webhooks-head">
              <h3>Controls</h3>
              <p>Switched on for every account</p>
            </div>
            <div className="dt-band-event-list">
              {SECURITY_CONTROLS.map((ctrl) => (
                <div key={ctrl.name} className="dt-band-event-row">
                  <div>
                    <strong className="dt-band-role-title">{ctrl.name}</strong>
                    <p className="dt-band-event-detail">{ctrl.desc}</p>
                  </div>
                  <span className="dt-band-code-pill">{ctrl.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practices */}
      <section id="practices" className="dt-split-section" data-framer-name="Practices">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Practices</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>How we keep</span>
                <br />
                <span className="dt-text-dim">it that way.</span>
              </h2>

              <div className="dt-about-story-grid">
                <div className="dt-about-story-copy">
                  <p>
                    Security is part of how we build, not a review at the end. Every change is peer
                    reviewed, tested and deployed through the same audited pipeline.
                  </p>

                  <div className="dt-sec-practice-group">
                    <h3>People</h3>
                    <ul className="dt-co-bullets">
                      <li>Background checks for every employee</li>
                      <li>Security training when people join and every year after</li>
                      <li>Access granted per task and removed automatically</li>
                    </ul>
                  </div>

                  <div className="dt-sec-practice-group">
                    <h3>Infrastructure</h3>
                    <ul className="dt-co-bullets">
                      <li>Hosted on AWS in the US and the EU</li>
                      <li>Isolated networks and encrypted backups every hour</li>
                      <li>Third-party penetration tests twice a year</li>
                    </ul>
                  </div>

                  <div className="dt-sec-practice-group">
                    <h3>Reporting an issue</h3>
                    <p>
                      Found something? Email{' '}
                      <a href="mailto:security@callanswerdesk.ai" className="dt-footer-credit-link">
                        security@callanswerdesk.ai
                      </a>
                      . We reply within one business day and run a paid bug bounty for valid
                      reports.
                    </p>
                  </div>
                </div>

                <dl className="dt-co-facts-card">
                  {SECURITY_FACTS.map((fact) => (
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

      <FaqsSection
        id="security-faqs"
        eyebrow="FAQs"
        headingLead="Security questions,"
        headingMuted="answered."
        items={SECURITY_FAQS}
        idPrefix="sec-faq"
      />

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
