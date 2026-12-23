import { useEffect, useRef, useState } from 'react';
import { MENU_COMPANY_LINKS, MENU_MAIN_LINKS, MENU_SOCIAL_LINKS } from '../data/siteData';
import { MoonIcon, UserIcon, CallAnswerDeskMark } from './Icons';

export function Navbar({ theme, onToggleTheme, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const navRef = useRef(null);

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.round(Math.min(1, Math.max(0, window.scrollY / max)) * 100) : 0;
      setScrollPct(pct);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    const id = setInterval(updateScroll, 500);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header ref={navRef} className="dt-nav" data-framer-name="Nav">
      <div className="dt-nav-bar">
        <div className="dt-nav-brand">
          <a
            href="/"
            aria-label="CallAnswerDesk home"
            className="dt-brand-link"
            onClick={(e) => handleLinkClick(e, '#top')}
          >
            <CallAnswerDeskMark width={50} height={44} />
          </a>
        </div>

        <nav aria-label="Primary" className="dt-nav-center">
          <div className="dt-nav-pill" data-framer-name="Nav pill">
            <button
              type="button"
              className="dt-menu-btn"
              data-framer-name="Menu button"
              aria-expanded={menuOpen}
              aria-controls="dt-menu-panel"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={`dt-burger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
                <span className="dt-burger-line dt-burger-top" />
                <span className="dt-burger-line dt-burger-bottom" />
              </span>
              <span className="dt-menu-label">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>

            <button
              type="button"
              className="dt-theme-btn"
              data-framer-name="Theme button"
              aria-label="Switch dark mode"
              aria-pressed={theme === 'dark'}
              onClick={onToggleTheme}
            >
              <MoonIcon />
            </button>

            <div className="dt-scroll-pill" data-framer-name="Scroll progress" aria-hidden="true">
              <span>{scrollPct}%</span>
            </div>
          </div>
        </nav>

        <div className="dt-nav-actions">
          <a
            href="/demo"
            aria-label="Book a demo"
            className="dt-user-btn"
            onClick={(e) => handleLinkClick(e, '/demo')}
          >
            <UserIcon />
          </a>
          <a
            href="/pricing"
            className="dt-cta-pill dt-cta-dark"
            onClick={(e) => handleLinkClick(e, '/pricing')}
          >
            Get started
          </a>
        </div>
      </div>

      <div
        id="dt-menu-panel"
        className={`dt-menu-dropdown ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="dt-menu-panel" data-framer-name="Menu panel">
          <div className="dt-menu-columns">
            <div className="dt-menu-main-col">
              <p className="dt-menu-heading">Menu</p>
              <ul className="dt-menu-main-links">
                {MENU_MAIN_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.target}
                      className="dt-menu-main-link"
                      onClick={(e) => handleLinkClick(e, item.target)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dt-menu-small-cols">
              <div className="dt-menu-sub-col">
                <p className="dt-menu-heading">Company</p>
                <ul className="dt-menu-sub-links">
                  {MENU_COMPANY_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.target}
                        className="dt-menu-sub-link"
                        onClick={(e) => handleLinkClick(e, item.target)}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="dt-menu-sub-col">
                <p className="dt-menu-heading">Social</p>
                <ul className="dt-menu-sub-links">
                  {MENU_SOCIAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dt-menu-sub-link"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="dt-menu-divider" />

          <div className="dt-menu-footer">
            <a href="tel:+14155550142" className="dt-menu-phone">
              <span className="dt-menu-phone-muted">Talk to our agent</span>
              <span className="dt-menu-phone-num">+1 415 555 0142</span>
            </a>
            <a
              href="/pricing"
              className="dt-cta-pill dt-cta-white"
              onClick={(e) => handleLinkClick(e, '/pricing')}
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
