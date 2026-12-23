import { useState } from 'react';
import {
  INTEGRATIONS_FAQS,
  INTEGRATIONS_LIST,
  INTEGRATION_CATEGORIES,
  WEBHOOK_EVENTS,
} from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { FaqsSection } from './FaqsSection';

export function IntegrationsPage({ onNavigate }) {
  const [activeCat, setActiveCat] = useState('All');

  const filtered =
    activeCat === 'All'
      ? INTEGRATIONS_LIST
      : INTEGRATIONS_LIST.filter((item) => item.category === activeCat);

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Integrations hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Integrations</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Works with the</span>
                <br />
                <span className="dt-text-dim">tools you use.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  Calendars, CRMs, payments and help desks. Connect them in a few clicks and CallAnswerDesk
                  reads, books and logs without anyone copying notes.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="/pricing"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/pricing');
                    }}
                  >
                    Get started
                  </a>
                  <a
                    href="/demo"
                    className="dt-cta-pill dt-cta-outline"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/demo');
                    }}
                  >
                    Request a tool
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directory: 4-col grid with colored logo tiles */}
      <section className="dt-split-section" data-framer-name="Directory">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Directory</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>120+ tools,</span>
                <br />
                <span className="dt-text-dim">one agent.</span>
              </h2>

              <div className="dt-int-filters" role="tablist" aria-label="Integration categories">
                {INTEGRATION_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCat === cat}
                    className={`dt-int-filter-btn ${activeCat === cat ? 'is-active' : ''}`}
                    onClick={() => setActiveCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="dt-int-grid-4">
                {filtered.map((item) => (
                  <article key={item.name} className="dt-int-card">
                    <div className="dt-int-card-top">
                      <span
                        className="dt-int-logo-tile"
                        style={{ backgroundColor: item.color }}
                      >
                        <img src={item.logo} alt={`${item.name} logo`} />
                      </span>
                      <span className="dt-int-cat-pill">{item.category}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p className="dt-text-dim">{item.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed gradient Developer API band (matches Step 04 crimson->orange) */}
      <section className="dt-step-card dt-step-04 dt-band-section" data-framer-name="Developer API">
        <div className="dt-step-top">
          <h2 className="dt-step-h3">
            Build your own
            <br />
            with the API.
          </h2>
          <p className="dt-step-num" aria-hidden="true">
            API
          </p>
        </div>

        <div className="dt-step-details-wrap">
          <div className="dt-step-details">
            <div className="dt-step-col-left">
              <p className="dt-step-eyebrow">For developers</p>
              <p className="dt-step-lead">
                <span>Webhooks, a REST </span>
                <span className="dt-step-lead-muted">
                  API and SDKs for Node and Python.
                </span>
              </p>
            </div>
            <div className="dt-step-col-right">
              <p className="dt-step-eyebrow">Every event signed and retried</p>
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
              Read the docs
            </a>
          </div>
        </div>

        <div className="dt-step-glass">
          <div className="dt-band-webhooks">
            <div className="dt-band-webhooks-head">
              <h3>Webhooks</h3>
              <p>Sent the moment a call ends</p>
            </div>

            <div className="dt-band-event-list">
              {WEBHOOK_EVENTS.map((ev) => (
                <div key={ev.event} className="dt-band-event-row">
                  <div>
                    <code className="dt-band-event-name">{ev.event}</code>
                    <p className="dt-band-event-detail">{ev.detail}</p>
                  </div>
                  <span className="dt-band-code-pill">{ev.code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqsSection
        id="integrations-faqs"
        eyebrow="FAQs"
        headingLead="Questions,"
        headingMuted="answered."
        items={INTEGRATIONS_FAQS}
        idPrefix="int-faq"
      />

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
