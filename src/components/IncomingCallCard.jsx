import { useEffect, useState } from 'react';
import { Waveform } from './Waveform';

/**
 * Shared live incoming-call simulation card used on ProductPanelsSection and PricingPage CTA band.
 */
export function IncomingCallCard({ initialSeconds = 42, className = '' }) {
  const [callSeconds, setCallSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }
    const id = setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mins = String(Math.floor(callSeconds / 60)).padStart(2, '0');
  const secs = String(callSeconds % 60).padStart(2, '0');

  return (
    <div
      className={`dt-incoming-card ${className}`.trim()}
      data-framer-name="Incoming call card"
    >
      <div className="dt-incoming-caller">
        <img
          src="/images/caller-sofia.jpg"
          alt="Caller portrait on a CallAnswerDesk incoming call card"
          loading="lazy"
          className="dt-incoming-avatar"
        />
        <div className="dt-incoming-meta">
          <p className="dt-incoming-title">Incoming call</p>
          <p className="dt-incoming-number">+1 512 555 0186</p>
        </div>
      </div>

      <div className="dt-incoming-live">
        <p className="dt-incoming-timer">
          {mins}:{secs}
        </p>
        <div className="dt-incoming-wave">
          <Waveform
            count={37}
            barWidth={5}
            gap={3}
            radius={2}
            color="var(--token-wGxjPWXya, #02CCFE)"
            barOpacity={1}
            base={25}
            amp={70}
            duration={1.1}
            delayStep={0.12}
          />
        </div>
        <p className="dt-incoming-note">Booking a cleaning for Thursday</p>
      </div>
    </div>
  );
}
