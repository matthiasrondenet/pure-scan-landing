import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { privacy, type PolicyCopy } from './copy/privacy.ts';

export type Lang = 'fr' | 'en';
export type Page = 'home' | 'privacy' | 'not-found';

const STORAGE_KEY = 'pure-scan-landing-lang';

interface Step {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

interface Flow {
  what: string;
  where: string;
}

export interface Copy {
  documentTitle: string;
  description: string;
  navLabel: string;
  menuLabel: string;
  switchLabel: string;
  navFeatures: string;
  navPrivacy: string;
  headerCta: string;

  // Hero
  heroTitle: string;
  heroText: string;
  playCta: string;
  apkCta: string;
  apkWarning: string;
  apkWhy: string;
  apkDetails: string;
  downloadNote: string;
  qrCaption: string;
  qrAlt: string;
  demoAlt: string;
  demoBefore: string;
  demoAfter: string;
  demoReplay: string;

  // Features
  featuresTitle: string;
  steps: Step[];

  // Private by design
  privateTitle: string;
  privateText: string;
  privateLink: string;
  flows: Flow[];

  // Download
  downloadTitle: string;
  downloadText: string;

  // Footer
  contact: string;
  privacyShort: string;
  playTrademark: string;

  // Privacy page
  policyDocumentTitle: string;
  policyDescription: string;
  policyTitle: string;
  policyBack: string;
  policyToc: string;
  policySummaryLabel: string;
  policy: PolicyCopy;

