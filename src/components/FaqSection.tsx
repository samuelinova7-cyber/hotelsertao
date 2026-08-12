import React, { useState } from 'react';
import { FAQS } from '../data/hotelData';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-[#F7F3ED] border-b border-[#D4C4B5] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Tire Suas Dúvidas
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#3A2E26] font-normal leading-tight">
            Perguntas Frequentes
          </h2>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-[#FAF8F5] rounded-xl border border-[#D4C4B5] overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-lg font-medium text-[#3A2E26] hover:text-[#C18A44] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-[#C18A44] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#3A2E26]/60 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#C18A44]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm font-sans text-[#3A2E26]/80 leading-relaxed border-t border-[#D4C4B5]/40 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct WhatsApp Callout */}
        <div className="mt-10 text-center bg-[#FAF8F5] p-6 rounded-2xl border border-[#D4C4B5] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-[#3A2E26]/80">
            Tem alguma pergunta específica sobre sua viagem a Águas Belas?
          </p>

          <a
            href="https://wa.me/5587998081690?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20o%20Hotel%20Sert%C3%A3o."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-full text-xs font-bold font-sans uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <MessageCircle size={16} />
            <span>Falar no WhatsApp Agora</span>
          </a>
        </div>

      </div>
    </section>
  );
};
