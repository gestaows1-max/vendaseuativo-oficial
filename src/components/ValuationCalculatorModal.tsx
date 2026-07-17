import React, { useState } from 'react';
import { X, Calculator, TrendingUp, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface ValuationCalculatorModalProps {
  onClose: () => void;
  onAnnounceWithValuation: (estimatedRange: string) => void;
}

interface SectorMultiple {
  name: string;
  multipleMin: number;
  multipleMax: number;
  basis: 'ebitda' | 'revenue';
  description: string;
}

const SECTOR_MULTIPLES: SectorMultiple[] = [
  { name: 'Tecnologia / SaaS B2B', multipleMin: 6.5, multipleMax: 11.0, basis: 'ebitda', description: 'Múltiplos elevados com base na recorrência (ARR) e retenção líquida.' },
  { name: 'Indústria Metalmecânica & Automotiva', multipleMin: 4.8, multipleMax: 6.8, basis: 'ebitda', description: 'Valorizado por parque fabril, contratos plurianuais e barreiras de entrada.' },
  { name: 'Saúde / Clínicas & Hospitais', multipleMin: 5.2, multipleMax: 8.5, basis: 'ebitda', description: 'Sinergias consolidadas por redes hospitalares e operadoras.' },
  { name: 'Agronegócio & Logística de Grãos', multipleMin: 5.0, multipleMax: 7.5, basis: 'ebitda', description: 'Valor estratégico por localização rodoviária e capacidade de armazenagem.' },
  { name: 'Educação Superior & Medicina', multipleMin: 5.5, multipleMax: 8.0, basis: 'ebitda', description: 'Premium para vagas de Medicina autorizadas pelo MEC.' },
  { name: 'Varejo Alimentício / Supermercados', multipleMin: 3.8, multipleMax: 5.2, basis: 'ebitda', description: 'Baseado no giro de caixa, margem líquida e localização dos imóveis.' },
  { name: 'Serviços Financeiros / FinTech', multipleMin: 6.0, multipleMax: 9.5, basis: 'ebitda', description: 'Múltiplos atrelados à carteira de crédito ou tecnologia de pagamentos.' }
];

export const ValuationCalculatorModal: React.FC<ValuationCalculatorModalProps> = ({
  onClose,
  onAnnounceWithValuation,
}) => {
  const [selectedSectorIndex, setSelectedSectorIndex] = useState<number>(0);
  const [annualRevenue, setAnnualRevenue] = useState<string>('24000000'); // 24 MM default
  const [ebitdaMargin, setEbitdaMargin] = useState<number>(20); // 20% default
  const [hasDebt, setHasDebt] = useState<number>(1500000); // 1.5 MM net debt

  const selectedSector = SECTOR_MULTIPLES[selectedSectorIndex];

  // Calculations
  const revenueNum = parseFloat(annualRevenue) || 0;
  const ebitdaNum = revenueNum * (ebitdaMargin / 100);
  
  const evMin = ebitdaNum * selectedSector.multipleMin;
  const evMax = ebitdaNum * selectedSector.multipleMax;

  const equityValueMin = Math.max(0, evMin - hasDebt);
  const equityValueMax = Math.max(0, evMax - hasDebt);

  const formatCurrency = (val: number) => {
    if (val >= 1000000) {
      return `R$ ${(val / 1000000).toFixed(1)} MM`;
    }
    return `R$ ${val.toLocaleString('pt-BR')}`;
  };

  const estimatedText = `${formatCurrency(equityValueMin)} a ${formatCurrency(equityValueMax)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0b111e]/90 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Simulador Executivo M&amp;A
            </span>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
              Calculadora Preliminar de Valuation
            </h3>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
          Estime a faixa preliminar de valor da sua empresa (Enterprise Value / Equity Value) baseando-se em múltiplos reais das transações de M&amp;A no Brasil monitoradas pela WS M&amp;A Consultant.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Controls */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Setor de Atuação da Empresa
              </label>
              <select
                value={selectedSectorIndex}
                onChange={(e) => setSelectedSectorIndex(Number(e.target.value))}
                className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-sm text-white focus:border-amber-500 outline-none"
              >
                {SECTOR_MULTIPLES.map((sec, idx) => (
                  <option key={idx} value={idx}>
                    {sec.name} ({sec.multipleMin}x - {sec.multipleMax}x EBITDA)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-400 mt-1 italic">
                {selectedSector.description}
              </p>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Faturamento Anual (R$)
                </label>
                <span className="text-xs font-display font-bold text-amber-400">
                  {formatCurrency(revenueNum)}
                </span>
              </div>
              <input
                type="number"
                value={annualRevenue}
                onChange={(e) => setAnnualRevenue(e.target.value)}
                step="1000000"
                className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-sm text-white focus:border-amber-500 outline-none"
                placeholder="Ex: 24000000"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Margem EBITDA Gerada ({ebitdaMargin}%)
                </label>
                <span className="text-xs font-display font-bold text-emerald-400">
                  EBITDA: {formatCurrency(ebitdaNum)}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="45"
                step="1"
                value={ebitdaMargin}
                onChange={(e) => setEbitdaMargin(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>5% (Varejo/Margem apertada)</span>
                <span>20% (Média de Mercado)</span>
                <span>45% (SaaS/Alta Rentabilidade)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Endividamento Líquido Bancário (R$)
                </label>
                <span className="text-xs font-display font-bold text-rose-400">
                  - {formatCurrency(hasDebt)}
                </span>
              </div>
              <input
                type="number"
                value={hasDebt}
                onChange={(e) => setHasDebt(Number(e.target.value))}
                step="500000"
                className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-2.5 text-xs text-white focus:border-amber-500 outline-none"
              />
            </div>
          </div>

          {/* Results Box */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#0b111e] to-slate-900/90 border-2 border-amber-500/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded">
                Resultado Estimado M&amp;A
              </span>
              <div>
                <span className="block text-xs text-slate-400 uppercase tracking-wider">
                  Valor da Empresa (Equity Value)
                </span>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-amber-300 mt-1 leading-tight">
                  {estimatedText}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-2 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Múltiplo Aplicado:</span>
                  <strong className="text-white">{selectedSector.multipleMin}x a {selectedSector.multipleMax}x EBITDA</strong>
                </div>
                <div className="flex justify-between">
                  <span>Enterprise Value (EV):</span>
                  <strong className="text-white">{formatCurrency(evMin)} a {formatCurrency(evMax)}</strong>
                </div>
              </div>

              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 flex items-start gap-2 text-[11px] text-slate-300">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Este cálculo é uma estimativa preliminar baseada em múltiplos indicativos. Uma avaliação certificada considera ajustes contábeis (Add-backs), capital de giro e projeção DCF.
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  onAnnounceWithValuation(estimatedText);
                  onClose();
                }}
                className="w-full py-3.5 px-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <span>Anunciar Ativo com esta Faixa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
