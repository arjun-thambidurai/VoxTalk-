import { useEffect, useRef, useState } from 'react';
import { VOICES } from '../data/siteData';
import { ElevenLabsTtsPlayer } from '../voice/elevenLabsTts';
import { CheckGreenIcon, DownloadSmallIcon, SparklineSvg } from './Icons';
import { Spinner } from './Spinner';
import { Waveform } from './Waveform';

const MONTH_MAP = {
  resolved: { weekly: '82%', monthly: '85%' },
  bookedLabel: { weekly: 'Booked this week', monthly: 'Booked this month' },
  bookedCount: { weekly: '311', monthly: '1,284' },
  revenue: { weekly: '$18.4k', monthly: '$74.9k' },
};

function CountUpValue({ target, triggered, triggerKey }) {
  const [display, setDisplay] = useState(target);
  const finishedRef = useRef(false);

  useEffect(() => {
    setDisplay(target);
  }, [target, triggerKey]);

  useEffect(() => {
    if (!triggered || finishedRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      finishedRef.current = true;
      return;
    }

    const match = target.match(/^([$€£~<>+\-−]?\s?)(\d[\d,]*(?:\.\d+)?)(\s?(?:[a-zA-Z]{1,3}|%)?\+?)$/);
    if (!match) return;
    const pre = match[1];
    const numStr = match[2];
    const suf = match[3];
    const hasComma = numStr.includes(',');
    const to = parseFloat(numStr.replace(/,/g, ''));
    const dec = (numStr.split('.')[1] || '').length;
    if (!to) return;

    finishedRef.current = true;
    const duration = 1800;
    const start = performance.now();
    let raf = 0;

    const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const val = to * easeOutExpo(elapsed);
      const formatted = hasComma
        ? Math.round(val).toLocaleString('en-US')
        : val.toFixed(dec);
      setDisplay(`${pre}${formatted}${suf}`);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    setDisplay(`${pre}${(0).toFixed(dec)}${suf}`);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [triggered]);

  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{display}</span>;
}

export function StepsSection({ onNavigate }) {
  const [selectedVoice, setSelectedVoice] = useState('Mateo');
  const [step2VisibleCount, setStep2VisibleCount] = useState(3);
  const [step2Seconds, setStep2Seconds] = useState(8);
  const [step2BarRevealed, setStep2BarRevealed] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [step4Visible, setStep4Visible] = useState(false);

  const step2Ref = useRef(null);
  const step4Ref = useRef(null);
  const voicePlayerRef = useRef(null);

  const currentVoice = VOICES.find((v) => v.id === selectedVoice) || VOICES[1];

  useEffect(() => {
    return () => {
      voicePlayerRef.current?.destroy();
      voicePlayerRef.current = null;
    };
  }, []);

  const handleVoiceSelect = (voice) => {
    setSelectedVoice(voice.id);
    if (!voicePlayerRef.current) {
      voicePlayerRef.current = new ElevenLabsTtsPlayer();
    }
    voicePlayerRef.current.speak(voice.sampleText, { voiceId: voice.elevenVoiceId });
  };

  useEffect(() => {
    const el = step2Ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStep2BarRevealed(true);
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStep2VisibleCount(3);
      setStep2BarRevealed(true);
      return;
    }

    let timers = [];
    let loopId = 0;
    let clockId = 0;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        obs.disconnect();
        setStep2BarRevealed(true);

        const playCycle = () => {
          timers.forEach(clearTimeout);
          timers = [];
          setStep2VisibleCount(0);
          timers.push(setTimeout(() => setStep2VisibleCount(1), 400));
          timers.push(setTimeout(() => setStep2VisibleCount(2), 1700));
          timers.push(setTimeout(() => setStep2VisibleCount(3), 3000));
        };

        playCycle();
        loopId = setInterval(playCycle, 6500);
        clockId = setInterval(() => {
          setStep2Seconds((s) => (s + 1) % 60);
        }, 1000);
      },
      { threshold: 0.25 },
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      timers.forEach(clearTimeout);
      clearInterval(loopId);
      clearInterval(clockId);
    };
  }, []);

  useEffect(() => {
    const el = step4Ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStep4Visible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStep4Visible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const periodKey = monthly ? 'monthly' : 'weekly';

  return (
    <>
      <section id="steps" className="dt-steps-head" data-framer-name="Steps head">
        <div className="dt-steps-head-inner">
          <h2 className="dt-h2-64 dt-steps-head-title">
            From first ring to resolved in four steps.
          </h2>
          <div className="dt-steps-head-sub">
            <p className="dt-steps-sub-strong">Live in an afternoon.</p>
            <p className="dt-steps-sub-dim">No engineers, no scripts to write.</p>
          </div>
        </div>
      </section>

      <section id="four-steps" className="dt-four-steps" data-framer-name="Steps">
        {/* STEP 01 */}
        <div className="dt-step-card dt-step-01" data-framer-name="Step 01">
          <div className="dt-step-top">
            <h3 className="dt-step-h3">
              Pick a voice
              <br />
              and a name.
            </h3>
            <p className="dt-step-num" aria-hidden="true">
              01
            </p>
          </div>

          <div className="dt-step-details-wrap">
            <div className="dt-step-details">
              <div className="dt-step-col-left">
                <p className="dt-step-eyebrow">40+ natural voices</p>
                <p className="dt-step-lead">
                  <span>Choose how your </span>
                  <span className="dt-step-lead-muted">
                    agent sounds, from accent to pace.
                  </span>
                </p>
              </div>
              <div className="dt-step-col-right">
                <p className="dt-step-eyebrow">Any language, any accent</p>
              </div>
            </div>
            <div className="dt-step-cta-row">
              <a
                href="/pricing"
                className="dt-cta-pill dt-cta-white-s"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
              >
                Get started
              </a>
            </div>
          </div>

          <div className="dt-step-glass">
            <div className="dt-step-glass-head">
              <h3 className="dt-glass-h3">Choose a voice</h3>
              <p className="dt-glass-sub" data-framer-name="Voice line">
                {currentVoice.line}
              </p>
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
                    onClick={() => handleVoiceSelect(voice)}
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
        </div>

        {/* STEP 02 */}
        <div ref={step2Ref} className="dt-step-card dt-step-02" data-framer-name="Step 02">
          <div className="dt-step-top">
            <h3 className="dt-step-h3">
              It answers
              <br />
              the phone.
            </h3>
            <p className="dt-step-num" aria-hidden="true">
              02
            </p>
          </div>

          <div className="dt-step-details-wrap">
            <div className="dt-step-details">
              <div className="dt-step-col-left">
                <p className="dt-step-eyebrow">Picks up in 0.3 s</p>
                <p className="dt-step-lead">
                  <span>Understands the </span>
                  <span className="dt-step-lead-muted">
                    caller, even over a noisy line.
                  </span>
                </p>
              </div>
              <div className="dt-step-col-right">
                <p className="dt-step-eyebrow">Learns your FAQs and prices</p>
              </div>
            </div>
            <div className="dt-step-cta-row">
              <a
                href="/pricing"
                className="dt-cta-pill dt-cta-white-s"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
              >
                Get started
              </a>
            </div>
          </div>

          <div className="dt-step-glass">
            <div className="dt-step2-grid">
              <div className="dt-live-call-card" data-framer-name="Live call">
                <div className="dt-transcript">
                  <div className="dt-transcript-head">
                    <span>Live call</span>
                    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                      00:{String(step2Seconds).padStart(2, '0')}
                    </span>
                  </div>

                  <div
                    className={`dt-transcript-msg ${step2VisibleCount >= 1 ? 'is-shown' : ''}`}
                  >
                    <p className="dt-msg-role">Caller</p>
                    <p className="dt-msg-text">
                      Hi, do you have anything for a cleaning this week?
                    </p>
                  </div>

                  <div
                    className={`dt-transcript-msg ${step2VisibleCount >= 2 ? 'is-shown' : ''}`}
                  >
                    <p className="dt-msg-role is-agent">Agent</p>
                    <p className="dt-msg-text">
                      We do. Thursday at 3:40 or Friday at 9:00. Which suits you?
                    </p>
                  </div>

                  <div
                    className={`dt-transcript-msg ${step2VisibleCount >= 3 ? 'is-shown' : ''}`}
                  >
                    <p className="dt-msg-role">Caller</p>
                    <p className="dt-msg-text">Thursday, please.</p>
                  </div>
                </div>

                <div className="dt-step2-wave">
                  <Waveform
                    count={50}
                    barWidth={3}
                    gap={3}
                    radius={2}
                    color="rgb(255, 255, 255)"
                    barOpacity={0.85}
                    base={20}
                    amp={75}
                    duration={1}
                    delayStep={0.1}
                  />
                </div>
              </div>

              <div className="dt-step2-cards">
                <div className="dt-step2-white-card">
                  <p className="dt-step2-card-label">Intent</p>
                  <div className="dt-intent-bottom">
                    <p className="dt-step2-card-title">Book a cleaning</p>
                    <div className="dt-conf-track">
                      <div
                        className={`dt-conf-fill ${step2BarRevealed ? 'is-revealed' : ''}`}
                      />
                    </div>
                    <p className="dt-step2-card-note">96% confident</p>
                  </div>
                </div>

                <div className="dt-step2-white-card">
                  <p className="dt-step2-card-label">Calendar</p>
                  <div className="dt-slot-bottom">
                    <div className="dt-slot-list">
                      <div className="dt-slot-pill is-selected">Thu 3:40</div>
                      <div className="dt-slot-pill">Fri 9:00</div>
                      <div className="dt-slot-pill">Fri 2:15</div>
                    </div>
                    <p className="dt-step2-card-note">3 open slots found</p>
                  </div>
                </div>

                <div className="dt-step2-photo-card">
                  <img
                    src="/images/step2-sam.jpg"
                    alt="Returning dental patient on a call at a cafe"
                    loading="lazy"
                  />
                  <div className="dt-step2-photo-grad" aria-hidden="true" />
                  <p className="dt-step2-photo-label">Caller</p>
                  <div className="dt-step2-photo-meta">
                    <p className="dt-step2-photo-name">Sam Lee</p>
                    <p className="dt-step2-photo-sub">Returning patient, last visit in May</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 03 */}
        <div className="dt-step-card dt-step-03" data-framer-name="Step 03">
          <div className="dt-step-top">
            <h3 className="dt-step-h3">
              It gets the
              <br />
              job done.
            </h3>
            <p className="dt-step-num" aria-hidden="true">
              03
            </p>
          </div>

          <div className="dt-step-details-wrap">
            <div className="dt-step-details">
              <div className="dt-step-col-left">
                <p className="dt-step-eyebrow">120+ integrations</p>
                <p className="dt-step-lead">
                  <span>Books, updates </span>
                  <span className="dt-step-lead-muted">
                    and charges inside your own tools.
                  </span>
                </p>
              </div>
              <div className="dt-step-col-right">
                <p className="dt-step-eyebrow">Calendar, CRM, payments</p>
              </div>
            </div>
            <div className="dt-step-cta-row">
              <a
                href="/pricing"
                className="dt-cta-pill dt-cta-white-s"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
              >
                Get started
              </a>
            </div>
          </div>

          <div className="dt-step-glass dt-step3-glass">
            <div className="dt-step3-row">
              <div className="dt-step3-card">
                <div className="dt-step3-check">
                  <CheckGreenIcon size={16} />
                </div>
                <p className="dt-step3-label">Calendar</p>
                <div className="dt-step3-bottom">
                  <p className="dt-step3-title">Thu, 3:40 pm</p>
                  <p className="dt-step3-sub">Cleaning booked with Dr. Patel</p>
                </div>
              </div>

              <div className="dt-step3-card">
                <div className="dt-step3-check">
                  <CheckGreenIcon size={16} />
                </div>
                <p className="dt-step3-label">CRM</p>
                <div className="dt-step3-bottom">
                  <p className="dt-step3-title">Record updated</p>
                  <p className="dt-step3-sub">Notes and call summary saved</p>
                </div>
              </div>

              <div className="dt-step3-photo-card">
                <img
                  src="/images/step3-deposit.jpg"
                  alt="Customer paying a deposit over the phone"
                  loading="lazy"
                />
                <div className="dt-step3-photo-grad" aria-hidden="true" />
                <div className="dt-step3-check">
                  <CheckGreenIcon size={16} />
                </div>
                <p className="dt-step3-label is-white">Payment</p>
                <div className="dt-step3-bottom">
                  <p className="dt-step3-title is-white">$45 deposit</p>
                  <p className="dt-step3-sub is-white-muted">Taken securely over the phone</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 04 */}
        <div ref={step4Ref} className="dt-step-card dt-step-04" data-framer-name="Step 04">
          <div className="dt-step-top">
            <h3 className="dt-step-h3">
              It reports
              <br />
              back to you.
            </h3>
            <p className="dt-step-num" aria-hidden="true">
              04
            </p>
          </div>

          <div className="dt-step-details-wrap">
            <div className="dt-step-details">
              <div className="dt-step-col-left">
                <p className="dt-step-eyebrow">Summaries after every call</p>
                <p className="dt-step-lead">
                  <span>See every call, </span>
                  <span className="dt-step-lead-muted">
                    outcome and dollar in one place.
                  </span>
                </p>
              </div>
              <div className="dt-step-col-right">
                <p className="dt-step-eyebrow">Hands off to a human with context</p>
              </div>
            </div>
            <div className="dt-step-cta-row">
              <a
                href="/pricing"
                className="dt-cta-pill dt-cta-white-s"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/pricing');
                }}
              >
                Get started
              </a>
            </div>
          </div>

          <div className="dt-step-glass dt-step4-glass">
            <div className="dt-report-toolbar-row">
              <div className="dt-report-toolbar">
                <div className="dt-report-status">
                  <div className="dt-report-spinner">
                    <Spinner dot={4.5} distance={8} color="rgb(5, 4, 9)" duration={1} />
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-label="Show this month"
                  aria-checked={monthly}
                  className={`dt-report-toggle ${monthly ? 'is-on' : ''}`}
                  onClick={() => setMonthly((m) => !m)}
                >
                  <span className="dt-report-knob" />
                </button>

                <span className="dt-report-pill-outline">248 calls</span>
                <span className="dt-report-pill-solid">+ Agent</span>

                <span className="dt-report-download" aria-hidden="true">
                  <DownloadSmallIcon color="#050409" size={14} />
                </span>

                <img
                  src="/images/caller-imani.jpg"
                  alt="Portrait of a team member in the CallAnswerDesk call report"
                  loading="lazy"
                  className="dt-report-avatar"
                />
              </div>
            </div>

            <div className="dt-reports-grid">
              <div className="dt-report-card is-primary">
                <p className="dt-report-label is-dark">Resolved by AI</p>
                <div className="dt-report-detail">
                  <p className="dt-report-value is-dark">
                    <CountUpValue
                      target={MONTH_MAP.resolved[periodKey]}
                      triggered={step4Visible}
                      triggerKey={periodKey}
                    />
                  </p>
                  <div className="dt-sparkline-box">
                    <SparklineSvg />
                  </div>
                </div>
              </div>

              <div className="dt-report-card">
                <p className="dt-report-label">{MONTH_MAP.bookedLabel[periodKey]}</p>
                <p className="dt-report-value">
                  <CountUpValue
                    target={MONTH_MAP.bookedCount[periodKey]}
                    triggered={step4Visible}
                    triggerKey={periodKey}
                  />
                </p>
              </div>

              <div className="dt-report-card">
                <p className="dt-report-label">Missed calls</p>
                <p className="dt-report-value">0</p>
              </div>

              <div className="dt-report-card">
                <p className="dt-report-label">New revenue</p>
                <p className="dt-report-value">
                  <CountUpValue
                    target={MONTH_MAP.revenue[periodKey]}
                    triggered={step4Visible}
                    triggerKey={periodKey}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
