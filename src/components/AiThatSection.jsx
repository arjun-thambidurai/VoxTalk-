import { CallAnswerDeskMark } from './Icons';

export function AiThatSection({ items, activeIndex, containerRef, onNavigate }) {
  return (
    <section id="aithat" className="dt-aithat-section" data-framer-name="AI that">
      <div className="dt-aithat-inner">
        <div className="dt-aithat-left">
          <div className="dt-aithat-sticky">
            <h2 className="dt-h2-64">AI that</h2>
            <div className="dt-aithat-bottom">
              <div className="dt-aithat-mark" aria-hidden="true">
                <CallAnswerDeskMark width={46} height={40} />
              </div>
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
            </div>
          </div>
        </div>

        <div ref={containerRef} className="dt-aithat-list">
          {items.map((label, idx) => {
            const isActive = idx === activeIndex;
            const isPassed = idx < activeIndex;
            return (
              <div key={label} className="dt-aithat-row">
                <p
                  className="dt-aithat-row-text"
                  style={{
                    opacity: isActive ? 1 : isPassed ? 0.25 : 0.55,
                    color:
                      !isActive && !isPassed
                        ? 'var(--token-d2ZZYIuq_, #8D8C90)'
                        : 'var(--token-a8DhV4mLE, #050409)',
                  }}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="dt-aithat-mobile-cta">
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
        </div>
      </div>
    </section>
  );
}
