import { useRef, useState } from 'react';
import { BLOG_CATEGORIES, BLOG_FEATURED, BLOG_POSTS } from '../data/siteData';
import { CtaBandSection } from './CtaBandSection';
import { FieldErrorPill, shakeFieldElement } from './FieldValidation';
import { Spinner } from './Spinner';

export function BlogPage({ onNavigate }) {
  const [activeCat, setActiveCat] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [errorTrigger, setErrorTrigger] = useState(0);
  const [pillShown, setPillShown] = useState(false);
  const emailFieldRef = useRef(null);
  const emailInputRef = useRef(null);

  const filtered =
    activeCat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCat);

  const scrollToNewsletter = (e) => {
    e.preventDefault();
    const el = document.getElementById('newsletter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const input = emailInputRef.current;
    const trimmed = email.trim();

    if (!trimmed || input?.validity.valueMissing) {
      setErrorMsg('Enter your email address.');
      setErrorTrigger((n) => n + 1);
      shakeFieldElement(emailFieldRef.current);
      input?.focus();
      return;
    }

    if (input?.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Enter a valid email address.');
      setErrorTrigger((n) => n + 1);
      shakeFieldElement(emailFieldRef.current);
      input?.focus();
      return;
    }

    setErrorMsg('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Blog hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Blog</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>Notes from the</span>
                <br />
                <span className="dt-text-dim">front desk.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  Field notes on voice AI, small business phone lines and what we learn from
                  millions of answered calls.
                </p>
                <div className="dt-subpage-actions">
                  <a
                    href="#newsletter"
                    className="dt-cta-pill dt-cta-dark"
                    onClick={scrollToNewsletter}
                  >
                    Subscribe
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section className="dt-product-section dt-bento-top-gap" data-framer-name="Featured post">
        <article className="dt-blog-featured-panel">
          <div className="dt-blog-featured-tile dt-step-01">
            <div className="dt-cust-tile-top">
              <span className="dt-uc-tag-white is-static">{BLOG_FEATURED.category}</span>
              <span className="dt-cust-tile-spin" aria-hidden="true">
                <Spinner dot={3} distance={6} color="#ffffff" duration={1.1} />
              </span>
            </div>

            <div className="dt-cust-tile-glass dt-blog-featured-chat">
              <div className="dt-cust-story-chat-glass">
                <p className="is-caller">
                  <b>Caller</b>
                  {BLOG_FEATURED.caller}
                </p>
                <p className="is-agent">
                  <b>Agent</b>
                  {BLOG_FEATURED.agent}
                </p>
              </div>
            </div>
          </div>

          <div className="dt-blog-featured-copy">
            <div className="dt-blog-featured-body">
              <span className="dt-blog-meta-pill">
                {BLOG_FEATURED.category} · {BLOG_FEATURED.readTime}
              </span>
              <h2 className="dt-blog-featured-title">{BLOG_FEATURED.title}</h2>
              <p className="dt-subpage-intro">{BLOG_FEATURED.summary}</p>
            </div>

            <div className="dt-blog-author">
              <img src={BLOG_FEATURED.avatar} alt={`Portrait of ${BLOG_FEATURED.author}`} />
              <div>
                <strong>{BLOG_FEATURED.author}</strong>
                <span className="dt-text-dim">
                  {BLOG_FEATURED.role} · {BLOG_FEATURED.date}
                </span>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* All posts */}
      <section className="dt-split-section" data-framer-name="All posts">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">All posts</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-section-body">
              <h2 className="dt-h2-64">
                <span>Everything we</span>
                <br />
                <span className="dt-text-dim">have learned.</span>
              </h2>

              <div className="dt-int-filters" role="tablist" aria-label="Blog categories">
                {BLOG_CATEGORIES.map((cat) => (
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

              <div className="dt-cust-stories-grid">
                {filtered.map((post) => (
                  <article key={post.title} className="dt-cust-story-item">
                    <div className={`dt-cust-story-tile ${post.tone}`}>
                      <div className="dt-cust-tile-top">
                        <span className="dt-uc-tag-white is-static">{post.category}</span>
                        <span className="dt-cust-tile-spin" aria-hidden="true">
                          <Spinner dot={3} distance={6} color="#ffffff" duration={1.1} />
                        </span>
                      </div>

                      <div className="dt-cust-tile-glass">
                        {post.type === 'stat' && (
                          <div className="dt-cust-story-stat">
                            <strong>{post.metric}</strong>
                            <span>{post.metricSub}</span>
                          </div>
                        )}
                        {post.type === 'chat' && (
                          <div className="dt-cust-story-chat-glass">
                            <p className="is-caller">
                              <b>Caller</b>
                              {post.caller}
                            </p>
                            <p className="is-agent">
                              <b>Agent</b>
                              {post.agent}
                            </p>
                          </div>
                        )}
                        {post.type === 'audio' && (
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
                            <span className="dt-cust-audio-label">{post.audioLabel}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="dt-cust-story-foot">
                      <h3>{post.title}</h3>
                      <p className="dt-blog-card-desc dt-text-dim">{post.desc}</p>
                      <span className="dt-text-dim">{post.meta}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="dt-split-section" data-framer-name="Newsletter">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Newsletter</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-blog-newsletter-body">
              <h2 className="dt-h2-64">
                <span>One email,</span>
                <br />
                <span className="dt-text-dim">once a month.</span>
              </h2>

              {subscribed ? (
                <div className="dt-blog-subscribed" role="status">
                  <strong>You are subscribed.</strong>
                  <p className="dt-text-dim">
                    Look out for the next monthly note from the CallAnswerDesk team.
                  </p>
                </div>
              ) : (
                <form
                  className="dt-blog-newsletter-form"
                  onSubmit={handleSubscribe}
                  noValidate
                >
                  <div className="dt-blog-input-row">
                    <div ref={emailFieldRef} className="dt-blog-field" data-slot="field">
                      <label htmlFor="blog-newsletter-email" className="dt-blog-label">
                        Email
                      </label>
                      <input
                        ref={emailInputRef}
                        id="blog-newsletter-email"
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        aria-invalid={errorMsg ? 'true' : undefined}
                        aria-describedby={errorMsg ? 'blog-newsletter-error' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        placeholder="you@business.com"
                        className="dt-blog-input"
                      />
                      <FieldErrorPill
                        id="blog-newsletter-error"
                        message={errorMsg}
                        trigger={errorTrigger}
                        onShownChange={setPillShown}
                      />
                    </div>
                    <div
                      className={`dt-blog-submit-slot ${pillShown ? 'is-shifted' : ''}`}
                    >
                      <button type="submit" className="dt-cta-pill dt-cta-dark">
                        Subscribe
                      </button>
                    </div>
                  </div>
                  <p className={`dt-blog-note dt-text-dim ${pillShown ? 'is-shifted' : ''}`}>
                    The best posts and one call worth hearing. Unsubscribe any time.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
