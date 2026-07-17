import React from 'react';
import { Check, ArrowRight, ShieldCheck, Users, Globe, Lock, Briefcase, Award } from 'lucide-react';

export const BenefitsAndHowItWorks: React.FC = () => {
  const benefitsList = [
    { text: 'Rede de investidores qualificados', desc: 'Acesso a fundos de Private Equity, Family Offices e grandes corporações.' },
    { text: 'Operações confidenciais', desc: 'Blindagem jurídica com NDA individualizado antes de qualquer abertura de dados.' },
    { text: 'Alcance nacional e internacional', desc: 'Conexão ativa com players na América Latina, EUA e Europa.' },
    { text: 'Análise prévia dos interessados', desc: 'Screening financeiro rigoroso para evitar curadores ou curiosos.' },
    { text: 'Processo estruturado de negociação', desc: 'Coordenação integral de Valuation, Term Sheet, VDR e contrato SPA.' },
    { text: 'Equipe especializada em M&A', desc: 'Consultoria liderada por executivos seniores com histórico comprovado.' }
  ];

  const stepsList = [
    { step: '01', title: 'Cadastre seu ativo', desc: 'Envie as informações iniciais pela nossa plataforma de forma segura.' },
    { step: '02', title: 'Nossa equipe analisa', desc: 'Realizamos o diagnóstico societário preliminar e alinhamos as expectativas de valor.' },
    { step: '03', title: 'Apresentação sigilosa', desc: 'Apresentamos o Teaser a investidores alinhados, sob rigoroso contrato de NDA.' },
    { step: '04', title: 'Negociação estruturada', desc: 'Condução de propostas vinculantes (Term Sheet) e coordenação de Due Diligence.' },
    { step: '05', title: 'Fechamento da operação', desc: 'Assinatura dos contratos definitivos (SPA) e liquidação financeira do negócio.' }
  ];

  return (
    <div className="space-y-0">
      {/* Benefits Section */}
      <section className="py-20 bg-[#0b111e] border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
              Vantagem Competitiva
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Por que anunciar conosco?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Maximizamos o valor da sua transação protegendo o sigilo institucional da sua empresa durante todas as fases da negociação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitsList.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition-all duration-300 flex items-start gap-4 shadow-md"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-[#0b111e] shrink-0 font-bold shadow-md">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-white mb-1">
                    {item.text}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-20 bg-slate-900/40 border-t border-slate-800/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
              Metodologia Executiva
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Como Funciona
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Um processo estruturado em 5 etapas fundamentais para garantir a segurança jurídica e a liquidez do seu negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {stepsList.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0b111e] border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 relative flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-display font-extrabold text-2xl text-amber-400 group-hover:scale-110 transition-transform">
                      {item.step}
                    </span>
                    {idx < stepsList.length - 1 && (
                      <div className="hidden md:flex text-slate-600">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-base text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-800/60 text-[10px] uppercase font-semibold text-slate-500 tracking-wider">
                  Etapa {idx + 1}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#anunciar"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-transform"
            >
              <span>Inicie o Processo Agora</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
