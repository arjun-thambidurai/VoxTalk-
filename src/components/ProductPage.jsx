import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DASHBOARD_CALLS,
  PRODUCT_FAQS,
  PRODUCT_HANDOFF_QUEUE,
  PRODUCT_KNOWLEDGE_DOCS,
  PRODUCT_STATS,
  VOICES,
} from '../data/siteData';
import { ElevenLabsTtsPlayer } from '../voice/elevenLabsTts';
import { CtaBandSection } from './CtaBandSection';
import { FaqsSection } from './FaqsSection';
import { CheckGreenIcon, DownloadSmallIcon, PhoneSmallIcon } from './Icons';
import { Spinner } from './Spinner';

export function ProductPage({ onNavigate }) {
  const [selectedVoice, setSelectedVoice] = useState('Mateo');
  const [playingVoiceId, setPlayingVoiceId] = useState(null);
  const [loadingVoiceId, setLoadingVoiceId] = useState(null);
  const [knowHover, setKnowHover] = useState(false);
  const [handoffHover, setHandoffHover] = useState(false);
  const playerRef = useRef(null);
  const currentVoice = VOICES.find((v) => v.id === selectedVoice) || VOICES[1];

  useEffect(() => {
    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  const playVoiceSample = useCallback((voice) => {
    if (!voice) return;
    if (!playerRef.current) {
      playerRef.current = new ElevenLabsTtsPlayer();
    }
    setLoadingVoiceId(voice.id);
    setPlayingVoiceId(null);
    playerRef.current
      .speak(voice.sampleText, {
        voiceId: voice.elevenVoiceId,
        onStart: () => {
          setLoadingVoiceId(null);
          setPlayingVoiceId(voice.id);
        },
        onEnd: () => {
          setLoadingVoiceId(null);
          setPlayingVoiceId(null);
        },
      })
      .then((res) => {
        if (!res.ok && !res.aborted) {
          setLoadingVoiceId(null);
          setPlayingVoiceId(null);
        }
      });
  }, []);

  const handleHearVoicesClick = () => {
    if (playingVoiceId || loadingVoiceId) {
      playerRef.current?.cancel();
      setLoadingVoiceId(null);
      setPlayingVoiceId(null);
      return;
    }
    playVoiceSample(currentVoice);
  };

  const handleSelectVoice = (voice) => {
    setSelectedVoice(voice.id);
    playVoiceSample(voice);
  };

  return (
    <div className="dt-subpage">
      {/* Split Hero */}
      <section className="dt-split-section dt-subpage-hero" data-framer-name="Product hero">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Product</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-subpage-title-block">
              <h1 className="dt-display-xl">
                <span>One agent.</span>
                <br />
                <span className="dt-text-dim">Every caller.</span>
              </h1>
              <div className="dt-subpage-hero-row">
                <p className="dt-subpage-intro">
                  CallAnswerDesk answers, books, follows up and reports back in a natural voice, inside the
                  tools you already use.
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

      {/* Bento Showcase */}
      <section className="dt-product-section dt-bento-top-gap" data-framer-name="Product bento">
        {/* Live calls */}
        <div className="dt-receptionist-panel" data-framer-name="Live calls">
          <div className="dt-receptionist-side">
            <div className="dt-receptionist-top">
              <p className="dt-label-13">Live calls</p>
            </div>
            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>Every call on one</span>
                <br />
                <span className="dt-text-dim">calm, live screen.</span>
              </h2>
              <p className="dt-panel-body">
                Watch calls as they happen, step in with one tap, or let the agent finish the job
                and file the notes.
              </p>
            </div>
            <div className="dt-panel-spinner-mobile" aria-hidden="true">
              <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
            </div>
          </div>

          <div className="dt-dashboard-area">
            <div className="dt-dashboard-shell">
              <div className="dt-dashboard-toolbar">
                <div className="dt-dashboard-left">
                  <div className="dt-dashboard-spinner">
                    <Spinner dot={3.5} distance={7.5} color="#ffffff" duration={1} />
                  </div>
                  <p className="dt-dashboard-crumb">
                    <span className="dt-crumb-dim">Dashboard / </span>
                    <span className="dt-crumb-white">Juniper Dental</span>
                  </p>
                </div>
                <div className="dt-dashboard-actions">
                  <span className="dt-mini-live">
                    <i className="dt-live-dot" aria-hidden="true" />
                    <span>4 live</span>
                  </span>
                  <span className="dt-mini-orange">+ New agent</span>
                  <span className="dt-mini-dark">Export</span>
                </div>
              </div>
              <div className="dt-dashboard-grid">
                {DASHBOARD_CALLS.map((card) => (
                  <div key={card.status} className="dt-dash-card">
                    <img
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      style={{ objectPosition: card.objectPosition }}
                    />
                    <div className="dt-dash-card-icons" aria-hidden="true">
                      <span className="dt-circle-white">
                        <PhoneSmallIcon color="#050409" size={12} />
                      </span>
                      <span className="dt-circle-orange">
                        <DownloadSmallIcon color="#ffffff" size={12} />
                      </span>
                    </div>
                    <div className="dt-dash-status-pill">
                      <i
                        className={`dt-status-sq ${card.live ? 'is-live' : 'is-ok'}`}
                        aria-hidden="true"
                      />
                      <span>{card.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Knowledge + Handoff dual row */}
        <div className="dt-dual-row">
          {/* Knowledge */}
          <div
            className={`dt-half-panel ${knowHover ? 'is-hovered' : ''}`}
            data-framer-name="Knowledge"
            onMouseEnter={() => setKnowHover(true)}
            onMouseLeave={() => setKnowHover(false)}
          >
            <div className="dt-half-top">
              <p className="dt-label-13">Knowledge</p>
              <div className="dt-collage-area">
                <div className="dt-collage">
                  <div className="dt-sched-calendar dt-parallax-left dt-k-docs">
                    <div className="dt-cal-header">
                      <span className="dt-cal-month">Knowledge</span>
                      <span className="dt-k-synced">Synced</span>
                    </div>
                    <div className="dt-k-doc-list">
                      {PRODUCT_KNOWLEDGE_DOCS.map((doc) => (
                        <div key={doc.name} className="dt-k-doc-item">
                          <span className="dt-k-check" aria-hidden="true">
                            <CheckGreenIcon size={11} />
                          </span>
                          <div>
                            <p className="dt-k-doc-name">{doc.name}</p>
                            <p className="dt-k-doc-time">{doc.updated}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="dt-sched-photo">
                    <img
                      src="/images/orbit-04.jpg"
                      alt="Caller asking a question answered from business docs"
                      loading="lazy"
                      style={{ objectPosition: '50% 25%' }}
                    />
                  </div>

                  <div className="dt-sched-reminder dt-parallax-right">
                    <div className="dt-sms-header">
                      <span className="dt-sms-title">Text reminder</span>
                      <span className="dt-sms-time">9:02 am</span>
                    </div>
                    <div className="dt-sms-bubble">
                      Yes, we take Delta Dental. A cleaning is $95 before insurance.
                    </div>
                    <div className="dt-sms-reply-row">
                      <span className="dt-sms-reply">Great</span>
                    </div>
                    <div className="dt-sms-status">Confirmed</div>
                  </div>

                  <div className="dt-sched-confirm dt-parallax-left">
                    <div className="dt-confirm-icon is-green">
                      <CheckGreenIcon size={14} />
                    </div>
                    <div className="dt-confirm-text">
                      <p className="dt-confirm-title">Answered in 0.4 s</p>
                      <p className="dt-confirm-sub">Pulled from Insurance FAQ</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>Learns your business</span>
                <br />
                <span className="dt-text-dim">in an afternoon.</span>
              </h2>
              <p className="dt-panel-body">
                Point it at your site, price list and policies. It answers like your best
                front-desk person.
              </p>
            </div>

            <div className="dt-corner-spinner" aria-hidden="true">
              <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
            </div>
          </div>

          {/* Handoff */}
          <div
            className={`dt-half-panel ${handoffHover ? 'is-hovered' : ''}`}
            data-framer-name="Handoff"
            onMouseEnter={() => setHandoffHover(true)}
            onMouseLeave={() => setHandoffHover(false)}
          >
            <div className="dt-half-top">
              <p className="dt-label-13">Handoff</p>
              <div className="dt-collage-area">
                <div className="dt-collage">
                  <div className="dt-outbound-queue dt-parallax-left">
                    {PRODUCT_HANDOFF_QUEUE.map((row, idx) => (
                      <div
                        key={row.name}
                        className={`dt-lead-row ${row.urgent ? 'is-active' : ''} ${idx === 2 ? 'has-border' : ''}`}
                      >
                        <img src={row.src} alt={row.name} loading="lazy" className="dt-lead-avatar" />
                        <div className="dt-lead-info">
                          <p className="dt-lead-name">{row.name}</p>
                          <p className="dt-lead-detail">{row.detail}</p>
                        </div>
                        <span className={`dt-lead-badge ${row.urgent ? 'is-orange' : ''}`}>
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="dt-outbound-photo">
                    <img
                      src="/images/product-doctor.jpg"
                      alt="Dr. Patel ready to accept an urgent call transfer"
                      loading="lazy"
                      style={{ objectPosition: '50% 20%' }}
                    />
                  </div>

                  <div className="dt-outbound-confirm dt-parallax-left">
                    <div className="dt-confirm-icon is-orange">
                      <PhoneSmallIcon color="#02CCFE" size={14} />
                    </div>
                    <div className="dt-confirm-text">
                      <p className="dt-confirm-title">Handed off in 4 s</p>
                      <p className="dt-confirm-sub">Summary sent to Dr. Patel</p>
                    </div>
                  </div>

                  <div className="dt-sched-reminder dt-parallax-right dt-h-transfer">
                    <div className="dt-h-transfer-top">
                      <img
                        src="/images/product-doctor.jpg"
                        alt="Dr. Patel"
                        loading="lazy"
                        className="dt-h-transfer-avatar"
                      />
                      <div className="dt-h-transfer-meta">
                        <span className="dt-h-transfer-kicker">Transferring</span>
                        <p className="dt-h-transfer-name">Dr. Patel</p>
                      </div>
                    </div>
                    <div className="dt-sms-bubble">
                      Caller has a cracked tooth and pain since last night. Wants a slot today.
                    </div>
                    <div className="dt-h-transfer-btns">
                      <span className="dt-h-accept">Accept</span>
                      <span className="dt-h-decline">Decline</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dt-panel-copy">
              <h2 className="dt-h3-34">
                <span>Knows when a human</span>
                <br />
                <span className="dt-text-dim">should take over.</span>
              </h2>
              <p className="dt-panel-body">
                Set the rules. Urgent or unsure calls go to the right person with a summary, never a
                cold transfer.
              </p>
            </div>

            <div className="dt-corner-spinner" aria-hidden="true">
              <Spinner dot={4} distance={9} color="var(--token-a8DhV4mLE, #050409)" duration={1} />
            </div>
          </div>
        </div>
      </section>

      {/* Under the hood: open hairline-divided stats */}
      <section className="dt-split-section" data-framer-name="Under the hood">
        <div className="dt-split-inner">
          <div className="dt-split-left">
            <p className="dt-eyebrow">Under the hood</p>
          </div>
          <div className="dt-split-right">
            <div className="dt-open-stats-head">
              <h2 className="dt-h2-64">
                <span>Fast enough to</span>
                <br />
                <span className="dt-text-dim">feel human.</span>
              </h2>
            </div>
            <div className="dt-open-stats-grid">
              {PRODUCT_STATS.map((stat) => (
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

      {/* Full-bleed gradient Voices band (matches Step 03 purple->orange) */}
      <section className="dt-step-card dt-step-03 dt-band-section" data-framer-name="Voices">
        <div className="dt-step-top">
          <h2 className="dt-step-h3">
            A voice that
            <br />
            fits your brand.
          </h2>
          <p className="dt-step-num" aria-hidden="true">
            40+
          </p>
        </div>

        <div className="dt-step-details-wrap">
          <div className="dt-step-details">
            <div className="dt-step-col-left">
              <p className="dt-step-eyebrow">Voice library</p>
              <p className="dt-step-lead">
                <span>Every voice is </span>
                <span className="dt-step-lead-muted">
                  tuned for phone calls, not podcasts.
                </span>
              </p>
            </div>
            <div className="dt-step-col-right">
              <p className="dt-step-eyebrow">Clone your own voice on Scale</p>
            </div>
          </div>
          <div className="dt-step-cta-row">
            <button
              type="button"
              className="dt-cta-pill dt-cta-white-s"
              onClick={handleHearVoicesClick}
              aria-pressed={Boolean(playingVoiceId || loadingVoiceId)}
            >
              {loadingVoiceId
                ? `Loading ${currentVoice.name}…`
                : playingVoiceId
                  ? `Playing ${currentVoice.name} · Stop`
                  : 'Hear the voices'}
            </button>
          </div>
        </div>

        <div className="dt-step-glass">
          <div className="dt-step-glass-head">
            <h3 className="dt-glass-h3">Choose a voice</h3>
            <p className="dt-glass-sub">{currentVoice.line}</p>
          </div>
          <div className="dt-voice-row" role="radiogroup" aria-label="Choose a voice">
            {VOICES.map((voice) => {
              const selected = voice.id === selectedVoice;
              return (
                <button
                  key={voice.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`dt-voice-card ${selected ? 'is-selected' : ''}`}
                  onClick={() => handleSelectVoice(voice)}
                >
                  <img
                    src={voice.src}
                    alt={voice.alt}
                    loading="lazy"
                    style={{ objectPosition: voice.objectPosition }}
                  />
                  <div className="dt-voice-fade" aria-hidden="true" />
                  <span
                    className={`dt-voice-radio ${selected ? 'is-selected' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="dt-voice-meta">
                    <span className="dt-voice-name">{voice.name}</span>
                    <span className="dt-voice-trait">{voice.trait}</span>
                  </span>
                  <span
                    className={`dt-voice-ring ${selected ? 'is-selected' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <FaqsSection
        id="product-faqs"
        eyebrow="FAQs"
        headingLead="Product questions,"
        headingMuted="answered."
        items={PRODUCT_FAQS}
        idPrefix="product-faq"
      />

      <CtaBandSection onNavigate={onNavigate} />
    </div>
  );
}
