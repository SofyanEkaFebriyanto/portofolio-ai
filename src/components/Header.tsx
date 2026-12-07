import { useEffect, useRef, useState } from 'react';
import type { Locale, UiCopy } from '../data/types';

interface HeaderProps {
  locale: Locale;
  copy: UiCopy;
  onSetLocale: (next: Locale) => void;
}

export function Header({ locale, copy, onSetLocale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          SOFYAN <span className="brand-accent">// AI</span>
        </a>

        <nav className="header-desktop-nav" aria-label={copy.navAriaLabel}>
          <a href="#systems" className="nav-link">
            {copy.navSystems}
          </a>
          <a href="#architecture" className="nav-link">
            {copy.navArchitecture}
          </a>
          <a href="#capabilities" className="nav-link">
            {copy.navCapabilities}
          </a>
          <a href="#contact" className="nav-link">
            {copy.navContact}
          </a>
        </nav>

        <div className="header-actions">
          <div className="availability-chip">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            <span>{copy.availabilityShort}</span>
          </div>

          <div className="lang-toggle" role="group" aria-label={copy.langSwitchAriaLabel}>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'en'}
              onClick={() => onSetLocale('en')}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === 'id'}
              onClick={() => onSetLocale('id')}
            >
              ID
            </button>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? copy.closeMenuLabel : copy.menuLabel}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="mobile-nav-panel">
          <div className="container">
            <nav aria-label={copy.navAriaLabel}>
              <ul className="mobile-nav-list">
                <li>
                  <a href="#systems" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navSystems}
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navArchitecture}
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navCapabilities}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="mobile-nav-link" onClick={closeMenu}>
                    {copy.navContact}
                  </a>
                </li>
              </ul>
            </nav>
            <div className="mobile-nav-status">
              <span className="status-dot status-dot-ok" aria-hidden="true" />
              <span>{copy.availabilityFull}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
