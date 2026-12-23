import { CHANGELOG_ENTRIES } from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { Spinner } from './Spinner';

export function ChangelogPage({ onNavigate }) {
  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Changelog hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Changelog</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>What is new</span>
                <br />
                <span className="dt-text-dim">in CallAnswerDesk.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  Every improvement to the agent, the dashboard and the API, shipped every two
                  weeks.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="/blog#newsletter"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/blog#newsletter');
                    }}
                  >
                    Subscribe
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Updates Timeline */}
      <section className="dt-split-section" data-framer-name="Updates">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Updates</p>
          </div>
          <div className="dt-split-right dt-cl-list">
            {CHANGELOG_ENTRIES.map((entry) => (
              <article key={entry.version} className="dt-cl-entry">
                <div className="dt-cl-meta">
                  <strong>{entry.date}</strong>
                  <span className="dt-text-dim">{entry.version}</span>
                </div>

                <div className="dt-cl-content">
                  <div className="dt-cl-tags">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`dt-cl-tag ${tag.accent ? 'is-accent' : ''}`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <h2 className="dt-cl-title">{entry.title}</h2>
                  <p className="dt-cl-body dt-text-dim">{entry.body}</p>
                  <ul className="dt-co-bullets">
                    {entry.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  {entry.preview && (
                    <div className={`dt-cl-preview ${entry.preview.tone}`}>
                      <div className="dt-cust-tile-top">
                        <span className="dt-uc-tag-white is-static">{entry.preview.pill}</span>
                        <span className="dt-cust-tile-spin" aria-hidden="true">
                          <Spinner dot={3} distance={6} color="#ffffff" duration={1.1} />
                        </span>
                      </div>

                      <div className="dt-cust-tile-glass dt-cl-preview-glass">
                        {entry.preview.type === 'stat' && (
                          <div className="dt-cust-story-stat">
                            <strong>{entry.preview.metric}</strong>
                            <span>{entry.preview.metricSub}</span>
                          </div>
                        )}
                        {entry.preview.type === 'chat' && (
                          <div className="dt-cust-story-chat-glass">
                            <p className="is-caller">
                              <b>{entry.preview.callerLabel}</b>
                              {entry.preview.caller}
                            </p>
                            <p className="is-agent">
                              <b>{entry.preview.agentLabel}</b>
                              {entry.preview.agent}
                            </p>
                          </div>
                        )}
                        {entry.preview.type === 'audio' && (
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
                            <span className="dt-cust-audio-label">{entry.preview.audioLabel}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
