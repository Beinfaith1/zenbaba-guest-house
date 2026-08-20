import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory({ onOpenBooking }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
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
    <section className="section story-section" ref={sectionRef} id="about" aria-label="Brand Story">
      <div className="container">
        <div className="story-grid">
          {/* Left Column: Visual Atmosphere */}
          <div className="story-visuals">
            <div className="story-img-main-wrap">
              <img
                src="/images/deluxe-suite.jpg"
                alt="Zenbaba Guest House suite with natural light and handcrafted timber"
                className="story-img story-img-main"
                loading="lazy"
              />
            </div>

            <div className="story-img-sub-wrap">
              <img
                src="/images/courtyard.jpg"
                alt="Zenbaba Guest House peaceful courtyard garden"
                className="story-img story-img-sub"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Editorial Story */}
          <div className="story-content">
            <span className="eyebrow story-reveal">Our Enclave</span>
            
            <h2 className="story-headline story-reveal">
              Where the Vibrant Pace of Bole Gives Way to <span className="font-serif text-italic">Restful Calm</span>
            </h2>

            <div className="story-body story-reveal">
              <p>
                Addis Ababa is a dynamic capital of diplomacy, commerce, and culture. <strong>Zenbaba Guest House</strong> was conceived as an unhurried haven where travelers find genuine quiet and heartfelt comfort.
              </p>
              <p>
                Behind our stone walls lies a peaceful environment—shaded courtyard gardens, sound-buffered suites, and tactile acacia timber woodwork crafted with care.
              </p>
              <p>
                Whether pausing between flights or settling in for extended business, we provide a warm, reliable sanctuary designed for restorative rest.
              </p>
            </div>

            {/* Action CTA */}
            <div className="story-cta-row story-reveal">
              <button
                onClick={() => onOpenBooking()}
                className="btn btn-primary"
              >
                <span>Plan Your Stay</span>
                <ArrowRight size={15} />
              </button>

              <a
                href="#rooms"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector('#rooms');
                  if (target) {
                    if (window.lenis) {
                      window.lenis.scrollTo(target, { offset: -70 });
                    } else {
                      const top = target.getBoundingClientRect().top + window.scrollY - 70;
                      window.scrollTo({ top, behavior: 'smooth' });
                    }
                  }
                }}
                className="btn btn-secondary"
              >
                <span>Explore Rooms</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .story-section {
          background-color: var(--bg-primary);
          overflow: hidden;
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: clamp(2.5rem, 5vw, 4.5rem);
          align-items: center;
        }

        .story-visuals {
          position: relative;
          padding-bottom: 3rem;
        }

        .story-img-main-wrap {
          width: 90%;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-card);
        }

        .story-img-main {
          width: 100%;
          height: 420px;
          object-fit: cover;
          display: block;
        }

        .story-img-sub-wrap {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 46%;
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 4px solid var(--bg-primary);
          box-shadow: var(--shadow-card);
        }

        .story-img-sub {
          width: 100%;
          height: 230px;
          object-fit: cover;
          display: block;
        }

        .story-content {
          display: flex;
          flex-direction: column;
        }

        .story-headline {
          font-size: var(--text-display);
          line-height: 1.15;
          margin-bottom: 1.25rem;
          color: var(--text-primary);
        }

        .story-body {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          font-size: 0.98rem;
          line-height: 1.65;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .story-body strong {
          color: var(--text-primary);
          font-weight: 600;
        }

        .story-cta-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        @media (max-width: 1024px) {
          .story-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .story-visuals {
            max-width: 500px;
            margin: 0 auto;
          }
        }

        @media (max-width: 600px) {
          .story-img-main {
            height: 280px;
          }
          .story-img-sub {
            height: 160px;
          }
        }
      `}</style>
    </section>
  );
}
