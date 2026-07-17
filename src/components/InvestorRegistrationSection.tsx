import React, { useState } from 'react';
import { TrendingUp, CheckCircle2, Shield, Mail, Building, DollarSign } from 'lucide-react';
import { InvestorSubmission } from '../types';

export const InvestorRegistrationSection: React.FC = () => {
  const [formData, setFormData] = useState<InvestorSubmission>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    profileType: 'fundo',
    availableCapital: '',
    sectorsOfInterest: [],
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const sectorOptions = [
    'Tecnologia & SaaS',
    'Indústria & Manufatura',
    'Saúde & Clínicas',
    'Agronegócio & Logística',
    'Varejo & Bens de Consumo',
    'Educação',
    'Energia & Infraestrutura',
    'Precatórios & Crédito Distressed'
  ];

  const handleSectorToggle = (sec: string) => {
    setFormData((prev) => {
      const exists = prev.sectorsOfInterest.includes(sec);
      if (exists) {
        return { ...prev, sectorsOfInterest: prev.sectorsOfInterest.filter((s) => s !== sec) };
      } else {
        return { ...prev, sectorsOfInterest: [...prev.sectorsOfInterest, sec] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="investidores" className="py-20 bg-slate-900/60 border-t border-slate-800/80 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span>Clube de Compradores &amp; Deal Flow</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Cadastre-se como Investidor
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Receba oportunidades exclusivas de investimento, teasers confidenciais pré-mercado e teses de M&amp;A diretamente no seu e-mail corporativo.
          </p>
        </div>

        <div className="bg-[#0b111e] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Nome Completo do Decisor *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ana Beatriz Andrade"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Empresa / Gestora / Fundo
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Andrade Private Equity / Family Office"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    E-mail Corporativo *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ana@andradeinvest.com.br"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 98888-8888"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Perfil de Investimento *
                  </label>
                  <select
                    required
                    value={formData.profileType}
                    onChange={(e) => setFormData({ ...formData, profileType: e.target.value as any })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                  >
                    <option value="fundo">Fundo de Investimento (PE / VC / FIDC)</option>
                    <option value="pj">Comprador Estratégico (Pessoa Jurídica / Indústria)</option>
                    <option value="family">Family Office / Multi-Family Office</option>
                    <option value="pf">Investidor Individual Qualificado (Pessoa Física)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1.5">
                    Capital Disponível ou Ticket Médio por Operação
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: R$ 10 MM a R$ 50 MM"
                    value={formData.availableCapital}
                    onChange={(e) => setFormData({ ...formData, availableCapital: e.target.value })}
                    className="w-full bg-slate-900/80 border border-amber-500/40 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-amber-300 placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Sectors checklist */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                  Setores e Teses de Interesse (Selecione um ou mais) *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {sectorOptions.map((sec) => {
                    const isSelected = formData.sectorsOfInterest.includes(sec);
                    return (
                      <button
                        type="button"
                        key={sec}
                        onClick={() => handleSectorToggle(sec)}
                        className={`p-2.5 rounded-xl text-xs font-medium border text-left transition-all flex items-center justify-between gap-1 ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                            : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span className="truncate">{sec}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Observações Adicionais ou Mandato Específico
                </label>
                <textarea
                  rows={3}
                  placeholder="Ex: Buscamos controle acionário em indústrias com EBITDA > R$ 5 MM no Sul do Brasil, ou compra de precatórios com deságio."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl p-4 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={formData.sectorsOfInterest.length === 0}
                  className={`w-full py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider shadow-xl transition-all flex items-center justify-center gap-2 ${
                    formData.sectorsOfInterest.length > 0
                      ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] hover:scale-[1.01] shadow-amber-500/20'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  Quero Receber Oportunidades Exclusivas
                </button>
                {formData.sectorsOfInterest.length === 0 && (
                  <p className="text-center text-[11px] text-rose-400 mt-2">
                    * Selecione ao menos um setor de interesse acima.
                  </p>
                )}
              </div>

            </form>
          ) : (
            <div className="text-center py-12 space-y-5 animate-in fade-in duration-300">
              <div className="w-20 h-20 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400 shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Cadastro de Investidor Homologado!
              </h3>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Prezado(a) <strong className="text-white">{formData.fullName}</strong>, seu perfil foi adicionado ao nosso <strong className="text-amber-400">Clube Restrito de Compradores</strong>. Você receberá novos teasers confidenciais de acordo com as teses selecionadas antes da abertura ao mercado em geral.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-display font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  Atualizar Mandato de Aquisição
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
