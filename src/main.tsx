import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { detectLang } from './i18n.tsx';
import { app, isPage } from './pages.tsx';

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found');

const key = root.dataset.page ?? 'home';
const page = isPage(key) ? key : 'not-found';
const lang = detectLang();

// The production build ships English markup; the dev server ships an empty root.
if (lang === 'en' && root.hasChildNodes()) hydrateRoot(root, app(page, lang));
else createRoot(root).render(app(page, lang));
