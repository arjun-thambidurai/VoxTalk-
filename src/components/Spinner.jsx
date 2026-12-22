import { useEffect, useRef } from 'react';

export function Spinner({
  dot = 5,
  distance = 10,
  color = 'var(--token-a8DhV4mLE, #050409)',
  duration = 1,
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

  const dots = [];
  for (let i = 0; i < 8; i++) {
    dots.push(
      <i
        key={i}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: dot,
          height: dot,
          margin: -dot / 2,
          borderRadius: 2,
          background: color,
          opacity: 1 - (0.82 * ((8 - i) % 8)) / 8,
          transform: `rotate(${i * 45}deg) translateY(${-distance}px)`,
        }}
      />,
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="dt-spinner"
      style={{ position: 'relative', width: '100%', height: '100%' }}
    >
      <div
        data-dt-spin=""
        style={{
          position: 'absolute',
          inset: 0,
          animation: `dtSpinTurn ${duration}s steps(8, end) infinite`,
        }}
      >
        {dots}
      </div>
    </div>
  );
}
