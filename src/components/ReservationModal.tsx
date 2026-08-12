import React, { useState } from 'react';
import { ROOMS, HOTEL_INFO } from '../data/hotelData';
import { X, Calendar, Users, MessageCircle, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomName?: string;
  defaultCheckIn?: string;
  defaultCheckOut?: string;
  defaultGuests?: number;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  preselectedRoomName,
  defaultCheckIn = '',
  defaultCheckOut = '',
  defaultGuests = 2,
}) => {
  if (!isOpen) return null;

  const [guestName, setGuestName] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState(() => {
    if (preselectedRoomName) {
      const matched = ROOMS.find(r => r.name === preselectedRoomName);
      if (matched) return matched.id;
    }
    return ROOMS[1].id; // Default to Casal Conforto
  });
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [numGuests, setNumGuests] = useState(defaultGuests);
  const [notes, setNotes] = useState('');

  const selectedRoom = ROOMS.find(r => r.id === selectedRoomId) || ROOMS[0];

  // Calculate nights
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diffTime = d2.getTime() - d1.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const nights = calculateNights();
  const estimatedTotal = selectedRoom.priceFrom * nights;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    let text = `*SOLICITAÇÃO DE RESERVA - HOTEL SERTÃO*\n`;
    text += `-----------------------------------\n`;
    if (guestName) text += `• Hóspede: ${guestName}\n`;
    text += `• Acomodação: *${selectedRoom.name}*\n`;
    if (checkIn) text += `• Check-in: ${checkIn}\n`;
    if (checkOut) text += `• Check-out: ${checkOut}\n`;
    text += `• No de Noites: ${nights} ${nights > 1 ? 'noites' : 'noite'}\n`;
    text += `• N° de Hóspedes: ${numGuests} ${numGuests > 1 ? 'pessoas' : 'pessoa'}\n`;
    text += `• Valor estimado: R$ ${estimatedTotal}\n`;
    if (notes) text += `• Observações: ${notes}\n`;
    text += `-----------------------------------\n`;
    text += `Olá! Poderiam me confirmar a disponibilidade e fechar a reserva?`;

    window.open(`https://wa.me/${HOTEL_INFO.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3A2E26]/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] border border-[#D4C4B5] rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-[#3A2E26]">
        
        {/* Header Close */}
        <div className="sticky top-0 bg-[#3A2E26] text-[#F7F3ED] p-5 flex items-center justify-between border-b border-[#3A2E26] z-10">
          <div>
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C18A44] block">
              Hotel Sertão • Águas Belas - PE
            </span>
            <h3 className="font-serif text-xl font-normal">
              Simular e Reservar Quarto
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSendWhatsApp} className="p-6 space-y-5 font-sans text-xs">
          
          {/* Guest Name */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
              Seu Nome Completo
            </label>
            <input
              type="text"
              placeholder="Ex: João da Silva"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2.5 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors"
            />
          </div>

          {/* Select Room */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
              Escolha a Acomodação
            </label>
            <select
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2.5 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors appearance-none cursor-pointer font-medium"
            >
              {ROOMS.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} — R$ {room.priceFrom}/dia (Até {room.maxGuests} pers)
                </option>
              ))}
            </select>
          </div>

          {/* Dates Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
                Data de Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2.5 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
                Data de Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2.5 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors"
              />
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
              Número de Hóspedes
            </label>
            <select
              value={numGuests}
              onChange={(e) => setNumGuests(Number(e.target.value))}
              className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2.5 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors cursor-pointer"
            >
              <option value={1}>1 Pessoa (Solteiro)</option>
              <option value={2}>2 Pessoas (Casal / Duplo)</option>
              <option value={3}>3 Pessoas (Triplo)</option>
              <option value={4}>4 Pessoas (Família)</option>
              <option value={5}>5 Pessoas (Grupo)</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#3A2E26]/80 mb-1">
              Observações ou Pedidos Especiais (Opcional)
            </label>
            <textarea
              rows={2}
              placeholder="Ex: Chegada à noite, berço extra, preferências de andar..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-[#D4C4B5] rounded-lg px-3.5 py-2 text-[#3A2E26] focus:outline-none focus:border-[#C18A44] transition-colors"
            />
          </div>

          {/* Summary Box */}
          <div className="bg-[#F7F3ED] p-4 rounded-xl border border-[#D4C4B5] space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#3A2E26]/70">Acomodação:</span>
              <span className="font-bold text-[#3A2E26]">{selectedRoom.name}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#3A2E26]/70">Duração:</span>
              <span className="font-medium text-[#3A2E26]">{nights} {nights > 1 ? 'diárias' : 'diária'}</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-2 border-t border-[#D4C4B5]">
              <span className="font-bold uppercase tracking-wider text-[#3A2E26]">Valor Estimado:</span>
              <span className="text-base font-serif font-bold text-[#C18A44]">R$ {estimatedTotal}</span>
            </div>
            <p className="text-[10px] text-[#3A2E26]/60 italic text-center pt-1">
              *Café da manhã sertanejo, Wi-Fi e ar-condicionado inclusos sem custos adicionais.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <MessageCircle size={18} />
            <span>Enviar Solicitação para o WhatsApp</span>
          </button>

          <div className="flex items-center justify-center gap-1 text-[10px] text-[#3A2E26]/60 text-center">
            <ShieldCheck size={12} className="text-[#25D366]" />
            <span>Sua mensagem será enviada direto para a recepção do Hotel Sertão.</span>
          </div>

        </form>

      </div>
    </div>
  );
};
