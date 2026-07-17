import React from 'react';
import { useVisualEditor } from '../context/VisualEditorContext';

interface LogoWSProps {
  className?: string;
}

export const LogoWS: React.FC<LogoWSProps> = ({ className = '' }) => {
  const { content, isEditorActive, openEditorForSection } = useVisualEditor();

  const handleClick = (e: React.MouseEvent) => {
    if (isEditorActive) {
      e.preventDefault();
      e.stopPropagation();
      openEditorForSection('logo');
    }
  };

  if (content?.siteLogoUrl) {
    const logoHeight = content.siteLogoHeight || 48;
    return (
      <div 
        onClick={handleClick}
        className={`inline-flex items-center transition-all duration-300 ${
          isEditorActive ? 'cursor-pointer hover:opacity-85 hover:scale-105' : ''
        } ${className}`}
      >
        <img 
          src={content.siteLogoUrl || null} 
          alt={content.siteName || 'Logo'} 
          style={{ height: `${logoHeight}px` }}
          className="w-auto object-contain transition-all duration-200"
        />
      </div>
    );
  }

  return (
    <div 
      onClick={handleClick}
      className={`inline-flex items-center bg-white rounded-xl border-[1.5px] border-[#c49a38] px-2.5 py-1.5 shadow-md shadow-black/20 hover:shadow-amber-500/20 transition-all duration-300 select-none group ${
        isEditorActive ? 'cursor-pointer hover:opacity-90 hover:scale-105' : ''
      } ${className}`}
    >
      {/* Silver metallic badge with gold WS */}
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-[#e6ebf2] via-[#afb9c8] to-[#808d9e] p-0.5 shadow-inner flex items-center justify-center relative overflow-hidden shrink-0 border border-slate-300/80 group-hover:scale-105 transition-transform">
        {/* Subtle metallic sheen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none" />
        
        {/* Stylized intertwined WS in gold matching the uploaded logo geometry */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.4)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbe596" />
              <stop offset="30%" stopColor="#d8b144" />
              <stop offset="60%" stopColor="#a67c1e" />
              <stop offset="85%" stopColor="#e4bf56" />
              <stop offset="100%" stopColor="#fbe596" />
            </linearGradient>
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0.8" dy="1.2" stdDeviation="1" floodColor="#0f172a" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Letter W - Classic Serif Display with distinctive left double-stem */}
          <g filter="url(#goldGlow)" fill="url(#goldGrad)">
            {/* Left thin serif line of W */}
            <path d="M10 28 L14 28 L17 74 L13 74 Z" />
            {/* Main W body: Left diagonal, center apex, right diagonal */}
            <path d="M18 28 L28 28 L36 68 L46 32 L53 32 L61 68 L71 28 L80 28 L68 76 L57 76 L49 40 L41 76 L30 76 Z" />
          </g>

          {/* Letter S - Interlocking cleanly on the right side (x=50 to x=90) */}
          <path
            d="M84 35 C84 29 78 25 70 25 C61 25 54 30 54 38 C54 46 68 47 71 52 C74 57 73 64 64 64 C55 64 48 58 47 52 L54 49 C55 54 60 58 65 58 C70 58 73 54 71 49 C68 44 55 43 53 35 C51 27 58 20 69 20 C79 20 86 26 87 33 Z"
            fill="url(#goldGrad)"
            filter="url(#goldGlow)"
          />
          {/* Bottom curve and tail of S extending forward */}
          <path
            d="M62 62 C73 62 88 67 88 78 C88 88 77 94 65 94 C53 94 44 86 43 77 L51 75 C52 81 58 87 66 87 C75 87 80 82 80 77 C80 71 72 67 62 62 Z"
            fill="url(#goldGrad)"
            filter="url(#goldGlow)"
          />
        </svg>
      </div>

      {/* Right side text */}
      <div className="flex flex-col justify-center pl-2.5 pr-1 text-left">
        <span className="font-serif font-bold text-[#b88c24] tracking-[0.16em] text-[13px] sm:text-[14px] leading-tight block uppercase">
          {content?.siteSubtitle || 'CONSULTANT'}
        </span>
        
        {/* Separator line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-slate-400 via-slate-300 to-transparent my-[3px]" />
        
        <span className="font-sans font-semibold text-[#64748b] text-[10px] sm:text-[11px] tracking-normal leading-tight block">
          {content?.siteName ? `M&A - ${content.siteName}` : 'M&A - Venda Seu Ativo'}
        </span>
      </div>
    </div>
  );
};
