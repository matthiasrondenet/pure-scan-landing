import React, { StrictMode } from 'react';
import { Home } from './components/Home.tsx';
import { NotFound } from './components/NotFound.tsx';
import { Privacy } from './components/Privacy.tsx';
import { I18nProvider, type Lang, type Page } from './i18n.tsx';

const PAGES: Record<Page, React.FC> = {
  home: Home,
  privacy: Privacy,
  'not-found': NotFound,
};

export const isPage = (value: string): value is Page => value in PAGES;

export const app = (page: Page, lang: Lang): React.ReactElement => {
  const Component = PAGES[page];
  return (
    <StrictMode>
      <I18nProvider page={page} initialLang={lang}>
        <Component />
      </I18nProvider>
    </StrictMode>
  );
};
