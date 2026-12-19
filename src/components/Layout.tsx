import React, { useRef } from 'react';
import { BASE, DEVELOPER, EMAIL, PRIVACY_URL } from '../constants.ts';
import { useI18n, type Lang } from '../i18n.tsx';
import { Logo } from './Logo.tsx';

const LANGS: Lang[] = ['fr', 'en'];

const LangSwitch: React.FC = () => {
  const { lang, t, setLang } = useI18n();

  return (
    <div className="lang" role="group" aria-label={t.switchLabel}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang__chip"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

const NavLinks: React.FC<{ onNavigate?: () => void }> = ({ onNavigate }) => {
  const { t } = useI18n();

  return (
    <>
      <a href={`${BASE}#features`} onClick={onNavigate}>
        {t.navFeatures}
      </a>
      <a href={`${BASE}#privacy`} onClick={onNavigate}>
        {t.navPrivacy}
      </a>
    </>
  );
};

interface LayoutProps {
  privacyCurrent?: boolean;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ privacyCurrent = false, children }) => {
  const { t } = useI18n();
  const menu = useRef<HTMLDivElement>(null);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href={BASE}>
            <Logo className="brand__badge" />
            <span>Pure Scan</span>
          </a>
          <nav className="nav" aria-label={t.navLabel}>
            <NavLinks />
          </nav>
          <div className="site-header__actions">
            <div className="site-header__lang">
              <LangSwitch />
            </div>
            <a className="btn" href={`${BASE}#download`}>
              {t.headerCta}
            </a>
            <button
              type="button"
              className="menu-button"
              popoverTarget="menu"
              aria-label={t.menuLabel}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="menu" id="menu" popover="auto" ref={menu}>
          <nav aria-label={t.navLabel}>
            <NavLinks onNavigate={() => menu.current?.hidePopover()} />
          </nav>
          <LangSwitch />
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p className="site-footer__about">
            <Logo className="site-footer__badge" />
            <span>
              © {new Date().getFullYear()} {DEVELOPER}
            </span>
          </p>
          <nav className="site-footer__links" aria-label="Footer">
            <a href={PRIVACY_URL} aria-current={privacyCurrent ? 'page' : undefined}>
              {t.privacyShort}
            </a>
            <a href={`mailto:${EMAIL}`}>{t.contact}</a>
          </nav>
        </div>
        <p className="container site-footer__legal">{t.playTrademark}</p>
      </footer>
    </>
  );
};
