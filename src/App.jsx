import React, { useState } from 'react';
import { PROPERTY_INFO } from './config/propertyData';
import { useLenis } from './hooks/useLenis';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import GalleryModal from './components/GalleryModal';

// Sections
import Hero from './sections/Hero';
import BrandStory from './sections/BrandStory';
import RoomsSection from './sections/RoomsSection';
import StayExperience from './sections/StayExperience';
import LocationGuide from './sections/LocationGuide';
import CuratedGallery from './sections/CuratedGallery';
import TrustSection from './sections/TrustSection';
import BookingInquiry from './sections/BookingInquiry';

export default function App() {
  // Initialize Lenis smooth scroll
  useLenis();

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState('deluxe-suite');

  // Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleOpenBooking = (roomId = 'deluxe-suite') => {
    setSelectedRoomId(roomId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setIsLightboxOpen(false);
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % PROPERTY_INFO.gallery.length);
  };

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + PROPERTY_INFO.gallery.length) % PROPERTY_INFO.gallery.length);
  };

  return (
    <div className="site-wrapper">
      {/* Fixed Dynamic Header */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main id="main-content">
        {/* 1. Cinematic Hero */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* 2. Brand Story & Architecture Narrative */}
        <BrandStory onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Interactive Accommodation Showcase */}
        <RoomsSection onSelectRoom={(roomId) => handleOpenBooking(roomId)} />

        {/* 4. Verified Stay Experience & Ethiopian Coffee Ritual */}
        <StayExperience />

        {/* 5. Location & Cameroon Street Guide */}
        <LocationGuide />

        {/* 6. Curated Editorial Photo Gallery with Lightbox */}
        <CuratedGallery onOpenLightbox={handleOpenLightbox} />

        {/* 7. Verified Hospitality Trust Assurances */}
        <TrustSection />

        {/* 8. Conversion Inquiry Engine */}
        <BookingInquiry />
      </main>

      {/* Footer with Mandatory Developer Credit */}
      <Footer />

      {/* Interactive Reservation Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        selectedRoomId={selectedRoomId}
      />

      {/* Fullscreen Image Lightbox Modal */}
      <GalleryModal
        isOpen={isLightboxOpen}
        onClose={handleCloseLightbox}
        activeIndex={lightboxIndex}
        items={PROPERTY_INFO.gallery}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
      />
    </div>
  );
}
