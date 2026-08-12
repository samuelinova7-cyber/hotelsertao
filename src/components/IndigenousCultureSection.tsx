import React, { useState } from 'react';
import { HOTEL_MEDIA } from '../data/hotelData';
import { Sparkles, Compass, HeartHandshake, Film, Volume2, VolumeX } from 'lucide-react';

export const IndigenousCultureSection: React.FC = () => {
  const [mutedStates, setMutedStates] = useState<{ [key: number]: boolean }>({ 0: true, 1: true });

  const videos = [
    {
      id: 1,
      src: HOTEL_MEDIA.indigenousCultureVideos[0],
      title: 'Tradição e Rituais Indígenas Fulni-ô',
      subtitle: 'Expressão cultural, cantos e conexão ancestral em Águas Belas',
      caption: 'Vivência cultural e histórica do Povo Fulni-ô, patrimônio vivo de Pernambuco.',
    },
    {
      id: 2,
      src: HOTEL_MEDIA.indigenousCultureVideos[1],
      title: 'Dança do Toré & Arte Ancestral',
      subtitle: 'Celebração de união, música tradicional e artesanato em palha de Ouricuri',
      caption: 'Registros autênticos do artesanato, toré e preservação da identidade indígena.',
    },
  ];

  const handleToggleMute = (index: number) => {
    const videoElem = document.getElementById(`indigenous-video-${index}`) as HTMLVideoElement | null;
    if (!videoElem) return;

    videoElem.muted = !videoElem.muted;
    setMutedStates(prev => ({ ...prev, [index]: videoElem.muted }));
  };

  return (
    <section id="cultura-indigena" className="py-20 bg-[#2D231C] text-[#F7F3ED] border-b border-[#3A2E26] relative overflow-hidden">
      {/* Decorative Warm Earth Gradient Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C18A44]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2D5A27]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="flex items-center gap-2 px-3.5 py-1.5 bg-[#C18A44]/20 border border-[#C18A44]/40 rounded-full text-[11px] font-sans font-bold uppercase tracking-widest text-[#E8B068] mb-3 backdrop-blur-sm">
            <Sparkles size={12} />
            <span>Patrimônio Cultural Viva de Águas Belas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal leading-tight text-[#F7F3ED] max-w-3xl">
            Cultura Indígena <span className="italic text-[#E8B068]">Fulni-ô</span> em Águas Belas
          </h2>

          <p className="text-sm sm:text-base text-white/80 font-sans max-w-2xl mt-4 leading-relaxed font-light">
            Águas Belas abriga o povo Fulni-ô, a única etnia indígena do Nordeste brasileiro que conseguiu preservar intacta a sua língua materna ancestral, o <strong className="text-[#E8B068] font-semibold">Yaathe</strong>, além de rituais milenares como o Toré e o Ouricuri.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-5" />
        </div>

        {/* Video Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {videos.map((vid, idx) => (
            <div
              key={vid.id}
              className="bg-[#1D1713] rounded-2xl border border-[#C18A44]/30 overflow-hidden shadow-2xl flex flex-col group"
            >
              {/* Player Frame */}
              <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
                <video
                  id={`indigenous-video-${idx}`}
                  src={vid.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Audio Mute/Unmute Overlay Button */}
                <button
                  onClick={() => handleToggleMute(idx)}
                  className="absolute bottom-3 right-3 bg-[#201813]/80 hover:bg-[#C18A44] text-white p-2.5 rounded-full border border-white/20 shadow-lg transition-all cursor-pointer flex items-center gap-1.5 text-[11px] font-sans font-bold"
                  aria-label={mutedStates[idx] ? 'Ativar som' : 'Desativar som'}
                >
                  {mutedStates[idx] ? (
                    <>
                      <VolumeX size={16} className="text-white/80" />
                      <span className="text-[10px]">Sem Som</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={16} className="text-[#E8B068]" />
                      <span className="text-[10px] text-[#E8B068]">Com Som</span>
                    </>
                  )}
                </button>

                {/* Top Badge */}
                <div className="absolute top-3 left-3 bg-[#201813]/80 backdrop-blur-md text-[#E8B068] border border-[#C18A44]/40 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Film size={12} />
                  <span>Reprodução Automática</span>
                </div>
              </div>

              {/* Caption & Context Box */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#F7F3ED] leading-snug">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-[#E8B068] font-sans font-medium mt-1">
                    {vid.subtitle}
                  </p>
                  <p className="text-xs text-white/70 font-sans leading-relaxed mt-2">
                    {vid.caption}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
                  <span className="flex items-center gap-1">
                    <Compass size={12} className="text-[#C18A44]" />
                    <span>Território Indígena — 3.5km do Hotel Sertão</span>
                  </span>
                  <button
                    onClick={() => handleToggleMute(idx)}
                    className="text-[#E8B068] font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    {mutedStates[idx] ? 'Ativar Áudio' : 'Desativar Áudio'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Culture Educational Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-[#1D1713] p-6 rounded-2xl border border-[#C18A44]/20 space-y-3">
            <div className="w-10 h-10 bg-[#C18A44]/20 text-[#E8B068] rounded-xl flex items-center justify-center font-serif font-bold text-lg">
              01
            </div>
            <h4 className="font-serif text-lg font-medium text-white">Idioma Ancestral Yaathe</h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Os Fulni-ô são os únicos indígenas do Nordeste que mantiveram viva a língua Yaathe, ensinada com orgulho de geração em geração na aldeia de Águas Belas.
            </p>
          </div>

          <div className="bg-[#1D1713] p-6 rounded-2xl border border-[#C18A44]/20 space-y-3">
            <div className="w-10 h-10 bg-[#2D5A27]/30 text-[#82CB7A] rounded-xl flex items-center justify-center font-serif font-bold text-lg">
              02
            </div>
            <h4 className="font-serif text-lg font-medium text-white">Ritual do Toré e Ouricuri</h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Anualmente, a comunidade realiza o sagrado retiro do Ouricuri e celebra o Toré, ritual de dança, canto e fortalezas espirituais da ancestralidade.
            </p>
          </div>

          <div className="bg-[#1D1713] p-6 rounded-2xl border border-[#C18A44]/20 space-y-3">
            <div className="w-10 h-10 bg-[#C18A44]/20 text-[#E8B068] rounded-xl flex items-center justify-center font-serif font-bold text-lg">
              03
            </div>
            <h4 className="font-serif text-lg font-medium text-white">Artesanato de Palha Ouricuri</h4>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Trançados manuais únicos de esteiras, bolsas e adornos em palha de Ouricuri e sementes da Caatinga, reconhecidos internacionalmente.
            </p>
          </div>
        </div>

        {/* Guest Tourism Note Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#C18A44]/20 via-[#3A2E26] to-[#C18A44]/20 p-6 rounded-2xl border border-[#C18A44]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
          <div className="flex items-center gap-3">
            <HeartHandshake size={24} className="text-[#E8B068] shrink-0" />
            <div>
              <p className="font-bold text-white text-sm">Visita & Turismo Cultural Respeitoso</p>
              <p className="text-white/75 mt-0.5">
                Em sua estadia no Hotel Sertão, consulte nossa recepção 24h para orientações sobre como conhecer o feirão de artesanato e a cultura Fulni-ô com respeito às tradições locais.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${HOTEL_MEDIA.heroFeatureImage}?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20turismo%20cultural%20ind%C3%ADgena%20em%20%C3%81guas%20Belas.`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C18A44] hover:bg-[#E8B068] text-white hover:text-[#2D231C] px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-[11px] transition-colors shrink-0 whitespace-nowrap cursor-pointer"
          >
            Falar com a Recepção
          </a>
        </div>

      </div>
    </section>
  );
};
