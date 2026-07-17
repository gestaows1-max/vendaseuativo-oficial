import React from 'react';
import { ShieldAlert, Award, Lock, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-slate-900/60 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <span>Sobre a Empresa</span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white tracking-tight">
              WS M&amp;A CONSULTANT LTDA
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Somos uma consultoria especializada na intermediação de operações empresariais, fusões e aquisições (M&amp;A), captação de recursos financeiros, estruturação de operações junto a fundos de investimento e comercialização de ativos estratégicos.
            </p>

            <div className="p-5 rounded-xl bg-[#0b111e] border-l-4 border-amber-500 shadow-md">
              <p className="text-slate-200 font-medium text-base sm:text-lg">
                <strong className="text-amber-400">Atuamos com absoluto sigilo, profissionalismo e foco na geração de valor para nossos clientes.</strong>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0b111e]/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Sigilo Institucional</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Todas as tratativas são blindadas por Acordos de Confidencialidade (NDA) antes da revelação de qualquer dado sensível.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0b111e]/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Valuation Preciso</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Análise rigorosa de múltiplos setoriais e fluxo de caixa descontado para maximizar o preço do seu ativo.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#0b111e]/90 border border-slate-800 space-y-3 sm:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Rede Qualificada de Investidores</h3>
                  <p className="text-xs text-slate-400">
                    Acesso direto a mais de 300 fundos de Private Equity, Family Offices e players estratégicos.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
