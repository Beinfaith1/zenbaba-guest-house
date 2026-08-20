import React, { useState, useRef, useEffect } from 'react';
import { PROPERTY_INFO } from '../config/propertyData';
import { Calendar, Users, MessageCircle, Mail, Phone, ShieldCheck, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const getInitialDates = () => {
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

export default function BookingInquiry() {
  const [selectedRoom, setSelectedRoom] = useState('deluxe-suite');
  const [dates, setDates] = useState(getInitialDates);
  const [guests, setGuests] = useState('2 Guests');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.inquiry-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 25,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentRoomObj = PROPERTY_INFO.rooms.find((r) => r.id === selectedRoom) || PROPERTY_INFO.rooms[0];

  const handleWhatsAppInquiry = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.7 }
    });
    setSubmitted(true);

    const message = `Hello Zenbaba Guest House reception! 🌿%0A%0AI would like to inquire about room availability:%0A• *Room Preference:* ${encodeURIComponent(currentRoomObj.title)}%0A• *Check-in:* ${encodeURIComponent(dates.checkIn)}%0A• *Check-out:* ${encodeURIComponent(dates.checkOut)}%0A• *Guests:* ${encodeURIComponent(guests)}%0A• *Guest Name:* ${encodeURIComponent(name || 'Guest')}%0A• *Phone/WhatsApp:* ${encodeURIComponent(phone || 'Not provided')}%0A${notes ? `• *Special Notes/Flight:* ${encodeURIComponent(notes)}%0A` : ''}%0APlease confirm availability and direct seasonal rates. Thank you!`;

    setTimeout(() => {
      window.open(`https://wa.me/${PROPERTY_INFO.contact.whatsappClean}?text=${message}`, '_blank');
    }, 450);
  };

  const handleEmailInquiry = () => {
    const subject = encodeURIComponent(`Reservation Inquiry — ${currentRoomObj.title} (${dates.checkIn} to ${dates.checkOut})`);
    const body = encodeURIComponent(
      `Hello Zenbaba Guest House Reception,\n\nI would like to inquire regarding room availability and direct rates:\n\n` +
      `- Room Preference: ${currentRoomObj.title}\n` +
      `- Check-In Date: ${dates.checkIn}\n` +
      `- Check-Out Date: ${dates.checkOut}\n` +
      `- Guests: ${guests}\n` +
      `- Name: ${name || 'Guest'}\n` +
      `- Phone: ${phone || 'N/A'}\n` +
      `- Special Notes / Flight: ${notes || 'None'}\n\n` +
      `Thank you!`
    );
    window.location.href = `mailto:${PROPERTY_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section inquiry-section" ref={sectionRef} id="inquire" aria-label="Reservation Inquiry">
      <div className="container">
        <div className="inquiry-card glass-panel inquiry-reveal">
          <div className="inquiry-header-row">
            <div className="inquiry-header-text">
              <span className="eyebrow">Direct Inquiries</span>
              <h2 className="inquiry-title">Begin Your Stay in Bole</h2>
              <p className="inquiry-desc">
                Submit your travel dates and preferred room. Our front desk responds promptly with direct availability.
              </p>
            </div>

            <div className="inquiry-contact-pill">
              <div className="pill-dot"></div>
              <div className="pill-details">
                <span className="pill-status">Reception 24/7</span>
                <span className="pill-phone">{PROPERTY_INFO.contact.phone}</span>
              </div>
            </div>
          </div>

          {/* Main Form */}
          <form onSubmit={handleWhatsAppInquiry} className="inquiry-form-grid">
            {/* 1. Room Selection */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-room-select">1. Accommodation</label>
              <select
                id="inquiry-room-select"
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="inquiry-select"
              >
                {PROPERTY_INFO.rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.title}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Check-In */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-check-in">
                <Calendar size={13} className="field-icon" /> 2. Check-in Date
              </label>
              <input
                id="inquiry-check-in"
                type="date"
                value={dates.checkIn}
                onChange={(e) => setDates((prev) => ({ ...prev, checkIn: e.target.value }))}
                required
                className="inquiry-input"
              />
            </div>

            {/* 3. Check-Out */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-check-out">
                <Calendar size={13} className="field-icon" /> 3. Check-out Date
              </label>
              <input
                id="inquiry-check-out"
                type="date"
                value={dates.checkOut}
                onChange={(e) => setDates((prev) => ({ ...prev, checkOut: e.target.value }))}
                required
                className="inquiry-input"
              />
            </div>

            {/* 4. Guests */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-guests">
                <Users size={13} className="field-icon" /> 4. Guests
              </label>
              <select
                id="inquiry-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="inquiry-select"
              >
                <option value="1 Adult">1 Adult</option>
                <option value="2 Adults">2 Adults</option>
                <option value="3+ Guests / Family">3+ Guests / Family</option>
                <option value="Extended Stay">Extended Stay</option>
              </select>
            </div>

            {/* 5. Full Name */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-full-name">5. Full Name</label>
              <input
                id="inquiry-full-name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="inquiry-input"
              />
            </div>

            {/* 6. Phone / WhatsApp */}
            <div className="form-col">
              <label className="form-field-label" htmlFor="inquiry-contact-num">6. Phone / WhatsApp</label>
              <input
                id="inquiry-contact-num"
                type="tel"
                placeholder="+251 ... or international"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="inquiry-input"
              />
            </div>

            {/* Optional Arrival Notes */}
            <div className="form-col-full">
              <label className="form-field-label" htmlFor="inquiry-notes">7. Notes / Flight Info (Optional)</label>
              <input
                id="inquiry-notes"
                type="text"
                placeholder="e.g. Flight arrival time, quiet room preference..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="inquiry-input"
              />
            </div>

            {/* Actions Row */}
            <div className="form-submit-row">
              <button
                type="submit"
                className="btn btn-accent btn-large"
                id="inquiry-submit-btn"
              >
                <MessageCircle size={16} />
                <span>Send WhatsApp Inquiry</span>
              </button>

              <button
                type="button"
                onClick={handleEmailInquiry}
                className="btn btn-secondary btn-large"
              >
                <Mail size={15} />
                <span>Email Inquiry</span>
              </button>

              <a
                href={`tel:${PROPERTY_INFO.contact.phoneClean}`}
                className="btn btn-secondary btn-large"
              >
                <Phone size={15} />
                <span>Direct Call</span>
              </a>
            </div>

            {submitted && (
              <div className="inquiry-success-banner">
                <span>Inquiry opened in WhatsApp. Our reception will respond promptly.</span>
              </div>
            )}
          </form>

          {/* Minimalist Trust Indicator */}
          <div className="inquiry-guarantees">
            <div className="guarantee-chip">
              <ShieldCheck size={14} className="chip-icon" />
              <span>Direct Property Reservation</span>
            </div>
            <div className="guarantee-chip">
              <Clock size={14} className="chip-icon" />
              <span>Prompt Host Response</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .inquiry-section {
          background-color: var(--bg-primary);
          padding-top: 1.5rem;
          padding-bottom: clamp(3.5rem, 6vw, 5.5rem);
        }

        .inquiry-card {
          border-radius: var(--radius-lg);
          padding: clamp(1.75rem, 3.5vw, 3rem);
          background: #FFFFFF;
          border: 1px solid var(--border-medium);
          box-shadow: var(--shadow-card);
        }

        .inquiry-header-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.5rem;
          padding-bottom: 1.75rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.75rem;
          flex-wrap: wrap;
        }

        .inquiry-header-text {
          max-width: 560px;
        }

        .inquiry-title {
          font-size: var(--text-display);
          line-height: 1.15;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .inquiry-desc {
          font-size: 0.94rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .inquiry-contact-pill {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.65rem 1.15rem;
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          border: 1px solid var(--border-medium);
        }

        .pill-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2E8B57;
          box-shadow: 0 0 0 2px rgba(46, 139, 87, 0.2);
          animation: pulseGlow 2s infinite;
        }

        .pill-details {
          display: flex;
          flex-direction: column;
        }

        .pill-status {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          font-weight: 600;
        }

        .pill-phone {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .inquiry-form-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.15rem;
          margin-bottom: 1.75rem;
        }

        .form-col {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .form-col-full {
          grid-column: span 3;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .form-field-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .field-icon {
          color: var(--accent-ochre);
        }

        .inquiry-select,
        .inquiry-input {
          width: 100%;
          padding: 0.7rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          font-size: 0.88rem;
          color: var(--text-primary);
          transition: all 0.2s ease;
        }

        .inquiry-select:focus,
        .inquiry-input:focus {
          background: #FFFFFF;
          border-color: var(--accent-ochre);
          box-shadow: 0 0 0 3px rgba(196, 128, 67, 0.15);
          outline: none;
        }

        .form-submit-row {
          grid-column: span 3;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.5rem;
          flex-wrap: wrap;
        }

        .btn-large {
          padding: 0.85rem 1.75rem;
          font-size: 0.88rem;
        }

        .inquiry-success-banner {
          grid-column: span 3;
          padding: 0.75rem 1.15rem;
          border-radius: var(--radius-sm);
          background: rgba(46, 139, 87, 0.12);
          border: 1px solid rgba(46, 139, 87, 0.3);
          color: #2E5A44;
          font-size: 0.84rem;
          font-weight: 500;
        }

        .inquiry-guarantees {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-light);
          flex-wrap: wrap;
        }

        .guarantee-chip {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .chip-icon {
          color: var(--accent-ochre);
        }

        @media (max-width: 1024px) {
          .inquiry-form-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .form-col-full {
            grid-column: span 2;
          }
          .form-submit-row {
            grid-column: span 2;
          }
        }

        @media (max-width: 768px) {
          .inquiry-form-grid {
            grid-template-columns: 1fr;
          }
          .form-col-full {
            grid-column: span 1;
          }
          .form-submit-row {
            grid-column: span 1;
            flex-direction: column;
          }
          .form-submit-row .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
