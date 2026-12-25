import React from 'react';

function CoverArt({ project }) {
  switch (project.id) {
    case 'sitebot':
      return (
        <div className="scover scover--sitebot" aria-hidden="true">
          <div className="scover-top-bar">
            <span className="scover-chip">SB / RAG</span>
            <span className="scover-micro">NEXT.JS · PGVECTOR</span>
          </div>
          <svg className="scover-svg" viewBox="0 0 640 400" fill="none">
            <circle cx="320" cy="200" r="158" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
            <circle cx="320" cy="200" r="112" stroke="rgba(95,153,255,0.28)" strokeWidth="1" strokeDasharray="4 7" />
            <circle cx="114" cy="148" r="4.5" fill="#5f99ff" />
            <circle cx="526" cy="252" r="4.5" fill="#5f99ff" />
            <line x1="114" y1="148" x2="210" y2="178" stroke="rgba(95,153,255,0.3)" strokeWidth="1" />
            <line x1="430" y1="222" x2="526" y2="252" stroke="rgba(95,153,255,0.3)" strokeWidth="1" />
          </svg>
          <div className="scover-center-mark">
            <span className="scover-brand scover-brand--light">SITEBOT</span>
            <span className="scover-tagline">EMBEDDABLE AI SUPPORT</span>
          </div>
          <div className="scover-bottom-bar">
            <span>CRAWL · EMBED · STREAM</span>
            <span>GEMINI API</span>
          </div>
        </div>
      );

    case 'phishnet-ai':
      return (
        <div className="scover scover--phishnet" aria-hidden="true">
          <div className="scover-top-bar">
            <span className="scover-chip scover-chip--dark">SEC / 02</span>
            <span className="scover-micro">JAVA · SQL</span>
          </div>
          <svg className="scover-svg" viewBox="0 0 640 400" fill="none">
            <rect x="52" y="54" width="536" height="292" stroke="rgba(95,153,255,0.12)" strokeWidth="1" />
            <path d="M446 82 L532 118 V204 C532 256 494 297 446 316 C398 297 360 256 360 204 V118 L446 82Z" stroke="rgba(165,204,255,0.46)" strokeWidth="1.4" fill="rgba(95,153,255,0.06)" />
            <path d="M446 112 L506 138 V202 C506 240 479 270 446 285 C413 270 386 240 386 202 V138 L446 112Z" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <circle cx="446" cy="198" r="118" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="3 9" />
            <rect x="404" y="176" width="84" height="48" rx="4" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" fill="rgba(6,10,18,0.85)" />
            <path d="M404 178 L446 205 L488 178" stroke="rgba(95,153,255,0.9)" strokeWidth="1.4" />
          </svg>
          <div className="scover-center-mark scover-center-mark--offset">
            <span className="scover-brand scover-brand--light">PHISHNET</span>
            <span className="scover-tagline">THREAT ANALYSIS SYSTEM</span>
          </div>
          <div className="scover-bottom-bar">
            <span>EMAIL VALIDATION · AUTH</span>
            <span>REPORTING</span>
          </div>
        </div>
      );

    case 'georock-ai':
      return (
        <div className="scover scover--georock" aria-hidden="true">
          <div className="scover-top-bar scover-top-bar--ink">
            <span className="scover-chip scover-chip--ink">G.</span>
            <span className="scover-micro scover-micro--ink">XGBOOST · SHAP · CV</span>
          </div>
          <svg className="scover-svg" viewBox="0 0 640 400" fill="none">
            <path d="M-20 310 C110 240 190 280 310 210 C430 140 520 190 660 112" stroke="rgba(10,16,28,0.22)" strokeWidth="1.2" />
            <path d="M-20 342 C120 272 210 308 330 238 C450 168 530 220 660 148" stroke="rgba(10,16,28,0.16)" strokeWidth="1.2" />
            <path d="M-20 274 C100 198 184 246 296 172 C412 96 510 156 660 76" stroke="rgba(10,16,28,0.18)" strokeWidth="1.2" />
            <path d="M-20 238 C86 164 176 208 286 132 C400 58 498 118 660 44" stroke="rgba(53,108,214,0.34)" strokeWidth="1.3" />
            <rect x="44" y="96" width="60" height="224" fill="rgba(10,16,28,0.06)" stroke="rgba(10,16,28,0.18)" />
            <line x1="44" y1="140" x2="104" y2="140" stroke="rgba(10,16,28,0.14)" />
            <line x1="44" y1="184" x2="104" y2="184" stroke="rgba(10,16,28,0.14)" />
            <line x1="44" y1="228" x2="104" y2="228" stroke="rgba(10,16,28,0.14)" />
            <circle cx="480" cy="240" r="76" stroke="rgba(10,16,28,0.22)" strokeWidth="1" />
            <circle cx="480" cy="240" r="46" stroke="rgba(53,108,214,0.52)" strokeWidth="1.2" />
            <circle cx="480" cy="240" r="4" fill="#2c66d8" />
          </svg>
          <div className="scover-editorial-block">
            <span className="scover-brand scover-brand--ink">GEOROCK</span>
            <p className="scover-ink-copy">
              Slope stability monitoring with explainable predictions across FastAPI &amp; React.
            </p>
          </div>
          <div className="scover-bottom-bar scover-bottom-bar--ink">
            <span>OPEN-PIT MONITORING</span>
            <span>PYTHON / REACT</span>
          </div>
        </div>
      );

    case 'zyra-travels':
      return (
        <div className="scover scover--zyra" aria-hidden="true">
          <div className="scover-top-bar">
            <span className="scover-chip">ZT / 04</span>
            <span className="scover-micro">NODE.JS · EXPRESS</span>
          </div>
          <svg className="scover-svg" viewBox="0 0 640 400" fill="none">
            <circle cx="320" cy="200" r="172" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <ellipse cx="320" cy="200" rx="172" ry="64" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <ellipse cx="320" cy="200" rx="64" ry="172" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <path d="M168 248 Q265 92 478 158" stroke="rgba(95,153,255,0.8)" strokeWidth="1.6" strokeDasharray="5 5" />
            <circle cx="168" cy="248" r="6" fill="#5f99ff" />
            <circle cx="324" cy="144" r="4" fill="#dbeaff" />
            <circle cx="478" cy="158" r="6" fill="#5f99ff" />
            <rect x="442" y="256" width="144" height="72" rx="4" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
            <line x1="458" y1="280" x2="554" y2="280" stroke="rgba(255,255,255,0.42)" strokeWidth="2" />
            <line x1="458" y1="298" x2="528" y2="298" stroke="rgba(95,153,255,0.68)" strokeWidth="2" />
          </svg>
          <div className="scover-center-mark">
            <span className="scover-brand scover-brand--light">ZYRA</span>
            <span className="scover-tagline">DESTINATIONS &amp; MAPS</span>
          </div>
          <div className="scover-bottom-bar">
            <span>INTERACTIVE ROUTES</span>
            <span>FULL-STACK WEB</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="scover scover--portfolio" aria-hidden="true">
          <div className="scover-top-bar scover-top-bar--ink">
            <span className="scover-chip scover-chip--ink">H.</span>
            <span className="scover-micro scover-micro--ink">REACT · WEBGL · VITE</span>
          </div>
          <svg className="scover-svg" viewBox="0 0 640 400" fill="none">
            <rect x="40" y="40" width="560" height="320" stroke="rgba(10,16,28,0.14)" strokeWidth="1" />
            <polygon points="320,66 454,200 320,334 186,200" stroke="rgba(10,16,28,0.22)" strokeWidth="1.2" />
            <polygon points="154,66 288,200 154,334 20,200" stroke="rgba(10,16,28,0.1)" strokeWidth="1" />
            <polygon points="486,66 620,200 486,334 352,200" stroke="rgba(10,16,28,0.1)" strokeWidth="1" />
            <circle cx="320" cy="200" r="88" stroke="rgba(44,102,216,0.48)" strokeWidth="1.3" />
            <line x1="40" y1="200" x2="600" y2="200" stroke="rgba(10,16,28,0.12)" strokeWidth="1" />
            <line x1="320" y1="40" x2="320" y2="360" stroke="rgba(10,16,28,0.12)" strokeWidth="1" />
          </svg>
          <div className="scover-center-mark">
            <span className="scover-brand scover-brand--ink">
              HEMANT<span className="scover-dot">.</span>
            </span>
            <span className="scover-tagline scover-tagline--ink">PORTFOLIO SYSTEM</span>
          </div>
          <div className="scover-bottom-bar scover-bottom-bar--ink">
            <span>CLOUDFLARE PAGES</span>
            <span>CANVAS 2D · SHADER</span>
          </div>
        </div>
      );
  }
}

export default function ProjectShowcaseCover({ project, eager = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="scover-photo"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }

  return <CoverArt project={project} />;
}
