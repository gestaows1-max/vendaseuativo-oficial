import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Building, Lock, ArrowUpRight, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES_LIST, MOCK_ASSETS, BRAZIL_STATES } from '../data/mockAssets';
import { AssetOpportunity, AssetCategory } from '../types';
import { useVisualEditor } from '../context/VisualEditorContext';
import { CarouselMediaItem, isVideoMedia } from './CarouselMediaItem';

interface AssetCardProps {
  asset: AssetOpportunity;
  onSelectAsset: (asset: AssetOpportunity) => void;
  isEditorActive?: boolean;
  onEditAsset?: (e: React.MouseEvent) => void;
}

const AssetCard: React.FC<AssetCardProps> = ({ asset, onSelectAsset, isEditorActive, onEditAsset }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  React.useEffect(() => {
    setCurrentImgIndex(0);
  }, [asset.image, asset.images]);

  const imagesList = useMemo(() => {
    if (asset.images && asset.images.length > 0) {
      return asset.images;
    }
    return [asset.image];
  }, [asset.images, asset.image]);

  const totalImages = imagesList.length;
  const currentMediaUrl = imagesList[currentImgIndex] || asset.image;
  const isCurrentVideo = isVideoMedia(currentMediaUrl);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={() => onSelectAsset(asset)}
      className="group bg-[#0b111e] border border-slate-800 hover:border-amber-500/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
    >
      {/* Image / Video / Header Carousel */}
      <div className="relative h-60 sm:h-64 overflow-hidden bg-slate-950 group/carousel flex items-center justify-center">
        <CarouselMediaItem
          url={currentMediaUrl}
          alt={`${asset.title} - Mídia ${currentImgIndex + 1}`}
          inModal={false}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b111e] via-transparent to-transparent pointer-events-none" />
        
        {/* Carousel Navigation Arrows & Counter if multiple media items */}
        {totalImages > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#0b111e]/80 hover:bg-amber-500 hover:text-[#0b111e] text-white flex items-center justify-center opacity-90 sm:opacity-0 group-hover/carousel:opacity-100 transition-all shadow-lg border border-slate-700 hover:border-amber-400 hover:scale-110"
              title="Mídia anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#0b111e]/80 hover:bg-amber-500 hover:text-[#0b111e] text-white flex items-center justify-center opacity-90 sm:opacity-0 group-hover/carousel:opacity-100 transition-all shadow-lg border border-slate-700 hover:border-amber-400 hover:scale-110"
              title="Próxima mídia"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Media Counter Badge */}
            <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded-md bg-[#0b111e]/80 backdrop-blur-md border border-slate-700 text-[10px] font-bold text-amber-300 font-mono flex items-center gap-1 shadow">
              <span>{isCurrentVideo ? '🎬 Vídeo' : '📷 Foto'} {currentImgIndex + 1}/{totalImages}</span>
            </div>

            {/* Pagination Dots at bottom center */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1">
              {imagesList.map((_, idx) => (
                <span
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImgIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === currentImgIndex ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/40 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Category & Status badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-[#0b111e]/90 backdrop-blur-md border border-slate-700 text-[11px] font-semibold text-slate-200">
            {asset.categoryLabel}
          </span>
          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
            asset.status === 'Disponível' 
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
            {asset.status}
          </span>
        </div>

        {asset.confidential && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] font-medium text-amber-300 bg-[#0b111e]/90 px-2 py-0.5 rounded border border-amber-500/30 pointer-events-none">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Confidencial ({asset.code})</span>
          </div>
        )}

        {isEditorActive && onEditAsset && (
          <button
            onClick={onEditAsset}
            className={`absolute z-30 px-2.5 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-extrabold text-[10px] shadow-lg flex items-center gap-1 transition-transform hover:scale-105 ${
              totalImages > 1 ? 'top-12 right-3' : 'bottom-3 right-3'
            }`}
            title="Clique para editar ou remover este ativo captado"
          >
            <Edit3 className="w-3 h-3" />
            <span>Editar Ativo</span>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-amber-300 transition-colors line-clamp-2 mb-2">
            {asset.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 mb-4 pb-4 border-b border-slate-800">
            <span className="flex items-center gap-1">
              <Building className="w-3.5 h-3.5 text-amber-500" /> {asset.sector}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-500" /> {asset.state}
            </span>
          </div>

          {/* Financial Metrics Box */}
          {(() => {
            const isCreditAsset = 
              asset.category === 'credito' || 
              !!asset.minFunding || 
              !!asset.maxFunding || 
              !!asset.rate || 
              !!asset.term ||
              (asset.categoryLabel && (
                asset.categoryLabel.toLowerCase().includes('crédito') ||
                asset.categoryLabel.toLowerCase().includes('credito') ||
                asset.categoryLabel.toLowerCase().includes('financiamento')
              ));

            if (isCreditAsset) {
              return (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80 text-center mb-4">
                  <div className="p-1">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">Teto Mín.</span>
                    <span className="block font-display font-semibold text-[11px] text-slate-200 mt-0.5 truncate" title={asset.minFunding}>
                      {asset.minFunding || 'Sob consulta'}
                    </span>
                  </div>
                  <div className="border-l border-slate-800/80 p-1">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">Teto Máx.</span>
                    <span className="block font-display font-semibold text-[11px] text-slate-200 mt-0.5 truncate" title={asset.maxFunding}>
                      {asset.maxFunding || 'Sob consulta'}
                    </span>
                  </div>
                  <div className="border-t sm:border-t-0 sm:border-l border-slate-800/80 pt-2 sm:pt-1 p-1">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400">Prazo</span>
                    <span className="block font-display font-semibold text-[11px] text-slate-200 mt-0.5 truncate" title={asset.term}>
                      {asset.term || 'Sob consulta'}
                    </span>
                  </div>
                  <div className="border-t sm:border-t-0 border-l border-slate-800/80 pt-2 sm:pt-1 p-1">
                    <span className="block text-[9px] uppercase tracking-wider text-amber-400 font-bold">Taxa Aprox.</span>
                    <span className="block font-display font-bold text-[11px] text-amber-400 mt-0.5 truncate" title={asset.rate}>
                      {asset.rate || 'Sob consulta'}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-3 gap-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800/80 text-center mb-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">Faturamento</span>
                  <span className="block font-display font-semibold text-xs text-slate-200 mt-0.5">
                    {asset.revenue || 'Sob consulta'}
                  </span>
                </div>
                <div className="border-x border-slate-800">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400">EBITDA</span>
                  <span className="block font-display font-semibold text-xs text-slate-200 mt-0.5">
                    {asset.ebitda || 'Sob consulta'}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-amber-400 font-bold">Valor</span>
                  <span className="block font-display font-bold text-xs text-amber-400 mt-0.5">
                    {asset.price}
                  </span>
                </div>
              </div>
            );
          })()}

          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
            {asset.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-amber-400 group-hover:underline flex items-center gap-1">
            Ver Detalhes & {totalImages > 1 ? `Galeria (${totalImages} mídias)` : 'Informações'}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
          <span className="text-[10px] text-slate-500 font-mono">
            {asset.code}
          </span>
        </div>
      </div>
    </div>
  );
};

interface MarketplaceSectionProps {
  externalQuery: string;
  externalCategory: AssetCategory;
  externalState: string;
  onSelectAsset: (asset: AssetOpportunity) => void;
}

export const MarketplaceSection: React.FC<MarketplaceSectionProps> = ({
  externalQuery,
  externalCategory,
  externalState,
  onSelectAsset,
}) => {
  const { content, isEditorActive, setIsEditorActive, setActiveEditorTab } = useVisualEditor();
  const [activeCategory, setActiveCategory] = useState<AssetCategory>(externalCategory || 'all');
  const [searchQuery, setSearchQuery] = useState(externalQuery || '');
  const [selectedState, setSelectedState] = useState(externalState || '');
  const [sortBy, setSortBy] = useState<'default' | 'price-desc' | 'price-asc'>('default');

  // Keep internal state in sync if external props change
  React.useEffect(() => {
    if (externalCategory) setActiveCategory(externalCategory);
  }, [externalCategory]);

  React.useEffect(() => {
    if (externalQuery !== undefined) setSearchQuery(externalQuery);
  }, [externalQuery]);

  React.useEffect(() => {
    if (externalState !== undefined) setSelectedState(externalState);
  }, [externalState]);

  const assetsList = useMemo(() => {
    return (content?.customAssets && content.customAssets.length > 0) ? content.customAssets : MOCK_ASSETS;
  }, [content?.customAssets]);

  const dynamicCategories = useMemo(() => {
    const list = [...CATEGORIES_LIST];
    const staticIds = new Set(list.map(c => c.id));
    
    // Add unique custom categories from assetsList
    assetsList.forEach(asset => {
      if (asset.category && !staticIds.has(asset.category)) {
        staticIds.add(asset.category);
        list.push({
          id: asset.category,
          label: asset.categoryLabel || asset.category,
          icon: 'Briefcase',
          count: 0
        });
      }
    });

    return list.map((cat) => {
      if (cat.id === 'all') {
        return { ...cat, count: assetsList.length };
      }
      const count = assetsList.filter((a) => a.category === cat.id).length;
      return { ...cat, count };
    });
  }, [assetsList]);

  const filteredAssets = useMemo(() => {
    return assetsList.filter((asset) => {
      const matchCategory = activeCategory === 'all' || asset.category === activeCategory;
      const matchState = !selectedState || asset.stateCode === selectedState;
      const matchQuery =
        !searchQuery ||
        asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.summary.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchState && matchQuery;
    }).sort((a, b) => {
      if (sortBy === 'price-desc') return b.priceNumeric - a.priceNumeric;
      if (sortBy === 'price-asc') return a.priceNumeric - b.priceNumeric;
      return 0;
    });
  }, [assetsList, activeCategory, selectedState, searchQuery, sortBy]);

  return (
    <section id="oportunidades" className="py-20 bg-slate-900/40 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editor Active Banner */}
        {isEditorActive && (
          <div className="mb-8 p-4 rounded-2xl bg-amber-500/15 border-2 border-dashed border-amber-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-[#0b111e] shrink-0 font-bold shadow-md">
                <Edit3 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-sm text-white">✏️ Modo Edição do Marketplace Ativo</h4>
                <p className="text-xs text-amber-200 mt-0.5">Você possui <strong>{assetsList.length}</strong> ativo(s) no seu portfólio. Clique no botão ao lado para cadastrar os ativos que você captou ou alterar os existentes!</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsEditorActive(true);
                setActiveEditorTab('assets');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b111e] font-display font-extrabold text-xs shadow-lg hover:scale-105 transition-all flex items-center gap-2 shrink-0 animate-pulse"
            >
              <Edit3 className="w-4 h-4" />
              <span>Cadastrar & Editar Meus Ativos</span>
            </button>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <span>Marketplace de Ativos</span>
              </div>
              {!isEditorActive && (
                <button
                  onClick={() => {
                    setIsEditorActive(true);
                    setActiveEditorTab('assets');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-800 hover:bg-amber-500 hover:text-[#0b111e] border border-slate-700 hover:border-amber-400 text-slate-300 text-xs font-bold transition-all group"
                  title="Clique para gerenciar ou substituir seus ativos captados"
                >
                  <Edit3 className="w-3.5 h-3.5 text-amber-400 group-hover:text-[#0b111e]" />
                  <span>✏️ Editar Ativos Captados</span>
                </button>
              )}
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Oportunidades Disponíveis
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Portfólio confidencial de empresas à venda, oportunidades de aporte societário, precatórios e ativos empresariais de alta liquidez.
            </p>
          </div>

          {/* Quick Filters / Search controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filtrar por setor ou termo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#0b111e] border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 w-full sm:w-60"
              />
            </div>

            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-[#0b111e] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
            >
              <option value="">Estado: Todos</option>
              {BRAZIL_STATES.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.name} ({st.code})
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#0b111e] border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
            >
              <option value="default">Ordenação Padrão</option>
              <option value="price-desc">Maior Valor Pretendido</option>
              <option value="price-asc">Menor Valor Pretendido</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {dynamicCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl font-display text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[#0b111e] shadow-lg shadow-amber-500/20 font-bold'
                    : 'bg-[#0b111e] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#0b111e]/20 text-[#0b111e] font-extrabold' : 'bg-slate-800 text-slate-400'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Filters count */}
        {(searchQuery || selectedState || activeCategory !== 'all') && (
          <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 px-4 py-2.5 rounded-xl mb-6 text-xs">
            <div className="text-slate-300 flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span>Exibindo <strong>{filteredAssets.length}</strong> oportunidade(s) encontradas</span>
            </div>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedState('');
              }}
              className="text-amber-400 hover:underline font-semibold"
            >
              Limpar todos os filtros
            </button>
          </div>
        )}

        {/* Grid of Assets */}
        {filteredAssets.length === 0 ? (
          <div className="bg-[#0b111e] border border-slate-800 rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto my-8">
            <div className="w-16 h-16 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto text-slate-500">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-lg text-white">Nenhum ativo encontrado</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nossa base conta com operações sigilosas ainda não publicadas. Entre em contato ou anuncie seu critério de aquisição.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedState('');
              }}
              className="px-5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-semibold text-xs hover:bg-amber-500/20 transition-colors"
            >
              Ver Todas as Oportunidades
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="marketplaceGrid">
            {filteredAssets.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                onSelectAsset={onSelectAsset}
                isEditorActive={isEditorActive}
                onEditAsset={(e) => {
                  e.stopPropagation();
                  setIsEditorActive(true);
                  setActiveEditorTab('assets');
                }}
              />
            ))}
          </div>
        )}

        {/* Bottom Marketplace CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block p-[1px] rounded-2xl bg-gradient-to-r from-amber-500/50 via-amber-400/20 to-transparent">
            <div className="bg-[#0b111e] px-8 py-6 rounded-2xl max-w-2xl mx-auto space-y-3">
              <h3 className="font-display font-bold text-lg text-white">
                Não encontrou o ativo ou perfil ideal?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Mantemos um pipeline ativo com mais de R$ 1 Bilhão em negociação privada. Cadastre sua demanda no nosso canal de investidores ou anuncie seu ativo.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href="#anunciar"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] font-display font-bold text-xs uppercase tracking-wider shadow-md"
                >
                  Anunciar Meu Ativo
                </a>
                <a
                  href="#investidores"
                  className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-display font-semibold text-xs uppercase tracking-wider"
                >
                  Cadastrar Perfil de Comprador
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
