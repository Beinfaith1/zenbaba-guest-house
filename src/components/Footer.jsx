import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PROPERTY_INFO } from '../config/propertyData';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target, { offset: -70 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-main-content">
        <div className="footer-grid">
          {/* Brand & Philosophy */}
          <div className="footer-col footer-brand-col">
            <a href="#" className="footer-brand" onClick={(e) => { e.preventDefault(); scrollToTop(); }} aria-label="Zenbaba Guest House">
              <span className="footer-brand-title">ZENBABA</span>
              <span className="footer-brand-sub">GUEST HOUSE · BOLE</span>
            </a>
            <p className="footer-tagline">
              A peaceful sanctuary in the heart of Bole, Addis Ababa.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Explore</h4>
            <ul className="footer-links">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="footer-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Verified Contact */}
          <div className="footer-col">
            <h4 className="footer-col-heading">Contact</h4>
            <div className="footer-contact-list">
              <a href={`tel:${PROPERTY_INFO.contact.phoneClean}`} className="contact-link">
                <Phone size={14} className="contact-icon" />
                <span>{PROPERTY_INFO.contact.phone}</span>
              </a>
              <a href={`mailto:${PROPERTY_INFO.contact.email}`} className="contact-link">
                <Mail size={14} className="contact-icon" />
                <span>{PROPERTY_INFO.contact.email}</span>
              </a>
              <div className="contact-link-static">
                <MapPin size={14} className="contact-icon" />
                <span>Cameroon St, Bole, Addis Ababa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Mandatory Developer Credit */}
        <div className="footer-bottom-bar">
          <div className="copyright-text">
            © {new Date().getFullYear()} Zenbaba Guest House. All rights reserved.
          </div>

          {/* MANDATORY DEVELOPER CREDIT */}
          <div className="developer-credit" id="developer-credit">
            <span>Developed by <strong className="dev-name">Yonatan</strong></span>
          </div>
        </div>
      </div>

      <style>{`
        .site-footer {
          background-color: var(--bg-dark);
          color: var(--text-light);
          position: relative;
          border-top: 1px solid var(--border-dark);
        }

        .footer-main-content {
          padding-top: clamp(3rem, 5vw, 4.5rem);
          padding-bottom: 2rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1.5fr;
          gap: clamp(2rem, 4vw, 3.5rem);
          padding-bottom: 2.75rem;
          border-bottom: 1px solid var(--border-dark);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          margin-bottom: 0.75rem;
          text-decoration: none;
        }

        .footer-brand-title {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 500;
          letter-spacing: 0.14em;
          color: var(--text-light);
        }

        .footer-brand-sub {
          font-family: var(--font-sans);
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: var(--accent-gold);
          margin-top: 1px;
        }

        .footer-tagline {
          font-size: 0.88rem;
          color: var(--text-light-muted);
          line-height: 1.55;
          max-width: 320px;
        }

        .footer-col-heading {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.16em;
          color: var(--accent-gold);
          margin-bottom: 1rem;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-link {
          color: var(--text-light-muted);
          font-size: 0.88rem;
          transition: color 0.2s ease, transform 0.2s ease;
          display: inline-block;
        }

        .footer-link:hover {
          color: var(--accent-gold);
          transform: translateX(3px);
        }

        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .contact-link,
        .contact-link-static {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: var(--text-light-muted);
          font-size: 0.86rem;
        }

        .contact-link {
          transition: color 0.2s ease;
        }

        .contact-link:hover {
          color: #FFFFFF;
        }

        .contact-icon {
          color: var(--accent-gold);
          flex-shrink: 0;
        }

        .footer-bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          font-size: 0.78rem;
          color: var(--text-light-muted);
          gap: 1rem;
          flex-wrap: wrap;
        }

        .developer-credit {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-family: var(--font-sans);
          font-size: 0.78rem;
          color: var(--text-light-muted);
        }

        .dev-name {
          color: var(--accent-gold);
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        @media (max-width: 860px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .footer-brand-col {
            grid-column: span 2;
          }
        }

        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .footer-brand-col {
            grid-column: span 1;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
        }
      `}</style>
    </footer>
  );
}
