import React, { useState, useRef, useEffect } from 'react';
import { useVisualEditor } from '../context/VisualEditorContext';
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles, Shield, Film, CheckCircle2, AlertCircle, RefreshCw, Link2, Presentation } from 'lucide-react';

interface VideoPitchItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  mp4Url: string;
  posterImage: string;
}

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|\/shorts\/)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function extractGoogleDriveId(url: string): string | null {
  if (!url) return null;
  const fileDMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch) return fileDMatch[1];
  const openIdMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (openIdMatch) return openIdMatch[1];
  return null;
}

export const VideoShowcaseSection: React.FC = () => {
  const { content, updateContent } = useVisualEditor();
  const videos = content.videoPitches || [];

  const [activeTab, setActiveTab] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  
  // Persistent per-tab custom URLs mapping (for backward compatibility)
  const [customUrls, setCustomUrls] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ws_ma_custom_videos_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Current raw input value in the form
  const [customUrl, setCustomUrl] = useState<string>('');
  const [showCustomInput, setShowCustomInput] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const safeActiveTab = activeTab >= videos.length ? 0 : activeTab;
  const currentVideo = videos[safeActiveTab];

  if (!currentVideo) return null;

  const activeSrc = currentVideo.mp4Url || customUrls[currentVideo.id] || '';
  const youtubeId = extractYouTubeId(activeSrc);
  const googleDriveId = extractGoogleDriveId(activeSrc);

  // Sync the form's input value whenever the active tab or saved customUrl changes
  useEffect(() => {
    setCustomUrl(activeSrc);
    setVideoError(false);
  }, [safeActiveTab, currentVideo.id, activeSrc]);

  const togglePlay = () => {
    if (videoRef.current && !videoError) {
      if (videoRef.current.paused) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              setIsPlaying(false);
              setVideoError(true);
            });
        }
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen().catch(() => {});
      }
    }
  };

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setIsPlaying(false);
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      try {
        videoRef.current.load();
      } catch {
        // ignore load exceptions
      }
    }
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setVideoError(false);
    setIsPlaying(false);

    // Save URL to the global CMS state!
    const updatedPitches = videos.map((v, i) => {
      if (i === safeActiveTab) {
        return { ...v, mp4Url: customUrl };
      }
      return v;
    });
    updateContent({ videoPitches: updatedPitches });

    // Save URL to the dictionary and persist in localStorage (backward compatibility)
    const updated = { ...customUrls, [currentVideo.id]: customUrl };
    setCustomUrls(updated);
    try {
      localStorage.setItem('ws_ma_custom_videos_v1', JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving custom video URL:', err);
    }

    if (videoRef.current) {
      try {
        videoRef.current.load();
      } catch {
        // ignore load exceptions
      }
    }
  };

  const handleClearCustomUrl = () => {
    setVideoError(false);
    setIsPlaying(false);

    // Reset URL to empty or original default in the global CMS state
    const updatedPitches = videos.map((v, i) => {
      if (i === safeActiveTab) {
        return { ...v, mp4Url: '' };
      }
      return v;
    });
    updateContent({ videoPitches: updatedPitches });

    setCustomUrl('');
    const updated = { ...customUrls, [currentVideo.id]: '' };
    setCustomUrls(updated);
    try {
      localStorage.setItem('ws_ma_custom_videos_v1', JSON.stringify(updated));
    } catch (err) {
      console.error('Error clearing custom video:', err);
    }
  };

  return (
    <section className="py-20 bg-[#0b111e] border-y border-slate-800/80 relative overflow-hidden animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5 text-amber-400" />
            <span>Showcase &amp; Apresentações em Vídeo</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Conheça Nossas Operações em Vídeo
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Assista à nossa apresentação executiva ou veja como exibimos os Teasers de Ativos aos investidores homologados com total segurança.
          </p>
        </div>

        {/* Video Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="bg-slate-900 p-1.5 rounded-2xl border border-slate-800 inline-flex flex-wrap gap-2">
            {videos.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleTabChange(idx)}
                className={`px-5 py-2.5 rounded-xl font-display text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                  safeActiveTab === idx && !showCustomInput
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b111e] shadow-md font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Film className="w-4 h-4" />
                <span>{item.title}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCustomInput(!showCustomInput)}
            className={`px-4 py-3 rounded-2xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              showCustomInput
                ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Link2 className="w-4 h-4" />
            <span>Inserir Link do Google Drive, YouTube ou MP4</span>
          </button>
        </div>

        {/* Custom URL Input Bar */}
        {showCustomInput && (
          <form onSubmit={handleApplyCustomUrl} className="max-w-2xl mx-auto mb-8 bg-slate-900/90 p-4 rounded-2xl border border-amber-500/30 flex flex-col sm:flex-row gap-3 animate-in fade-in duration-200">
            <input
              type="url"
              placeholder="Cole o link do Google Drive (ex: https://drive.google.com/...), YouTube ou arquivo MP4"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs rounded-xl transition-all"
            >
              Carregar Vídeo
            </button>
            {customUrl && (
              <button
                type="button"
                onClick={handleClearCustomUrl}
                className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl"
              >
                Limpar
              </button>
            )}
          </form>
        )}

        {/* Video Player Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/60 border border-slate-800 rounded-3xl p-4 sm:p-8 shadow-2xl">
          
          {/* Player Display */}
          <div className="lg:col-span-7 relative group rounded-2xl overflow-hidden bg-black border border-slate-800 aspect-video shadow-xl flex items-center justify-center">
            
            {youtubeId ? (
              <div className="w-full h-full relative aspect-video bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1`}
                  title={currentVideo.title || "YouTube Video Player"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0 absolute inset-0"
                />
              </div>
            ) : googleDriveId ? (
              <div className="w-full h-full relative aspect-video bg-black">
                <iframe
                  src={`https://drive.google.com/file/d/${googleDriveId}/preview`}
                  title={currentVideo.title || "Google Drive Video Player"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 absolute inset-0"
                />
              </div>
            ) : !videoError ? (
              <>
                <video
                  key={`${currentVideo.id}-${activeSrc}`}
                  ref={videoRef}
                  src={activeSrc || null}
                  poster={currentVideo.posterImage}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => {
                    setIsPlaying(false);
                    setVideoError(true);
                  }}
                  className="w-full h-full object-cover"
                  playsInline
                  preload="metadata"
                />

                {/* Center Big Play Button when paused */}
                {!isPlaying && (
                  <div 
                    onClick={togglePlay}
                    className="absolute inset-0 bg-[#0b111e]/50 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-opacity"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 flex items-center justify-center text-[#0b111e] shadow-2xl shadow-amber-500/40 hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </div>
                )}

                {/* Controls bar on hover / click */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between opacity-90 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      className="p-2 rounded-lg bg-amber-500 text-[#0b111e] hover:bg-amber-400 transition-colors"
                      title={isPlaying ? 'Pausar' : 'Reproduzir'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <button
                      onClick={toggleMute}
                      className="p-2 rounded-lg bg-slate-800/80 text-white hover:bg-slate-700 transition-colors"
                      title={isMuted ? 'Ativar Áudio' : 'Silenciar'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <span className="text-xs text-slate-300 font-mono font-medium">
                      {currentVideo.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-[10px] text-amber-300 font-semibold uppercase">
                      MP4 HD
                    </span>
                    <button
                      onClick={handleFullscreen}
                      className="p-2 rounded-lg bg-slate-800/80 text-white hover:bg-slate-700 transition-colors"
                      title="Tela Cheia"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              /* Graceful Interactive Fallback presentation mode when external video is restricted/unsupported */
              <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${currentVideo.posterImage})` }} />
                <div className="relative z-10 max-w-md space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
                    <Presentation className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-extrabold text-lg text-white">
                    Modo Apresentação Executiva Interativa
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    A reprodução direta deste stream foi restrita pelo navegador ou política de segurança do ambiente de visualização. O conteúdo executivo permanece disponível para download e análise confidencial com nossos sócios.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => setVideoError(false)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Tentar Novamente</span>
                    </button>
                    <a
                      href="#anunciar"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] text-xs font-bold transition-colors"
                    >
                      <span>Solicitar Pitch Book via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Video Description & How-to-Customize box */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-1">
                {currentVideo.category}
              </span>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                {currentVideo.title}
              </h3>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                {currentVideo.description}
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Compatibilidade nativa com arquivos MP4 e WebM</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Carregamento otimizado com tratamento automático de exceções de rede</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Vídeos confidenciais protegidos por autenticação de NDA</span>
              </div>
            </div>

            {/* Informational guide box for the user */}
            <div className="p-4 rounded-xl bg-[#0b111e] border border-slate-800 text-xs text-slate-400 space-y-1.5">
              <strong className="text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Dica de Customização para o seu Vídeo:
              </strong>
              <p>
                Para substituir este vídeo pelo seu próprio arquivo MP4, basta clicar no botão <strong className="text-amber-300">&quot;Inserir Meu Próprio Link MP4&quot;</strong> acima ou salvar o arquivo na pasta <code className="text-amber-300 font-mono">public/</code>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

