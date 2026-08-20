import React, { useState, useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { ArrowRight, Check, User, Bed, ShieldCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RoomsSection({ onSelectRoom }) {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const sectionRef = useRef(null);
  const activeRoom = PROPERTY_INFO.rooms[activeRoomIndex];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rooms-header-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 25,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section rooms-section section-sand" ref={sectionRef} id="rooms" aria-label="Accommodations">
      <div className="container">
        {/* Section Header */}
        <div className="rooms-header">
          <div className="rooms-header-left">
            <span className="eyebrow rooms-header-reveal">Accommodations</span>
            <h2 className="rooms-title rooms-header-reveal">
              Curated Spaces for Rest & Focus
            </h2>
          </div>
          <p className="rooms-subtitle rooms-header-reveal">
            Each suite features natural limestone, handcrafted timber, and acoustic comfort to ensure an unhurried, restorative stay.
          </p>
        </div>

        {/* Room Showcase Component */}
        <div className="rooms-showcase-wrap">
          {/* Room Category Tabs */}
          <div className="rooms-tabs" role="tablist" aria-label="Room categories">
            {PROPERTY_INFO.rooms.map((room, idx) => (
              <button
                key={room.id}
                role="tab"
                aria-selected={activeRoomIndex === idx}
                onClick={() => setActiveRoomIndex(idx)}
                className={`room-tab-btn ${activeRoomIndex === idx ? 'room-tab-active' : ''}`}
              >
                <span className="tab-num">0{idx + 1}</span>
                <span className="tab-label">{room.title}</span>
                <span className="tab-pill">{room.category}</span>
              </button>
            ))}
          </div>

          {/* Active Room Showcase Card */}
          <div className="room-stage glass-panel">
            {/* Visual Column */}
            <div className="room-stage-media">
              <img
                src={activeRoom.image}
                alt={activeRoom.title}
                className="room-stage-img"
                loading="lazy"
              />
            </div>

            {/* Content Column */}
            <div className="room-stage-content">
              <div>
                <div className="room-meta-strip">
                  <div className="room-meta-item">
                    <User size={14} />
                    <span>{activeRoom.capacity}</span>
                  </div>
                  <div className="room-meta-item">
                    <Bed size={14} />
                    <span>{activeRoom.bed}</span>
                  </div>
                  <div className="room-meta-item">
                    <ShieldCheck size={14} />
                    <span>En-suite Bath</span>
                  </div>
                </div>

                <h3 className="room-stage-title">{activeRoom.title}</h3>
                <p className="room-stage-desc">{activeRoom.description}</p>

                {/* Verified Key Features */}
                <div className="room-features-grid">
                  {activeRoom.features.map((feature, fIdx) => (
                    <div key={fIdx} className="room-feature-item">
                      <span className="feature-check-icon">
                        <Check size={11} />
                      </span>
                      <span className="feature-text">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Single Clear Action */}
              <div className="room-stage-footer">
                <div className="room-pricing-note">
                  <span className="price-label">Reservations</span>
                  <span className="price-val">Direct Rates on Request</span>
                </div>

                <button
                  onClick={() => onSelectRoom(activeRoom.id)}
                  className="btn btn-primary room-btn-inquire"
                >
                  <span>Inquire This Room</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .rooms-section {
          background-color: var(--bg-secondary);
        }

        .rooms-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2.5rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .rooms-header-left {
          max-width: 560px;
        }

        .rooms-title {
          font-size: var(--text-display);
          line-height: 1.15;
          color: var(--text-primary);
        }

        .rooms-subtitle {
          max-width: 420px;
          font-size: 0.94rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .rooms-showcase-wrap {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .rooms-tabs {
          display: flex;
          align-items: stretch;
          gap: 0.65rem;
          overflow-x: auto;
          padding-bottom: 0.25rem;
          scrollbar-width: none;
        }

        .rooms-tabs::-webkit-scrollbar {
          display: none;
        }

        .room-tab-btn {
          flex: 1;
          min-width: 190px;
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.85rem 1.15rem;
          background: #FFFFFF;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-md);
          transition: all 0.25s var(--ease-out-expo);
          text-align: left;
        }

        .room-tab-btn:hover {
          border-color: var(--accent-ochre);
          transform: translateY(-1px);
        }

        .room-tab-active {
          background: var(--text-primary);
          color: #FFFFFF;
          border-color: var(--text-primary);
          box-shadow: 0 6px 18px rgba(28, 26, 24, 0.1);
        }

        .tab-num {
          font-family: var(--font-sans);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--accent-ochre);
        }

        .tab-label {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 500;
          flex: 1;
        }

        .tab-pill {
          font-size: 0.6rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
          background: var(--bg-secondary);
          color: var(--text-secondary);
        }

        .room-tab-active .tab-pill {
          background: rgba(255, 255, 255, 0.15);
          color: var(--accent-gold);
        }

        .room-stage {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: #FFFFFF;
          border: 1px solid var(--border-medium);
          box-shadow: var(--shadow-card);
        }

        .room-stage-media {
          position: relative;
          min-height: 420px;
        }

        .room-stage-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .room-stage-content {
          padding: clamp(1.75rem, 3vw, 2.75rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .room-meta-strip {
          display: flex;
          align-items: center;
          gap: 1.15rem;
          margin-bottom: 0.85rem;
          flex-wrap: wrap;
        }

        .room-meta-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .room-stage-title {
          font-size: 1.75rem;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 0.65rem;
        }

        .room-stage-desc {
          font-size: 0.92rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }

        .room-features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
          margin-bottom: 1.75rem;
          padding: 1rem;
          background: var(--bg-card-muted);
          border-radius: var(--radius-md);
        }

        .room-feature-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }

        .feature-check-icon {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent-ochre-dim);
          color: var(--accent-ochre);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .feature-text {
          font-size: 0.8rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        .room-stage-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.15rem;
          border-top: 1px solid var(--border-light);
          gap: 1rem;
          flex-wrap: wrap;
        }

        .room-pricing-note {
          display: flex;
          flex-direction: column;
        }

        .price-label {
          font-size: 0.66rem;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          font-weight: 600;
        }

        .price-val {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .room-btn-inquire {
          padding: 0.7rem 1.35rem;
        }

        @media (max-width: 1024px) {
          .room-stage {
            grid-template-columns: 1fr;
          }
          .room-stage-media {
            min-height: 280px;
          }
        }

        @media (max-width: 640px) {
          .room-features-grid {
            grid-template-columns: 1fr;
          }
          .room-stage-footer {
            flex-direction: column;
            align-items: stretch;
          }
          .room-btn-inquire {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
