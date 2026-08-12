import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { RoomsSection } from './components/RoomsSection';
import { GallerySection } from './components/GallerySection';
import { IndigenousCultureSection } from './components/IndigenousCultureSection';
import { LocationSection } from './components/LocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { ReservationModal } from './components/ReservationModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { Room } from './data/hotelData';

export default function App() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [selectedRoomForModal, setSelectedRoomForModal] = useState<Room | null>(null);
  const [preselectedRoomName, setPreselectedRoomName] = useState<string | undefined>(undefined);

  const handleOpenReservation = (roomName?: string) => {
    setPreselectedRoomName(roomName);
    setReservationModalOpen(true);
  };

  const handleOpenRoomDetail = (room: Room) => {
    setSelectedRoomForModal(room);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3ED] text-[#3A2E26] font-sans selection:bg-[#C18A44] selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenReservation={handleOpenReservation} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section with Background Video */}
        <HeroSection onOpenReservation={handleOpenReservation} />

        {/* About Section */}
        <AboutSection />

        {/* Differentials Section */}
        <DifferentialsSection />

        {/* Rooms / Accommodations Section */}
        <RoomsSection onSelectRoomModal={handleOpenRoomDetail} />

        {/* Photo Gallery Section */}
        <GallerySection />

        {/* Indigenous Culture Section in Águas Belas */}
        <IndigenousCultureSection />

        {/* Location & Interactive Google Maps */}
        <LocationSection />

        {/* Guest Reviews (Google Business) */}
        <ReviewsSection />

        {/* FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer onOpenReservation={handleOpenReservation} />

      {/* Floating WhatsApp Trigger Button */}
      <WhatsAppFloat onOpenReservation={handleOpenReservation} />

      {/* Reservation Simulation Modal */}
      <ReservationModal
        isOpen={reservationModalOpen}
        onClose={() => setReservationModalOpen(false)}
        preselectedRoomName={preselectedRoomName}
      />

      {/* Room Detail Modal */}
      <RoomDetailModal
        room={selectedRoomForModal}
        onClose={() => setSelectedRoomForModal(null)}
        onSelectReservation={(roomName) => {
          setSelectedRoomForModal(null);
          handleOpenReservation(roomName);
        }}
      />
    </div>
  );
}
