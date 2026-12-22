import { useEffect, useRef } from 'react';

export function Waveform({
  count = 37,
  barWidth = 5,
  gap = 3,
  radius = 2,
  color = 'var(--token-wGxjPWXya, #02CCFE)',
  barOpacity = 1,
  base = 25,
  amp = 70,
  duration = 1.1,
  delayStep = 0.12,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        el.toggleAttribute('data-dt-off', !entries[entries.length - 1].isIntersecting);
      },
      { rootMargin: '120px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const bars = [];
  for (let i = 0; i < count; i++) {
    const h = base + Math.round(Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.7)) * amp);
    bars.push(
      <i
        key={i}
        style={{
          flex: 'none',
          display: 'block',
          width: barWidth,
          height: `${h}%`,
          borderRadius: radius,
          background: color,
          opacity: barOpacity,
          animation: `dtWave ${duration}s ease-in-out infinite`,
          animationDelay: `${-(i % 9) * delayStep}s`,
        }}
      />,
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-dt-wave=""
      style={{
        display: 'flex',
        alignItems: 'center',
        gap,
        overflow: 'hidden',
        width: '100%',
        height: '100%',
      }}
    >
      {bars}
    </div>
  );
}
