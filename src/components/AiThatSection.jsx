export function AiThatSection({ items, activeIndex, containerRef, onNavigate }) {
  return (
    <section id="aithat" className="dt-aithat-section" data-framer-name="AI that">
      <div className="dt-aithat-inner">
        <div className="dt-aithat-left">
          <div className="dt-aithat-sticky">
            <h2 className="dt-h2-64">AI that</h2>
            <div className="dt-aithat-bottom">
              <div className="dt-aithat-mark" aria-hidden="true">
                <svg width="46" height="40" viewBox="0 0 50 44" fill="none">
                  <path
                    d="M0 0H27.8846C33.75 0 39.3751 2.31785 43.5226 6.44365C47.67 10.5695 50 16.1652 50 22C50 27.8348 47.67 33.4305 43.5226 37.5563C39.3751 41.6821 33.75 44 27.8846 44H0V0Z"
                    style={{ fill: 'var(--token-a8DhV4mLE, #050409)' }}
                  />
                  <path
                    d="M24.5192 5.73913H21.6346C21.1036 5.73913 20.6731 6.16738 20.6731 6.69565V9.56522C20.6731 10.0935 21.1036 10.5217 21.6346 10.5217H24.5192C25.0503 10.5217 25.4808 10.0935 25.4808 9.56522V6.69565C25.4808 6.16738 25.0503 5.73913 24.5192 5.73913Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M24.5192 33.4783H21.6346C21.1036 33.4783 20.6731 33.9065 20.6731 34.4348V37.3043C20.6731 37.8326 21.1036 38.2609 21.6346 38.2609H24.5192C25.0503 38.2609 25.4808 37.8326 25.4808 37.3043V34.4348C25.4808 33.9065 25.0503 33.4783 24.5192 33.4783Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M10.5769 19.6087H7.69231C7.16126 19.6087 6.73077 20.0369 6.73077 20.5652V23.4348C6.73077 23.9631 7.16126 24.3913 7.69231 24.3913H10.5769C11.108 24.3913 11.5385 23.9631 11.5385 23.4348V20.5652C11.5385 20.0369 11.108 19.6087 10.5769 19.6087Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M38.4615 19.6087H35.5769C35.0459 19.6087 34.6154 20.0369 34.6154 20.5652V23.4348C34.6154 23.9631 35.0459 24.3913 35.5769 24.3913H38.4615C38.9926 24.3913 39.4231 23.9631 39.4231 23.4348V20.5652C39.4231 20.0369 38.9926 19.6087 38.4615 19.6087Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M15.8927 11.4715L13.853 9.44237C13.4775 9.06883 12.8687 9.06883 12.4932 9.44237L10.4534 11.4715C10.0779 11.845 10.0779 12.4506 10.4534 12.8242L12.4932 14.8533C12.8687 15.2268 13.4775 15.2268 13.853 14.8533L15.8927 12.8242C16.2682 12.4506 16.2682 11.845 15.8927 11.4715Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M35.7004 11.4715L33.6607 9.44237C33.2852 9.06883 32.6764 9.06883 32.3009 9.44237L30.2611 11.4715C29.8856 11.845 29.8856 12.4506 30.2611 12.8242L32.3009 14.8533C32.6764 15.2268 33.2852 15.2268 33.6607 14.8533L35.7004 12.8242C36.0759 12.4506 36.0759 11.845 35.7004 11.4715Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M15.8927 31.1758L13.853 29.1467C13.4775 28.7732 12.8687 28.7732 12.4932 29.1467L10.4534 31.1758C10.0779 31.5494 10.0779 32.155 10.4534 32.5285L12.4932 34.5576C12.8687 34.9312 13.4775 34.9312 13.853 34.5576L15.8927 32.5285C16.2682 32.155 16.2682 31.5494 15.8927 31.1758Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                  <path
                    d="M35.7004 31.1758L33.6607 29.1467C33.2852 28.7732 32.6764 28.7732 32.3009 29.1467L30.2611 31.1758C29.8856 31.5494 29.8856 32.155 30.2611 32.5285L32.3009 34.5576C32.6764 34.9312 33.2852 34.9312 33.6607 34.5576L35.7004 32.5285C36.0759 32.155 36.0759 31.5494 35.7004 31.1758Z"
                    style={{ fill: 'var(--token-WRD19gPeG, #FFFFFF)' }}
                  />
                </svg>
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
