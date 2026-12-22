import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ORBIT_ITEMS, USE_CASE_PILLS } from '../data/siteData';
import { useVoiceAgent } from '../voice/useVoiceAgent';

function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 40; i++) {
      const val = sampleX(t);
      if (Math.abs(val - x) < 1e-5) break;
      if (val < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return sampleY(t);
  };
}

const EASE_OUT = cubicBezier(0.16, 0.84, 0.24, 1);
const EASE_LISTEN = cubicBezier(0.25, 0.1, 0.25, 1);
const BAR_HEIGHTS = [10, 20, 30, 18, 26, 12, 22];

function getOrbitConfig() {
  if (typeof window === 'undefined') {
    return {
      tileSize: 112,
      radius: 215,
      tileRadius: 40,
      tapSize: 106,
      tapRadius: 24,
      labelSize: 13,
      labelLineHeight: 20,
      startAngle: 0,
      loaderScale: 2.2,
      scale: 1,
    };
  }
  const w = window.innerWidth;
  if (w < 810) {
    const innerW = document.documentElement.clientWidth || w;
    const mobileScale = Math.min(1, Math.max(0.72, (innerW - 108) / 280));
    const mobileTile = innerW < 380 ? 60 : 68;
    return {
      tileSize: mobileTile,
      radius: 140,
      tileRadius: Math.round(mobileTile * 0.35),
      tapSize: innerW < 380 ? 76 : 84,
      tapRadius: innerW < 380 ? 18 : 20,
      labelSize: 12,
      labelLineHeight: 16,
      startAngle: 20,
      loaderScale: 1.7,
      scale: mobileScale,
    };
  }
  if (w < 1200) {
    const tabletScale = Math.min(
      1,
      Math.max(0.78, Math.min(w / 920, (window.innerHeight - 230) / 510)),
    );
    return {
      tileSize: 92,
      radius: 188,
      tileRadius: 33,
      tapSize: 106,
      tapRadius: 24,
      labelSize: 13,
      labelLineHeight: 20,
      startAngle: 20,
      loaderScale: 1.9,
      scale: tabletScale,
    };
  }
  return {
    tileSize: 112,
    radius: 215,
    tileRadius: 40,
    tapSize: 106,
    tapRadius: 24,
    labelSize: 13,
    labelLineHeight: 20,
    startAngle: 0,
    loaderScale: 2.2,
    scale: Math.min(1000, Math.max(680, window.innerHeight)) / 900,
  };
}

