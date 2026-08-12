import React from 'react';
import { CactusLogo } from './CactusLogo';
import { HOTEL_INFO } from '../data/hotelData';
import { Phone, Instagram, MapPin, Clock, Calendar, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#3A2E26] text-[#F7F3ED] pt-16 pb-8 border-t border-[#3A2E26] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Overview Column */}
          <div className="lg:col-span-5 space-y-4">
            <CactusLogo variant="light" showTagline />
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-md font-light pt-2">
              Desde 2005 oferecendo o verdadeiro acolhimento sertanejo, conforto e praticidade no centro de Águas Belas - PE. Seu refúgio perfeito a trabalho ou lazer.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="px-3 py-1 bg-[#C18A44]/20 border border-[#C18A44] text-[#C18A44] rounded-full text-[10px] font-bold uppercase tracking-widest">
                Elegância & Hospitalidade
              </span>
              <span className="text-xs text-white/50">•</span>
              <span className="text-xs text-white/70 font-medium">Recepção 24 Horas</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C18A44]">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <a href="#inicio" className="hover:text-[#C18A44] transition-colors">Início</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-[#C18A44] transition-colors">Sobre o Hotel</a>
              </li>
              <li>
                <a href="#acomodacoes" className="hover:text-[#C18A44] transition-colors">Nossas Acomodações</a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-[#C18A44] transition-colors">Diferenciais da Estadia</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-[#C18A44] transition-colors">Galeria de Fotos</a>
              </li>
              <li>
                <a href="#cultura-indigena" className="hover:text-[#C18A44] transition-colors">Cultura Indígena Fulni-ô</a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-[#C18A44] transition-colors">Localização & Mapa</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#C18A44] transition-colors">Avaliações dos Hóspedes</a>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-[#C18A44]">
              Contatos Diretos
            </h4>

            <div className="space-y-3 text-xs text-white/80">
              <a
                href={`https://wa.me/${HOTEL_INFO.phoneRaw}?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20informa%C3%A7%C3%B5es.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#C18A44] transition-colors bg-white/5 p-3 rounded-xl border border-white/10"
              >
                <Phone size={16} className="text-[#25D366]" />
                <div>
                  <p className="font-bold text-white">Telefone / WhatsApp</p>
                  <p className="text-xs font-mono text-[#C18A44]">{HOTEL_INFO.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={HOTEL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#C18A44] transition-colors bg-white/5 p-3 rounded-xl border border-white/10"
              >
                <Instagram size={16} className="text-[#C18A44]" />
                <div>
                  <p className="font-bold text-white">Instagram Oficial</p>
                  <p className="text-xs text-white/70">{HOTEL_INFO.instagram}</p>
                </div>
              </a>

              <div className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10">
                <MapPin size={16} className="text-[#C18A44] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Endereço</p>
                  <p className="text-[11px] text-white/70 leading-relaxed">
                    {HOTEL_INFO.fullAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
          <div>
            © {new Date().getFullYear()} {HOTEL_INFO.name} — Todos os direitos reservados.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors">Águas Belas - PE</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#C18A44] hover:text-white transition-colors cursor-pointer"
            >
              <span>Voltar ao topo</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
