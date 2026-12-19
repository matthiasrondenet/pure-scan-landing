import React from 'react';
import { BASE, DOWNLOAD_URL, PLAY_URL } from '../constants.ts';
import { useI18n } from '../i18n.tsx';

export const Download: React.FC = () => {
  const { lang, t } = useI18n();

  return (
    <div className="download">
      <div className="download__row">
        <a className="store" href={PLAY_URL}>
          <img
            src={`${BASE}assets/google-play-badge-${lang}.png`}
            width="189"
            height="56"
            alt={t.playCta}
          />
        </a>
        <figure className="qr">
          <img src={`${BASE}assets/qr-play.svg`} width="96" height="96" alt={t.qrAlt} />
          <figcaption>{t.qrCaption}</figcaption>
        </figure>
      </div>
      <a className="download__apk" href={DOWNLOAD_URL}>
        {t.apkCta}
      </a>
      <div className="download__warning">
        <p>{t.apkWarning}</p>
        <details>
          <summary>{t.apkWhy}</summary>
          <p>{t.apkDetails}</p>
        </details>
      </div>
    </div>
  );
};
