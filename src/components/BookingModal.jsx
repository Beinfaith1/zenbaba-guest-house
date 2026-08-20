import React, { useState, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { X, Calendar, Users, Phone, MessageCircle, Mail, CheckCircle2, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const getDefaultDates = () => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 4);

  const formatDate = (d) => d.toISOString().split('T')[0];
  return {
    checkIn: formatDate(tomorrow),
    checkOut: formatDate(dayAfter)
  };
};

export default function BookingModal({ isOpen, onClose, selectedRoomId }) {
  const [roomType, setRoomType] = useState(() => selectedRoomId || 'deluxe-suite');
  const [prevRoomId, setPrevRoomId] = useState(selectedRoomId);
  const [dates, setDates] = useState(getDefaultDates);
  const [guests, setGuests] = useState('2 Guests');
  const [guestName, setGuestName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Adjust state during render when prop changes
  if (selectedRoomId !== prevRoomId) {
    setPrevRoomId(selectedRoomId);
    setRoomType(selectedRoomId || 'deluxe-suite');
  }

  // Handle escape key and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentRoom = PROPERTY_INFO.rooms.find((r) => r.id === roomType) || PROPERTY_INFO.rooms[0];

  const generateWhatsAppMessage = () => {
    const message = `Hello Zenbaba Guest House reception! 🌿%0A%0AI would like to inquire about room availability:%0A• *Room Preference:* ${encodeURIComponent(currentRoom.title)}%0A• *Check-in:* ${encodeURIComponent(dates.checkIn)}%0A• *Check-out:* ${encodeURIComponent(dates.checkOut)}%0A• *Guests:* ${encodeURIComponent(guests)}%0A• *Guest Name:* ${encodeURIComponent(guestName || 'Guest')}%0A• *Contact:* ${encodeURIComponent(contactInfo || 'Not provided')}%0A${specialRequests ? `• *Notes/Flight Details:* ${encodeURIComponent(specialRequests)}%0A` : ''}%0APlease confirm availability and direct rate options. Thank you!`;
    return `https://wa.me/${PROPERTY_INFO.contact.whatsappClean}?text=${message}`;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.6 }
    });
    setIsSubmitted(true);
    setTimeout(() => {
      window.open(generateWhatsAppMessage(), '_blank');
    }, 500);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Reservation Inquiry — ${currentRoom.title} (${dates.checkIn} to ${dates.checkOut})`);
    const body = encodeURIComponent(
      `Hello Zenbaba Guest House Team,\n\nI would like to inquire regarding room availability and direct rates:\n\n` +
      `- Accommodation: ${currentRoom.title}\n` +
      `- Check-In Date: ${dates.checkIn}\n` +
      `- Check-Out Date: ${dates.checkOut}\n` +
      `- Number of Guests: ${guests}\n` +
      `- Guest Name: ${guestName || 'Guest'}\n` +
      `- Phone/WhatsApp: ${contactInfo || 'N/A'}\n` +
      `- Special Notes / Flight Info: ${specialRequests || 'None'}\n\n` +
      `Thank you!`
    );
    window.location.href = `mailto:${PROPERTY_INFO.contact.email}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-backdrop" onClick={handleClose}></div>
      <div className="modal-container">
        <button onClick={handleClose} className="modal-close-btn" aria-label="Close inquiry modal">
          <X size={20} />
        </button>

        {isSubmitted ? (
          <div className="modal-success-state">
            <div className="success-icon-wrap">
              <CheckCircle2 size={44} className="success-icon" />
            </div>
            <h3 className="text-h2 font-serif">Inquiry Ready</h3>
            <p className="success-desc">
              Your reservation request has been directed to the Zenbaba front desk team. We will respond promptly with confirmed availability and rate options.
            </p>
            <div className="success-contacts">
              <div className="contact-item">
                <Phone size={16} />
                <span>Direct Reception: {PROPERTY_INFO.contact.phone}</span>
              </div>
              <div className="contact-item">
                <Clock size={16} />
                <span>Front Desk: 24/7 On-Duty</span>
              </div>
            </div>
            <button onClick={handleClose} className="btn btn-primary btn-block">
              Return to Website
            </button>
          </div>
        ) : (
          <div className="modal-content-grid">
            {/* Left Column: Property Highlights */}
            <div className="modal-sidebar">
              <div>
                <span className="eyebrow eyebrow-dark">Direct Inquiries</span>
                <h2 id="modal-title" className="sidebar-title">
                  Inquire Your Stay in Bole
                </h2>
                <p className="sidebar-desc">
                  Quiet comfort and genuine Ethiopian warmth. Our reception confirms inquiries directly with personalized care.
                </p>

                {/* Selected Room Preview */}
                <div className="room-preview-box">
                  <img
                    src={currentRoom.image}
                    alt={currentRoom.title}
                    className="room-preview-img"
                  />
                  <div className="room-preview-details">
                    <span className="room-preview-cat">{currentRoom.category}</span>
                    <h4 className="room-preview-name">{currentRoom.title}</h4>
                    <span className="room-preview-bed">{currentRoom.bed} • {currentRoom.capacity}</span>
                  </div>
                </div>
              </div>

              <div className="sidebar-guarantees">
                <div className="guarantee-item">
                  <ShieldCheck size={16} className="guarantee-icon" />
                  <span>Direct Communication • No Hidden Fees</span>
                </div>
                <div className="guarantee-item">
                  <Sparkles size={16} className="guarantee-icon" />
                  <span>24/7 Front Desk & Arrival Support</span>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="modal-form-wrap">
              <form onSubmit={handleWhatsAppSubmit} className="inquiry-form">
                {/* Room Selection */}
                <div className="form-group">
                  <label className="form-label" htmlFor="modal-room-select">Select Accommodation</label>
                  <select
                    id="modal-room-select"
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="form-input"
                  >
                    {PROPERTY_INFO.rooms.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.title} ({room.category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates Selection Grid */}
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="modal-check-in">
                      <Calendar size={13} className="label-icon" /> Check-in Date
                    </label>
                    <input
                      id="modal-check-in"
                      type="date"
                      value={dates.checkIn}
                      onChange={(e) => setDates((prev) => ({ ...prev, checkIn: e.target.value }))}
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="modal-check-out">
                      <Calendar size={13} className="label-icon" /> Check-out Date
                    </label>
                    <input
                      id="modal-check-out"
                      type="date"
                      value={dates.checkOut}
                      onChange={(e) => setDates((prev) => ({ ...prev, checkOut: e.target.value }))}
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Guests & Contact Name */}
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="modal-guests">
                      <Users size={13} className="label-icon" /> Guests
                    </label>
                    <select
                      id="modal-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="form-input"
                    >
                      <option value="1 Guest">1 Adult</option>
                      <option value="2 Guests">2 Adults</option>
                      <option value="3 Guests / Family">3+ Guests / Family</option>
                      <option value="Group Stay">Extended / Group Stay</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="modal-guest-name">Full Name</label>
                    <input
                      id="modal-guest-name"
                      type="text"
                      placeholder="Your full name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Phone / WhatsApp & Flight Info */}
                <div className="form-group">
                  <label className="form-label" htmlFor="modal-contact-info">Phone or WhatsApp Number</label>
                  <input
                    id="modal-contact-info"
                    type="tel"
                    placeholder="+251 ... or International"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modal-special-requests">Flight Details / Arrival Notes (Optional)</label>
                  <textarea
                    id="modal-special-requests"
                    rows="2"
                    placeholder="e.g. Flight arrival time, quiet room preference..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="form-input form-textarea"
                  ></textarea>
                </div>

                {/* Action Buttons */}
                <div className="form-actions-stack">
                  <button
                    type="submit"
                    className="btn btn-accent btn-block btn-whatsapp"
                    id="modal-submit-whatsapp"
                  >
                    <MessageCircle size={17} />
                    <span>Inquire via WhatsApp (Instant)</span>
                  </button>

                  <div className="form-actions-alt">
                    <button
                      type="button"
                      onClick={handleEmailSubmit}
                      className="btn btn-secondary btn-half"
                    >
                      <Mail size={15} />
                      <span>Email Inquiry</span>
                    </button>
                    <a
                      href={`tel:${PROPERTY_INFO.contact.phoneClean}`}
                      className="btn btn-secondary btn-half"
                    >
                      <Phone size={15} />
                      <span>Direct Call</span>
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .modal-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(18, 17, 16, 0.75);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .modal-container {
          position: relative;
          width: 100%;
          max-width: 860px;
          max-height: 90vh;
          background: var(--bg-primary);
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-medium);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.22);
          overflow-y: auto;
          z-index: 10;
          animation: modalSlideUp 0.35s var(--ease-out-expo);
        }

        @keyframes modalSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(28, 26, 24, 0.08);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 20;
          transition: all 0.2s ease;
        }

        .modal-close-btn:hover {
          background: var(--text-primary);
          color: #FFF;
        }

        .modal-content-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
        }

        .modal-sidebar {
          background: var(--bg-dark);
          color: var(--text-light);
          padding: 2.75rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .sidebar-title {
          font-size: 1.65rem;
          line-height: 1.2;
          color: var(--text-light);
          margin-bottom: 0.65rem;
        }

        .sidebar-desc {
          font-size: 0.88rem;
          color: var(--text-light-muted);
          line-height: 1.5;
          margin-bottom: 1.75rem;
        }

        .room-preview-box {
          background: var(--bg-dark-card);
          border: 1px solid var(--border-dark);
          border-radius: var(--radius-md);
          overflow: hidden;
          margin-bottom: 1.75rem;
        }

        .room-preview-img {
          width: 100%;
          height: 120px;
          object-fit: cover;
        }

        .room-preview-details {
          padding: 0.85rem;
        }

        .room-preview-cat {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          font-weight: 600;
        }

        .room-preview-name {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          color: var(--text-light);
          margin: 0.2rem 0;
        }

        .room-preview-bed {
          font-size: 0.78rem;
          color: var(--text-light-muted);
        }

        .sidebar-guarantees {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          font-size: 0.8rem;
          color: var(--text-light-muted);
        }

        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }

        .guarantee-icon {
          color: var(--accent-gold);
          flex-shrink: 0;
        }

        .modal-form-wrap {
          padding: 2.75rem 2.25rem;
          background: var(--bg-primary);
        }

        .inquiry-form {
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .label-icon {
          color: var(--accent-ochre);
        }

        .form-input {
          width: 100%;
          padding: 0.7rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-medium);
          background: #FFFFFF;
          font-size: 0.88rem;
          color: var(--text-primary);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .form-input:focus {
          border-color: var(--accent-ochre);
          box-shadow: 0 0 0 3px rgba(196, 128, 67, 0.15);
          outline: none;
        }

        .form-textarea {
          resize: vertical;
          min-height: 55px;
        }

        .form-actions-stack {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-top: 0.5rem;
        }

        .btn-whatsapp {
          background-color: #25D366;
          border-color: #25D366;
          color: #FFFFFF;
          font-weight: 600;
        }

        .btn-whatsapp:hover {
          background-color: #1EBE5D;
          border-color: #1EBE5D;
          box-shadow: 0 8px 18px rgba(37, 211, 102, 0.22);
        }

        .form-actions-alt {
          display: flex;
          gap: 0.65rem;
        }

        .btn-half {
          flex: 1;
          padding: 0.6rem 0.85rem;
          font-size: 0.8rem;
        }

        /* Success State */
        .modal-success-state {
          padding: 3.5rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 500px;
          margin: 0 auto;
        }

        .success-icon-wrap {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: rgba(37, 211, 102, 0.12);
          color: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .success-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin: 0.85rem 0 1.75rem;
          line-height: 1.55;
        }

        .success-contacts {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          background: var(--bg-secondary);
          padding: 1.15rem 1.75rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.75rem;
          width: 100%;
        }

        .contact-item {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          font-size: 0.85rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .modal-content-grid {
            grid-template-columns: 1fr;
          }
          .modal-sidebar {
            padding: 2rem 1.5rem;
          }
          .modal-form-wrap {
            padding: 1.75rem 1.5rem;
          }
          .form-grid-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
