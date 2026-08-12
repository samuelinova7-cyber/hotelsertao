import React, { useState } from 'react';
import { Room, HOTEL_INFO } from '../data/hotelData';
import { X, Users, Check, MessageCircle, Calendar, Sparkles } from 'lucide-react';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onSelectReservation: (roomName: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onSelectReservation,
}) => {
  if (!room) return null;

  const [activeImage, setActiveImage] = useState(room.image);

  const handleConsultWhatsApp = () => {
    const message = `Olá, Hotel Sertão! Gostaria de consultar tarifas e disponibilidade do quarto *${room.name}*. Podemos conversar?`;
    window.open(`https://wa.me/${HOTEL_INFO.phoneRaw}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3A2E26]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#D4C4B5] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col text-[#3A2E26]">
        
        {/* Header Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-[#3A2E26]/80 text-[#F7F3ED] hover:bg-[#C18A44] p-2 rounded-full transition-colors cursor-pointer"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>

        {/* Gallery Preview Area */}
        <div className="relative">
          <img
            src={activeImage}
            alt={room.name}
            className="w-full h-64 sm:h-80 object-cover"
          />
          {room.highlight && (
            <span className="absolute top-4 left-4 bg-[#C18A44] text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md font-sans">
              {room.highlight}
            </span>
          )}

          {/* Thumbnails row */}
          {room.gallery && room.gallery.length > 1 && (
            <div className="absolute bottom-3 left-4 right-4 flex gap-2 overflow-x-auto p-1 bg-[#3A2E26]/60 backdrop-blur-md rounded-xl max-w-max mx-auto">
              {room.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImage === img ? 'border-[#C18A44] scale-105' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-sans font-bold uppercase tracking-widest text-[#C18A44]">
                Acomodação Hotel Sertão
              </span>
              <span className="text-xs font-sans text-[#3A2E26]/60 flex items-center gap-1">
                <Users size={14} className="text-[#C18A44]" />
                <span>Até {room.maxGuests} {room.maxGuests > 1 ? 'hóspedes' : 'hóspede'}</span>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif text-[#3A2E26] font-normal">
              {room.name}
            </h2>
            <p className="text-xs font-sans text-[#3A2E26]/70 italic mt-1">
              {room.tagline}
            </p>
          </div>

          <p className="text-sm font-sans text-[#3A2E26]/80 leading-relaxed border-t border-b border-[#D4C4B5] py-4">
            {room.description}
          </p>

          {/* Room Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-[#F7F3ED] p-4 rounded-xl border border-[#D4C4B5] text-xs font-sans">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#3A2E26]/60 block">Camas</span>
              <span className="font-bold text-[#3A2E26]">{room.bedType}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#3A2E26]/60 block">Capacidade</span>
              <span className="font-bold text-[#3A2E26]">{room.maxGuests} Hóspedes</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#3A2E26]/60 block">Diária a partir de</span>
              <span className="font-bold text-[#C18A44] text-sm">R$ {room.priceFrom} / dia</span>
            </div>
          </div>

          {/* Amenities checklist */}
          <div>
            <h3 className="text-xs font-sans uppercase tracking-widest font-bold text-[#3A2E26] mb-3 flex items-center gap-1.5">
              <Sparkles size={14} className="text-[#C18A44]" />
              <span>Comodidades da Acomodação</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
              {room.amenities.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-lg border border-[#D4C4B5]/60">
                  <div className="w-4 h-4 rounded-full bg-[#2D5A27]/10 flex items-center justify-center shrink-0">
                    <Check size={10} className="text-[#2D5A27]" />
                  </div>
                  <span className="text-[#3A2E26] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#D4C4B5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#3A2E26]/60 font-sans block">
                Valor estimado por diária
              </span>
              <div className="text-2xl font-serif font-bold text-[#3A2E26]">
                R$ {room.priceFrom} <span className="text-xs font-sans font-normal opacity-70">/ dia</span>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleConsultWhatsApp}
                className="flex-1 sm:flex-none bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <MessageCircle size={16} />
                <span>Consultar no WhatsApp</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
