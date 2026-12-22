import { IncomingCallCard } from './IncomingCallCard';

export function CtaBandSection({ onNavigate }) {
  return (
    <section id="cta" className="dt-pricing-cta-section" data-framer-name="CTA">
      <div className="dt-pricing-cta-card" data-framer-name="CTA band">
        <div className="dt-pricing-cta-left">
          <h2 className="dt-display-xl dt-pricing-cta-title">
            <span>Never miss</span>
            <br />
            <span className="dt-pricing-cta-muted">another call.</span>
          </h2>
          <p className="dt-pricing-cta-body">
            Set up your first voice agent in an afternoon. No engineers, no scripts, no hold music.
          </p>
          <div className="dt-pricing-cta-buttons">
            <a
              href="/pricing"
              className="dt-cta-pill dt-cta-white"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
            >
              Get started
            </a>
            <a
              href="/demo"
              className="dt-cta-pill dt-cta-outline-white"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/demo');
              }}
            >
              Book a demo
            </a>
          </div>
        </div>

        <div className="dt-pricing-cta-incoming" aria-hidden="true">
          <IncomingCallCard />
        </div>
      </div>
    </section>
  );
}
