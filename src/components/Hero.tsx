import type { UiCopy } from '../data/types';

interface HeroProps {
  copy: UiCopy;
}

export function Hero({ copy }: HeroProps) {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-strip">
          <span>{copy.heroLocation}</span>
          <span className="hero-availability">
            <span className="status-dot status-dot-ok" aria-hidden="true" />
            <span>{copy.availabilityFull}</span>
          </span>
        </div>

        <div className="hero-stage">
          <h1 className="hero-title">{copy.heroTitle}</h1>

          <div className="hero-lower">
            <div className="hero-copy">
              <p className="hero-role">{copy.heroRole}</p>

              <div className="hero-cta-row">
                <a href="#systems" className="btn btn-primary">
                  {copy.heroPrimaryCta}
                </a>
                <a
                  href="https://github.com/SofyanEkaFebriyanto"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  {copy.heroSecondaryCta}
                </a>
              </div>
            </div>

            <dl className="spec-ledger">
              <div className="spec-row">
                <dt className="spec-key">{copy.heroSpecLabels.host}</dt>
                <dd className="spec-val mono">{copy.heroSpecValues.host}</dd>
              </div>
              <div className="spec-row">
                <dt className="spec-key">{copy.heroSpecLabels.memory}</dt>
                <dd className="spec-val">{copy.heroSpecValues.memory}</dd>
              </div>
              <div className="spec-row">
                <dt className="spec-key">{copy.heroSpecLabels.systems}</dt>
                <dd className="spec-val mono">{copy.heroSpecValues.systems}</dd>
              </div>
              <div className="spec-row">
                <dt className="spec-key">{copy.heroSpecLabels.stack}</dt>
                <dd className="spec-val">{copy.heroSpecValues.stack}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
