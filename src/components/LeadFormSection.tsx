import React, { useState, useEffect } from 'react';
import { Sparkles, Upload, CheckCircle2, ShieldCheck, Lock, Phone, FileText } from 'lucide-react';
import { BRAZIL_STATES } from '../data/mockAssets';
import { LeadSubmission } from '../types';

interface LeadFormSectionProps {
  prefilledPrice?: string;
  onSubmissionSuccess?: (data: LeadSubmission) => void;
}

export const LeadFormSection: React.FC<LeadFormSectionProps> = ({ prefilledPrice }) => {
  const [formData, setFormData] = useState<LeadSubmission>({
    fullName: '',
    companyName: '',
    phone: '',
    whatsapp: '',
    email: '',
    city: '',
    state: '',
    assetType: 'empresa-venda',
    targetPrice: '',
    description: '',
    filesCount: 0,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);

  useEffect(() => {
    if (prefilledPrice) {
      setFormData((prev) => ({ ...prev, targetPrice: prefilledPrice }));
    }
  }, [prefilledPrice]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsUploading(true);
      const names = Array.from(e.target.files).map((f: File) => f.name);
      setTimeout(() => {
        setFileNames(names);
        setFormData((prev) => ({ ...prev, filesCount: names.length }));
        setIsUploading(false);
      }, 600);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="anunciar" className="py-20 bg-gradient-to-b from-[#0b111e] via-slate-900/80 to-[#0b111e] border-t border-slate-800/80 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Cadastro Sigiloso de Ativo M&amp;A</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Anuncie Seu Ativo
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Conectamos sua empresa ou ativo a compradores e fundos estruturados sob estrito controle de confidencialidade. Preencha os dados preliminares abaixo.
          </p>
        </div>

        <div className="bg-[#0b111e] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Eduardo de Souza"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Empresa / Holding
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Grupo Souza / Confidencial"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Telefone Fixo / Geral *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 3000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    WhatsApp Executivo Direto *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  E-mail Corporativo *
                </label>
                <input
                  type="email"
                  required
                  placeholder="carlos@empresasouza.com.br"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Cidade
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Campinas / Ribeirão Preto"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Estado *
                  </label>
                  <select
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                  >
                    <option value="">Selecione o Estado...</option>
                    {BRAZIL_STATES.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                    Tipo de Ativo *
                  </label>
                  <select
                    required
                    value={formData.assetType}
                    onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
                    className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none transition-colors"
                  >
                    <option value="empresa-venda">Empresa à Venda</option>
                    <option value="empresa-investimento">Empresa para Investimento / Equity</option>
                    <option value="credito">Crédito Empresarial / Dívida Estruturada</option>
                    <option value="precatorio">Precatório Federal ou Estadual</option>
                    <option value="ativo-industrial">Ativo Industrial / Planta Fabril</option>
                    <option value="imovel">Imóvel Corporativo AAA</option>
                    <option value="participacao">Participação Societária Minoritária</option>
                    <option value="outro">Outro Ativo Estratégico</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1.5">
                    Valor Pretendido ou Estimado *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: R$ 25,0 MM ou Consulte"
                    value={formData.targetPrice}
                    onChange={(e) => setFormData({ ...formData, targetPrice: e.target.value })}
                    className="w-full bg-slate-900/80 border border-amber-500/50 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-amber-300 placeholder-slate-500 outline-none transition-colors font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Descrição do Ativo e Indicadores Principais *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Descreva resumidamente o setor, faturamento anual médio, margem operacional (EBITDA), diferenciais de mercado e motivo da operação. Não é necessário incluir dados que identifiquem a empresa nesta etapa inicial."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-900/80 border border-slate-700 focus:border-amber-500 rounded-xl p-4 text-sm text-white placeholder-slate-500 outline-none transition-colors leading-relaxed"
                />
              </div>

              {/* File upload zone */}
              <div className="p-5 rounded-2xl bg-slate-900/50 border-2 border-dashed border-slate-700 hover:border-amber-500/50 transition-colors">
                <label htmlFor="fileUpload" className="cursor-pointer flex flex-col items-center justify-center gap-2 text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-amber-400">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-slate-200">
                    📎 Upload de Arquivos Pré-Teaser ou DRE (opcional)
                  </span>
                  <span className="text-xs text-slate-500">
                    Suporta PDF, DOCX, XLSX ou apresentações institucionais. Tratamento 100% confidencial.
                  </span>
                  <input
                    type="file"
                    id="fileUpload"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {isUploading && (
                  <div className="mt-3 text-center text-xs text-amber-400 font-medium">
                    Processando criptografia de arquivos...
                  </div>
                )}

                {fileNames.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800 space-y-1">
                    <span className="text-xs font-semibold text-emerald-400 block">Arquivos anexados sob sigilo:</span>
                    {fileNames.map((fn, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300 font-mono">
                        <FileText className="w-3.5 h-3.5 text-slate-400" />
                        <span>{fn}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Proteção garantida por segredo profissional de intermediação.</span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-xl shadow-amber-500/25 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Enviar Informações do Ativo
                </button>
              </div>

            </form>
          ) : (
            <div className="text-center py-12 space-y-6 animate-in fade-in duration-300">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-lg">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Protocolo de Avaliação Gerado
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Informações Recebidas com Sucesso!
                </h3>
              </div>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
                Prezado(a) <strong className="text-white">{formData.fullName}</strong>, agradecemos a confiança. Nosso comitê de M&amp;A fará a análise sigilosa das métricas do seu ativo e entrará em contato via WhatsApp ou E-mail em até <strong className="text-amber-400">24 horas</strong>.
              </p>

              <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 max-w-lg mx-auto text-left space-y-3 text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Responsável Indicado:</span>
                  <span className="text-white font-semibold">{formData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Valor Pretendido:</span>
                  <span className="text-amber-400 font-bold">{formData.targetPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status de Confidencialidade:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" /> Blindado
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Falar com Sócio Responsável no WhatsApp
                </a>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-display font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  Cadastrar Outro Ativo
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
