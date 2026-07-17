import React from 'react';
import { Shield, Award, TrendingUp, Users } from 'lucide-react';

export const SocialProofSection: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#0b111e] via-slate-900 to-[#0b111e] border-y border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          
          <div className="p-4 flex flex-col items-center justify-center space-y-2">
            <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-amber-400">
              +500
            </div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300">
              Oportunidades Analisadas
            </div>
            <div className="text-[11px] text-slate-500">
              Rigorous screening contábil e de mercado
            </div>
          </div>

          <div className="p-4 flex flex-col items-center justify-center space-y-2">
            <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              +R$ 1 BI
            </div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300">
              Em Ativos Monitorados
            </div>
            <div className="text-[11px] text-slate-500">
              Pipeline ativo em negociação privada
            </div>
          </div>

          <div className="p-4 pt-6 lg:pt-4 flex flex-col items-center justify-center space-y-2">
            <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white">
              NACIONAL
            </div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300">
              Atuação &amp; Alcance
            </div>
            <div className="text-[11px] text-slate-500">
              Conexões estratégicas em todos os estados
            </div>
          </div>

          <div className="p-4 pt-6 lg:pt-4 flex flex-col items-center justify-center space-y-2">
            <div className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-emerald-400">
              QUALIFICADOS
            </div>
            <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300">
              Rede de Investidores
            </div>
            <div className="text-[11px] text-slate-500">
              Fundos de PE, Family Offices e Grupos
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
