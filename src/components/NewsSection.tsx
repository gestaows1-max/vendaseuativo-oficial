import React, { useState } from 'react';
import { Newspaper, TrendingUp, ArrowUpRight, CheckCircle2, Search, Filter, Sparkles, Building2, Briefcase, Edit3 } from 'lucide-react';
import { useVisualEditor } from '../context/VisualEditorContext';

interface MaNewsItem {
  id: string;
  title: string;
  subtitle: string;
  sector: string;
  value: string;
  date: string;
  summary: string;
  insight: string;
  source: string;
  featured?: boolean;
}

const MA_NEWS_DATA: MaNewsItem[] = [
  {
    id: 'news-hering',
    title: 'Grupo Soma adquire a Hering por R$ 5,1 Bilhões',
    subtitle: 'Consolidação histórica no varejo de moda brasileiro une duas potências do vestuário nacional.',
    sector: 'Varejo & Moda',
    value: 'R$ 5,1 BI',
    date: 'Transação Concluída',
    summary: 'A aquisição em dinheiro e ações representou um prêmio expressivo sobre o valor de mercado, demonstrando como marcas consolidadas com rede de distribuição robusta e fluxo de caixa previsível atraem avaliações premium.',
    insight: 'Insight WS M&A: Empresas tradicionais que passam por digitalização de canais ganham multiplicadores de Valuation até 40% superiores em negociações estratégicas.',
    source: 'Valor Econômico / Exame',
    featured: true
  },
  {
    id: 'news-arezzo-soma',
    title: 'Fusão Arezzo&Co e Grupo Soma cria gigante de R$ 12 Bilhões',
    subtitle: 'Nascimento da AZZAS 2154, o maior conglomerado de marcas de moda da América Latina com 34 grifes.',
    sector: 'Varejo & Moda',
    value: 'R$ 12 BI',
    date: 'Mega Fusão',
    summary: 'A união de sinergias operacionais, logísticas e canais digitais das duas companhias criou uma gigante do varejo capaz de competir diretamente com players internacionais.',
    insight: 'Insight WS M&A: Operações de fusão (Merger) entre concorrentes complementares geram ganhos expressivos de escala e redução drástica no custo de aquisição de clientes (CAC).',
    source: 'InfoMoney / Bloomberg',
    featured: true
  },
  {
    id: 'news-cacau-show',
    title: 'Cacau Show adquire fábrica e ativos industriais da Chocolates Pan',
    subtitle: 'Expansão de capacidade produtiva via arrematação estratégica de parque fabril em São Paulo.',
    sector: 'Alimentos & Indústria',
    value: 'R$ 71 Milhões',
    date: 'Aquisição de Ativos',
    summary: 'A compra do complexo industrial em leilão permitiu à Cacau Show incorporar maquinário especializado, galpões logísticos e marca tradicional do mercado paulista com agilidade e excelente relação custo-benefício.',
    insight: 'Insight WS M&A: A compra e venda de ativos imobiliários industriais (Distressed ou em reestruturação) oferece liquidez imediata aos vendedores e expansão rápida sem tempo de construção.',
    source: 'Estadão / Exame'
  },
  {
    id: 'news-totvs-rd',
    title: 'TOTVS compra RD Station por R$ 1,86 Bilhão',
    subtitle: 'Maior transação de SaaS B2B do Brasil fortalece ecossistema de marketing digital e automação.',
    sector: 'Tecnologia & SaaS',
    value: 'R$ 1,86 BI',
    date: 'Aquisição Tech',
    summary: 'A líder brasileira de ERP adquiriu 92% da RD Station pagando múltiplos elevados sobre receita recorrente (ARR), consolidando o mercado de software para PMEs.',
    insight: 'Insight WS M&A: Negócios com receita recorrente contínua, baixo churn e alta retenção de clientes comandam os maiores múltiplos de Valuation do mercado.',
    source: 'Neofeed / Exame'
  },
  {
    id: 'news-rede-dor',
    title: 'Rede D’Or compra SulAmérica em transação de R$ 13 Bilhões',
    subtitle: 'União da maior rede de hospitais privados do país com uma das maiores seguradoras independentes.',
    sector: 'Saúde & Seguros',
    value: 'R$ 13 BI',
    date: 'M&A Estratégico',
    summary: 'A transação verticalizou o setor de saúde suplementar no Brasil, integrando a cadeia de prestação de serviços hospitalares ao financiamento e gestão de planos de saúde.',
    insight: 'Insight WS M&A: A verticalização de ecossistemas blindar margens e garante fluxo constante de demanda, sendo um dos maiores motivadores de aquisições corporativas.',
    source: 'Exame / Valor Econômico'
  },
  {
    id: 'news-middle-market',
    title: 'Middle Market lidera 78% das Fusões e Aquisições no Brasil',
    subtitle: 'Empresas com faturamento entre R$ 10 mi e R$ 300 mi são o principal foco de fundos e investidores.',
    sector: 'Tendência M&A',
    value: 'Alta Demanda',
    date: 'Radar de Mercado',
    summary: 'Relatórios recentes da KPMG e PwC mostram que as transações de médio porte no Brasil continuam aquecidas, impulsionadas pela busca de consolidação regional por parte de fundos de Private Equity e sucessão familiar.',
    insight: 'Insight WS M&A: É o momento ideal para empresas familiares e fundadores estruturarem a governança e buscarem liquidez com investidores qualificados.',
    source: 'Relatório KPMG M&A no Brasil'
  }
];

