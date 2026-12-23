import { useEffect, useRef } from 'react';
import { FOOTER_COLUMNS } from '../data/siteData';
import { CallAnswerDeskMark } from './Icons';

function DotFieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let gap = 16;
    let raf = 0;
    let visible = true;
    let pointerX = -999;
    let pointerY = -999;
    const glow = 120;
    const accent = '#02CCFE';

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = width < 700 ? 12 : 16;
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const baseColor = getComputedStyle(canvas).color;
      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let x = 0; x < cols; x++) {
        const wave =
          (Math.sin(x * 0.18 + time * 0.0016) * 0.5 + 0.5) *
          (Math.sin(x * 0.045 - time * 0.0007) * 0.5 + 0.5) *
          rows *
          0.5;
        for (let y = 0; y < rows; y++) {
          const px = offsetX + x * gap;
          const py = offsetY + y * gap;
          const distCenter = Math.abs(y - (rows - 1) / 2);
          let alpha = distCenter < wave ? 0.62 - (distCenter / wave) * 0.35 : 0.1;
          const distPointer = Math.hypot(px - pointerX, py - pointerY);
          if (distPointer < glow) {
            alpha = Math.max(alpha, 1 - distPointer / glow);
          }
          ctx.globalAlpha = alpha;
          ctx.fillStyle = distPointer < glow / 2 ? accent : baseColor;
          ctx.beginPath();
          ctx.arc(px, py, gap * 0.24, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time) => {
      draw(time);
      if (visible) {
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    if (reduced) {
      pointerX = width * 0.7;
      pointerY = height * 0.44;
      draw(0);
      return () => ro.disconnect();
    }

    const onPointerMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
    };
    const onPointerLeave = () => {
      pointerX = -999;
      pointerY = -999;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const io = new IntersectionObserver((entries) => {
      const isVis = entries.some((e) => e.isIntersecting);
      if (isVis && !visible) {
        visible = true;
        raf = requestAnimationFrame(loop);
      } else if (!isVis) {
        visible = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="dt-dot-canvas" />;
}

export function FooterSection({ onNavigate }) {
  return (
    <footer className="dt-footer-wrap" data-framer-name="Footer">
      <div className="dt-footer-panel" data-framer-name="Footer panel">
        <div className="dt-footer-inner">
          <div className="dt-footer-top">
            <a
              href="/"
              className="dt-footer-wordmark"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
            >
              <CallAnswerDeskMark width={52} height={46} />
              <span className="dt-footer-brand-name">CallAnswerDesk</span>
            </a>

            <div className="dt-footer-links">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="dt-footer-col">
                  <p className="dt-footer-col-heading">{col.title}</p>
                  <ul className="dt-footer-col-list">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.target}
                          className="dt-footer-link"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(link.target);
                          }}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="dt-footer-legal">
            <p>
              © 2026 CallAnswerDesk, Inc. Crafted by{' '}
              <a
                href="https://www.linkedin.com/in/arjunthambidurai/"
                target="_blank"
                rel="noopener noreferrer"
                className="dt-footer-credit-link"
              >
                Arjun Thambidurai
              </a>{' '}
              All rights reserved.
            </p>
            <p>Made for teams that never miss a call.</p>
          </div>
        </div>

        <div className="dt-footer-dotfield" data-framer-name="Dot field">
          <DotFieldCanvas />
        </div>
      </div>
    </footer>
  );
}
