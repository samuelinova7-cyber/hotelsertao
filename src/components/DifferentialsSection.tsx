import React from 'react';
import { DIFFERENTIALS } from '../data/hotelData';
import { Coffee, Snowflake, Wifi, MapPin, HeartHandshake, ShieldCheck } from 'lucide-react';

export const DifferentialsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee':
        return <Coffee className="text-[#C18A44]" size={28} />;
      case 'Snowflake':
        return <Snowflake className="text-[#C18A44]" size={28} />;
      case 'Wifi':
        return <Wifi className="text-[#C18A44]" size={28} />;
      case 'MapPin':
        return <MapPin className="text-[#C18A44]" size={28} />;
      case 'HeartHandshake':
        return <HeartHandshake className="text-[#C18A44]" size={28} />;
      case 'ShieldCheck':
        return <ShieldCheck className="text-[#C18A44]" size={28} />;
      default:
        return <Coffee className="text-[#C18A44]" size={28} />;
    }
  };

  return (
    <section id="diferenciais" className="py-20 bg-[#3A2E26] text-[#F7F3ED] border-b border-[#3A2E26] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.3em] text-[#C18A44] mb-3">
            Diferenciais de Estadia
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F7F3ED] font-normal leading-tight max-w-2xl">
            Por que se hospedar no Hotel Sertão?
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-xl mt-3 font-sans">
            Combinamos o aconchego da nossa terra com serviços essenciais para uma estadia tranquila, confortável e memorável.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-5" />
        </div>

        {/* Differentials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 hover:bg-white/10 p-8 rounded-2xl border border-white/10 hover:border-[#C18A44]/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Header row with icon and highlight badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-[#C18A44]/15 rounded-xl border border-[#C18A44]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="text-[10px] font-sans uppercase font-bold tracking-wider px-2.5 py-1 bg-[#C18A44] text-white rounded-full">
                    {item.highlight}
                  </span>
                </div>

                <h3 className="text-xl font-serif text-[#F7F3ED] mb-1 group-hover:text-[#C18A44] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-sans text-[#C18A44] font-semibold uppercase tracking-wider mb-3">
                  {item.subtitle}
                </p>
                <p className="text-sm font-sans text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50 font-sans">
                <span>Incluso em todas as diárias</span>
                <span className="text-[#C18A44]">✓</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#C18A44]/20 via-white/5 to-[#C18A44]/20 p-8 rounded-2xl border border-[#C18A44]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl font-serif text-[#F7F3ED]">
              Planejando sua viagem para Águas Belas - PE?
            </h4>
            <p className="text-xs text-white/70 font-sans">
              Entre em contato agora mesmo e garanta sua suíte climatizada com o melhor tarifa direta.
            </p>
          </div>

          <a
            href="https://wa.me/5587998081690?text=Ol%C3%A1!%20Gostaria%20de%20saber%20as%20tarifas%20e%20diferenciais%20do%20Hotel%20Sert%C3%A3o."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C18A44] hover:bg-[#a67435] text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all whitespace-nowrap shadow-lg cursor-pointer"
          >
            Falar com a Recepção
          </a>
        </div>

      </div>
    </section>
  );
};
