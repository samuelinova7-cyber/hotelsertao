import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/hotelData';
import { X, ZoomIn, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'todos', label: 'Todas as Fotos' },
    { id: 'cafe', label: 'Café da Manhã' },
    { id: 'fachada', label: 'Fachada & Recepção' },
    { id: 'quartos', label: 'Acomodações' },
    { id: 'ambientes', label: 'Ambientes' },
  ];

  const filteredItems = activeCategory === 'todos'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="galeria" className="py-20 bg-[#FAF8F5] border-b border-[#D4C4B5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#C18A44] mb-2">
            Registros & Instalações
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#3A2E26] font-normal leading-tight">
            Galeria de Fotos
          </h2>
          <p className="text-sm sm:text-base text-[#3A2E26]/75 max-w-xl mt-3 font-sans">
            Conheça de perto o nosso buffet de café da manhã, fachada iluminada, recepção e o conforto de nossas acomodações.
          </p>
          <div className="w-12 h-0.5 bg-[#C18A44] mt-4" />
        </div>

        {/* Filter buttons */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C18A44] text-white shadow-md'
                  : 'bg-[#F7F3ED] text-[#3A2E26]/70 hover:text-[#3A2E26] border border-[#D4C4B5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="relative group rounded-xl overflow-hidden border border-[#D4C4B5] shadow-sm hover:shadow-xl cursor-pointer bg-[#3A2E26] h-64"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-95 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A2E26]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#C18A44] font-bold">
                  {item.category.toUpperCase()}
                </span>
                <h4 className="font-serif text-lg leading-tight">{item.title}</h4>
                <p className="text-xs text-white/80 line-clamp-2 mt-1 font-sans font-light">
                  {item.caption}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-[#C18A44] font-bold uppercase tracking-wider">
                  <ZoomIn size={12} /> Ampliar
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#3A2E26]/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer z-50"
          >
            <X size={24} />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer z-50"
            aria-label="Anterior"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors cursor-pointer z-50"
            aria-label="Próxima"
          >
            <ChevronRight size={28} />
          </button>

          {/* Image & Caption Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4"
          >
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl border border-white/20 shadow-2xl object-contain"
            />
            <div className="text-center text-white space-y-1">
              <h3 className="font-serif text-2xl font-normal">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-sm font-sans text-white/80 max-w-xl mx-auto">
                {filteredItems[lightboxIndex].caption}
              </p>
              <p className="text-[10px] font-sans text-[#C18A44] uppercase tracking-widest pt-2">
                Foto {lightboxIndex + 1} de {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
