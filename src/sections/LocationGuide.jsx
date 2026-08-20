import React, { useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { MapPin, Compass, ExternalLink, Plane, Building2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LocationGuide() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.location-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section location-section" ref={sectionRef} id="location" aria-label="Location & Neighborhood">
      <div className="container">
        {/* Section Header */}
        <div className="location-header">
          <span className="eyebrow location-reveal">Location & Proximity</span>
          <h2 className="location-title location-reveal">
            Connected to Bole, <span className="font-serif text-italic">Moments from Transit</span>
          </h2>
          <p className="location-desc location-reveal">
            Positioned along Cameroon Street in Bole, Zenbaba offers rapid transit to international flights, embassies, cafes, and business hubs across Addis Ababa.
          </p>
        </div>

        {/* Location Interactive Grid */}
        <div className="location-grid">
          {/* Left Column: Bole Neighborhood Distance Breakdown */}
          <div className="landmarks-card glass-panel location-reveal">
            <div>
              <div className="landmarks-card-header">
                <div className="header-icon-wrap">
                  <Compass size={20} className="header-icon" />
                </div>
                <div>
                  <h3 className="landmarks-title">Neighborhood & Distances</h3>
                  <span className="landmarks-sub">Verified transit proximity from Zenbaba</span>
                </div>
              </div>

              <div className="landmarks-list">
                {PROPERTY_INFO.neighborhood.map((place, idx) => (
                  <div key={idx} className="landmark-item">
                    <div className="landmark-left">
                      <div className="landmark-bullet">
                        {idx === 0 ? <Plane size={15} /> : idx === 1 ? <Building2 size={15} /> : <MapPin size={15} />}
                      </div>
                      <div className="landmark-info">
                        <h4 className="landmark-name">{place.name}</h4>
                        <p className="landmark-detail">{place.detail}</p>
                      </div>
                    </div>

                    <div className="landmark-right">
                      <span className="landmark-dist">{place.distance}</span>
                      <span className="landmark-time">{place.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address bar & Navigation button */}
            <div className="location-footer-cta">
              <div className="address-display">
                <MapPin size={16} className="address-icon" />
                <span>{PROPERTY_INFO.location.street}, {PROPERTY_INFO.location.city}</span>
              </div>
              <a
                href={PROPERTY_INFO.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-map-link"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Map */}
          <div className="map-visual-card location-reveal">
            <div className="map-embed-wrapper">
              <iframe
                title="Zenbaba Guest House Bole Addis Ababa Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15761.761825126868!2d38.781845!3d8.995024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8504f7c1bf29%3A0x6b4f74d0e65fb661!2sCameroon%20St%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1714000000000!5m2!1sen!2set"
                className="map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="map-overlay-badge">
              <div className="badge-marker">
                <span className="marker-ping"></span>
                <span className="marker-core"></span>
              </div>
              <div className="badge-info">
                <strong>Zenbaba Guest House</strong>
                <span>Cameroon Street, Bole • ~1.0 km to Airport (ADD)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .location-section {
          background-color: var(--bg-primary);
        }

        .location-header {
          text-align: center;
          max-width: 740px;
          margin: 0 auto clamp(2.5rem, 5vw, 4rem);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .location-title {
          font-size: var(--text-display);
          line-height: 1.15;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .location-desc {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .location-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: clamp(1.5rem, 3vw, 2.5rem);
          align-items: stretch;
        }

        .landmarks-card {
          border-radius: var(--radius-lg);
          padding: clamp(1.5rem, 2.5vw, 2.25rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #FFFFFF;
          border: 1px solid var(--border-medium);
        }

        .landmarks-card-header {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.25rem;
        }

        .header-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--accent-ochre-dim);
          color: var(--accent-ochre);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .landmarks-title {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: var(--text-primary);
        }

        .landmarks-sub {
          font-size: 0.76rem;
          color: var(--text-secondary);
        }

        .landmarks-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          margin-bottom: 1.75rem;
        }

        .landmark-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.85rem;
          padding: 0.75rem 0.85rem;
          border-radius: var(--radius-sm);
          background: var(--bg-card-muted);
          transition: background-color 0.2s ease;
        }

        .landmark-item:hover {
          background: var(--bg-tertiary);
        }

        .landmark-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .landmark-bullet {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #FFFFFF;
          color: var(--accent-ochre);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: var(--shadow-subtle);
        }

        .landmark-name {
          font-family: var(--font-sans);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .landmark-detail {
          font-size: 0.74rem;
          color: var(--text-secondary);
          margin-top: 1px;
        }

        .landmark-right {
          text-align: right;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .landmark-dist {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--accent-ochre);
        }

        .landmark-time {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .location-footer-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-light);
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        .address-display {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.82rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .address-icon {
          color: var(--accent-ochre);
          flex-shrink: 0;
        }

        .btn-map-link {
          padding: 0.65rem 1.25rem;
          font-size: 0.8rem;
        }

        /* Map Right Column */
        .map-visual-card {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--border-medium);
          min-height: 440px;
          background: var(--bg-tertiary);
        }

        .map-embed-wrapper {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .map-iframe {
          width: 100%;
          height: 100%;
          border: 0;
          filter: grayscale(15%) contrast(105%);
        }

        .map-overlay-badge {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          right: 1.25rem;
          padding: 0.85rem 1.15rem;
          background: rgba(20, 19, 18, 0.9);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          gap: 0.85rem;
          z-index: 10;
        }

        .badge-marker {
          position: relative;
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .marker-ping {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--accent-gold);
          opacity: 0.75;
          animation: pulseGlow 2s infinite;
        }

        .marker-core {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-ochre);
          z-index: 2;
        }

        .badge-info {
          display: flex;
          flex-direction: column;
        }

        .badge-info strong {
          font-size: 0.88rem;
          color: #FFFFFF;
        }

        .badge-info span {
          font-size: 0.74rem;
          color: var(--text-light-muted);
        }

        @media (max-width: 1024px) {
          .location-grid {
            grid-template-columns: 1fr;
          }
          .map-visual-card {
            min-height: 350px;
          }
        }

        @media (max-width: 640px) {
          .location-footer-cta {
            flex-direction: column;
            align-items: stretch;
          }
          .btn-map-link {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
