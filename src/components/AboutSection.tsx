import React from 'react';
import { HOTEL_INFO, HOTEL_MEDIA } from '../data/hotelData';
import { Key, ShieldCheck, Heart, Award, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-[#FAF8F5] border-b border-[#D4C4B5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Eyebrow */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Tradição & Acolhimento em Águas Belas
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#3A2E26] font-normal max-w-3xl leading-tight">
            Nossa História e Compromisso com Você
          </h2>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Collage with Key Detail */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              
              {/* Photo 1: Hotel Sertao Ambience */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D4C4B5] shadow-lg group">
                <img
                  src={HOTEL_MEDIA.aboutPhotos[0]}
                  alt="Aconchego e estrutura do Hotel Sertão"
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#3A2E26]/90 text-[#F7F3ED] px-3 py-1.5 rounded-lg text-[10px] font-sans font-medium backdrop-blur-sm">
                  Hotel Sertão em Águas Belas
                </div>
              </div>

              {/* Photo 2: Hotel Sertao Detail */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D4C4B5] shadow-lg group mt-8 sm:mt-12">
                <img
                  src={HOTEL_MEDIA.aboutPhotos[1]}
                  alt="Hospitalidade sertaneja desde 2005"
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#C18A44] text-white px-3 py-1.5 rounded-lg text-[10px] font-sans font-bold uppercase tracking-wider backdrop-blur-sm">
                  Hospitalidade Desde 2005
                </div>
              </div>

            </div>

            {/* Central Badge Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#3A2E26] text-[#F7F3ED] p-5 rounded-2xl border-2 border-[#C18A44] shadow-2xl flex items-center gap-4 hidden sm:flex max-w-xs">
              <div className="w-12 h-12 bg-[#C18A44] rounded-full flex items-center justify-center shrink-0">
                <Key className="text-white" size={24} />
              </div>
              <div>
                <p className="text-xs font-serif italic text-[#C18A44]">
                  Cada detalhe acolhe você
                </p>
                <p className="text-[11px] font-sans font-bold uppercase tracking-wider">
                  Tradição desde 2005
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text Presentation */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Primary Quote Box */}
            <div className="bg-[#F7F3ED] p-8 rounded-2xl border-l-4 border-[#C18A44] border-t border-r border-b border-[#D4C4B5] shadow-sm">
              <p className="text-lg sm:text-xl font-serif text-[#3A2E26] leading-relaxed italic">
                &ldquo;Desde 2005, o Hotel Sertão oferece conforto, praticidade e o verdadeiro acolhimento sertanejo para você e sua família. Seja a trabalho ou a lazer, garantimos uma estadia inesquecível em Águas Belas - PE.&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#3A2E26]/80 leading-relaxed font-sans">
              Localizado no coração de Águas Belas, o nosso hotel foi construído com base nos valores da hospitalidade nordestina: carinho no atendimento, ambientes impecavelmente limpos e a tranquilidade que você precisa após uma jornada de viagem ou trabalho.
            </p>

            {/* Pillar Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 bg-white/60 p-4 rounded-xl border border-[#D4C4B5]/60">
                <CheckCircle2 className="text-[#2D5A27] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#3A2E26]">Infraestrutura Completa</h4>
                  <p className="text-xs text-[#3A2E26]/70 mt-0.5">Quartos climatizados, Wi-Fi fibra óptica e ducha de água quente.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/60 p-4 rounded-xl border border-[#D4C4B5]/60">
                <CheckCircle2 className="text-[#2D5A27] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#3A2E26]">Sabor Sertanejo</h4>
                  <p className="text-xs text-[#3A2E26]/70 mt-0.5">Café da manhã completo preparado com ingredientes locais de Pernambuco.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/60 p-4 rounded-xl border border-[#D4C4B5]/60">
                <CheckCircle2 className="text-[#2D5A27] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#3A2E26]">Localização Estratégica</h4>
                  <p className="text-xs text-[#3A2E26]/70 mt-0.5">Fácil acesso ao comércio, bancos e eventos do centro de Águas Belas.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/60 p-4 rounded-xl border border-[#D4C4B5]/60">
                <CheckCircle2 className="text-[#2D5A27] shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#3A2E26]">Recepção 24 Horas</h4>
                  <p className="text-xs text-[#3A2E26]/70 mt-0.5">Sempre prontos para receber você em qualquer horário do dia ou da noite.</p>
                </div>
              </div>
            </div>

            {/* CTA Link */}
            <div className="pt-4 flex items-center gap-4">
              <a
                href="#acomodacoes"
                className="inline-flex items-center gap-2 text-xs font-bold font-sans uppercase tracking-widest text-[#C18A44] hover:text-[#3A2E26] transition-colors border-b-2 border-[#C18A44] pb-1"
              >
                <span>Conheça Nossas Acomodações</span>
                <span>→</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
