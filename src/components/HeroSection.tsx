import React, { useState } from 'react';
import { Search, Shield, TrendingUp, Building2, ArrowRight, Lock, Edit3 } from 'lucide-react';
import { BRAZIL_STATES, CATEGORIES_LIST, MOCK_ASSETS } from '../data/mockAssets';
import { AssetCategory } from '../types';
import { useVisualEditor } from '../context/VisualEditorContext';

interface HeroSectionProps {
  onSearchFilter: (query: string, category: AssetCategory, state: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearchFilter }) => {
  const { content, isEditorActive, openEditorForSection } = useVisualEditor();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AssetCategory>('all');
  const [selectedState, setSelectedState] = useState('');

  const assetsList = React.useMemo(() => {
    return (content?.customAssets && content.customAssets.length > 0) ? content.customAssets : MOCK_ASSETS;
  }, [content?.customAssets]);

  const dynamicCategories = React.useMemo(() => {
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

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchFilter(searchQuery, selectedCategory, selectedState);
    const element = document.getElementById('oportunidades');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden">
      {/* Background with luxury gradient & grid pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,160,89,0.15),rgba(255,255,255,0))]" />
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0b111e] to-transparent" />
      </div>

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Interactive Visual Edit Indicator */}
        {isEditorActive && (
          <div className="mb-6 flex justify-center animate-bounce">
            <button
              onClick={() => openEditorForSection('hero')}
              className="px-4 py-2 rounded-xl bg-amber-500 text-[#0b111e] font-display font-bold text-xs shadow-xl flex items-center gap-2 hover:bg-amber-400 transition-colors border border-amber-300"
            >
              <Edit3 className="w-4 h-4" />
              <span>Clique aqui para Editar Textos, Telefone e Contatos deste Bloco</span>
            </button>
          </div>
        )}

        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          {/* Badge */}
          <div 
            onClick={() => isEditorActive && openEditorForSection('hero')}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium shadow-sm ${
              isEditorActive ? 'cursor-pointer ring-2 ring-amber-500/50 hover:bg-slate-800' : ''
            }`}
          >
            <Shield className="w-4 h-4 text-amber-400" />
            <span>{content.heroBadge}</span>
          </div>

          {/* Main Title */}
          <h1 
            onClick={() => isEditorActive && openEditorForSection('hero')}
            className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.15] ${
              isEditorActive ? 'cursor-pointer hover:text-amber-200 p-2 rounded-xl border border-dashed border-amber-500/40' : ''
            }`}
          >
            {content.heroTitle}
          </h1>

          {/* Subtitle */}
          <p 
            onClick={() => isEditorActive && openEditorForSection('hero')}
            className={`text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed ${
              isEditorActive ? 'cursor-pointer hover:text-white p-2 rounded-xl border border-dashed border-amber-500/40' : ''
            }`}
          >
            {content.heroSubtitle}
          </p>

          {/* Hero CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#anunciar"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-bold text-sm tracking-wider uppercase text-[#0b111e] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] transition-all"
            >
              <span>{content.heroCtaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#oportunidades"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-display font-semibold text-sm tracking-wider uppercase text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 hover:border-amber-500/40 transition-all"
            >
              <span>{content.heroCtaSecondary}</span>
            </a>
          </div>

          {/* Customizable Key Stats Grid */}
          <div 
            onClick={() => isEditorActive && openEditorForSection('hero')}
            className={`grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 max-w-3xl mx-auto ${
              isEditorActive ? 'cursor-pointer p-2 rounded-2xl border border-dashed border-amber-500/40' : ''
            }`}
          >
            {content.heroStats.map((stat, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-amber-400">{stat.value}</div>
                <div className="text-xs text-slate-400 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>

        {/* Interactive Search Bar Panel */}
        <div className="mt-12 lg:mt-16 max-w-4xl mx-auto">
          <form 
            onSubmit={handleSearchSubmit}
            className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5" /> Encontrar Oportunidades Disponíveis
              </span>
              <span className="text-xs text-slate-400 hidden sm:flex items-center gap-1">
                <Lock className="w-3 h-3 text-slate-500" /> Acesso ao Data Room sob NDA
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Keyword input */}
              <div className="sm:col-span-5 relative">
                <input
                  type="text"
                  placeholder="Setor, palavra-chave ou código..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0b111e] border border-slate-700/80 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
                />
              </div>

              {/* Category select */}
              <div className="sm:col-span-4 relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as AssetCategory)}
                  className="w-full bg-[#0b111e] border border-slate-700/80 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors appearance-none"
                >
                  {dynamicCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* State select */}
              <div className="sm:col-span-3 relative">
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full bg-[#0b111e] border border-slate-700/80 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors appearance-none"
                >
                  <option value="">Todo Brasil</option>
                  {BRAZIL_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name} ({st.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800/60 text-xs text-slate-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <strong>+R$ 1 BI</strong> em ativos
                </span>
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  Rede de investidores qualificados
                </span>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-2 bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Filtrar Ativos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};
