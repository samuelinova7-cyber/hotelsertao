import React, { useState } from 'react';
import { ROOMS, Room, HOTEL_INFO } from '../data/hotelData';
import { Users, Snowflake, Tv, Wifi, Shield, ArrowUpRight, Sparkles, MessageCircle } from 'lucide-react';

interface RoomsSectionProps {
  onSelectRoomModal: (room: Room) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onSelectRoomModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: 'Todas as Acomodações' },
    { id: 'solteiro', label: 'Solteiro / Duplo' },
    { id: 'casal', label: 'Casal Conforto' },
    { id: 'triplo', label: 'Triplo Sertão' },
    { id: 'familia', label: 'Família Master' },
  ];

  const filteredRooms = activeCategory === 'todos'
    ? ROOMS
    : ROOMS.filter(room => room.category === activeCategory);

  const handleDirectWhatsApp = (roomName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `Olá, Hotel Sertão! Gostaria de consultar a tarifa e disponibilidade do *${roomName}*.`;
    window.open(`https://wa.me/${HOTEL_INFO.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="acomodacoes" className="py-20 bg-[#F7F3ED] border-b border-[#D4C4B5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Aconchego & Limpeza
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#3A2E26] font-normal leading-tight max-w-2xl">
            Nossas Acomodações
          </h2>
          <p className="text-sm sm:text-base text-[#3A2E26]/75 max-w-xl mt-3 font-sans">
            Todos os apartamentos contam com ar-condicionado, TV, frigobar, banheiro privativo e higienização rigorosa.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#3A2E26] text-[#F7F3ED] shadow-md scale-105'
                  : 'bg-[#FAF8F5] text-[#3A2E26]/70 hover:text-[#3A2E26] hover:bg-white border border-[#D4C4B5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Rooms Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              onClick={() => onSelectRoomModal(room)}
              className="bg-[#FAF8F5] rounded-2xl overflow-hidden border border-[#D4C4B5] hover:border-[#C18A44] transition-all duration-300 shadow-sm hover:shadow-xl group flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Room Image Container */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E26]/70 via-transparent to-transparent" />

                  {/* Highlight Tag */}
                  {room.highlight && (
                    <span className="absolute top-3 left-3 bg-[#C18A44] text-white text-[10px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                      {room.highlight}
                    </span>
                  )}

                  {/* Capacity Badge */}
                  <span className="absolute bottom-3 left-3 text-white text-[11px] font-sans font-medium flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                    <Users size={13} className="text-[#C18A44]" />
                    <span>Até {room.maxGuests} {room.maxGuests > 1 ? 'Pessoas' : 'Pessoa'}</span>
                  </span>

                  {/* Quick Expand Icon */}
                  <span className="absolute bottom-3 right-3 bg-white/90 text-[#3A2E26] p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                {/* Room Card Body */}
                <div className="p-6">
                  <h3 className="text-xl font-serif text-[#3A2E26] font-normal group-hover:text-[#C18A44] transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-xs font-sans text-[#3A2E26]/70 italic mt-1 line-clamp-2">
                    {room.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#D4C4B5]/60 flex items-center gap-3 text-[11px] text-[#3A2E26]/80 font-sans font-medium">
                    <span className="flex items-center gap-1 bg-[#F7F3ED] px-2 py-1 rounded">
                      <Snowflake size={12} className="text-[#2D5A27]" /> Ar Split
                    </span>
                    <span className="flex items-center gap-1 bg-[#F7F3ED] px-2 py-1 rounded">
                      <Tv size={12} className="text-[#C18A44]" /> TV LCD
                    </span>
                    <span className="flex items-center gap-1 bg-[#F7F3ED] px-2 py-1 rounded">
                      <Wifi size={12} className="text-[#2D5A27]" /> Wi-Fi 5G
                    </span>
                  </div>

                  {/* Amenities List snippet */}
                  <ul className="mt-4 space-y-1.5 text-xs text-[#3A2E26]/80 font-sans">
                    {room.amenities.slice(0, 4).map((amenity, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C18A44]" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Room Card Footer */}
              <div className="p-6 pt-0 mt-4 border-t border-[#D4C4B5]/60 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#3A2E26]/60 font-sans block">
                    Diária a partir de
                  </span>
                  <span className="text-lg font-serif font-bold text-[#3A2E26]">
                    R$ {room.priceFrom} <span className="text-[10px] font-sans font-normal opacity-70">/ dia</span>
                  </span>
                </div>

                <button
                  onClick={(e) => handleDirectWhatsApp(room.name, e)}
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider font-sans transition-all flex items-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle size={14} />
                  <span>Consultar Tarifa</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Guarantee Box */}
        <div className="mt-16 bg-[#FAF8F5] p-6 rounded-2xl border border-[#D4C4B5] text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 bg-[#2D5A27]/10 text-[#2D5A27] rounded-full flex items-center justify-center shrink-0">
              <Shield size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider font-sans text-[#3A2E26]">
                Higienização & Protocolo de Limpeza
              </p>
              <p className="text-xs text-[#3A2E26]/70 font-sans">
                Roupas de cama e banho lavadas industrialmente com esterilização completa a cada novo hóspede.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${HOTEL_INFO.phoneRaw}?text=Ol%C3%A1!%20Gostaria%20de%20saber%20se%20tem%20vaga%20para%20hoje.`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold font-sans uppercase tracking-wider text-[#C18A44] hover:underline whitespace-nowrap"
          >
            Dúvidas? Fale com a Recepção 24h →
          </a>
        </div>

      </div>
    </section>
  );
};
