import React, { useState, useEffect } from 'react';

export function normalizeMediaUrl(url?: string): string {
  if (!url) return '';
  let clean = url.trim().replace(/^["']|["']$/g, '');
  if (!clean) return '';

  // 1. Google Drive view/share links
  const gDriveMatch = clean.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=view&)?id=)([a-zA-Z0-9_-]+)/i);
  if (gDriveMatch && gDriveMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${gDriveMatch[1]}`;
  }

  // 2. Dropbox links
  if (clean.includes('dropbox.com/')) {
    if (clean.includes('dl=0')) {
      clean = clean.replace(/[?&]dl=0/, (m) => (m[0] === '?' ? '?raw=1' : '&raw=1'));
    } else if (!clean.includes('raw=1') && !clean.includes('dl=1')) {
      clean += clean.includes('?') ? '&raw=1' : '?raw=1';
    }
  }

  // 3. Imgur links
  const imgurMatch = clean.match(/^https?:\/\/(?:www\.)?imgur\.com\/([a-zA-Z0-9_-]+)$/i);
  if (imgurMatch && imgurMatch[1]) {
    return `https://i.imgur.com/${imgurMatch[1]}.jpg`;
  }

  return clean;
}

export function extractYouTubeId(url?: string): string | null {
  if (!url) return null;
  const clean = normalizeMediaUrl(url);
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|\/shorts\/)([^#&?]*).*/;
  const match = clean.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export function isVideoMedia(url?: string): boolean {
  if (!url) return false;
  const clean = normalizeMediaUrl(url);
  const lower = clean.toLowerCase();
  if (lower.startsWith('data:video/')) return true;
  if (lower.match(/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/)) return true;
  if (extractYouTubeId(clean) !== null) return true;
  return false;
}

export const SafeImage: React.FC<{
  url: string;
  alt?: string;
  className?: string;
  isThumbnail?: boolean;
}> = ({ url, alt = '', className = '', isThumbnail = false }) => {
  const normalized = normalizeMediaUrl(url);
  const [currentSrc, setCurrentSrc] = useState(normalized);
  const [errorStage, setErrorStage] = useState(0);

  useEffect(() => {
    const norm = normalizeMediaUrl(url);
    setCurrentSrc(norm);
    setErrorStage(0);
  }, [url]);

  const handleError = () => {
    if (errorStage === 0 && !normalized.startsWith('data:')) {
      setErrorStage(1);
      // Try proxying via weserv to bypass CORS or Hotlink protections
      const cleanTarget = normalized.replace(/^https?:\/\//, '');
      setCurrentSrc(`https://images.weserv.nl/?url=${encodeURIComponent(cleanTarget)}`);
    } else {
      setErrorStage(2);
    }
  };

  if (errorStage === 2) {
    return (
      <div className={`flex flex-col items-center justify-center bg-slate-900 border border-slate-800 text-slate-400 p-2 text-center overflow-hidden select-none ${className}`}>
        <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-1 shrink-0">
          ⚠️
        </div>
        <span className="text-[10px] font-bold text-slate-300 leading-tight truncate w-full px-1">
          {alt || 'Link Incompatível'}
        </span>
        {!isThumbnail && (
          <span className="text-[9px] text-slate-500 mt-0.5 leading-tight max-w-xs">
            A imagem não pôde ser aberta direto da URL. Verifique o link ou faça upload na galeria.
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc || null}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={handleError}
    />
  );
};

interface CarouselMediaItemProps {
  url: string;
  alt: string;
  className?: string;
  inModal?: boolean; // If true, interactive player with controls. If false, silent autoloop preview
}

export const CarouselMediaItem: React.FC<CarouselMediaItemProps> = ({
  url,
  alt,
  className = 'w-full h-full object-cover',
  inModal = false
}) => {
  const cleanUrl = normalizeMediaUrl(url);
  const ytId = extractYouTubeId(cleanUrl);

  if (ytId) {
    if (inModal) {
      return (
        <iframe
          src={`https://www.youtube.com/embed/${ytId}?autoplay=1`}
          title={alt}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={`w-full h-full border-0 ${className}`}
        />
      );
    }
    return (
      <iframe
        src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytId}`}
        title={alt}
        className={`w-full h-full border-0 pointer-events-none ${className}`}
      />
    );
  }

  if (isVideoMedia(cleanUrl)) {
    if (inModal) {
      return (
        <video
          src={cleanUrl}
          controls
          autoPlay
          className={`w-full h-full object-contain bg-black ${className}`}
        />
      );
    }
    return (
      <video
        src={cleanUrl}
        autoPlay
        muted
        loop
        playsInline
        className={`pointer-events-none ${className}`}
      />
    );
  }

  // Fallback to standard image with safe retry/normalization
  return <SafeImage url={cleanUrl} alt={alt} className={className} isThumbnail={false} />;
};

export const MediaThumbnail: React.FC<{ url: string; alt?: string; className?: string }> = ({
  url,
  alt = 'Thumb',
  className = 'w-full h-full object-cover'
}) => {
  const cleanUrl = normalizeMediaUrl(url);
  const ytId = extractYouTubeId(cleanUrl);
  if (ytId) {
    return (
      <div className="relative w-full h-full bg-slate-900 overflow-hidden">
        <SafeImage
          url={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
          alt={alt}
          className={className}
          isThumbnail={true}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <span className="w-5 h-5 rounded-full bg-amber-500 text-[#0b111e] flex items-center justify-center text-[10px] font-bold shadow-lg">
            ▶
          </span>
        </div>
      </div>
    );
  }

  if (isVideoMedia(cleanUrl)) {
    return (
      <div className="relative w-full h-full bg-slate-900 overflow-hidden">
        <video
          src={cleanUrl || null}
          muted
          preload="metadata"
          className={className}
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <span className="w-5 h-5 rounded-full bg-amber-500 text-[#0b111e] flex items-center justify-center text-[10px] font-bold shadow-lg">
            ▶
          </span>
        </div>
      </div>
    );
  }

  return <SafeImage url={cleanUrl} alt={alt} className={className} isThumbnail={true} />;
};

