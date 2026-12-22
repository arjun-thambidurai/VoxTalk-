import { TRUSTED_LOGOS } from '../data/siteData';

export function TrustedBySection() {
  return (
    <section id="trustedby" className="dt-trusted-section" data-framer-name="Trusted by">
      <div className="dt-trusted-inner">
        <div className="dt-trusted-label-col">
          <p className="dt-eyebrow">Trusted by</p>
        </div>

        <div className="dt-trusted-main">
          <div className="dt-trusted-mask">
            <ul className="dt-trusted-track">
              {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((logo, idx) => (
                <li key={`${logo.name}-${idx}`} className="dt-logo-tile">
                  <p className={`dt-logo-word dt-logo-${logo.style}`}>{logo.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
