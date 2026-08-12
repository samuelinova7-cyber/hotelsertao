import React, { useState } from 'react';
import { HOTEL_INFO, ROOMS, HOTEL_MEDIA } from '../data/hotelData';
import { Calendar, Users, MessageCircle, Star, ShieldCheck, ArrowRight, Sparkles, Play, Volume2, VolumeX } from 'lucide-react';

interface HeroSectionProps {
  onOpenReservation: (roomName?: string, checkIn?: string, checkOut?: string, guests?: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenReservation }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState('todos');
  const [isFeatureMuted, setIsFeatureMuted] = useState(true);

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const roomName = selectedRoomId !== 'todos' 
      ? ROOMS.find(r => r.id === selectedRoomId)?.name 
      : undefined;
    
    // Construct WhatsApp message with selected criteria
    let msg = `Olá, Hotel Sertão! Gostaria de consultar a disponibilidade:\n`;
    if (roomName) msg += `• Acomodação: ${roomName}\n`;
    if (checkIn) msg += `• Check-in: ${checkIn}\n`;
    if (checkOut) msg += `• Check-out: ${checkOut}\n`;
    msg += `• N° de Hóspedes: ${guests} ${guests > 1 ? 'pessoas' : 'pessoa'}\n`;
    msg += `Podem me confirmar os valores e vagas?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${HOTEL_INFO.phoneRaw}?text=${encoded}`, '_blank');
  };

  return (
    <section id="inicio" className="relative bg-[#201813] text-[#F7F3ED] overflow-hidden pt-8 pb-16 lg:pb-24 border-b border-[#3A2E26]">
      {/* Background Video Element behind the letters */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 opacity-90"
        >
          <source src={HOTEL_MEDIA.heroVideo} type="video/mp4" />
          Seu navegador não suporta vídeos em HTML5.
        </video>
        {/* Subtle top/bottom edge gradient only for header legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#201813]/90 via-transparent to-[#201813]/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Editorial Headline & Presentation Over Video */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="px-3.5 py-1.5 bg-[#C18A44]/20 text-[#E8B068] border border-[#C18A44]/50 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md shadow-sm">
                <Sparkles size={12} className="text-[#E8B068]" />
                <span>Hospitalidade desde 2005</span>
              </span>

              <span className="px-3.5 py-1.5 bg-white/10 text-[#F7F3ED] border border-white/20 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider backdrop-blur-md">
                Águas Belas - PE
              </span>

              <span className="px-3.5 py-1.5 bg-[#2D5A27]/30 text-[#82CB7A] border border-[#2D5A27]/60 rounded-full text-[11px] font-sans font-medium flex items-center gap-1 backdrop-blur-md">
                <Star size={12} className="fill-[#E8B068] text-[#E8B068]" />
                <span className="font-bold text-white">4,1</span>
                <span className="text-white/80">(270+ avaliações no Google)</span>
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#F7F3ED] font-normal leading-[1.08] tracking-tight mb-6 drop-shadow-md">
              Elegância e <br className="hidden sm:inline" />
              <span className="italic text-[#E8B068] font-light">hospitalidade</span> no coração de Águas Belas.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-white/90 font-sans leading-relaxed max-w-2xl mb-8 font-light drop-shadow">
              Seu refúgio perfeito em Pernambuco desde 2005. Acolhimento sertanejo, conforto e conveniência para sua viagem. Experiência completa com café da manhã regional sertanejo, apartamentos climatizados e localização privilegiada no centro da cidade.
            </p>

            {/* Main Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <a
                href={`https://wa.me/${HOTEL_INFO.phoneRaw}?text=Ol%C3%A1!%20Gostaria%20de%20garantir%20minha%20reserva%20no%20Hotel%20Sert%C3%A3o.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-7 py-4 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 cursor-pointer group"
              >
                <MessageCircle size={20} className="fill-white/20" />
                <span>Garanta sua reserva pelo WhatsApp</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => onOpenReservation()}
                className="border-2 border-[#E8B068] text-[#E8B068] hover:bg-[#E8B068] hover:text-[#201813] px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
              >
                <Calendar size={16} />
                <span>Simular Diárias</span>
              </button>
            </div>

            {/* Trust Metrics Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  4.1<span className="text-sm font-sans font-normal opacity-70">/5</span>
                </div>
                <div className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#E8B068] mt-0.5">
                  Google Business
                </div>
              </div>

              <div className="border-l border-white/15 pl-4">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  270+
                </div>
                <div className="text-[10px] uppercase font-sans font-bold tracking-widest text-white/70 mt-0.5">
                  Avaliações Reais
                </div>
              </div>

              <div className="border-l border-white/15 pl-4">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white">
                  20<span className="text-sm font-sans font-normal text-[#E8B068]">Anos</span>
                </div>
                <div className="text-[10px] uppercase font-sans font-bold tracking-widest text-white/70 mt-0.5">
                  De Tradição
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Showcase Video & Availability Widget */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Visual Frame Video with requested Essência Sertaneja video */}
            <div className="relative rounded-2xl overflow-hidden border border-[#C18A44]/40 shadow-2xl group h-[300px] sm:h-[360px] bg-[#1a120c]">
              <video
                autoPlay
                loop
                muted={isFeatureMuted}
                playsInline
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              >
                <source src={HOTEL_MEDIA.essenciaSertanejaVideo} type="video/mp4" />
                Seu navegador não suporta vídeos em HTML5.
              </video>

              {/* Gradient overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#201813] via-[#201813]/20 to-transparent flex flex-col justify-end p-6 text-white pointer-events-none z-10">
                <span className="text-[10px] font-sans uppercase tracking-widest text-[#E8B068] font-bold bg-[#201813]/70 px-2.5 py-1 rounded-md w-fit mb-1 backdrop-blur-sm">
                  Águas Belas — Pernambuco
                </span>
                <p className="text-xl sm:text-2xl font-serif font-medium leading-snug drop-shadow-md">
                  Seu ponto de apoio e aconchego com essência sertaneja.
                </p>
              </div>

              {/* Audio toggle button */}
              <button
                type="button"
                onClick={() => setIsFeatureMuted(!isFeatureMuted)}
                className="absolute top-4 right-4 z-20 bg-[#201813]/80 hover:bg-[#C18A44] text-white px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20 transition-all cursor-pointer flex items-center gap-1.5 text-[10px] font-sans font-bold"
                aria-label={isFeatureMuted ? "Ativar som do vídeo" : "Desativar som do vídeo"}
              >
                {isFeatureMuted ? (
                  <>
                    <VolumeX size={14} className="text-white/80" />
                    <span>Sem Som</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={14} className="text-[#E8B068]" />
                    <span className="text-[#E8B068]">Com Som</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Availability Form Widget */}
            <div className="bg-[#2D231C]/90 backdrop-blur-md text-[#F7F3ED] p-6 rounded-2xl border border-[#C18A44]/30 shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-[#E8B068]" />
                  <h3 className="font-serif text-lg font-medium">Consulte Disponibilidade</h3>
                </div>
                <span className="text-[10px] font-sans uppercase tracking-wider bg-[#C18A44] text-white font-bold px-2.5 py-0.5 rounded-full">
                  Sem Compromisso
                </span>
              </div>

              <form onSubmit={handleQuickCheck} className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#E8B068] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#E8B068] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1">
                      Hóspedes
                    </label>
                    <div className="relative">
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-[#201813] border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#E8B068] transition-colors appearance-none cursor-pointer"
                      >
                        <option value={1} className="bg-[#201813]">1 Pessoa (Single)</option>
                        <option value={2} className="bg-[#201813]">2 Pessoas (Casal / Duplo)</option>
                        <option value={3} className="bg-[#201813]">3 Pessoas (Triplo)</option>
                        <option value={4} className="bg-[#201813]">4 Pessoas (Família)</option>
                        <option value={5} className="bg-[#201813]">5 Pessoas (Grupo)</option>
                      </select>
                      <Users size={14} className="absolute right-3 top-3 text-white/40 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-white/70 mb-1">
                      Acomodação
                    </label>
                    <select
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="w-full bg-[#201813] border border-white/20 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-[#E8B068] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="todos" className="bg-[#201813]">Qualquer Acomodação</option>
                      {ROOMS.map(room => (
                        <option key={room.id} value={room.id} className="bg-[#201813]">
                          {room.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 bg-[#C18A44] hover:bg-[#a67435] text-white py-3 rounded-lg font-bold uppercase tracking-wider text-xs transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Ver Disponibilidade no WhatsApp</span>
                </button>
              </form>

              <div className="mt-3 flex items-center justify-between text-[10px] text-white/60 pt-2 border-t border-white/10">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} className="text-[#25D366]" />
                  <span>Atendimento rápido via WhatsApp</span>
                </span>
                <span>Sem taxas ocultas</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

