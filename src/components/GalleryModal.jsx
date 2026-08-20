import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryModal({ isOpen, onClose, activeIndex, items, onNext, onPrev }) {
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !items || items.length === 0) return null;

  const current = items[activeIndex] || items[0];

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartXRef.current - touchEndX;

    if (diffX > 50) {
      onNext();
    } else if (diffX < -50) {
      onPrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <div className="lightbox-overlay" role="dialog" aria-modal="true" aria-label="Image gallery viewer">
      <div className="lightbox-backdrop" onClick={onClose}></div>

      {/* Close button */}
      <button onClick={onClose} className="lightbox-close" aria-label="Close image viewer">
        <X size={24} />
      </button>

      {/* Main Image Container */}
      <div
        className="lightbox-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button onClick={onPrev} className="lightbox-nav-btn lightbox-prev" aria-label="Previous image">
          <ChevronLeft size={28} />
        </button>

        <div className="lightbox-media-wrap">
          <img
            src={current.image}
            alt={current.title}
            className="lightbox-image"
          />
          <div className="lightbox-info">
            <div className="lightbox-meta">
              <span className="lightbox-category">{current.category}</span>
              <span className="lightbox-counter">{activeIndex + 1} / {items.length}</span>
            </div>
            <h3 className="lightbox-title">{current.title}</h3>
            {current.caption && <p className="lightbox-caption">{current.caption}</p>}
          </div>
        </div>

        <button onClick={onNext} className="lightbox-nav-btn lightbox-next" aria-label="Next image">
          <ChevronRight size={28} />
        </button>
      </div>

      <style>{`
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          z-index: 400;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(10, 9, 8, 0.94);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        .lightbox-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          transition: all 0.2s ease;
        }

        .lightbox-close:hover {
          background: var(--accent-ochre);
          transform: scale(1.08);
        }

        .lightbox-stage {
          position: relative;
          width: 100%;
          max-width: 1050px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 10;
        }

        .lightbox-nav-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .lightbox-nav-btn:hover {
          background: var(--accent-ochre);
          transform: scale(1.06);
        }

        .lightbox-media-wrap {
          max-width: 850px;
          width: 100%;
          margin: 0 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .lightbox-image {
          max-height: 68vh;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          border-radius: var(--radius-sm);
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
          animation: lightboxFadeIn 0.25s ease;
        }

        @keyframes lightboxFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }

        .lightbox-info {
          margin-top: 1.25rem;
          text-align: center;
          max-width: 580px;
        }

        .lightbox-meta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.85rem;
          margin-bottom: 0.35rem;
        }

        .lightbox-category {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }

        .lightbox-counter {
          font-size: 0.72rem;
          color: var(--text-light-muted);
          font-family: var(--font-sans);
        }

        .lightbox-title {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: #FFFFFF;
          margin-bottom: 0.2rem;
        }

        .lightbox-caption {
          font-size: 0.86rem;
          color: var(--text-light-muted);
        }

        @media (max-width: 768px) {
          .lightbox-stage {
            padding: 1rem 0.5rem;
          }
          .lightbox-nav-btn {
            position: absolute;
            top: 45%;
            transform: translateY(-50%);
            z-index: 30;
            width: 40px;
            height: 40px;
          }
          .lightbox-prev {
            left: 0.5rem;
          }
          .lightbox-next {
            right: 0.5rem;
          }
          .lightbox-media-wrap {
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}
