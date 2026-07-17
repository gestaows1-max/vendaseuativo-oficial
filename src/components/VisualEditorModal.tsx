import React, { useState, useRef } from 'react';
import { useVisualEditor } from '../context/VisualEditorContext';
import { Sparkles, X, Upload, Plus, Trash2, Edit3, Save, Download, RefreshCw, Check, AlertCircle, FileText, Users, Newspaper, Briefcase, Phone, Mail, Image as ImageIcon, Building, FolderOpen, Film, ChevronLeft, ChevronRight } from 'lucide-react';
import { TeamMember } from './TeamSection';
import { NewsItemEditable, VideoPitchItem } from '../context/VisualEditorContext';
import { AssetOpportunity } from '../types';
import { BRAZIL_STATES } from '../data/mockAssets';
import { MediaThumbnail, isVideoMedia, normalizeMediaUrl } from './CarouselMediaItem';

export const VisualEditorModal: React.FC = () => {
  const {
    isEditorActive,
    setIsEditorActive,
    activeEditorTab,
    setActiveEditorTab,
    content,
    updateContent,
    resetToDefault,
    exportContentJson,
    importContentJson
  } = useVisualEditor();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [importText, setImportText] = useState<string>('');
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      const hostname = window.location.hostname;
      return (
        hostname.includes('run.app') ||
        hostname.includes('localhost') ||
        hostname.includes('127.0.0.1') ||
        hostname.includes('aistudio') ||
        hostname.includes('google.com')
      );
    } catch {
      return false;
    }
  });

  React.useEffect(() => {
    const hostname = window.location.hostname;
    const isDevEnv = (
      hostname.includes('run.app') ||
      hostname.includes('localhost') ||
      hostname.includes('127.0.0.1') ||
      hostname.includes('aistudio') ||
      hostname.includes('google.com')
    );
    setIsUnlocked(isDevEnv);
  }, []);

  const handleLockEditor = () => {
    if (window.confirm('Deseja ocultar o botão do editor visual nesta máquina? Para reativá-lo depois, basta acessar o site com o link secreto: https://vendaseuativo.netlify.app/?edit=true')) {
      try {
        localStorage.removeItem('ws_editor_unlocked');
        setIsUnlocked(false);
        setIsOpen(false);
        setIsEditorActive(false);
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (tabsRef.current) {
      const scrollAmount = 240;
      tabsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Helper for uploading image file to base64
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64Url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 3.5 * 1024 * 1024) {
        alert(`Atenção: O arquivo "${file.name}" tem ${(file.size / (1024 * 1024)).toFixed(1)}MB. O navegador possui um limite de segurança de ~5MB para salvar edições no localStorage. Se a alteração não for salva após fechar, prefira utilizar links externos (YouTube / MP4 da web / URL de imagem).`);
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result && typeof reader.result === 'string') {
          callback(reader.result);
          triggerSaveNotice();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerSaveNotice = () => {
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 2500);
  };

  const handleRestoreBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const contentStr = event.target?.result as string;
        if (contentStr) {
          const success = importContentJson(contentStr);
          if (success) {
            alert('✅ Backup restaurado com sucesso! Todas as suas edições de ativos, textos e fotos foram recuperadas.');
            triggerSaveNotice();
          } else {
            alert('❌ Erro: O arquivo selecionado não é um arquivo JSON válido de backup.');
          }
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    }
  };

  // Team Member helpers
  const handleUpdateTeamMember = (index: number, updatedField: Partial<TeamMember>) => {
    const updatedTeam = [...content.teamMembers];
    updatedTeam[index] = { ...updatedTeam[index], ...updatedField };
    updateContent({ teamMembers: updatedTeam });
    triggerSaveNotice();
  };

  const handleAddTeamMember = () => {
    const newMember: TeamMember = {
      id: `ws-team-${Date.now()}`,
      name: 'Novo Sócio ou Consultor',
      role: 'Sócio Associado',
      area: 'Fusões & Aquisições',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
      shortBio: 'Resumo executivo do sócio e sua especialidade em fechar negócios no Middle Market.',
      fullBio: ['Especialista com ampla vivência em transações financeiras e negociação estratégica societária.'],
      credentials: ['Pós-graduação em Finanças', 'Certificação M&A'],
      experienceYears: '+10 Anos',
      email: 'contato@vendaseuativo.com',
      linkedin: 'https://linkedin.com'
    };
    updateContent({ teamMembers: [...content.teamMembers, newMember] });
    triggerSaveNotice();
  };

  const handleDeleteTeamMember = (index: number) => {
    if (window.confirm('Excluir este membro da equipe?')) {
      const updated = content.teamMembers.filter((_, idx) => idx !== index);
      updateContent({ teamMembers: updated });
      triggerSaveNotice();
    }
  };

  // News helpers
  const handleUpdateNews = (index: number, updatedField: Partial<NewsItemEditable>) => {
    const updatedNews = [...content.newsItems];
    updatedNews[index] = { ...updatedNews[index], ...updatedField };
    updateContent({ newsItems: updatedNews });
    triggerSaveNotice();
  };

  const handleAddNews = () => {
    const newItem: NewsItemEditable = {
      id: `news-${Date.now()}`,
      title: 'Título da Grande Transação ou Notícia',
      subtitle: 'Subtítulo explicativo sobre a movimentação no mercado de fusões.',
      sector: 'Tecnologia & Indústria',
      value: 'R$ 100 MM',
      date: 'Recente',
      summary: 'Resumo da transação e como isso impacta a avaliação de ativos similares no setor.',
      insight: 'Insight WS M&A: Empresas com governança e auditoria fecham negociações muito mais rápidas e valiosas.',
      source: 'Valor Econômico / WS M&A'
    };
    updateContent({ newsItems: [newItem, ...content.newsItems] });
    triggerSaveNotice();
  };

  const handleDeleteNews = (index: number) => {
    if (window.confirm('Excluir esta notícia do bloco?')) {
      const updated = content.newsItems.filter((_, idx) => idx !== index);
      updateContent({ newsItems: updated });
      triggerSaveNotice();
    }
  };

  // Video Pitch helpers
  const handleUpdateVideoPitch = (index: number, updatedField: Partial<VideoPitchItem>) => {
    const updatedPitches = [...(content.videoPitches || [])];
    updatedPitches[index] = { ...updatedPitches[index], ...updatedField };
    updateContent({ videoPitches: updatedPitches });
    triggerSaveNotice();
  };

  const handleAddVideoPitch = () => {
    const newPitch: VideoPitchItem = {
      id: `video-pitch-${Date.now()}`,
      title: 'Nova Apresentação / Teaser de Ativo',
      category: 'Teaser de Ativo',
      duration: '02:00',
      description: 'Tour virtual ou apresentação do ativo confidencial estruturado por Leonardo Oliveira M&A.',
      mp4Url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      posterImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80'
    };
    updateContent({ videoPitches: [...(content.videoPitches || []), newPitch] });
    triggerSaveNotice();
  };

  const handleDeleteVideoPitch = (index: number) => {
    if (window.confirm('Excluir este vídeo do showcase?')) {
      const updated = (content.videoPitches || []).filter((_, idx) => idx !== index);
      updateContent({ videoPitches: updated });
      triggerSaveNotice();
    }
  };

  // Asset helpers
  const ASSET_CATEGORY_OPTIONS: { id: AssetOpportunity['category']; label: string }[] = [
    { id: 'empresas-venda', label: 'Empresas à Venda' },
    { id: 'investimento', label: 'Empresas para Investimento' },
    { id: 'credito', label: 'Crédito Empresarial' },
    { id: 'precatorios', label: 'Precatórios Federal/Estadual' },
    { id: 'industriais', label: 'Ativos Industriais' },
    { id: 'imoveis', label: 'Imóveis Corporativos' },
    { id: 'participacoes', label: 'Participações Societárias' },
    { id: 'outros', label: 'Outros Ativos Estratégicos' }
  ];

  const handleUpdateAsset = (index: number, updatedField: Partial<AssetOpportunity>) => {
    const updatedAssets = [...(content.customAssets || [])];
    if (updatedField.category) {
      const foundCat = ASSET_CATEGORY_OPTIONS.find(c => c.id === updatedField.category);
      if (foundCat) {
        updatedField.categoryLabel = foundCat.label;
      } else if (!updatedField.categoryLabel) {
        const existing = updatedAssets[index];
        updatedField.categoryLabel = existing?.categoryLabel || updatedField.category;
      }
    }
    updatedAssets[index] = { ...updatedAssets[index], ...updatedField };
    updateContent({ customAssets: updatedAssets });
    triggerSaveNotice();
  };

  const handleAddPhotoToAsset = (index: number, newImgUrl: string, asCover = true) => {
    if (!newImgUrl.trim()) return;
    const cleanUrl = normalizeMediaUrl(newImgUrl.trim());
    if (!cleanUrl) return;
    const currentAssets = [...(content.customAssets || [])];
    const targetAsset = currentAssets[index];
    const existingImgs = targetAsset.images && targetAsset.images.length > 0 ? [...targetAsset.images] : [targetAsset.image];
    const filtered = existingImgs.filter(u => u !== cleanUrl);
    const updatedImgs = asCover ? [cleanUrl, ...filtered] : [...filtered, cleanUrl];
    handleUpdateAsset(index, { images: updatedImgs, image: updatedImgs[0] });
  };

  const handleSetCoverPhoto = (assetIndex: number, photoIndex: number) => {
    const currentAssets = [...(content.customAssets || [])];
    const targetAsset = currentAssets[assetIndex];
    const existingImgs = targetAsset.images && targetAsset.images.length > 0 ? [...targetAsset.images] : [targetAsset.image];
    if (photoIndex < 0 || photoIndex >= existingImgs.length) return;
    const selected = existingImgs[photoIndex];
    const updatedImgs = [selected, ...existingImgs.filter((_, idx) => idx !== photoIndex)];
    handleUpdateAsset(assetIndex, { images: updatedImgs, image: updatedImgs[0] });
  };

  const handleRemovePhotoFromAsset = (assetIndex: number, photoIndex: number) => {
    const currentAssets = [...(content.customAssets || [])];
    const targetAsset = currentAssets[assetIndex];
    const existingImgs = targetAsset.images && targetAsset.images.length > 0 ? [...targetAsset.images] : [targetAsset.image];
    if (existingImgs.length <= 1) {
      alert('O ativo deve manter ao menos 1 foto principal no carrossel.');
      return;
    }
    const updatedImgs = existingImgs.filter((_, idx) => idx !== photoIndex);
    handleUpdateAsset(assetIndex, { images: updatedImgs, image: updatedImgs[0] });
  };

  const handleAddAsset = () => {
    const newAsset: AssetOpportunity = {
      id: `asset-${Date.now()}`,
      code: `COD-WS-${Math.floor(1000 + Math.random() * 9000)}`,
      title: 'Empresa ou Ativo Captado à Venda',
      category: 'empresas-venda',
      categoryLabel: 'Empresas à Venda',
      sector: 'Indústria / Comércio / Serviços',
      state: 'São Paulo',
      stateCode: 'SP',
      revenue: 'R$ 15,0 MM/ano',
      ebitda: 'R$ 3,0 MM/ano',
      price: 'R$ 12,0 MM',
      priceNumeric: 12000000,
      summary: 'Resumo atrativo e sigiloso do seu ativo captado para exibição no card principal do Marketplace.',
      fullDescription: 'Descrição detalhada do ativo captado com diferenciais competitivos, tempo de mercado, carteira de clientes, localização estratégica e motivos da transação ou rodada de investimento.',
      highlights: [
        'Carteira de clientes recorrentes e fidelizados',
        'Sem endividamento financeiro bancário',
        'Equipe operacional qualificada e autônoma',
        'Potencial de expansão imediata no Middle Market'
      ],
      status: 'Disponível',
      confidential: true,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
      ],
      createdAt: new Date().toISOString().split('T')[0],
      multiple: '4.0x EBITDA',
      minFunding: '',
      maxFunding: '',
      term: '',
      rate: ''
    };
    updateContent({ customAssets: [newAsset, ...(content.customAssets || [])] });
    triggerSaveNotice();
  };

  const handleDeleteAsset = (index: number) => {
    if (window.confirm('Tem certeza que deseja remover este ativo captado do Marketplace?')) {
      const updated = (content.customAssets || []).filter((_, idx) => idx !== index);
      updateContent({ customAssets: updated });
      triggerSaveNotice();
    }
  };

  if (!isUnlocked) {
    return null;
  }

  return (
    <>
      {/* Floating Action Button at Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {showSuccessToast && (
          <div className="px-4 py-2 bg-emerald-500 text-[#0b111e] font-display font-bold text-xs rounded-xl shadow-xl flex items-center gap-1.5 animate-in fade-in slide-in-from-bottom-2">
            <Check className="w-4 h-4" />
            <span>Alteração salva na página em tempo real!</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {isEditorActive && (
            <button
              onClick={() => setIsOpen(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-[#0b111e] font-display font-extrabold text-xs shadow-2xl shadow-amber-500/40 hover:scale-105 transition-all flex items-center gap-2 animate-bounce"
            >
              <Edit3 className="w-4 h-4" />
              <span>Painel de Edição de Textos &amp; Imagens</span>
            </button>
          )}

          <button
            onClick={() => {
              const newActive = !isEditorActive;
              setIsEditorActive(newActive);
              if (newActive) setIsOpen(true);
            }}
            className={`px-4 py-3 rounded-2xl border font-display font-bold text-xs shadow-xl transition-all flex items-center gap-2 ${
              isEditorActive
                ? 'bg-slate-900 border-amber-500 text-amber-300'
                : 'bg-[#0b111e]/90 backdrop-blur-md border-slate-700 text-white hover:border-amber-400'
            }`}
            title="Ativar ou desativar edição interativa na página"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isEditorActive ? '✏️ Modo Editor Ativo' : '✨ Editar Página Visualmente'}</span>
          </button>
        </div>
      </div>

      {/* Editor Modal / Drawer Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0e1626] border border-amber-500/40 rounded-3xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl relative overflow-hidden">
            
            {/* Header */}
            <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-[#111c30] to-slate-900 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[#0b111e] shadow-lg">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-white">
                      Central de Edição Visual (CMS WS)
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold uppercase">
                      Auto-Salvo em Tempo Real
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Substitua textos, adicione notícias e altere fotos da equipe diretamente sem precisar tocar no código.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="relative bg-slate-900/60 border-b border-slate-800 shrink-0 flex items-center px-2">
              <button
                onClick={() => scrollTabs('left')}
                className="w-7 h-7 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors shadow-md z-10 shrink-0 hover:scale-105 active:scale-95"
                title="Rolar abas para esquerda"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={tabsRef}
                className="flex-1 flex items-center gap-1.5 px-3 pt-3 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-700 hover:[&::-webkit-scrollbar-thumb]:bg-amber-500/50 pb-2"
              >
                {[
                  { id: 'logo', label: 'Logo do Site (Topo & Rodapé)', icon: ImageIcon },
                  { id: 'hero', label: 'Textos & Contatos Principais', icon: FileText },
                  { id: 'assets', label: 'Marketplace (Ativos Captados)', icon: Building },
                  { id: 'videos', label: 'Vídeos das Operações', icon: Film },
                  { id: 'team', label: 'Equipe de Sócios', icon: Users },
                  { id: 'news', label: 'Notícias & Radar M&A', icon: Newspaper },
                  { id: 'backup', label: 'Salvar & Backup', icon: Save },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveEditorTab(tab.id)}
                      className={`px-4 py-2 text-xs font-display font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                        activeEditorTab === tab.id
                          ? 'border-amber-500 text-amber-400 bg-slate-800/40'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => scrollTabs('right')}
                className="w-7 h-7 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors shadow-md z-10 shrink-0 hover:scale-105 active:scale-95"
                title="Rolar abas para direita"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Tab Body */}
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              
              {/* TAB 0: LOGO & BRANDING */}
              {activeEditorTab === 'logo' && (
                <div className="space-y-6 max-w-2xl">
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                    Personalize a identidade da sua empresa! Você pode enviar uma imagem da sua logo diretamente do seu notebook (arquivo PNG ou JPG), ou ajustar o texto exibido no canto superior esquerdo e no rodapé do site.
                  </div>

                  <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
                    <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-amber-400" />
                      <span>Substituir Logo por Arquivo de Imagem</span>
                    </h4>

                    {content.siteLogoUrl ? (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-amber-500/30">
                          <div className="p-3 bg-white/5 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden min-w-[140px]">
                            <img 
                              src={content.siteLogoUrl || null} 
                              alt="Logo" 
                              style={{ height: `${Math.min(content.siteLogoHeight || 48, 80)}px` }} 
                              className="object-contain transition-all duration-200" 
                            />
                          </div>
                          <div className="space-y-2 text-center sm:text-left flex-1">
                            <p className="text-xs text-emerald-400 font-bold flex items-center gap-1 justify-center sm:justify-start">
                              <Check className="w-4 h-4" /> Logo personalizada livre e limpa ativa!
                            </p>
                            <p className="text-[11px] text-slate-400">
                              O fundo branco com borda laranja foi removido para valorizar sua imagem. Ela já está visível no topo e no rodapé.
                            </p>
                            <button
                              onClick={() => { updateContent({ siteLogoUrl: '' }); triggerSaveNotice(); }}
                              className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white text-[11px] font-bold transition-colors"
                            >
                              Remover Imagem e Voltar ao Padrão
                            </button>
                          </div>
                        </div>

                        {/* Logo Size Slider */}
                        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                              <span>📏 Controle de Tamanho (Altura da Logo):</span>
                            </label>
                            <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-extrabold text-xs border border-amber-500/30 shadow-inner">
                              {content.siteLogoHeight || 48} px
                            </span>
                          </div>
                          
                          <input
                            type="range"
                            min="20"
                            max="120"
                            step="2"
                            value={content.siteLogoHeight || 48}
                            onChange={(e) => {
                              updateContent({ siteLogoHeight: Number(e.target.value) });
                            }}
                            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400 hover:accent-amber-300 transition-all"
                          />

                          <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                            <span>20px (Pequena)</span>
                            <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                              ✨ Dica WS: Entre 44px e 56px garante o melhor alinhamento com o menu!
                            </span>
                            <span>120px (Máxima)</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                            <span className="text-[11px] text-slate-400 mr-1">Tamanhos rápidos:</span>
                            {[32, 48, 64, 80, 100, 120].map((size) => (
                              <button
                                key={size}
                                onClick={() => { updateContent({ siteLogoHeight: size }); triggerSaveNotice(); }}
                                className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                                  (content.siteLogoHeight || 48) === size
                                    ? 'bg-amber-500 text-[#0b111e] border-amber-400 font-extrabold shadow-md scale-105'
                                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-500/50 hover:text-white'
                                }`}
                              >
                                {size === 48 ? `${size}px (Recomendado)` : `${size}px`}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="p-6 rounded-2xl border-2 border-dashed border-slate-700 hover:border-amber-500/60 bg-slate-950/60 transition-all text-center space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 mx-auto">
                          <Upload className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">Clique para Enviar a Imagem do seu Notebook</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">Recomendado: PNG com fundo transparente ou JPG/SVG</p>
                        </div>
                        <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-[#0b111e] font-display font-extrabold text-xs shadow-lg hover:scale-105 transition-all">
                          <Upload className="w-4 h-4" />
                          <span>Selecionar Arquivo do Meu Computador</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleImageFileChange(e, (base64) => updateContent({ siteLogoUrl: base64 }))}
                          />
                        </label>
                      </div>
                    )}

                    <div className="space-y-1 pt-2">
                      <label className="text-[11px] font-semibold text-slate-400">
                        Ou se preferir, cole um link da sua logo na internet (URL):
                      </label>
                      <input
                        type="text"
                        value={content.siteLogoUrl}
                        onChange={(e) => { updateContent({ siteLogoUrl: e.target.value }); triggerSaveNotice(); }}
                        placeholder="https://exemplo.com/minha-logo.png"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 font-mono focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
                    <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-400" />
                      <span>Textos da Logo (Exibidos caso não envie imagem)</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">
                          Nome / Sigla Principal:
                        </label>
                        <input
                          type="text"
                          value={content.siteName}
                          onChange={(e) => { updateContent({ siteName: e.target.value }); triggerSaveNotice(); }}
                          placeholder="Ex: WS"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm font-display font-extrabold text-amber-400 focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-300">
                          Subtítulo / Especialidade:
                        </label>
                        <input
                          type="text"
                          value={content.siteSubtitle}
                          onChange={(e) => { updateContent({ siteSubtitle: e.target.value }); triggerSaveNotice(); }}
                          placeholder="Ex: M&A CONSULTANT"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-200 uppercase focus:border-amber-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 1: HERO & GENERAL TEXTS */}
              {activeEditorTab === 'hero' && (
                <div className="space-y-6 max-w-3xl">
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
                    Aqui você pode alterar as chamadas principais do topo do site, bem como o número de WhatsApp e e-mail que recebem os contatos. Assim que digitar, a página é atualizada instantaneamente!
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Número WhatsApp (somente números, com DDD):</span>
                      </label>
                      <input
                        type="text"
                        value={content.whatsappNumber}
                        onChange={(e) => { updateContent({ whatsappNumber: e.target.value }); triggerSaveNotice(); }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:border-amber-500"
                        placeholder="Ex: 5511999999999"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-amber-400" />
                        <span>E-mail Oficial de Contato:</span>
                      </label>
                      <input
                        type="text"
                        value={content.contactEmail}
                        onChange={(e) => { updateContent({ contactEmail: e.target.value }); triggerSaveNotice(); }}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Badge de Destaque Superior:
                    </label>
                    <input
                      type="text"
                      value={content.heroBadge}
                      onChange={(e) => { updateContent({ heroBadge: e.target.value }); triggerSaveNotice(); }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-amber-300 font-bold focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Título Principal (Manchete Hero):
                    </label>
                    <textarea
                      rows={2}
                      value={content.heroTitle}
                      onChange={(e) => { updateContent({ heroTitle: e.target.value }); triggerSaveNotice(); }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm font-display font-bold text-white focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Subtítulo Explicativo:
                    </label>
                    <textarea
                      rows={3}
                      value={content.heroSubtitle}
                      onChange={(e) => { updateContent({ heroSubtitle: e.target.value }); triggerSaveNotice(); }}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      Números e Indicadores de Sucesso (Estatísticas no Topo):
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {content.heroStats.map((stat, idx) => (
                        <div key={idx} className="p-3 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase">Valor do Indicador:</label>
                            <input
                              type="text"
                              value={stat.value}
                              onChange={(e) => {
                                const newStats = [...content.heroStats];
                                newStats[idx].value = e.target.value;
                                updateContent({ heroStats: newStats });
                                triggerSaveNotice();
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-display font-extrabold text-amber-400"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase">Legenda:</label>
                            <input
                              type="text"
                              value={stat.label}
                              onChange={(e) => {
                                const newStats = [...content.heroStats];
                                newStats[idx].label = e.target.value;
                                updateContent({ heroStats: newStats });
                                triggerSaveNotice();
                              }}
                              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB ASSETS: MARKETPLACE DE ATIVOS */}
              {activeEditorTab === 'assets' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-slate-900 border border-amber-500/30">
                    <div>
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                        <Building className="w-5 h-5 text-amber-400" />
                        <span>Gerenciamento de Ativos Captados (Marketplace)</span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                        Cadastre os novos ativos que você captou, edite preços, códigos sigilosos, fotos, faturamento e descrições dos ativos já listados no site.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <label className="cursor-pointer px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 font-display font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow">
                        <FolderOpen className="w-4 h-4 text-emerald-400" />
                        <span>Restaurar Backup</span>
                        <input
                          type="file"
                          accept=".json,application/json"
                          className="hidden"
                          onChange={handleRestoreBackupFile}
                        />
                      </label>
                      <button
                        onClick={exportContentJson}
                        className="px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-display font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow"
                      >
                        <Download className="w-4 h-4 text-amber-400" />
                        <span>Baixar Backup</span>
                      </button>
                      <button
                        onClick={handleAddAsset}
                        className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-[#0b111e] font-display font-extrabold text-xs shadow-xl shadow-amber-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2 shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        <span>+ Cadastrar Novo Ativo</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {(content.customAssets || []).map((asset, idx) => (
                      <div
                        key={asset.id}
                        className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/40 transition-all space-y-5 shadow-lg"
                      >
                        {/* Asset Header Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-display font-bold text-xs flex items-center justify-center shrink-0">
                              #{idx + 1}
                            </span>
                            <div>
                              <h5 className="font-display font-bold text-sm text-white">
                                {asset.title || 'Ativo Sem Título'}
                              </h5>
                              <span className="text-[11px] text-slate-400 font-mono">
                                Código: {asset.code} • {asset.categoryLabel}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteAsset(idx)}
                            className="px-3.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white text-xs font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Excluir Ativo</span>
                          </button>
                        </div>

                        {/* Image Preview & Upload */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                          <div className="md:col-span-4 space-y-4">
                            <div className="space-y-1.5">
                              <label className="text-[11px] uppercase font-bold text-amber-400 flex items-center justify-between">
                                <span>Galeria de Fotos & Vídeos ({asset.images?.length || 1})</span>
                              </label>
                              <div className="relative h-44 rounded-2xl overflow-hidden bg-black/80 border border-slate-800 group">
                                <MediaThumbnail
                                  url={(asset.images && asset.images[0]) || asset.image}
                                  alt={asset.title}
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 gap-2">
                                  <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-amber-500 text-[#0b111e] font-display font-bold text-xs shadow-lg flex items-center gap-1.5 hover:scale-105 transition-transform">
                                    <Upload className="w-3.5 h-3.5" />
                                    <span>+ Enviar Nova Capa (Foto ou Vídeo)</span>
                                    <input
                                      type="file"
                                      accept="image/*,video/*"
                                      className="hidden"
                                      onChange={(e) => handleImageFileChange(e, (base64) => handleAddPhotoToAsset(idx, base64, true))}
                                    />
                                  </label>
                                </div>
                              </div>
                            </div>

                            {/* Thumbnails of existing media items */}
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] text-slate-400 block font-semibold">Mídias no Carrossel:</span>
                                <label className="cursor-pointer text-[10px] text-amber-400 font-bold hover:underline flex items-center gap-1">
                                  <span>+ Adicionar à Galeria</span>
                                  <input
                                    type="file"
                                    accept="image/*,video/*"
                                    className="hidden"
                                    onChange={(e) => handleImageFileChange(e, (base64) => handleAddPhotoToAsset(idx, base64, false))}
                                  />
                                </label>
                              </div>
                              <div className="grid grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                                {(asset.images && asset.images.length > 0 ? asset.images : [asset.image]).map((mediaUrl, pIdx) => (
                                  <div key={pIdx} className="relative group/thumb rounded-lg overflow-hidden h-16 bg-slate-900 border border-slate-800">
                                    <MediaThumbnail url={mediaUrl} alt={`Mídia ${pIdx + 1}`} className="w-full h-full object-cover" />
                                    <button
                                      type="button"
                                      onClick={() => handleRemovePhotoFromAsset(idx, pIdx)}
                                      className="absolute top-1 right-1 z-20 w-5 h-5 rounded bg-red-600 hover:bg-red-500 text-white flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity text-[10px] shadow"
                                      title="Excluir esta mídia"
                                    >
                                      ✕
                                    </button>
                                    {pIdx !== 0 && (
                                      <button
                                        type="button"
                                        onClick={() => handleSetCoverPhoto(idx, pIdx)}
                                        className="absolute top-1 left-1 z-20 px-1 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-extrabold text-[8px] opacity-0 group-hover/thumb:opacity-100 transition-opacity shadow"
                                        title="Definir como Capa Principal"
                                      >
                                        🌟 Capa
                                      </button>
                                    )}
                                    {pIdx === 0 && (
                                      <span className="absolute bottom-0 inset-x-0 z-10 bg-amber-500 text-[#0b111e] text-[8px] font-extrabold text-center uppercase">
                                        Capa
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Add by web link */}
                            <div className="space-y-1">
                              <label className="text-[10px] uppercase font-bold text-slate-400">
                                Ou Adicionar por Link (YouTube / Imagem / MP4):
                              </label>
                              <div className="flex gap-1.5">
                                <input
                                  type="text"
                                  placeholder="Cole URL YouTube, MP4 ou Foto..."
                                  id={`new-url-${idx}`}
                                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-300 font-mono focus:border-amber-500"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const inp = document.getElementById(`new-url-${idx}`) as HTMLInputElement;
                                    if (inp && inp.value.trim()) {
                                      handleAddPhotoToAsset(idx, inp.value.trim(), true);
                                      inp.value = '';
                                    }
                                  }}
                                  className="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-bold text-xs transition-colors shrink-0"
                                  title="Adiciona e define como Capa"
                                >
                                  + Capa
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const inp = document.getElementById(`new-url-${idx}`) as HTMLInputElement;
                                    if (inp && inp.value.trim()) {
                                      handleAddPhotoToAsset(idx, inp.value.trim(), false);
                                      inp.value = '';
                                    }
                                  }}
                                  className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors shrink-0"
                                  title="Adiciona ao final do carrossel"
                                >
                                  + Galeria
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Form Fields */}
                          <div className="md:col-span-8 space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Título do Ativo:
                                </label>
                                <input
                                  type="text"
                                  value={asset.title}
                                  onChange={(e) => handleUpdateAsset(idx, { title: e.target.value })}
                                  placeholder="Ex: Indústria Metalúrgica Tier 1"
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-bold focus:border-amber-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Código Sigiloso (Ex: COD-SP-9402):
                                </label>
                                <input
                                  type="text"
                                  value={asset.code}
                                  onChange={(e) => handleUpdateAsset(idx, { code: e.target.value })}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-amber-400 font-mono font-bold focus:border-amber-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Categoria do Ativo:
                                </label>
                                {(() => {
                                  const staticIds = new Set(ASSET_CATEGORY_OPTIONS.map(c => c.id));
                                  const allCategories = [...ASSET_CATEGORY_OPTIONS];

                                  // Adiciona categorias personalizadas únicas encontradas nos ativos
                                  (content.customAssets || []).forEach(otherAsset => {
                                    if (otherAsset.category && !staticIds.has(otherAsset.category)) {
                                      staticIds.add(otherAsset.category);
                                      allCategories.push({
                                        id: otherAsset.category,
                                        label: otherAsset.categoryLabel || otherAsset.category
                                      });
                                    }
                                  });

                                  const isCustomCategory = !ASSET_CATEGORY_OPTIONS.some(cat => cat.id === asset.category);
                                  return (
                                    <>
                                      <select
                                        value={asset.category}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          if (val === "custom-new") {
                                            handleUpdateAsset(idx, { category: 'custom-nova', categoryLabel: 'Nova Categoria' });
                                          } else {
                                            const found = allCategories.find(c => c.id === val);
                                            handleUpdateAsset(idx, { category: val, categoryLabel: found ? found.label : val });
                                          }
                                        }}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:border-amber-500"
                                      >
                                        {allCategories.map((cat) => (
                                          <option key={cat.id} value={cat.id}>
                                            {cat.label}
                                          </option>
                                        ))}
                                        <option value="custom-new">+ Outra Categoria (Personalizar)...</option>
                                      </select>
                                      {isCustomCategory && (
                                        <div className="mt-1.5 space-y-1 bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/80">
                                          <label className="text-[10px] font-medium text-amber-400 block">
                                            Nome da Categoria Personalizada:
                                          </label>
                                          <input
                                            type="text"
                                            value={asset.categoryLabel || ''}
                                            onChange={(e) => {
                                              const label = e.target.value;
                                              const slug = label
                                                .toLowerCase()
                                                .normalize('NFD')
                                                .replace(/[\u0300-\u036f]/g, '')
                                                .replace(/[^a-z0-9]+/g, '-')
                                                .replace(/(^-|-$)/g, '');
                                              const id = slug ? `custom-${slug}` : 'custom-nova';
                                              handleUpdateAsset(idx, { category: id, categoryLabel: label });
                                            }}
                                            placeholder="Ex: Crédito Rural ou Compra de Ativos"
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-500"
                                          />
                                        </div>
                                      )}
                                    </>
                                  );
                                })()}
                              </div>

                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Status de Disponibilidade:
                                </label>
                                <select
                                  value={asset.status}
                                  onChange={(e) => handleUpdateAsset(idx, { status: e.target.value as any })}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:border-amber-500"
                                >
                                  <option value="Disponível">Disponível</option>
                                  <option value="Em Negociação Privada">Em Negociação Privada</option>
                                  <option value="Exclusividade">Exclusividade</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Setor / Atividade:
                                </label>
                                <input
                                  type="text"
                                  value={asset.sector}
                                  onChange={(e) => handleUpdateAsset(idx, { sector: e.target.value })}
                                  placeholder="Ex: Metalurgia / Automotivo"
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 focus:border-amber-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-300">
                                  Estado (UF):
                                </label>
                                <select
                                  value={asset.stateCode}
                                  onChange={(e) => {
                                    const st = BRAZIL_STATES.find(s => s.code === e.target.value);
                                    handleUpdateAsset(idx, {
                                      stateCode: e.target.value,
                                      state: st ? st.name : e.target.value
                                    });
                                  }}
                                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 focus:border-amber-500"
                                >
                                  {BRAZIL_STATES.map((st) => (
                                    <option key={st.code} value={st.code}>
                                      {st.name} ({st.code})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            {/* Financials Row */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                              <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-amber-400">Valor / Preço Pretendido:</label>
                                <input
                                  type="text"
                                  value={asset.price}
                                  onChange={(e) => {
                                    // Try parse number for sorting
                                    const numStr = e.target.value.replace(/[^0-9]/g, '');
                                    const num = numStr ? parseInt(numStr, 10) * 1000000 : asset.priceNumeric;
                                    handleUpdateAsset(idx, { price: e.target.value, priceNumeric: num });
                                  }}
                                  placeholder="Ex: R$ 45,0 MM ou Consulte"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold text-white focus:border-amber-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-400">Faturamento Anual:</label>
                                <input
                                  type="text"
                                  value={asset.revenue || ''}
                                  onChange={(e) => handleUpdateAsset(idx, { revenue: e.target.value })}
                                  placeholder="Ex: R$ 48,5 MM/ano"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:border-amber-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase text-slate-400">EBITDA / Lucratividade:</label>
                                <input
                                  type="text"
                                  value={asset.ebitda || ''}
                                  onChange={(e) => handleUpdateAsset(idx, { ebitda: e.target.value })}
                                  placeholder="Ex: R$ 8,2 MM/ano"
                                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:border-amber-500"
                                />
                              </div>
                            </div>

                            {/* Credit/Financing Row */}
                            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                                  <span>⚙️ Parâmetros de Crédito / Financiamento / Agro</span>
                                </h4>
                                <span className="text-[10px] text-slate-500">(Opcional para operações de dívida/crédito)</span>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[10px] font-medium text-slate-300">Teto Mínimo:</label>
                                  <input
                                    type="text"
                                    value={asset.minFunding || ''}
                                    onChange={(e) => handleUpdateAsset(idx, { minFunding: e.target.value })}
                                    placeholder="Ex: R$ 5,0 MM"
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-amber-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-medium text-slate-300">Teto Máximo:</label>
                                  <input
                                    type="text"
                                    value={asset.maxFunding || ''}
                                    onChange={(e) => handleUpdateAsset(idx, { maxFunding: e.target.value })}
                                    placeholder="Ex: R$ 50,0 MM"
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-amber-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-medium text-slate-300">Prazo Total:</label>
                                  <input
                                    type="text"
                                    value={asset.term || ''}
                                    onChange={(e) => handleUpdateAsset(idx, { term: e.target.value })}
                                    placeholder="Ex: 60 meses"
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-amber-500"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] font-medium text-slate-300">Taxa Aproximada:</label>
                                  <input
                                    type="text"
                                    value={asset.rate || ''}
                                    onChange={(e) => handleUpdateAsset(idx, { rate: e.target.value })}
                                    placeholder="Ex: CDI + 2.5% a.a."
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:border-amber-500"
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-300">
                                Resumo Curto (Exibido no Card do Marketplace):
                              </label>
                              <textarea
                                rows={2}
                                value={asset.summary}
                                onChange={(e) => handleUpdateAsset(idx, { summary: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 leading-relaxed focus:border-amber-500"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-300">
                                Descrição Completa (Exibida ao Clicar no Ativo para Detalhes):
                              </label>
                              <textarea
                                rows={3}
                                value={asset.fullDescription}
                                onChange={(e) => handleUpdateAsset(idx, { fullDescription: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-300 leading-relaxed focus:border-amber-500"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-amber-300">
                                💡 Diferenciais do Ativo / Highlights (Digite cada item em uma linha separada):
                              </label>
                              <textarea
                                rows={3}
                                value={(asset.highlights || []).join('\n')}
                                onChange={(e) => {
                                  const lines = e.target.value.split('\n');
                                  handleUpdateAsset(idx, { highlights: lines });
                                }}
                                placeholder="Contratos plurianuais homologados&#10;Parque fabril próprio de 14.000m²&#10;Margem EBITDA de 17%"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-mono text-emerald-300 leading-relaxed focus:border-amber-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: TEAM MEMBERS */}
              {activeEditorTab === 'team' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400 max-w-xl">
                      Edite os nomes, cargos, fotos e currículos da equipe. Você pode clicar no botão de upload para escolher qualquer foto de seu computador!
                    </p>
                    <button
                      onClick={handleAddTeamMember}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-lg"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Adicionar Sócio / Membro</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {content.teamMembers.map((member, idx) => (
                      <div key={member.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 relative">
                        <button
                          onClick={() => handleDeleteTeamMember(idx)}
                          className="absolute top-4 right-4 p-2 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-colors"
                          title="Excluir membro"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-4">
                          <img
                            src={member.photo || null}
                            alt={member.name}
                            className="w-16 h-16 rounded-2xl object-cover border border-amber-500/40 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Foto do Sócio (Upload ou Link):</label>
                            <div className="flex flex-col sm:flex-row gap-2 mt-1">
                              <label className="cursor-pointer px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-700 shrink-0">
                                <Upload className="w-3.5 h-3.5 text-amber-400" />
                                <span>Enviar Foto (JPG/PNG)</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => handleImageFileChange(e, (base64) => handleUpdateTeamMember(idx, { photo: base64 }))}
                                />
                              </label>
                              <input
                                type="text"
                                placeholder="Ou cole a URL da imagem..."
                                value={member.photo}
                                onChange={(e) => handleUpdateTeamMember(idx, { photo: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1 text-[11px] text-slate-400 truncate"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Nome do Sócio:</label>
                            <input
                              type="text"
                              value={member.name}
                              onChange={(e) => handleUpdateTeamMember(idx, { name: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-white mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Área de Atuação:</label>
                            <input
                              type="text"
                              value={member.area}
                              onChange={(e) => handleUpdateTeamMember(idx, { area: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-300 mt-1"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Cargo Executivo:</label>
                          <input
                            type="text"
                            value={member.role}
                            onChange={(e) => handleUpdateTeamMember(idx, { role: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Resumo Curto na Lista:</label>
                          <textarea
                            rows={2}
                            value={member.shortBio}
                            onChange={(e) => handleUpdateTeamMember(idx, { shortBio: e.target.value })}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1"
                          />
                        </div>

                        <div className="border-t border-slate-800/80 pt-3.5 space-y-3.5">
                          <span className="text-[10px] text-amber-500 uppercase font-extrabold tracking-wider block">Currículo Detalhado &amp; Contatos</span>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[10px] text-slate-400 uppercase font-bold">Anos de Experiência:</label>
                              <input
                                type="text"
                                placeholder="+15 Anos"
                                value={member.experienceYears || ''}
                                onChange={(e) => handleUpdateTeamMember(idx, { experienceYears: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-slate-400 uppercase font-bold">E-mail Profissional:</label>
                              <input
                                type="email"
                                placeholder="nome@vendaseuativo.com"
                                value={member.email || ''}
                                onChange={(e) => handleUpdateTeamMember(idx, { email: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">LinkedIn URL:</label>
                            <input
                              type="text"
                              placeholder="https://linkedin.com/in/perfil"
                              value={member.linkedin || ''}
                              onChange={(e) => handleUpdateTeamMember(idx, { linkedin: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold flex justify-between items-center">
                              <span>Formação &amp; Credenciais (Um item por linha):</span>
                              <span className="text-[9px] text-amber-500/80 normal-case font-normal">Escreva cada curso ou certificação em uma nova linha</span>
                            </label>
                            <textarea
                              rows={6}
                              value={(member.credentials || []).join('\n')}
                              onChange={(e) => {
                                const list = e.target.value.split('\n');
                                handleUpdateTeamMember(idx, { credentials: list });
                              }}
                              placeholder="MBA em Finanças Corporativas (FGV)&#10;Certificação CGA/CFA Nível II&#10;Bacharel em Economia (USP)&#10;Especialização em Valuation"
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1 font-sans focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold flex justify-between items-center">
                              <span>Trajetória Completa (Parágrafos separados por duas quebras de linha):</span>
                              <span className="text-[9px] text-amber-500/80 normal-case font-normal">Aperte Enter 2 vezes para iniciar novo parágrafo</span>
                            </label>
                            <textarea
                              rows={8}
                              value={(member.fullBio || []).join('\n\n')}
                              onChange={(e) => {
                                const paragraphs = e.target.value.split('\n\n');
                                handleUpdateTeamMember(idx, { fullBio: paragraphs });
                              }}
                              placeholder="Parágrafo 1: Detalhes sobre a liderança e conquistas...&#10;&#10;Parágrafo 2: Histórico corporativo anterior e parcerias..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 mt-1 leading-relaxed focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: NEWS ITEMS */}
              {activeEditorTab === 'news' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400 max-w-xl">
                      Adicione, edite ou remova notícias de transações de mercado exibidas no bloco de Radar M&amp;A.
                    </p>
                    <button
                      onClick={handleAddNews}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-lg"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Adicionar Notícia</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {content.newsItems.map((news, idx) => (
                      <div key={news.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 relative">
                        <button
                          onClick={() => handleDeleteNews(idx)}
                          className="absolute top-4 right-4 p-2 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-colors"
                          title="Excluir notícia"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-10">
                          <div className="sm:col-span-2">
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Título da Notícia:</label>
                            <input
                              type="text"
                              value={news.title}
                              onChange={(e) => handleUpdateNews(idx, { title: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-white mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Valor / Múltiplo:</label>
                            <input
                              type="text"
                              value={news.value}
                              onChange={(e) => handleUpdateNews(idx, { value: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-extrabold text-amber-400 mt-1"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Subtítulo:</label>
                            <input
                              type="text"
                              value={news.subtitle}
                              onChange={(e) => handleUpdateNews(idx, { subtitle: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Setor (ex: Varejo & Moda):</label>
                            <input
                              type="text"
                              value={news.sector}
                              onChange={(e) => handleUpdateNews(idx, { sector: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Lição / Insight M&amp;A para o Negócio:</label>
                          <input
                            type="text"
                            value={news.insight}
                            onChange={(e) => handleUpdateNews(idx, { insight: e.target.value })}
                            className="w-full bg-[#070b13] border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-amber-300 italic mt-1"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: VIDEO PITCHES */}
              {activeEditorTab === 'videos' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400 max-w-xl">
                      Gerencie as apresentações em vídeo do bloco "Conheça Nossas Operações em Vídeo". Insira links do Google Drive, YouTube ou MP4 e atualize títulos e descrições.
                    </p>
                    <button
                      onClick={handleAddVideoPitch}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-lg"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Adicionar Vídeo</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(content.videoPitches || []).map((video, idx) => (
                      <div key={video.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 relative">
                        <button
                          onClick={() => handleDeleteVideoPitch(idx)}
                          className="absolute top-4 right-4 p-2 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-colors"
                          title="Excluir vídeo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pr-10">
                          <div className="sm:col-span-2">
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Título do Vídeo:</label>
                            <input
                              type="text"
                              value={video.title}
                              onChange={(e) => handleUpdateVideoPitch(idx, { title: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-bold text-white mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Categoria / Tipo:</label>
                            <input
                              type="text"
                              value={video.category}
                              onChange={(e) => handleUpdateVideoPitch(idx, { category: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white mt-1"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Duração (ex: 02:15):</label>
                            <input
                              type="text"
                              value={video.duration}
                              onChange={(e) => handleUpdateVideoPitch(idx, { duration: e.target.value })}
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white mt-1"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-slate-400 uppercase font-bold">Descrição da Apresentação:</label>
                          <textarea
                            value={video.description}
                            onChange={(e) => handleUpdateVideoPitch(idx, { description: e.target.value })}
                            rows={2}
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">Link do Vídeo (Google Drive, YouTube ou MP4):</label>
                            <input
                              type="text"
                              value={video.mp4Url}
                              onChange={(e) => handleUpdateVideoPitch(idx, { mp4Url: e.target.value })}
                              placeholder="https://drive.google.com/file/d/..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1 font-mono"
                            />
                            <p className="text-[9px] text-slate-500 mt-1">
                              Suporta links compartilhados do Google Drive, links padrão ou shorts do YouTube, ou arquivos MP4 hospedados.
                            </p>
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 uppercase font-bold">URL da Imagem de Capa (Poster):</label>
                            <input
                              type="text"
                              value={video.posterImage}
                              onChange={(e) => handleUpdateVideoPitch(idx, { posterImage: e.target.value })}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 mt-1 font-mono"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    {(content.videoPitches || []).length === 0 && (
                      <div className="p-8 rounded-3xl border border-dashed border-slate-800 text-center">
                        <p className="text-sm text-slate-400">Nenhum vídeo cadastrado. Clique em "Adicionar Vídeo" acima.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: BACKUP & EXPORT */}
              {activeEditorTab === 'backup' && (
                <div className="space-y-6 max-w-2xl">
                  <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
                    <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                      <Save className="w-4 h-4 text-emerald-400" />
                      <span>Salvo Automaticamente em Seu Navegador</span>
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Todas as alterações de textos e fotos feitas por você aqui são preservadas na memória de seu navegador de forma automática. Se desejar salvar um arquivo de segurança no seu computador (para mandar para outro sócio ou publicar depois), utilize os botões abaixo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button
                      onClick={exportContentJson}
                      className="p-5 rounded-3xl bg-slate-900 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-500 flex flex-col items-center justify-center text-center gap-2 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                        <Download className="w-6 h-6" />
                      </div>
                      <span className="font-display font-bold text-sm text-white">Baixar Arquivo JSON</span>
                      <span className="text-[11px] text-slate-400">Salva no seu computador</span>
                    </button>

                    <label className="cursor-pointer p-5 rounded-3xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/30 hover:border-emerald-500 flex flex-col items-center justify-center text-center gap-2 transition-all group">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                        <FolderOpen className="w-6 h-6" />
                      </div>
                      <span className="font-display font-bold text-sm text-emerald-300">Restaurar Backup JSON</span>
                      <span className="text-[11px] text-slate-400">Recarrega edições salvas</span>
                      <input
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={handleRestoreBackupFile}
                      />
                    </label>

                    <button
                      onClick={resetToDefault}
                      className="p-5 rounded-3xl bg-slate-900 hover:bg-red-950/20 border border-slate-800 hover:border-red-500/40 flex flex-col items-center justify-center text-center gap-2 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                        <RefreshCw className="w-6 h-6" />
                      </div>
                      <span className="font-display font-bold text-sm text-red-300">Restaurar Padrão de Fábrica</span>
                      <span className="text-[11px] text-slate-400">Desfaz todas as edições e volta ao original</span>
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="p-4 sm:p-5 bg-slate-900/90 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>As alterações refletem na página em tempo real.</span>
              </span>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 font-display font-bold text-xs transition-colors flex items-center gap-1.5 shadow" title="Carregar arquivo de backup salvo anteriormente">
                  <FolderOpen className="w-4 h-4 text-emerald-400" />
                  <span>Restaurar Backup</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={handleRestoreBackupFile}
                  />
                </label>
                <button
                  onClick={exportContentJson}
                  title="Salvar arquivo de backup no seu computador"
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-display font-bold text-xs transition-colors flex items-center gap-1.5 shadow"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Baixar Backup JSON</span>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                >
                  Concluir &amp; Fechar Painel
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
