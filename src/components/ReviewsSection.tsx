import React from 'react';
import { TESTIMONIALS, HOTEL_INFO } from '../data/hotelData';
import { Star, Quote, ExternalLink, ThumbsUp, ShieldCheck } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-[#FAF8F5] border-b border-[#D4C4B5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Experiência do Hóspede
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#3A2E26] font-normal leading-tight">
            Avaliações dos Nossos Hóspedes
          </h2>
          <p className="text-sm sm:text-base text-[#3A2E26]/75 max-w-xl mt-3 font-sans">
            Comentários reais e verificados de quem se hospedou no Hotel Sertão em Águas Belas.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        {/* Big Rating Banner */}
        <div className="bg-[#3A2E26] text-[#F7F3ED] p-8 rounded-2xl border border-[#3A2E26] shadow-xl mb-12 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#C18A44] rounded-2xl flex items-center justify-center font-serif text-3xl font-bold text-white shrink-0 shadow-inner">
              4.1
            </div>
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#C18A44] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#C18A44] text-[#C18A44]" />
                ))}
              </div>
              <p className="text-sm font-serif font-medium text-white">
                Nota 4,1 de 5,0 no Google Business
              </p>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Com base em mais de {HOTEL_INFO.googleReviewCount} avaliações espontâneas de clientes.
              </p>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/place/Hotel+Sertao+PE"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Ver no Google Maps</span>
            <ExternalLink size={14} className="text-[#C18A44]" />
          </a>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#F7F3ED] p-8 rounded-2xl border border-[#D4C4B5] hover:border-[#C18A44] transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between relative group"
            >
              {/* Quote watermark icon */}
              <Quote className="absolute top-6 right-6 text-[#C18A44]/15 group-hover:text-[#C18A44]/25 transition-colors" size={48} />

              <div className="space-y-4 relative z-10">
                {/* Stars row */}
                <div className="flex items-center gap-1 text-[#C18A44]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#C18A44] text-[#C18A44]" />
                  ))}
                </div>

                <p className="text-sm font-sans text-[#3A2E26] leading-relaxed italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              {/* Author footer */}
              <div className="pt-6 mt-6 border-t border-[#D4C4B5]/60 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#C18A44] text-white rounded-full flex items-center justify-center font-sans text-xs font-bold shrink-0">
                    {t.avatarText}
                  </div>
                  <div>
                    <p className="text-xs font-bold font-sans text-[#3A2E26]">{t.author}</p>
                    <p className="text-[10px] text-[#3A2E26]/60 font-sans">{t.origin} • {t.date}</p>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-sans font-bold tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck size={12} /> Avaliação Verificada
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
