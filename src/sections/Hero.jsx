import React, { useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';

export default function Hero({ onOpenBooking }) {
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Subtle image settle
      tl.fromTo(
        bgImgRef.current,
        { scale: 1.06, filter: 'brightness(0.7)' },
        { scale: 1, filter: 'brightness(0.85)', duration: 1.4 }
      )
      // Reveal location eyebrow
      .fromTo(
        '.hero-location-tag',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.9'
      )
      // Reveal brand title & proposition
      .fromTo(
        '.hero-headline-wrap',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      )
      // Reveal single CTA
      .fromTo(
        '.hero-action-wrap',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const target = document.querySelector('#about');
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
    <section className="hero-section" ref={heroRef} id="home" aria-label="Hero Introduction">
      {/* High-priority LCP Background Image */}
      <div className="hero-media-wrapper">
        <img
          ref={bgImgRef}
          src="/images/hero.jpg"
          alt="Zenbaba Guest House peaceful courtyard and architecture in Bole Addis Ababa"
          className="hero-bg-image"
          fetchPriority="high"
          loading="eager"
        />
        <div className="hero-gradient-overlay"></div>
        <div className="noise-overlay"></div>
      </div>

      {/* Spacious, Confident Content */}
      <div className="container hero-container" ref={contentRef}>
        <div className="hero-content-inner">
          {/* Subtle Location Context */}
          <span className="hero-location-tag">
            Bole · Addis Ababa
          </span>

          {/* Minimalist Brand & Emotional Value Proposition */}
          <div className="hero-headline-wrap">
            <span className="hero-brand-name">ZENBABA</span>
            <h1 className="hero-main-title font-serif">
              A peaceful stay in the heart of Bole.
            </h1>
          </div>

          {/* ONE Primary Action */}
          <div className="hero-action-wrap">
            <button
              onClick={() => onOpenBooking()}
              className="btn btn-accent hero-btn-main"
              id="hero-inquire-now"
            >
              <span>Inquire Stay</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Subtle Discover Cue */}
        <button
          onClick={scrollToAbout}
          className="hero-scroll-cue"
          aria-label="Scroll down to discover Zenbaba"
        >
          <span className="scroll-cue-text">Discover</span>
          <ChevronDown size={15} className="scroll-cue-arrow animate-float" />
        </button>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 6rem;
          padding-bottom: 2.5rem;
          overflow: hidden;
          color: #FFFFFF;
        }

        .hero-media-wrapper {
          position: absolute;
          inset: 0;
          z-index: 1;
        }

        .hero-bg-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          will-change: transform, filter;
        }

        .hero-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(20, 19, 18, 0.35) 0%,
            rgba(20, 19, 18, 0.5) 50%,
            rgba(20, 19, 18, 0.88) 100%
          );
        }

        .hero-container {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
          margin: auto;
        }

        .hero-content-inner {
          max-width: 780px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-location-tag {
          font-family: var(--font-sans);
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin-bottom: 1.25rem;
        }

        .hero-headline-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
        }

        .hero-brand-name {
          font-family: var(--font-sans);
          font-size: clamp(0.85rem, 1.2vw, 1.05rem);
          font-weight: 700;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.9);
        }

        .hero-main-title {
          font-size: var(--text-hero);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          max-width: 700px;
        }

        .hero-action-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-btn-main {
          padding: 0.95rem 2.25rem;
          font-size: 0.9rem;
          letter-spacing: 0.04em;
        }

        .hero-scroll-cue {
          margin-top: 3.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.3rem;
          color: rgba(255, 255, 255, 0.6);
          transition: color 0.2s ease;
        }

        .hero-scroll-cue:hover {
          color: #FFFFFF;
        }

        .scroll-cue-text {
          font-size: 0.66rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-weight: 500;
        }

        .scroll-cue-arrow {
          color: var(--accent-gold);
        }

        @media (max-width: 640px) {
          .hero-section {
            padding-top: 5.5rem;
            padding-bottom: 2rem;
          }
          .hero-headline-wrap {
            margin-bottom: 2rem;
          }
          .hero-btn-main {
            width: 100%;
            max-width: 280px;
          }
          .hero-scroll-cue {
            margin-top: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
