import { useState } from 'react';
import {
  PRICING_COMPARE_GROUPS,
  PRICING_FAQS,
  PRICING_PLANS,
} from '../data/siteData';
import { FaqsSection } from './FaqsSection';
import { CheckGreenIcon } from './Icons';
import { IncomingCallCard } from './IncomingCallCard';

function CompareCellContent({ value }) {
  if (value === true) {
    return (
      <span className="dt-plan-tick" aria-label="Included">
        <CheckGreenIcon size={12} color="#1E7A3B" />
      </span>
    );
  }
  if (value === false) {
    return <span className="dt-compare-muted">Not included</span>;
  }
  return <span className="dt-compare-val">{value}</span>;
}

export function PricingPage({ onNavigate }) {
  const [billing, setBilling] = useState('monthly');
  const [mobileComparePlan, setMobileComparePlan] = useState('growth');
  const isYearly = billing === 'yearly';

  return (
    <div className="dt-pricing-page" data-framer-name="Pricing page">
      {/* Section 1: Pricing Intro */}
      <section className="dt-split-section dt-pricing-hero" data-framer-name="Pricing hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Pricing</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-pricing-title-block">
              <h1 className="dt-display-xl">
                <span>Simple plans,</span>
                <br />
                <span className="dt-text-dim">priced per agent.</span>
              </h1>
              <p className="dt-pricing-intro">
                Every plan includes unlimited calls during business hours, every integration and a
                real person to help you set up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Plans & Billing Toggle */}
      <section id="plans" className="dt-pricing-plans-section" data-framer-name="Plans">
        <div className="dt-billing-row" data-framer-name="Billing">
          <button
            type="button"
            className={`dt-chip ${!isYearly ? 'is-active' : ''}`}
            aria-pressed={!isYearly}
            onClick={() => setBilling('monthly')}
          >
            Monthly
          </button>
          <button
            type="button"
            className={`dt-chip ${isYearly ? 'is-active' : ''}`}
            aria-pressed={isYearly}
            onClick={() => setBilling('yearly')}
          >
            Yearly, save 20%
          </button>
        </div>

        <div className="dt-plans-grid" data-framer-name="Plan grid">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`dt-plan-card ${
                plan.featured
                  ? 'dt-plan-growth'
                  : plan.id === 'scale'
                    ? 'dt-plan-scale'
                    : 'dt-plan-starter'
              }`}
              data-framer-name={`${plan.name} card`}
            >
              <div className="dt-plan-summary">
                <div className="dt-plan-header">
                  <div className="dt-plan-name-row">
                    <h2 className="dt-plan-name">{plan.name}</h2>
                    {plan.badge && <span className="dt-plan-badge">{plan.badge}</span>}
                  </div>
                  <p className="dt-plan-desc">{plan.description}</p>
                </div>

                <div className="dt-plan-price">
                  <p className="dt-plan-amount" style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </p>
                  <p className="dt-plan-note">{isYearly ? plan.yearlyNote : plan.monthlyNote}</p>
                </div>

                <div className="dt-plan-action">
                  <a
                    href={plan.ctaTarget}
                    className={`dt-plan-btn ${plan.featured ? 'is-featured' : 'is-outline'}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(plan.ctaTarget);
                    }}
                  >
                    {plan.ctaLabel}
                  </a>
                </div>
              </div>

              <div className="dt-plan-features">
                <p className="dt-plan-features-label">{plan.featuresLabel}</p>
                <ul className="dt-plan-features-list">
                  {plan.features.map((feat) => (
                    <li key={feat} className="dt-plan-feature">
                      <span className="dt-plan-tick" aria-hidden="true">
                        <CheckGreenIcon size={12} color={plan.featured ? '#050409' : '#1E7A3B'} />
                      </span>
                      <span className="dt-plan-feature-text">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Compare Plans */}
      <section id="compare" className="dt-split-section dt-compare-section" data-framer-name="Compare">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Compare</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-compare-head">
              <h2 className="dt-h2-64">
                <span>Every detail,</span>
                <br />
                <span className="dt-text-dim">side by side.</span>
              </h2>
            </div>

            <div className="dt-compare-mobile-tabs" role="tablist" aria-label="Choose plan to compare">
              {['starter', 'growth', 'scale'].map((key) => {
                const label = key.charAt(0).toUpperCase() + key.slice(1);
                const active = mobileComparePlan === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`dt-chip ${active ? 'is-active' : ''}`}
                    onClick={() => setMobileComparePlan(key)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="dt-compare-table" data-framer-name="Table">
              <div className="dt-compare-header-row">
                <div className="dt-compare-label">Compare plans</div>
                <div className="dt-compare-col-head">Starter</div>
                <div className="dt-compare-col-head">Growth</div>
                <div className="dt-compare-col-head">Scale</div>
              </div>

              {PRICING_COMPARE_GROUPS.map((group) => (
                <div key={group.group} className="dt-compare-group">
                  <div className="dt-compare-group-head">
                    <h3 className="dt-compare-group-title">{group.group}</h3>
                  </div>

                  {group.rows.map((row) => (
                    <div key={row.label} className="dt-compare-row">
                      <div className="dt-compare-label">{row.label}</div>
                      {['starter', 'growth', 'scale'].map((planKey) => (
                        <div
                          key={planKey}
                          className={`dt-compare-cell ${
                            mobileComparePlan === planKey ? 'is-mobile-active' : ''
                          }`}
                        >
                          <CompareCellContent value={row[planKey]} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Pricing FAQs */}
      <FaqsSection
        id="pricing-faqs"
        eyebrow="FAQs"
        headingLead="Pricing questions,"
        headingMuted="answered."
        items={PRICING_FAQS}
        idPrefix="pricing-faq"
      />

      {/* Section 5: Bottom CTA Band */}
      <section id="cta" className="dt-pricing-cta-section" data-framer-name="CTA">
        <div className="dt-pricing-cta-card" data-framer-name="CTA band">
          <div className="dt-pricing-cta-left">
            <h2 className="dt-display-xl dt-pricing-cta-title">
              <span>Never miss</span>
              <br />
              <span className="dt-pricing-cta-muted">another call.</span>
            </h2>
            <p className="dt-pricing-cta-body">
              Set up your first voice agent in an afternoon. No engineers, no scripts, no hold music.
            </p>
            <div className="dt-pricing-cta-buttons">
              <a
                href="#plans"
                className="dt-cta-pill dt-cta-white"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing#plans');
                }}
              >
                Get started
              </a>
              <a
                href="/demo"
                className="dt-cta-pill dt-cta-outline-white"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/demo');
                }}
              >
                Book a demo
              </a>
            </div>
          </div>

          <IncomingCallCard className="dt-pricing-cta-incoming" />
        </div>
      </section>
    </div>
  );
}
