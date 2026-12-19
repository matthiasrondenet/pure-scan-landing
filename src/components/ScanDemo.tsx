import React, { useState } from 'react';
import { BASE } from '../constants.ts';
import { useI18n } from '../i18n.tsx';

// Plays once: the photo of a receipt, its edges being found, then the straightened page.
// The geometry lives in index.css and comes from scripts/make_assets.py.
export const ScanDemo: React.FC = () => {
  const { t } = useI18n();
  const [run, setRun] = useState(0);

  return (
    <figure className="demo">
      {/* The key restarts the animations. */}
      <div key={run} className="demo__run">
        <div className="demo__stage" role="img" aria-label={t.demoAlt}>
          <img
            className="demo__table"
            src={`${BASE}assets/table.webp`}
            width="720"
            height="880"
            alt=""
          />
          <img
            className="demo__page"
            src={`${BASE}assets/receipt.webp`}
            width="660"
            height="933"
            alt=""
          />
          <svg className="demo__edges" viewBox="0 0 360 440" aria-hidden="true">
            <polygon points="56.9,32.3 312.2,37.7 319.4,407.8 40.7,404.5" pathLength="1" />
          </svg>
        </div>
        <p className="demo__states" aria-hidden="true">
          <span className="demo__before">{t.demoBefore}</span>
          <span className="demo__after">{t.demoAfter}</span>
        </p>
      </div>
      <button type="button" className="demo__replay" onClick={() => setRun((n) => n + 1)}>
        {t.demoReplay}
      </button>
    </figure>
  );
};
