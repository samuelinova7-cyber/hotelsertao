import React from 'react';

interface CactusLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'gold';
  showTagline?: boolean;
}

export const CactusLogo: React.FC<CactusLogoProps> = ({
  className = '',
  variant = 'dark',
  showTagline = false,
}) => {
  const textColor = variant === 'light' ? 'text-[#F7F3ED]' : variant === 'gold' ? 'text-[#C18A44]' : 'text-[#3A2E26]';

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Animated Logo Container */}
      <div className="relative">
        {/* Soft Animated Glow Ring */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#C18A44] via-[#2D5A27] to-[#C18A44] rounded-full blur-sm opacity-40 group-hover:opacity-100 transition duration-500 animate-pulse" />
        
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C18A44] bg-[#3A2E26] shadow-md transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
          <img
            src="https://res.cloudinary.com/xhuikt2k/image/upload/v1786498610/WhatsApp_Image_2026-08-11_at_9.42.11_PM.jpg"
            alt="Logo Hotel Sertão Águas Belas PE"
            className="w-full h-full object-cover object-center group-hover:rotate-3 transition-transform duration-500"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <span className={`text-xl font-bold tracking-tight uppercase font-sans ${textColor} leading-tight transition-colors group-hover:text-[#C18A44]`}>
          Hotel Sertão
        </span>
        {showTagline && (
          <span className="text-[10px] font-sans uppercase tracking-widest text-[#C18A44] font-semibold -mt-0.5">
            Águas Belas - PE
          </span>
        )}
      </div>
    </div>
  );
};

