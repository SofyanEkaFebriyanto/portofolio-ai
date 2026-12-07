import type { UiCopy } from '../data/types';

interface FooterProps {
  copy: UiCopy;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-lead">
            <h2 className="footer-heading">{copy.footerTitle}</h2>
            <p className="footer-body">{copy.footerBody}</p>
            <p className="hero-availability">
              <span className="status-dot status-dot-ok" aria-hidden="true" />
              <span>{copy.availabilityFull}</span>
            </p>
            <div className="hero-cta-row">
              <a
                href="https://github.com/SofyanEkaFebriyanto"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                {copy.footerPrimaryCta}
              </a>
            </div>
          </div>

          <ul className="footer-links-list">
            <li>
              <a
                href="https://github.com/SofyanEkaFebriyanto"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.github}</span>
                <span className="footer-link-meta">github.com/SofyanEkaFebriyanto</span>
              </a>
            </li>
            <li>
              <a
                href="https://sefy.my.id"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.website}</span>
                <span className="footer-link-meta">sefy.my.id</span>
              </a>
            </li>
            <li>
              <a
                href="https://sefy.my.id/kantorv3/"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.kantor}</span>
                <span className="footer-link-meta">sefy.my.id/kantorv3/</span>
              </a>
            </li>
            <li>
              <a
                href="https://noir.sefy.my.id"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.noir}</span>
                <span className="footer-link-meta">noir.sefy.my.id</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/fya.n9"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <span>{copy.footerLinks.instagram}</span>
                <span className="footer-link-meta">@fya.n9</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span>{copy.footerCopyright}</span>
          <span>{copy.footerLocation}</span>
        </div>
      </div>
    </footer>
  );
}
