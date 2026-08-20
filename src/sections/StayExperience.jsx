import React, { useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { ShieldCheck, Coffee, Wifi, Plane } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillarIconMap = {
  ShieldCheck: ShieldCheck,
  Coffee: Coffee,
  Wifi: Wifi,
  Plane: Plane,
};

export default function StayExperience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.experience-pillar-card', {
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
    <section className="section experience-section section-dark" ref={sectionRef} id="experience" aria-label="Stay Experience">
      <div className="container">
        {/* Section Header */}
        <div className="experience-header">
          <span className="eyebrow eyebrow-dark">The Stay Experience</span>
          <h2 className="experience-title">
            Attentive Hospitality Rooted in <span className="font-serif text-italic">Comfort & Warmth</span>
          </h2>
          <p className="experience-desc">
            From the morning aroma of traditional Ethiopian coffee to quiet en-suite comfort and reliable fiber connectivity.
          </p>
        </div>

        {/* Feature Spotlight: Coffee & Morning Ritual */}
        <div className="coffee-spotlight-card">
          <div className="coffee-img-wrap">
            <img
              src="/images/coffee-ritual.jpg"
              alt="Traditional Ethiopian Coffee Ceremony with clay Jebena and frankincense"
              className="coffee-spotlight-img"
              loading="lazy"
            />
            <div className="coffee-overlay"></div>
          </div>

          <div className="coffee-spotlight-content">
            <span className="coffee-tag">Ethiopian Heritage</span>
            <h3 className="coffee-title font-serif">The Morning Coffee Ritual</h3>
            <p className="coffee-text">
              Experience the timeless hospitality of Ethiopia. Freshly roasted highland coffee, brewed in a traditional clay <em>Jebena</em>, serves as a gentle daily welcome.
            </p>
          </div>
        </div>

        {/* 4 Structured Amenity Pillars */}
        <div className="experience-pillars-grid">
          {PROPERTY_INFO.amenityPillars.map((pillar, idx) => {
            const IconComp = pillarIconMap[pillar.icon] || ShieldCheck;
            return (
              <div key={idx} className="experience-pillar-card glass-panel-dark">
                <div className="pillar-header-row">
                  <div className="pillar-icon-box">
                    <IconComp size={18} />
                  </div>
                  <h3 className="pillar-group-title">{pillar.category}</h3>
                </div>

                <div className="pillar-items-list">
                  {pillar.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="pillar-sub-item">
                      <h4 className="item-title">{item.title}</h4>
                      <p className="item-desc">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: var(--bg-dark);
          color: var(--text-light);
          position: relative;
        }

        .experience-header {
          text-align: center;
          max-width: 680px;
          margin: 0 auto clamp(2rem, 4vw, 3.5rem);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .experience-title {
          font-size: var(--text-display);
          line-height: 1.15;
          color: var(--text-light);
          margin-bottom: 0.85rem;
        }

        .experience-desc {
          font-size: 0.96rem;
          color: var(--text-light-muted);
          line-height: 1.6;
        }

        /* Coffee Spotlight */
        .coffee-spotlight-card {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--bg-dark-card);
          border: 1px solid var(--border-dark);
          min-height: 360px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          margin-bottom: 2rem;
        }

        .coffee-img-wrap {
          position: absolute;
          inset: 0;
        }

        .coffee-spotlight-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
        }

        .coffee-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(20, 19, 18, 0.1) 0%,
            rgba(20, 19, 18, 0.55) 45%,
            rgba(20, 19, 18, 0.92) 100%
          );
        }

        .coffee-spotlight-content {
          position: relative;
          z-index: 10;
          padding: clamp(1.5rem, 3vw, 2.5rem);
          max-width: 600px;
        }

        .coffee-tag {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: var(--accent-gold);
          font-weight: 600;
          display: block;
          margin-bottom: 0.35rem;
        }

        .coffee-title {
          font-size: 1.85rem;
          color: #FFFFFF;
          margin-bottom: 0.55rem;
          line-height: 1.15;
        }

        .coffee-text {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.55;
        }

        /* 4 Pillars Grid */
        .experience-pillars-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }

        .experience-pillar-card {
          padding: 1.5rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: border-color 0.25s ease, transform 0.25s var(--ease-out-expo);
        }

        .experience-pillar-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent-gold);
        }

        .pillar-header-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-dark);
        }

        .pillar-icon-box {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-sm);
          background: rgba(212, 163, 115, 0.12);
          color: var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .pillar-group-title {
          font-family: var(--font-sans);
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-light);
        }

        .pillar-items-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .pillar-sub-item {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .item-title {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: #FFFFFF;
        }

        .item-desc {
          font-size: 0.8rem;
          color: var(--text-light-muted);
          line-height: 1.45;
        }

        @media (max-width: 900px) {
          .experience-pillars-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .coffee-spotlight-card {
            min-height: 300px;
          }
        }
      `}</style>
    </section>
  );
}
