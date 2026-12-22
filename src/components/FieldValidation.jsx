import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Exact animation constants ported from bilalgursen/liquid-glass glass-input.tsx
 * (originally from Lué Studio's contact form).
 */
export const INPUT_SHAKE = {
  x: [0, -2, 2, -2, 2, 0],
  ms: 200,
  ease: 'cubic-bezier(.42,0,1,1)',
};

export const INPUT_ERROR = {
  from: { y: 20, scale: 0.9, blur: 4 },
  spring: { bounce: 0.2, visualDuration: 0.2 },
  hideAfter: 2000,
  leave: { y: -20, scale: 1.4, blur: 12, ms: 300, ease: 'cubic-bezier(0,0,.58,1)' },
};

function springCurve({ bounce, visualDuration }) {
  const omega = (2 * Math.PI) / (visualDuration * 1.2);
  const zeta = Math.min(1, Math.max(0.05, 1 - bounce));
  const damped = omega * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta));
  const left = (t) =>
    Math.exp(-zeta * omega * t) *
    (Math.cos(damped * t) + ((zeta * omega) / damped) * Math.sin(damped * t));
  const seconds = Math.log(1000 * Math.hypot(1, (zeta * omega) / damped)) / (zeta * omega);
  const steps = 48;
  const points = Array.from({ length: steps + 1 }, (_, i) =>
    i === steps ? '1' : (1 - left((seconds * i) / steps)).toFixed(4)
  );
  return { ms: Math.round(seconds * 1000), easing: `linear(${points.join(', ')})` };
}

function isReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function startNow(animation) {
  const time = document.timeline?.currentTime;
  if (time !== null && time !== undefined) {
    animation.startTime = time;
  }
  return animation;
}

const activeShakes = new WeakMap();

/**
 * Plays the exact 200 ms side-to-side shake (`[0, -2, 2, -2, 2, 0]` px, easeIn)
 * on the given field container.
 */
export function shakeFieldElement(el) {
  if (!el || isReducedMotion()) return;
  const prev = activeShakes.get(el);
  if (prev?.playState === 'running' && Number(prev.currentTime ?? 0) < 60) {
    return;
  }
  prev?.cancel();
  const anim = startNow(
    el.animate(
      INPUT_SHAKE.x.map((x) => ({
        transform: `translateX(${x}px)`,
        easing: INPUT_SHAKE.ease,
      })),
      { duration: INPUT_SHAKE.ms }
    )
  );
  activeShakes.set(el, anim);
}

function ErrorPill({ content, leaving, onGone }) {
  const elRef = useRef(null);
  const arrivalRef = useRef(null);
  const goneRef = useRef(onGone);
  goneRef.current = onGone;

  useLayoutEffect(() => {
    const node = elRef.current;
    if (!node) return;
    const { from, spring } = INPUT_ERROR;
    const curve = springCurve(spring);
    arrivalRef.current = isReducedMotion()
      ? node.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' })
      : startNow(
          node.animate(
            [
              {
                opacity: 0,
                transform: `translateY(${from.y}px) scale(${from.scale})`,
                filter: `blur(${from.blur}px)`,
              },
              {
                opacity: 1,
                transform: 'translateY(0px) scale(1)',
                filter: 'blur(0px)',
              },
            ],
            { duration: curve.ms, easing: curve.easing }
          )
        );
  }, []);

  useLayoutEffect(() => {
    const node = elRef.current;
    if (!leaving || !node) return undefined;
    const { leave } = INPUT_ERROR;
    const coming = arrivalRef.current;
    if (coming && coming.playState !== 'finished') {
      coming.commitStyles?.();
    }
    coming?.cancel();

    const out = isReducedMotion()
      ? node.animate([{ opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' })
      : startNow(
          node.animate(
            [
              {
                opacity: 0,
                transform: `translateY(${leave.y}px) scale(${leave.scale})`,
                filter: `blur(${leave.blur}px)`,
              },
            ],
            { duration: leave.ms, easing: leave.ease, fill: 'forwards' }
          )
        );
    out.onfinish = () => goneRef.current();
    return () => out.cancel();
  }, [leaving]);

  return (
    <span ref={elRef} className="dt-input-error-pill">
      {content}
    </span>
  );
}

/**
 * Floating validation error pill with exact GlassInputError entrance,
 * 2-second hold, and exit animation. Keeps screen-reader message available.
 */
export function FieldErrorPill({
  id,
  message,
  trigger = 0,
  hideAfter = INPUT_ERROR.hideAfter,
  onShownChange,
  align = 'center',
}) {
  const [pills, setPills] = useState([]);
  const seqRef = useRef(0);
  const lastTriggerRef = useRef(0);
  const toldRef = useRef(false);
  const tellRef = useRef(onShownChange);
  tellRef.current = onShownChange;

  useLayoutEffect(() => {
    if (!message || trigger === 0) {
      setPills((before) =>
        before.some((p) => !p.leaving) ? before.map((p) => ({ ...p, leaving: true })) : before
      );
      lastTriggerRef.current = trigger;
      return;
    }

    if (trigger === lastTriggerRef.current) return;
    lastTriggerRef.current = trigger;
    seqRef.current += 1;
    const key = seqRef.current;
    setPills((before) => [
      ...before.map((p) => ({ ...p, leaving: true })),
      { key, content: message, leaving: false },
    ]);
  }, [message, trigger]);

  const newest = [...pills].reverse().find((p) => !p.leaving);
  useEffect(() => {
    if (!newest || !hideAfter) return undefined;
    const idTimer = setTimeout(() => {
      setPills((before) =>
        before.map((p) => (p.key === newest.key ? { ...p, leaving: true } : p))
      );
    }, hideAfter);
    return () => clearTimeout(idTimer);
  }, [newest, hideAfter]);

  const shown = pills.some((p) => !p.leaving);
  useLayoutEffect(() => {
    if (shown === toldRef.current) return;
    toldRef.current = shown;
    tellRef.current?.(shown);
  }, [shown]);

  return (
    <div className={`dt-input-error-anchor ${align === 'left' ? 'is-left' : ''}`}>
      <span id={id} className="dt-sr-only" role="alert" aria-live="polite">
        {message || ''}
      </span>
      <div aria-hidden="true" className="dt-input-error-layer">
        {pills.map((p) => (
          <ErrorPill
            key={p.key}
            content={p.content}
            leaving={p.leaving}
            onGone={() => setPills((before) => before.filter((q) => q.key !== p.key))}
          />
        ))}
      </div>
    </div>
  );
}
