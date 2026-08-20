import React, { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { PROPERTY_INFO } from '../config/propertyData';
import { Menu, X, MessageCircle, ArrowRight } from 'lucide-react';

export default function Header({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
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
    <>
      <header
        className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}
        id="main-nav"
        role="banner"
      >
        <div className="header-inner container">
          {/* Brand Logo */}
          <a href="#" className="header-brand" aria-label="Zenbaba Guest House Home">
            <span className="brand-symbol">Z</span>
            <div className="brand-text">
              <span className="brand-title">ZENBABA</span>
              <span className="brand-sub">BOLE · ADDIS ABABA</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="header-nav" aria-label="Main Navigation">
            <ul className="nav-list">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.label} className="nav-item">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="nav-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Action: Discreet WhatsApp + Clear Primary CTA */}
          <div className="header-actions">
            <a
              href={`https://wa.me/${PROPERTY_INFO.contact.whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="header-whatsapp-icon"
              title="Chat with Reception on WhatsApp"
              aria-label="WhatsApp Reception"
            >
              <MessageCircle size={18} />
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="btn btn-primary btn-header-inquire"
              id="header-inquire-btn"
            >
              <span>Inquire</span>
              <ArrowRight size={14} />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-toggle-btn"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Pure Navigation Mobile Drawer */}
      <div
        className={`mobile-drawer ${isMobileMenuOpen ? 'mobile-drawer-open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-drawer-backdrop" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className="mobile-drawer-content">
          <div className="mobile-drawer-header">
            <div className="brand-text">
              <span className="brand-title">ZENBABA</span>
              <span className="brand-sub">GUEST HOUSE</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="mobile-close-btn"
              aria-label="Close navigation menu"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mobile-drawer-body">
            <nav className="mobile-nav-links" aria-label="Mobile Navigation">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="mobile-nav-link"
                >
                  <span className="mobile-nav-num">0{idx + 1}</span>
                  <span className="mobile-nav-text">{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-footer">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="btn btn-accent btn-block"
              >
                <span>Inquire Stay</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1.15rem 0;
          transition: all 0.35s var(--ease-out-expo);
          background: transparent;
        }

        .site-header-scrolled {
          padding: 0.75rem 0;
          background: rgba(250, 248, 245, 0.94);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border-light);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .header-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-primary);
          text-decoration: none;
        }

        .brand-symbol {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--text-primary);
          color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-serif);
          font-size: 1.2rem;
          font-weight: 600;
          letter-spacing: 0.05em;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          line-height: 1.1;
          color: var(--text-primary);
        }

        .brand-sub {
          font-family: var(--font-sans);
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: var(--accent-ochre);
          margin-top: 1px;
        }

        .header-nav {
          display: flex;
          align-items: center;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 1.85rem;
        }

        .nav-link {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-primary);
          letter-spacing: 0.02em;
          position: relative;
          padding: 0.35rem 0;
          transition: color 0.25s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1.5px;
          background-color: var(--accent-ochre);
          transition: width 0.25s var(--ease-out-expo);
        }

        .nav-link:hover {
          color: var(--accent-ochre);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .header-whatsapp-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-medium);
          color: var(--text-primary);
          background: var(--bg-card);
          transition: all 0.25s ease;
        }

        .header-whatsapp-icon:hover {
          background: #25D366;
          border-color: #25D366;
          color: #FFFFFF;
          transform: translateY(-1px);
        }

        .btn-header-inquire {
          padding: 0.65rem 1.35rem;
          font-size: 0.82rem;
        }

        .mobile-toggle-btn {
          display: none;
          padding: 0.45rem;
          color: var(--text-primary);
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
        }

        /* Pure Navigation Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          inset: 0;
          z-index: 200;
          pointer-events: none;
          visibility: hidden;
          transition: visibility 0.3s ease;
        }

        .mobile-drawer-open {
          pointer-events: auto;
          visibility: visible;
        }

        .mobile-drawer-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(18, 17, 16, 0.6);
          opacity: 0;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          transition: opacity 0.3s ease;
        }

        .mobile-drawer-open .mobile-drawer-backdrop {
          opacity: 1;
        }

        .mobile-drawer-content {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          max-width: 340px;
          background: var(--bg-primary);
          display: flex;
          flex-direction: column;
          padding: 1.75rem;
          transform: translateX(100%);
          transition: transform 0.35s var(--ease-out-expo);
          box-shadow: -8px 0 25px rgba(0,0,0,0.1);
        }

        .mobile-drawer-open .mobile-drawer-content {
          transform: translateX(0);
        }

        .mobile-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
        }

        .mobile-close-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--bg-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
        }

        .mobile-drawer-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: 2rem;
          padding-bottom: 1rem;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: baseline;
          gap: 0.85rem;
          font-family: var(--font-serif);
          font-size: 1.75rem;
          color: var(--text-primary);
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .mobile-nav-num {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-ochre);
        }

        .mobile-nav-link:hover {
          color: var(--accent-ochre);
          transform: translateX(4px);
        }

        .mobile-drawer-footer {
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-light);
        }

        .btn-block {
          width: 100%;
        }

        @media (max-width: 1024px) {
          .header-nav {
            display: none;
          }
          .mobile-toggle-btn {
            display: inline-flex;
          }
        }

        @media (max-width: 600px) {
          .btn-header-inquire {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