const SECTORS = ['Todos', 'Varejo & Moda', 'Alimentos & Indústria', 'Tecnologia & SaaS', 'Saúde & Seguros', 'Tendência M&A'];

export const NewsSection: React.FC = () => {
  const { content, isEditorActive, openEditorForSection } = useVisualEditor();
  const [selectedSector, setSelectedSector] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeNews = content?.newsItems || MA_NEWS_DATA;

  const filteredNews = activeNews.filter((item) => {
    const matchesSector = selectedSector === 'Todos' || item.sector === selectedSector;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  return (
    <section id="noticias" className="py-20 bg-gradient-to-b from-[#0b111e] via-[#0e1626] to-[#0b111e] border-y border-slate-800/80 relative">
      {/* Decorative Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Interactive Visual Edit Indicator */}
        {isEditorActive && (
          <div className="mb-6 flex justify-center animate-bounce">
            <button
              onClick={() => openEditorForSection('news')}
              className="px-4 py-2 rounded-xl bg-amber-500 text-[#0b111e] font-display font-bold text-xs shadow-xl flex items-center gap-2 hover:bg-amber-400 transition-colors border border-amber-300"
            >
              <Edit3 className="w-4 h-4" />
              <span>Clique aqui para Adicionar ou Alterar Notícias do Radar M&amp;A</span>
            </button>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div 
            onClick={() => isEditorActive && openEditorForSection('news')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider ${
              isEditorActive ? 'cursor-pointer ring-2 ring-amber-500/50' : ''
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 text-amber-400" />
            <span>Radar de Mercado &amp; Grandes Transações</span>
          </div>

          <h2 
            onClick={() => isEditorActive && openEditorForSection('news')}
            className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight ${
              isEditorActive ? 'cursor-pointer hover:text-amber-200 p-2 rounded-xl border border-dashed border-amber-500/40' : ''
            }`}
          >
            Notícias &amp; Movimentações de M&amp;A
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Veja como as grandes marcas do mercado estão realizando fusões, aquisições e consolidação de ativos. Entenda os múltiplos, estratégias e como preparar o seu ativo para uma negociação vitoriosa.
          </p>

          {/* Market Ticker Bar */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold text-emerald-400">Tendência M&amp;A 2026:</span>
            <span>Apetite comprador aquecido para ativos estruturados e empresas consolidadas com EBITDA positivo.</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-slate-900/60 p-3 sm:p-4 rounded-2xl border border-slate-800">
          
          {/* Sectors Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {SECTORS.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  selectedSector === sector
                    ? 'bg-amber-500 text-[#0b111e] font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar notícia (ex: Hering, Arezzo)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            />
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              className={`flex flex-col bg-slate-900/70 border rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                news.featured
                  ? 'border-amber-500/40 shadow-lg shadow-amber-500/5 bg-gradient-to-b from-slate-900 to-slate-900/90'
                  : 'border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Card Header & Badges */}
              <div className="p-6 pb-4 border-b border-slate-800/60 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono text-[10px] font-semibold uppercase tracking-wider border border-slate-700/60">
                  {news.sector}
                </span>

                <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 font-display font-extrabold text-xs tracking-tight border border-amber-500/30">
                  {news.value}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium mb-2">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{news.date}</span>
                    <span>•</span>
                    <span className="text-slate-500">{news.source}</span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-white leading-snug hover:text-amber-300 transition-colors">
                    {news.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mt-2 font-medium leading-relaxed">
                    {news.subtitle}
                  </p>

                  <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                {/* WS M&A Strategic Insight Box */}
                <div className="p-3.5 rounded-xl bg-[#070b13] border border-amber-500/20 text-[11px] text-slate-300 space-y-1 mt-4">
                  <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Lição para o seu Negócio:</span>
                  </div>
                  <p className="text-slate-300 italic leading-relaxed">
                    &quot;{news.insight}&quot;
                  </p>
                </div>
              </div>

              {/* Footer action */}
              <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Análise de Mercado WS</span>
                <a
                  href="#anunciar"
                  className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 font-semibold group transition-colors"
                >
                  <span>Avaliar Minha Empresa</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="p-12 text-center bg-slate-900/40 rounded-3xl border border-slate-800 text-sm text-slate-400">
            Nenhuma notícia encontrada para o filtro ou termo informado. Tente selecionar &quot;Todos&quot; ou fazer uma nova busca.
          </div>
        )}

        {/* CTA Banner inside News Section */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-amber-500/10 border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left shadow-2xl">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-[#0b111e] font-bold text-[10px] uppercase tracking-wider inline-block">
              Próximo Case de Sucesso
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Sua empresa ou ativo pode ser o próximo grande negócio do mercado
            </h3>
            <p className="text-slate-300 text-sm">
              Não deixe dinheiro na mesa. Descubra hoje o valor real (Valuation) da sua empresa, fábrica, carteira ou ativo imobiliário com a diretoria executiva da WS M&amp;A Consultant.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="#anunciar"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0b111e] font-display font-bold text-sm shadow-xl shadow-amber-500/20 hover:scale-105 transition-all flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              <span>Cadastrar Meu Ativo</span>
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-display font-semibold text-sm border border-slate-700 transition-all"
            >
              Falar com Sócio no WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