  // 404
  notFoundDocumentTitle: string;
  notFoundTitle: string;
  notFoundBefore: string;
  notFoundLink: string;
  notFoundAfter: string;
}

const en: Copy = {
  documentTitle: 'Pure Scan — Private document scanner for Android',
  description:
    'Pure Scan is a private document scanner for Android. Scan pages, recognize text and export PDFs, all on your device. No account, no ads.',
  navLabel: 'Main',
  menuLabel: 'Menu',
  switchLabel: 'Language',
  navFeatures: 'Features',
  navPrivacy: 'Privacy',
  headerCta: 'Get the app',

  heroTitle: 'Scan documents. Keep them yours.',
  heroText:
    'Pure Scan straightens your pages, reads the text and exports clean PDFs, all on your phone.',
  playCta: 'Get it on Google Play',
  apkCta: 'Or download the APK',
  apkWarning: 'Switching between the Google Play and APK versions erases your documents.',
  apkWhy: 'Why?',
  apkDetails:
    'The two versions are signed differently. To switch from one to the other you have to uninstall the app, which removes the documents stored in it, so export them first.',
  downloadNote: 'Free, for Android',
  qrCaption: 'Scan to install on your phone',
  qrAlt: 'QR code to Pure Scan on Google Play',
  demoAlt: 'A receipt photographed at an angle, then straightened into a flat page',
  demoBefore: 'Photo taken at an angle',
  demoAfter: 'Page straightened',
  demoReplay: 'Replay',

  featuresTitle: 'From paper to PDF',
  steps: [
    {
      title: 'Scan',
      text: 'Pure Scan finds the edges of the page and corrects the perspective.',
      image: 'step-scan.webp',
      imageAlt: 'The scanner framing a receipt on a table',
    },
    {
      title: 'Find it again',
      text: 'Text is recognized on your phone: search your documents and copy what they say.',
      image: 'step-find-en.webp',
      imageAlt: 'The list of documents with its search field',
    },
    {
      title: 'Export',
      text: 'Share a multi-page PDF through the Android share sheet.',
      image: 'step-export-en.webp',
      imageAlt: 'A document with the Export PDF and Share buttons',
    },
  ],

  privateTitle: 'What leaves your phone',
  privateText: 'There is no account to create and no Pure Scan server to send anything to.',
  privateLink: 'Read the privacy policy',
  flows: [
    { what: 'Your documents', where: 'Only when you share or save an export yourself.' },
    { what: 'Ads and tracking', where: 'None from Pure Scan.' },
    {
      what: 'Google ML Kit',
      where:
        'The scanning components may send Google technical diagnostics. According to Google, your images and text are not part of them.',
    },
  ],

  downloadTitle: 'Get Pure Scan',
  downloadText: 'From Google Play, or as an APK you install yourself.',

  contact: 'Contact',
  privacyShort: 'Privacy policy',
  playTrademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',

  policyDocumentTitle: 'Privacy Policy — Pure Scan',
  policyDescription: 'Privacy policy for Pure Scan, the private document scanner for Android.',
  policyTitle: 'Privacy Policy',
  policyBack: 'Back to home',
  policyToc: 'On this page',
  policySummaryLabel: 'The short version',
  policy: privacy.en,

  notFoundDocumentTitle: 'Page not found — Pure Scan',
  notFoundTitle: 'Page not found.',
  notFoundBefore: "That page doesn't exist. Head back to the ",
  notFoundLink: 'Pure Scan home page',
  notFoundAfter: '.',
};

const fr: Copy = {
  documentTitle: 'Pure Scan — Scanner de documents privé pour Android',
  description:
    'Pure Scan est un scanner de documents privé pour Android. Numérisez vos pages, reconnaissez le texte et exportez des PDF, le tout sur votre appareil. Sans compte, sans publicité.',
  navLabel: 'Principale',
  menuLabel: 'Menu',
  switchLabel: 'Langue',
  navFeatures: 'Fonctions',
  navPrivacy: 'Confidentialité',
  headerCta: "Obtenir l'app",

  // U+2011, a non-breaking hyphen, keeps "Gardez-les" on one line.
  heroTitle: 'Scannez vos documents. Gardez\u2011les pour vous.',
  heroText:
    'Pure Scan redresse vos pages, lit le texte et exporte des PDF propres, le tout sur votre téléphone.',
  playCta: 'Disponible sur Google Play',
  apkCta: "Ou télécharger l'APK",
  apkWarning: "Passer de la version Google Play à l'APK, ou l'inverse, efface vos documents.",
  apkWhy: 'Pourquoi ?',
  apkDetails:
    "Les deux versions sont signées différemment. Pour passer de l'une à l'autre, il faut désinstaller l'application, ce qui supprime les documents qu'elle contient : exportez-les avant.",
  downloadNote: 'Gratuit, pour Android',
  qrCaption: 'Scannez pour installer sur votre téléphone',
  qrAlt: 'QR code vers Pure Scan sur Google Play',
  demoAlt: 'Un ticket de caisse photographié de travers, puis redressé en une page droite',
  demoBefore: 'Photo prise de travers',
  demoAfter: 'Page redressée',
  demoReplay: 'Revoir',

  featuresTitle: 'Du papier au PDF',
  steps: [
    {
      title: 'Numérisez',
      text: 'Pure Scan détecte les bords de la page et corrige la perspective.',
      image: 'step-scan.webp',
      imageAlt: 'Le scanner cadrant un ticket de caisse posé sur une table',
    },
    {
      title: 'Retrouvez',
      text: 'Le texte est reconnu sur votre téléphone : cherchez dans vos documents et copiez leur contenu.',
      image: 'step-find-fr.webp',
      imageAlt: 'La liste des documents avec son champ de recherche',
    },
    {
      title: 'Exportez',
      text: 'Partagez un PDF multipage avec le menu de partage Android.',
      image: 'step-export-fr.webp',
      imageAlt: 'Un document avec les boutons Exporter en PDF et Partager',
    },
  ],

  privateTitle: 'Ce qui sort de votre téléphone',
  privateText: 'Aucun compte à créer, et aucun serveur Pure Scan à qui envoyer quoi que ce soit.',
  privateLink: 'Lire la politique de confidentialité',
  flows: [
    {
      what: 'Vos documents',
      where: 'Seulement quand vous partagez ou enregistrez vous-même un export.',
    },
    { what: 'Publicité et suivi', where: 'Aucun de la part de Pure Scan.' },
    {
      what: 'Google ML Kit',
      where:
        "Les composants de numérisation peuvent envoyer à Google des diagnostics techniques. D'après Google, vos images et votre texte n'en font pas partie.",
    },
  ],

  downloadTitle: 'Obtenir Pure Scan',
  downloadText: 'Sur Google Play, ou en APK à installer vous-même.',

  contact: 'Contact',
  privacyShort: 'Politique de confidentialité',
  playTrademark: 'Google Play et le logo Google Play sont des marques de Google LLC.',

  policyDocumentTitle: 'Politique de confidentialité — Pure Scan',
  policyDescription:
    'Politique de confidentialité de Pure Scan, le scanner de documents privé pour Android.',
  policyTitle: 'Politique de confidentialité',
  policyBack: "Retour à l'accueil",
  policyToc: 'Sur cette page',
  policySummaryLabel: 'En bref',
  policy: privacy.fr,

  notFoundDocumentTitle: 'Page introuvable — Pure Scan',
  notFoundTitle: 'Page introuvable.',
  notFoundBefore: "Cette page n'existe pas. Retournez à ",
  notFoundLink: "l'accueil de Pure Scan",
  notFoundAfter: '.',
};

const COPY: Record<Lang, Copy> = { fr, en };

// French for any French browser language, English for everything else.
// eslint-disable-next-line react-refresh/only-export-components
export const detectLang = (): Lang => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Storage can be blocked; fall through to the browser language.
  }
  const languages = navigator.languages.length > 0 ? navigator.languages : [navigator.language];
  return languages.some((l) => l.toLowerCase().startsWith('fr')) ? 'fr' : 'en';
};

const pageTitle = (page: Page, t: Copy): string =>
  page === 'privacy'
    ? t.policyDocumentTitle
    : page === 'not-found'
      ? t.notFoundDocumentTitle
      : t.documentTitle;

const pageDescription = (page: Page, t: Copy): string =>
  page === 'privacy' ? t.policyDescription : t.description;

interface I18n {
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
}

const Context = createContext<I18n | null>(null);

export const I18nProvider: React.FC<{
  page: Page;
  initialLang: Lang;
  children: React.ReactNode;
}> = ({ page, initialLang, children }) => {
  const [lang, setState] = useState<Lang>(initialLang);
  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.remove('lang-pending');
    document.title = pageTitle(page, t);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', pageDescription(page, t));
  }, [lang, t, page]);

  // The sections are rendered by React, after the browser has tried to reach the URL fragment.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const setLang = useCallback((next: Lang) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not persisted; the choice still applies for this visit.
    }
  }, []);

  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = (): I18n => {
  const value = useContext(Context);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
};
