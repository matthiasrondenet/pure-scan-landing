import React from 'react';
import { BASE, PRIVACY_URL } from '../constants.ts';
import { useI18n } from '../i18n.tsx';
import { Download } from './Download.tsx';
import { Layout } from './Layout.tsx';
import { ScanDemo } from './ScanDemo.tsx';

export const Home: React.FC = () => {
  const { t } = useI18n();

  return (
    <Layout>
      <main>
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>{t.heroTitle}</h1>
              <p className="hero__lead">{t.heroText}</p>
              <Download />
              <p className="note">{t.downloadNote}</p>
            </div>
            <ScanDemo />
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <h2 className="section__title">{t.featuresTitle}</h2>
            <ol className="steps">
              {t.steps.map((step) => (
                <li className="step" key={step.image}>
                  <img
                    src={`${BASE}assets/${step.image}`}
                    width="540"
                    height="720"
                    alt={step.imageAlt}
                    loading="lazy"
                  />
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="private" id="privacy">
          <div className="container private__grid">
            <div className="private__text">
              <h2>{t.privateTitle}</h2>
              <p>{t.privateText}</p>
              <a href={PRIVACY_URL}>{t.privateLink}</a>
            </div>
            <dl className="flows">
              {t.flows.map((flow) => (
                <div key={flow.what}>
                  <dt>{flow.what}</dt>
                  <dd>{flow.where}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="download">
          <div className="container">
            <div className="cta">
              <div className="cta__text">
                <h2>{t.downloadTitle}</h2>
                <p>{t.downloadText}</p>
              </div>
              <Download />
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};
