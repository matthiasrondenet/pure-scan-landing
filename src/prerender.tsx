import { renderToString } from 'react-dom/server';
import { app } from './pages.tsx';
import type { Page } from './i18n.tsx';

export const render = (page: Page): string => renderToString(app(page, 'en'));
