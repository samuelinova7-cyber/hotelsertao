import React, { useState, useEffect } from 'react';
import { CactusLogo } from './CactusLogo';
import { HOTEL_INFO } from '../data/hotelData';
import { Phone, Menu, X, Calendar, MessageSquare, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: (roomName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Acomodações', href: '#acomodacoes' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Cultura Indígena', href: '#cultura-indigena' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner Bar */}
      <div className="bg-[#3A2E26] text-[#F7F3ED] py-2 px-4 text-[11px] font-sans font-medium border-b border-[#C18A44]/20 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-[#C18A44]">
              <MapPin size={12} />
              <span>{HOTEL_INFO.city}</span>
            </span>
            <span className="text-white/40">•</span>
            <span className="opacity-80">Elegância e hospitalidade desde 2005</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${HOTEL_INFO.phoneRaw}?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20reservas.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#C18A44] transition-colors"
            >
              <Phone size={12} className="text-[#C18A44]" />
              <span>WhatsApp: {HOTEL_INFO.phoneDisplay}</span>
            </a>
            <span className="opacity-80 font-mono text-[10px] bg-white/10 px-2 py-0.5 rounded text-[#C18A44]">
              Recepção 24h
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-[#F7F3ED]/95 backdrop-blur-md shadow-sm border-[#D4C4B5] py-3'
            : 'bg-[#F7F3ED] border-[#D4C4B5]/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#inicio" className="cursor-pointer">
            <CactusLogo showTagline />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest text-[#3A2E26]/80">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="hover:text-[#C18A44] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C18A44] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => onOpenReservation()}
              className="bg-[#C18A44] hover:bg-[#a67435] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider font-sans transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Calendar size={14} />
              <span>Reservar Agora</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#3A2E26] hover:text-[#C18A44] focus:outline-none cursor-pointer"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#F7F3ED] animate-in fade-in duration-200">
          <div className="p-4 flex items-center justify-between border-b border-[#D4C4B5]">
            <CactusLogo showTagline />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#3A2E26] hover:text-[#C18A44]"
            >
              <X size={28} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div className="space-y-6">
              <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#C18A44] font-bold">
                Navegação Principal
              </p>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-2xl font-serif text-[#3A2E26] hover:text-[#C18A44] transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-[#D4C4B5] space-y-4">
              <div className="text-xs space-y-1 text-[#3A2E26]/80 font-sans">
                <p className="font-bold text-[#3A2E26]">{HOTEL_INFO.name}</p>
                <p>{HOTEL_INFO.address}</p>
                <p className="text-[#C18A44] font-medium">{HOTEL_INFO.city}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full bg-[#C18A44] text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Calendar size={16} />
                  <span>Ver Disponibilidade / Reservar</span>
                </button>

                <a
                  href={`https://wa.me/${HOTEL_INFO.phoneRaw}?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20recep%C3%A7%C3%A3o%20do%20Hotel%20Sert%C3%A3o.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-[#3A2E26] text-[#3A2E26] py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageSquare size={16} className="text-[#25D366]" />
                  <span>Falar no WhatsApp: {HOTEL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
