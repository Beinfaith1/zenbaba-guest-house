import React, { useState, useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { Maximize2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CuratedGallery({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);

  const categories = ['All', 'Architecture', 'Rooms', 'Experience', 'Courtyard'];

  const filteredItems = activeCategory === 'All'
    ? PROPERTY_INFO.gallery
    : PROPERTY_INFO.gallery.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-header-reveal', {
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
    <section className="section gallery-section section-sand" ref={sectionRef} id="gallery" aria-label="Photo Gallery">
      <div className="container">
        {/* Section Header */}
        <div className="gallery-header">
          <div className="gallery-header-info">
            <span className="eyebrow gallery-header-reveal">Visual Journal</span>
            <h2 className="gallery-title gallery-header-reveal">
              Moments of Quiet & Craft
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="gallery-filters gallery-header-reveal" role="tablist" aria-label="Gallery categories">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-pill ${activeCategory === cat ? 'filter-pill-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Responsive Grid */}
        <div className="gallery-editorial-grid">
          {filteredItems.map((item, idx) => {
            const originalIndex = PROPERTY_INFO.gallery.findIndex((g) => g.id === item.id);
            const isFeatured = idx === 0 || idx === 3;

            return (
              <div
                key={item.id}
                className={`gallery-item ${isFeatured ? 'gallery-item-featured' : ''}`}
                onClick={() => onOpenLightbox(originalIndex >= 0 ? originalIndex : 0)}
                tabIndex={0}
                role="button"
                aria-label={`View photo: ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLightbox(originalIndex >= 0 ? originalIndex : 0);
                  }
                }}
              >
                <div className="gallery-img-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-img"
                    loading="lazy"
                  />
                  <div className="gallery-item-overlay">
                    <div className="overlay-top">
                      <span className="overlay-cat">{item.category}</span>
                      <div className="overlay-expand-icon">
                        <Maximize2 size={15} />
                      </div>
                    </div>
                    <div className="overlay-bottom">
                      <h3 className="overlay-title">{item.title}</h3>
                      {item.caption && <p className="overlay-caption">{item.caption}</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .gallery-section {
          background-color: var(--bg-secondary);
        }

        .gallery-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          margin-bottom: 2.75rem;
          flex-wrap: wrap;
        }

        .gallery-title {
          font-size: var(--text-display);
          line-height: 1.15;
          color: var(--text-primary);
        }

        .gallery-filters {
          display: flex;
          gap: 0.45rem;
          flex-wrap: wrap;
        }

        .filter-pill {
          padding: 0.45rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          background: #FFFFFF;
          color: var(--text-secondary);
          border: 1px solid var(--border-medium);
          transition: all 0.2s var(--ease-out-expo);
        }

        .filter-pill:hover {
          color: var(--text-primary);
          border-color: var(--text-primary);
        }

        .filter-pill-active {
          background: var(--text-primary);
          color: #FFFFFF;
          border-color: var(--text-primary);
        }

        /* Editorial Asymmetric Grid */
        .gallery-editorial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          grid-auto-flow: dense;
        }

        .gallery-item {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          background: #E8E3DA;
          box-shadow: var(--shadow-subtle);
          transition: transform 0.35s var(--ease-out-expo), box-shadow 0.35s var(--ease-out-expo);
        }

        .gallery-item:hover,
        .gallery-item:focus-visible {
          transform: translateY(-3px);
          box-shadow: var(--shadow-card);
        }

        .gallery-item-featured {
          grid-column: span 2;
        }

        .gallery-img-wrapper {
          position: relative;
          width: 100%;
          height: 320px;
          overflow: hidden;
        }

        .gallery-item-featured .gallery-img-wrapper {
          height: 380px;
        }

        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s var(--ease-out-expo);
        }

        .gallery-item:hover .gallery-img {
          transform: scale(1.04);
        }

        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(20, 19, 18, 0.25) 0%,
            transparent 40%,
            rgba(20, 19, 18, 0.85) 100%
          );
          opacity: 0;
          transition: opacity 0.25s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.25rem;
          color: #FFFFFF;
        }

        .gallery-item:hover .gallery-item-overlay,
        .gallery-item:focus-visible .gallery-item-overlay {
          opacity: 1;
        }

        .overlay-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .overlay-cat {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          font-weight: 600;
          padding: 0.25rem 0.65rem;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(6px);
          border-radius: var(--radius-full);
        }

        .overlay-expand-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(6px);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .overlay-title {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          margin-bottom: 0.2rem;
          color: #FFFFFF;
        }

        .overlay-caption {
          font-size: 0.78rem;
          color: var(--text-light-muted);
        }

        @media (max-width: 1024px) {
          .gallery-editorial-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .gallery-item-featured {
            grid-column: span 1;
          }
          .gallery-item-overlay {
            opacity: 1;
            background: linear-gradient(
              to bottom,
              transparent 45%,
              rgba(20, 19, 18, 0.85) 100%
            );
          }
        }

        @media (max-width: 640px) {
          .gallery-editorial-grid {
            grid-template-columns: 1fr;
          }
          .gallery-img-wrapper {
            height: 260px;
          }
        }
      `}</style>
    </section>
  );
}
