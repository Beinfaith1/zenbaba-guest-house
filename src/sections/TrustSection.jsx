import React, { useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TrustSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 25,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section trust-section section-dark" ref={sectionRef} aria-label="Hospitality Guarantees">
      <div className="container">
        {/* Section Header */}
        <div className="trust-header">
          <span className="eyebrow eyebrow-dark">Our Hospitality Standard</span>
          <h2 className="trust-title">
            Peace of Mind with <span className="font-serif text-italic">Verified Assurances</span>
          </h2>
          <p className="trust-subtitle">
            Whether arriving from an international flight or visiting for business in Bole, we guarantee transparent communication and attentive care.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="trust-pillars-grid">
          {PROPERTY_INFO.trustPillars.map((pillar, idx) => (
            <div key={idx} className="trust-card glass-panel-dark">
              <span className="pillar-num">{pillar.number}</span>
              <h3 className="pillar-heading">{pillar.title}</h3>
              <p className="pillar-text">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .trust-section {
          background-color: var(--bg-dark);
          color: var(--text-light);
          position: relative;
          padding-bottom: clamp(3.5rem, 6vw, 5rem);
        }

        .trust-header {
          text-align: center;
          max-width: 680px;
          margin: 0 auto clamp(2rem, 4vw, 3.5rem);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .trust-title {
          font-size: var(--text-display);
          line-height: 1.15;
          margin-bottom: 0.85rem;
          color: var(--text-light);
        }

        .trust-subtitle {
          font-size: 0.96rem;
          color: var(--text-light-muted);
          line-height: 1.6;
        }

        .trust-pillars-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .trust-card {
          padding: 1.75rem 1.35rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          position: relative;
          transition: transform 0.25s var(--ease-out-expo), border-color 0.25s ease;
        }

        .trust-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent-gold);
        }

        .pillar-num {
          font-family: var(--font-serif);
          font-size: 2rem;
          font-weight: 300;
          color: var(--accent-gold);
          opacity: 0.8;
          line-height: 1;
          margin-bottom: 0.85rem;
        }

        .pillar-heading {
          font-family: var(--font-sans);
          font-size: 0.98rem;
          font-weight: 600;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .pillar-text {
          font-size: 0.82rem;
          color: var(--text-light-muted);
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .trust-pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .trust-pillars-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
