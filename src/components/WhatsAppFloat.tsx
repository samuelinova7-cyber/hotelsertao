import React, { useState } from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { MessageCircle, X, ChevronRight, Calendar, MapPin, Clock } from 'lucide-react';

interface WhatsAppFloatProps {
  onOpenReservation: () => void;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ onOpenReservation }) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickLinks = [
    {
      label: 'Reservar ou Ver Vagas',
      text: 'Ol%C3%A1!%20Gostaria%20de%20consultar%20a%20disponibilidade%20de%20quartos%20no%20Hotel%20Sert%C3%A3o.',
      icon: <Calendar size={14} className="text-[#25D366]" />,
    },
    {
      label: 'Saber Valores das Diárias',
      text: 'Ol%C3%A1!%20Gostaria%20de%20saber%20a%20tabela%20de%20pre%C3%A7os%20e%20di%C3%A1rias.',
      icon: <MessageCircle size={14} className="text-[#C18A44]" />,
    },
    {
      label: 'Como Chegar no Hotel',
      text: 'Ol%C3%A1!%20Estou%20a%20caminho%20de%20%C3%81guas%20Belas%20e%20gostaria%20de%20instru%C3%A7%C3%B5es%20de%20localiza%C3%A7%C3%A3o.',
      icon: <MapPin size={14} className="text-[#3A2E26]" />,
    },
  ];

  const handleDirectLink = (textParam: string) => {
    window.open(`https://wa.me/${HOTEL_INFO.phoneRaw}?text=${textParam}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-4 bg-[#FAF8F5] border border-[#D4C4B5] rounded-2xl shadow-2xl w-80 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-[#3A2E26]">
          {/* Card Header */}
          <div className="bg-[#3A2E26] text-[#F7F3ED] p-4 flex items-center justify-between border-b border-[#3A2E26]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 bg-[#25D366] text-white rounded-full flex items-center justify-center font-bold">
                  <MessageCircle size={20} />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#3A2E26] rounded-full" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F7F3ED]">
                  Recepção Hotel Sertão
                </p>
                <p className="text-[10px] text-[#C18A44] flex items-center gap-1 font-medium">
                  <Clock size={10} /> Atendimento 24 Horas
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          {/* Card Body */}
          <div className="p-4 space-y-3">
            <div className="bg-[#F7F3ED] p-3 rounded-xl border border-[#D4C4B5]/60 text-xs text-[#3A2E26]/80 leading-relaxed">
              &ldquo;Olá! Seja bem-vindo ao <strong>Hotel Sertão</strong>. Como podemos ajudar sua estadia em Águas Belas hoje?&rdquo;
            </div>

            <p className="text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/60 pt-1">
              Escolha um assunto rápido:
            </p>

            <div className="space-y-2">
              {quickLinks.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDirectLink(item.text)}
                  className="w-full bg-white hover:bg-[#F7F3ED] p-2.5 rounded-xl border border-[#D4C4B5] hover:border-[#C18A44] transition-colors text-left flex items-center justify-between gap-2 text-xs font-medium cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight size={14} className="text-[#3A2E26]/40" />
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenReservation();
                }}
                className="w-full bg-[#C18A44] hover:bg-[#a67435] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Calendar size={14} />
                <span>Simular Reserva na Tela</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer transition-transform hover:scale-105 active:scale-95 whatsapp-pulse"
        aria-label="Abrir WhatsApp Hotel Sertão"
      >
        <MessageCircle size={24} className="fill-white/20" />
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 leading-none">
            Reservar no
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider leading-tight">
            WhatsApp
          </span>
        </div>
      </button>

    </div>
  );
};
