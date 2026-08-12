import React, { useState, useEffect } from 'react';
import { HOTEL_INFO, ATTRACTIONS, HOTEL_MEDIA } from '../data/hotelData';
import { MapPin, Navigation, Copy, Check, ExternalLink, Compass, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [currentPoiIndex, setCurrentPoiIndex] = useState(0);

  const poiPhotos = HOTEL_MEDIA.pointsOfInterestPhotos;

  // Auto-play slideshow for points of interest photos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPoiIndex((prev) => (prev + 1) % poiPhotos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [poiPhotos.length]);

  const handlePrevPoi = () => {
    setCurrentPoiIndex((prev) => (prev === 0 ? poiPhotos.length - 1 : prev - 1));
  };

  const handleNextPoi = () => {
    setCurrentPoiIndex((prev) => (prev + 1) % poiPhotos.length);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(HOTEL_INFO.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="localizacao" className="py-20 bg-[#F7F3ED] border-b border-[#D4C4B5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Estratégico no Centro Urbano
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#3A2E26] font-normal leading-tight">
            Localização & Pontos de Interesse
          </h2>
          <p className="text-sm sm:text-base text-[#3A2E26]/75 max-w-xl mt-3 font-sans">
            Próximo aos principais pontos comerciais, praças, bancos e eventos de Águas Belas - PE.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-12">
          
          {/* Left Column: Address Card & Attractions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Banner Card */}
            <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#D4C4B5] shadow-sm space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#C18A44] text-white rounded-xl flex items-center justify-center shrink-0 shadow-md">
                  <MapPin size={24} />
                </div>
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C18A44]">
                    Endereço Oficial
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[#3A2E26] leading-snug mt-0.5">
                    {HOTEL_INFO.name}
                  </h3>
                  <p className="text-xs text-[#3A2E26]/80 font-sans mt-1 leading-relaxed">
                    {HOTEL_INFO.fullAddress}
                  </p>
                </div>
              </div>

              {/* Action Buttons for Route/Copy */}
              <div className="pt-4 border-t border-[#D4C4B5] flex flex-wrap gap-2">
                <button
                  onClick={handleCopyAddress}
                  className="flex-1 bg-[#F7F3ED] hover:bg-[#D4C4B5]/40 text-[#3A2E26] px-4 py-2.5 rounded-lg text-xs font-bold font-sans uppercase tracking-wider border border-[#D4C4B5] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-[#2D5A27]" /> : <Copy size={14} />}
                  <span>{copied ? 'Copiado!' : 'Copiar Endereço'}</span>
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_INFO.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#3A2E26] hover:bg-[#251f1a] text-[#F7F3ED] px-4 py-2.5 rounded-lg text-xs font-bold font-sans uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                >
                  <Navigation size={14} className="text-[#C18A44]" />
                  <span>Google Maps</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              </div>
            </div>

            {/* Attractions List */}
            <div className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#D4C4B5] space-y-4">
              <h4 className="text-xs font-sans uppercase tracking-widest font-bold text-[#3A2E26] flex items-center gap-2">
                <Compass size={16} className="text-[#C18A44]" />
                <span>Pontos de Interesse Próximos</span>
              </h4>

              <div className="space-y-3 font-sans">
                {ATTRACTIONS.map((att, idx) => (
                  <div key={idx} className="p-3 bg-[#F7F3ED] rounded-xl border border-[#D4C4B5]/60">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-bold text-xs text-[#3A2E26]">{att.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#C18A44]/15 text-[#C18A44] px-2 py-0.5 rounded shrink-0">
                        {att.distance}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#3A2E26]/70 mt-1">{att.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps iFrame Frame */}
          <div className="lg:col-span-7 bg-[#FAF8F5] rounded-2xl border border-[#D4C4B5] overflow-hidden shadow-lg flex flex-col h-full min-h-[420px]">
            <div className="p-4 bg-[#3A2E26] text-[#F7F3ED] flex justify-between items-center text-xs font-sans">
              <span className="font-bold uppercase tracking-wider text-[#C18A44]">
                Mapa de Águas Belas - PE
              </span>
              <span className="text-white/60">Rua Josefina Gama Bezerra, 72</span>
            </div>

            <div className="relative flex-1 w-full h-full min-h-[380px]">
              <iframe
                title="Mapa de Localização do Hotel Sertão em Águas Belas PE"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.334032488123!2d-37.126442!3d-9.117189!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7009df9bd671b13%3A0x1d4ffbc6ff1170d2!2sR.%20Jos%C3%A9fina%20Gama%20Bezerra%2C%2072%20-%20Ipanema%2C%20%C3%81guas%20Belas%20-%20PE%2C%2055340-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                className="w-full h-full absolute inset-0 border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Single Slideshow Block for Pontos de Interesse Próximos */}
        <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#D4C4B5] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#D4C4B5]">
            <div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C18A44]">
                Galeria em destaque
              </span>
              <h3 className="text-2xl font-serif text-[#3A2E26] font-medium">
                Fotos dos Pontos de Interesse Próximos
              </h3>
            </div>
            <p className="text-xs text-[#3A2E26]/70 max-w-xs font-sans">
              Alternando automaticamente entre os registros da região de Águas Belas - PE.
            </p>
          </div>

          {/* Single Alternating Photo Showcase Block */}
          <div className="space-y-4">
            <div className="relative h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#D4C4B5] bg-[#3A2E26]/10 shadow-md group">
              {poiPhotos.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Ponto de interesse ${index + 1} em Águas Belas PE`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                    index === currentPoiIndex ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                  }`}
                />
              ))}

              {/* Gradient Overlay & Captions */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#201813]/80 via-transparent to-black/20 pointer-events-none z-10" />

              <div className="absolute bottom-4 left-4 right-4 text-white z-20 flex justify-between items-end">
                <div>
                  <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-[#E8B068] bg-[#201813]/80 px-2.5 py-1 rounded backdrop-blur-sm">
                    Foto {currentPoiIndex + 1} de {poiPhotos.length}
                  </span>
                  <p className="text-lg font-serif font-medium mt-1 drop-shadow-md">
                    Águas Belas e arredores — Hotel Sertão
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPhoto(poiPhotos[currentPoiIndex])}
                  className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg backdrop-blur-md transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-sans font-bold"
                >
                  <Eye size={16} />
                  <span className="hidden sm:inline">Ampliar</span>
                </button>
              </div>

              {/* Left & Right Arrows */}
              <button
                onClick={handlePrevPoi}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#C18A44] text-white p-2.5 rounded-full backdrop-blur-sm transition-all cursor-pointer shadow-lg"
                aria-label="Foto anterior"
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={handleNextPoi}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-[#C18A44] text-white p-2.5 rounded-full backdrop-blur-sm transition-all cursor-pointer shadow-lg"
                aria-label="Próxima foto"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Thumbnail Navigation Indicators */}
            <div className="flex items-center justify-center gap-2 pt-2">
              {poiPhotos.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPoiIndex(index)}
                  className={`relative rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    index === currentPoiIndex
                      ? 'border-[#C18A44] scale-105 shadow-md w-12 h-10'
                      : 'border-transparent opacity-60 hover:opacity-100 w-10 h-8'
                  }`}
                >
                  <img
                    src={url}
                    alt={`Miniatura ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox Modal for enlarged photo */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh]">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#C18A44] transition-colors p-2 cursor-pointer flex items-center gap-1 text-xs uppercase font-sans font-bold"
            >
              <span>Fechar</span>
              <X size={24} />
            </button>
            <img
              src={selectedPhoto}
              alt="Ponto de interesse em Águas Belas PE"
              className="w-full max-h-[85vh] object-contain rounded-xl border border-white/20 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

