import { CUSTOMER_QUOTES, CUSTOMER_STATS, CUSTOMER_STORIES } from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { Spinner } from './Spinner';

export function CustomersPage({ onNavigate }) {
  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Customers hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Customers</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Teams that never</span>
                <br />
                <span className="dt-text-dim">miss a call.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  Clinics, trades, hotels and garages use CallAnswerDesk to answer every call, book more
                  work and give their people their day back.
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
                    Book a demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Story: full-width bento panel */}
      <section className="dt-product-section dt-bento-top-gap" data-framer-name="Featured story">
        <div className="dt-cust-featured-panel">
          <div className="dt-cust-featured-side">
            <p className="dt-label-13">Featured story</p>
            <div className="dt-cust-featured-copy">
              <h2 className="dt-h3-34">
                <span>Juniper Dental books</span>
                <br />
                <span className="dt-text-dim">311 visits a week.</span>
              </h2>
              <p className="dt-panel-body">
                A four-chair practice in Austin stopped sending calls to voicemail and filled its
                book within a month.
              </p>
              <a
                href="/demo"
                className="dt-cta-pill dt-cta-dark"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/demo');
                }}
              >
                Read the story
              </a>
            </div>
          </div>

          <div className="dt-cust-featured-media">
            <img
              src="/images/uc-dental.jpg"
              alt="Patient smiling at her dentist in a bright clinic that books visits with CallAnswerDesk"
            />
            <div className="dt-cust-featured-glass">
              <strong>311</strong>
              <span>Visits booked by voice each week</span>
            </div>
          </div>
        </div>
      </section>

      {/* In numbers: open hairline-divided stats */}
      <section className="dt-split-section" data-framer-name="In numbers">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">In numbers</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-open-stats-head">
              <h2 className="dt-h2-64">
                <span>Small teams,</span>
                <br />
                <span className="dt-text-dim">big phone lines.</span>
              </h2>
            </div>
            <div className="dt-open-stats-grid">
              {CUSTOMER_STATS.map((stat) => (
                <div key={stat.label} className="dt-open-stat-cell">
                  <span className="dt-open-stat-label">{stat.label}</span>
                  <strong className="dt-open-stat-val">{stat.value}</strong>
                  <p className="dt-text-dim">{stat.caption}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stories: 3x2 gradient tile cards */}
      <section className="dt-split-section" data-framer-name="Stories">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Stories</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Stories from</span>
                <br />
                <span className="dt-text-dim">the front desk.</span>
              </h2>

              <div className="dt-cust-stories-grid">
                {CUSTOMER_STORIES.map((story) => (
                  <article key={story.title} className="dt-cust-story-item">
                    <div className={`dt-cust-story-tile ${story.tone}`}>
                      <div className="dt-cust-tile-top">
                        <span className="dt-uc-tag-white is-static">{story.industry}</span>
                        <span className="dt-cust-tile-spin" aria-hidden="true">
                          <Spinner dot={3} distance={6} color="#ffffff" duration={1.1} />
                        </span>
                      </div>

                      <div className="dt-cust-tile-glass">
                        {story.type === 'stat' && (
                          <div className="dt-cust-story-stat">
                            <strong>{story.metric}</strong>
                            <span>{story.metricSub}</span>
                          </div>
                        )}
                        {story.type === 'chat' && (
                          <div className="dt-cust-story-chat-glass">
                            <p className="is-caller">
                              <b>Caller</b>
                              {story.caller}
                            </p>
                            <p className="is-agent">
                              <b>Agent</b>
                              {story.agent}
                            </p>
                          </div>
                        )}
                        {story.type === 'audio' && (
                          <div className="dt-cust-story-audio-glass">
                            <div className="dt-cust-audio-row">
                              <span className="dt-cust-play" aria-hidden="true">
                                <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                                  <path d="M1 1L9 6L1 11V1Z" fill="#050409" />
                                </svg>
                              </span>
                              <span className="dt-cust-wave-white" aria-hidden="true">
                                {[8, 16, 12, 22, 10, 20, 14, 24, 12, 18, 9, 15, 20, 11].map(
                                  (h, i) => (
                                    <i key={i} style={{ height: h }} />
                                  )
                                )}
                              </span>
                            </div>
                            <span className="dt-cust-audio-label">{story.audioLabel}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="dt-cust-story-foot">
                      <h3>{story.title}</h3>
                      <span className="dt-text-dim">{story.meta}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="dt-split-section" data-framer-name="In their words">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">In their words</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>What it feels like</span>
                <br />
                <span className="dt-text-dim">on the other end.</span>
              </h2>

              <div className="dt-cust-quotes-grid">
                {CUSTOMER_QUOTES.map((q) => (
                  <article key={q.name} className="dt-cust-quote-card">
                    <p className="dt-cust-quote-text">“{q.quote}”</p>
                    <div className="dt-cust-quote-person">
                      <img src={q.src} alt={q.name} />
                      <div>
                        <strong>{q.name}</strong>
                        <span className="dt-text-dim">{q.role}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