export function HeroSection() {
  const [cfg, setCfg] = useState(() => getOrbitConfig());
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'none';
    }
    return 'ring';
  });
  const [activePhoto, setActivePhoto] = useState(0);
  const [loaderRect, setLoaderRect] = useState(null);
  const [heroReady, setHeroReady] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  const tilesRef = useRef([]);
  const tapBtnRef = useRef(null);
  const timerRef = useRef(null);
  const barsRef = useRef([]);
  const sweepModRef = useRef(null);

  const agent = useVoiceAgent({ barsRef });
  const listening = agent.active;
  const orbitStateRef = useRef({
    rot: cfg.startAngle,
    spd: 4 / 1000,
    tgt: 4 / 1000,
    k: Array(9).fill(phase === 'none' ? 1 : 0),
    tw: Array(9).fill(null),
  });
  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;

  const positionTile = (idx) => {
    const el = tilesRef.current[idx];
    if (!el) return;
    const state = orbitStateRef.current;
    const c = cfgRef.current;
    const angle = ((idx * 40 + state.rot) * Math.PI) / 180;
    const r = c.radius * c.scale * state.k[idx];
    el.style.transform = `translate(${(Math.sin(angle) * r).toFixed(2)}px, ${(-Math.cos(angle) * r).toFixed(2)}px) rotate(${ORBIT_ITEMS[idx].rotate}deg)`;
  };

  useEffect(() => {
    const onResize = () => {
      const next = getOrbitConfig();
      cfgRef.current = next;
      setCfg(next);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('none');
      setHeroReady(true);
      orbitStateRef.current.k = Array(9).fill(1);
      tilesRef.current.forEach((el, idx) => {
        if (el) el.style.opacity = '1';
        positionTile(idx);
      });
      return;
    }

    let raf = 0;
    let prev = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - prev);
      prev = now;
      const state = orbitStateRef.current;
      state.spd += (state.tgt - state.spd) * 0.04;
      state.rot = (state.rot + state.spd * dt) % 360;
      for (let i = 0; i < 9; i++) {
        const tw = state.tw[i];
        if (tw) {
          const p = (now - tw.start - tw.delay) / tw.dur;
          if (p <= 0) {
            state.k[i] = tw.from;
          } else if (p < 1) {
            state.k[i] = tw.from + (tw.to - tw.from) * tw.ease(p);
          } else {
            state.k[i] = tw.to;
            state.tw[i] = null;
          }
        }
        positionTile(i);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const measureBtn = () => {
      if (!tapBtnRef.current) return;
      const r = tapBtnRef.current.getBoundingClientRect();
      setLoaderRect({ left: r.left, top: r.top, width: r.width, height: r.height });
    };
    measureBtn();
    document.fonts?.ready?.then(measureBtn);
    window.addEventListener('resize', measureBtn);

    let photoIdx = 0;
    const cycleId = setInterval(() => {
      photoIdx = (photoIdx + 1) % 9;
      setActivePhoto(photoIdx);
    }, 140);

    const startTime = performance.now();
    let countRaf = 0;
    const updateCounter = (now) => {
      const t = Math.min(1, (now - startTime) / 1500);
      if (timerRef.current) {
        timerRef.current.textContent = `${(0.86 * (1 - (1 - t) ** 3)).toFixed(2)} s`;
      }
      if (t < 1) countRaf = requestAnimationFrame(updateCounter);
    };
    countRaf = requestAnimationFrame(updateCounter);

    const t1 = setTimeout(() => {
      clearInterval(cycleId);
      setPhase('answered');
    }, 1500);

    const t2 = setTimeout(() => {
      setPhase('out');
      setHeroReady(true);
      const now = performance.now();
      const state = orbitStateRef.current;
      for (let i = 0; i < 9; i++) {
        state.tw[i] = {
          from: 0,
          to: 1,
          start: now,
          delay: i * 55,
          dur: 1250,
          ease: EASE_OUT,
        };
        const tile = tilesRef.current[i];
        if (tile) {
          tile.style.transition = `opacity 0.3s ease ${i * 55}ms`;
          tile.style.opacity = '1';
        }
      }
    }, 2100);

    const t3 = setTimeout(() => {
      setPhase('none');
      window.removeEventListener('resize', measureBtn);
    }, 3100);

    return () => {
      clearInterval(cycleId);
      cancelAnimationFrame(countRaf);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('resize', measureBtn);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'none' || !tapBtnRef.current) return undefined;
    let cancelled = false;
    let stopWarm = null;
    import('../lib/liquid-glass/glass-sweep')
      .then((mod) => {
        if (cancelled || !tapBtnRef.current) return;
        sweepModRef.current = mod;
        stopWarm = mod.warmSweep(tapBtnRef.current, 'center');
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stopWarm?.();
    };
  }, [phase]);

  const setOrbitListening = (isListening) => {
    const state = orbitStateRef.current;
    state.tgt = (isListening ? 14 : 4) / 1000;
    const now = performance.now();
    for (let i = 0; i < 9; i++) {
      state.tw[i] = {
        from: state.k[i],
        to: isListening ? 1.08 : 1,
        start: now,
        delay: 0,
        dur: 600,
        ease: EASE_LISTEN,
      };
    }
  };

  const handleTapToggle = () => {
    if (listening) {
      setOrbitListening(false);
      agent.stop();
      return;
    }

    const startAgent = () => {
      setOrbitListening(true);
      agent.start();
    };

    const btn = tapBtnRef.current;
    const sweepMod = sweepModRef.current;
    if (btn && sweepMod) {
      const started = sweepMod.sweepPage({
        ...sweepMod.sweepFrom(btn, 'center'),
        colors: ['#004b66', '#02ccfe', '#5ce0ff', '#d6f7ff'],
        work: Promise.resolve(),
        change: () => {
          flushSync(startAgent);
        },
      });
      if (!started) {
        startAgent();
      }
    } else {
      startAgent();
    }
  };

  useEffect(() => {
    if (!listening) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOrbitListening(false);
        agent.stop();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [listening, agent]);

  const hideOrbitTiles = phase === 'ring' || phase === 'answered';
  const tapLabel = !listening
    ? 'Tap to talk to the agent'
    : agent.status === 'connecting'
      ? 'Connecting to Jessie Park…'
      : agent.status === 'thinking'
        ? 'Thinking… tap to end'
        : agent.status === 'speaking'
          ? 'Jessie Park is speaking… tap to end'
          : agent.micState === 'active'
            ? 'Listening… speak anytime'
            : agent.micState === 'denied'
              ? 'Mic blocked — allow mic access'
              : 'Tap to end';

  return (
    <section id="hero" className="dt-hero" data-framer-name="Hero">
      <div className="dt-hero-inner">
        <div
          className={`dt-hero-headline dt-appear ${heroReady ? 'is-visible' : ''}`}
          data-framer-name="Headline"
        >
          <h1 className="dt-h1">
            <span>Every call,</span>
            <br />
            <span className="dt-text-dim">answered in a second.</span>
          </h1>
        </div>

        <div className="dt-hero-stage" data-framer-name="Stage">
          <div className="dt-orbit-wrap" data-framer-name="Orbit wrap">
            <div className="dt-orbit-center">
              {ORBIT_ITEMS.map((item, idx) => (
                <div
                  key={item.src}
                  ref={(el) => {
                    tilesRef.current[idx] = el;
                  }}
                  className="dt-orbit-tile"
                  style={{
                    left: `calc(50% - ${(cfg.tileSize * cfg.scale) / 2}px)`,
                    top: `calc(50% - ${(cfg.tileSize * cfg.scale) / 2}px)`,
                    width: cfg.tileSize * cfg.scale,
                    height: cfg.tileSize * cfg.scale,
                    borderRadius: cfg.tileRadius * cfg.scale,
                    opacity: hideOrbitTiles ? 0 : 1,
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    fetchPriority={idx < 2 ? 'high' : undefined}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: item.objectPosition,
                      display: 'block',
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="dt-tap-wrap" style={{ gap: 14 }}>
              <button
                ref={tapBtnRef}
                type="button"
                className={`dt-tap-btn ${listening ? 'is-listening' : ''}`}
                aria-label="Tap to talk to the agent"
                aria-pressed={listening}
                onClick={handleTapToggle}
                style={{
                  width: cfg.tapSize,
                  height: cfg.tapSize,
                  borderRadius: cfg.tapRadius,
                }}
              >
                {!listening ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="26"
                    height="26"
                    aria-hidden="true"
                    style={{ color: 'var(--token-d2ZZYIuq_, #8D8C90)', display: 'block' }}
                  >
                    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <rect x="9" y="3" width="6" height="11" rx="3" />
                      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                    </g>
                  </svg>
                ) : (
                  <>
                    <span className="dt-tap-bars is-reactive" aria-hidden="true">
                      {BAR_HEIGHTS.map((h, i) => (
                        <i
                          key={i}
                          ref={(el) => {
                            barsRef.current[i] = el;
                          }}
                          style={{
                            height: h,
                          }}
                        />
                      ))}
                    </span>
                    <span className="dt-tap-ping" aria-hidden="true" />
                  </>
                )}
              </button>
              <span
                className="dt-tap-label"
                style={{
                  fontSize: cfg.labelSize,
                  lineHeight: `${cfg.labelLineHeight}px`,
                }}
              >
                {tapLabel}
              </span>
            </div>
          </div>

          <div
            className={`dt-ticker-desktop dt-appear ${heroReady ? 'is-visible' : ''}`}
            data-framer-name="Use case ticker"
          >
            <ul className="dt-ticker-track-v">
              {[...USE_CASE_PILLS, ...USE_CASE_PILLS].map((label, i) => (
                <li key={`${label}-${i}`} className="dt-usecase-pill">
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`dt-ticker-mobile dt-appear ${heroReady ? 'is-visible' : ''}`}
            data-framer-name="Use case row"
          >
            <ul className="dt-ticker-track-h">
              {[...USE_CASE_PILLS, ...USE_CASE_PILLS].map((label, i) => (
                <li key={`${label}-m-${i}`} className="dt-usecase-pill">
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          className={`dt-scroll-down dt-appear ${heroReady ? 'is-visible' : ''}`}
          data-framer-name="Scroll down"
        >
          Scroll down
        </p>
      </div>

      {/* VoiceCallDock temporarily hidden per user request — voice-only Jessie Park interaction */}

      {phase !== 'none' && (
        <div className="dt-preloader" aria-hidden="true">
          <div
            className="dt-preloader-backdrop"
            style={{ opacity: phase === 'out' ? 0 : 1 }}
          />
          {loaderRect && (
            <div
              className="dt-preloader-box"
              style={{
                left: loaderRect.left,
                top: loaderRect.top,
                width: loaderRect.width,
                height: loaderRect.height,
                borderRadius: cfg.tapRadius,
                transform: `scale(${phase === 'ring' ? cfg.loaderScale : 1})`,
              }}
            >
              {phase === 'ring' && (
                <div className="dt-preloader-rings">
                  {[0, 0.5, 1].map((delay) => (
                    <i key={delay} style={{ animationDelay: `${delay}s` }} />
                  ))}
                </div>
              )}

              <div
                className={`dt-preloader-photo ${phase === 'ring' ? 'is-buzzing' : ''}`}
                style={{ opacity: phase === 'out' ? 0 : 1 }}
              >
                {ORBIT_ITEMS.map((item, idx) => (
                  <img
                    key={item.src}
                    src={item.src}
                    alt=""
                    style={{
                      objectPosition: item.objectPosition,
                      opacity: idx === activePhoto ? 1 : 0,
                    }}
                  />
                ))}
                <span
                  className="dt-preloader-ring-border"
                  style={{ opacity: phase === 'ring' ? 0 : 1 }}
                />
              </div>

              <div
                className="dt-preloader-caption"
                style={{ opacity: phase === 'out' ? 0 : 1 }}
              >
                <b className={phase === 'ring' ? 'is-blinking' : ''} />
                <span>{phase === 'ring' ? 'Incoming call' : 'Answered in'}</span>
                <span ref={timerRef} className="dt-preloader-timer">
                  0.00 s
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
