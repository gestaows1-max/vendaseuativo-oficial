import React, { useState } from 'react';
import { X, Lock, Building, MapPin, CheckCircle2, ShieldAlert, FileText, Send, ChevronLeft, ChevronRight } from 'lucide-react';
import { AssetOpportunity } from '../types';
import { CarouselMediaItem, MediaThumbnail, isVideoMedia } from './CarouselMediaItem';

interface AssetDetailModalProps {
  asset: AssetOpportunity;
  onClose: () => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({ asset, onClose }) => {
  const [ndaStep, setNdaStep] = useState<'info' | 'form' | 'success'>('info');
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  React.useEffect(() => {
    setCurrentImgIndex(0);
  }, [asset.image, asset.images]);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    role: 'Comprador Estratégico',
    agreeNda: false,
  });

  const imagesList = (asset.images && asset.images.length > 0) ? asset.images : [asset.image];
  const totalImages = imagesList.length;
  const currentMediaUrl = imagesList[currentImgIndex] || asset.image;
  const isCurrentVideo = isVideoMedia(currentMediaUrl);

  const handleSubmitNda = (e: React.FormEvent) => {
    e.preventDefault();
    setNdaStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0b111e]/90 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="bg-[#0b111e] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold">
              {asset.code}
            </span>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              {asset.categoryLabel}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {ndaStep === 'info' && (
            <>
              {/* Photo & Video Gallery Carousel inside Modal */}
              <div className="space-y-3">
                <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-black/80 border border-slate-800 group/modalcar">
                  <CarouselMediaItem
                    url={currentMediaUrl}
                    alt={`${asset.title} - Galeria mídia ${currentImgIndex + 1}`}
                    inModal={true}
                    className="w-full h-full object-cover"
                  />
                  {!isCurrentVideo && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b111e]/80 via-transparent to-transparent pointer-events-none" />
                  )}

                  {totalImages > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCurrentImgIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1))}
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0b111e]/80 hover:bg-amber-500 hover:text-[#0b111e] text-white flex items-center justify-center transition-all shadow-xl border border-slate-700 hover:border-amber-400 hover:scale-110"
                        title="Mídia anterior"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentImgIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#0b111e]/80 hover:bg-amber-500 hover:text-[#0b111e] text-white flex items-center justify-center transition-all shadow-xl border border-slate-700 hover:border-amber-400 hover:scale-110"
                        title="Próxima mídia"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>

                      <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-lg bg-[#0b111e]/85 backdrop-blur-md border border-slate-700 text-xs font-bold text-amber-300 font-mono flex items-center gap-1.5 shadow-lg">
                        <span>{isCurrentVideo ? '🎬 Vídeo' : '📷 Foto'} {currentImgIndex + 1} / {totalImages}</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Thumbnail Strip if multiple media items */}
                {totalImages > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {imagesList.map((mediaUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentImgIndex(idx)}
                        className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                          idx === currentImgIndex
                            ? 'border-amber-400 scale-105 shadow-md shadow-amber-500/20'
                            : 'border-slate-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <MediaThumbnail url={mediaUrl} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Asset Title & Summary */}
              <div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-3">
                  {asset.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-amber-500" /> {asset.sector}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-500" /> {asset.state}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-semibold">
                    {asset.status}
                  </span>
                </div>
              </div>

              {/* Financial Box */}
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
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0b111e] p-4 rounded-2xl border border-slate-800">
                        <div>
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Teto Mínimo</span>
                          <span className="font-display font-bold text-sm sm:text-base text-slate-200 mt-1 block">
                            {asset.minFunding || 'Sob consulta'}
                          </span>
                        </div>
                        <div className="border-l border-slate-800/80 pl-3">
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Teto Máximo</span>
                          <span className="font-display font-bold text-sm sm:text-base text-slate-200 mt-1 block">
                            {asset.maxFunding || 'Sob consulta'}
                          </span>
                        </div>
                        <div className="border-l border-slate-800/80 pl-3">
                          <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Prazo Total</span>
                          <span className="font-display font-bold text-sm sm:text-base text-slate-200 mt-1 block">
                            {asset.term || 'Sob consulta'}
                          </span>
                        </div>
                        <div className="border-l border-slate-800/80 pl-3">
                          <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block">Taxa Aproximada</span>
                          <span className="font-display font-extrabold text-sm sm:text-base text-amber-400 mt-1 block">
                            {asset.rate || 'Sob consulta'}
                          </span>
                        </div>
                      </div>

                      {/* Auxiliary operational borrower data */}
                      {(asset.revenue || asset.ebitda || asset.price) && (
                        <div className="flex flex-wrap items-center justify-around gap-y-2 gap-x-6 bg-slate-900/40 p-3 rounded-xl border border-slate-800/60 text-xs text-slate-300">
                          {asset.revenue && (
                            <div className="flex items-center gap-1.5">
                              <span className="text-slate-400 font-medium">Faturamento do Tomador:</span>
                              <span className="font-semibold text-slate-200">{asset.revenue}</span>
                            </div>
                          )}
                          {asset.ebitda && (
                            <div className="flex items-center gap-1.5 sm:border-l border-slate-800/60 sm:pl-4">
                              <span className="text-slate-400 font-medium">EBITDA:</span>
                              <span className="font-semibold text-slate-200">{asset.ebitda}</span>
                            </div>
                          )}
                          {asset.price && (
                            <div className="flex items-center gap-1.5 sm:border-l border-slate-800/60 sm:pl-4">
                              <span className="text-slate-400 font-medium">Volume Alvo:</span>
                              <span className="font-semibold text-amber-300 font-bold">{asset.price}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0b111e] p-4 rounded-2xl border border-slate-800">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Faturamento</span>
                      <span className="font-display font-bold text-sm sm:text-base text-slate-200 mt-1 block">
                        {asset.revenue || 'Sob consulta'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block">EBITDA</span>
                      <span className="font-display font-bold text-sm sm:text-base text-slate-200 mt-1 block">
                        {asset.ebitda || 'Sob consulta'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block">Múltiplo</span>
                      <span className="font-display font-bold text-sm sm:text-base text-slate-300 mt-1 block">
                        {asset.multiple || 'Avaliação DCF'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold block">Valor Pretendido</span>
                      <span className="font-display font-extrabold text-sm sm:text-base text-amber-400 mt-1 block">
                        {asset.price}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Full description */}
              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                  Visão Geral e Tese da Operação
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {asset.fullDescription}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-3 bg-slate-900/90 p-5 rounded-2xl border border-slate-800">
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-amber-300">
                  Destaques Operacionais do Ativo:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {asset.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confidentiality Notice Box */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs">
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="text-amber-300 block">Acesso ao Information Memorandum (CIM) &amp; Data Room</strong>
                  <p className="text-slate-300 leading-relaxed">
                    Por determinação societária e sigilo comercial, a identificação exata (razão social, CNPJ, localização detalhada e demonstrações financeiras completas) é fornecida exclusivamente mediante assinatura digital de Acordo de Confidencialidade (NDA).
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setNdaStep('form')}
                  className="flex-1 py-4 px-6 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-xl shadow-amber-500/20 hover:scale-[1.01] transition-transform flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Solicitar Information Memorandum &amp; Assinar NDA
                </button>
                <button
                  onClick={onClose}
                  className="py-4 px-6 rounded-xl font-display font-semibold text-xs uppercase tracking-wider bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                >
                  Voltar ao Marketplace
                </button>
              </div>
            </>
          )}

          {ndaStep === 'form' && (
            <form onSubmit={handleSubmitNda} className="space-y-5 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h4 className="font-display font-bold text-lg text-white">
                    Solicitação de Acesso Confidencial (NDA)
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Ativo: <strong className="text-amber-400">{asset.title}</strong> ({asset.code})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNdaStep('info')}
                  className="text-xs text-amber-400 hover:underline"
                >
                  ← Voltar aos detalhes
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Dr. Roberto Mendes"
                    className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-white focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Empresa / Fundo *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Ex: Mendes Capital / Grupo Industrial"
                    className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-white focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">E-mail Corporativo *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rmendes@mendescapital.com.br"
                    className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-white focus:border-amber-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">WhatsApp / Telefone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-white focus:border-amber-500 outline-none"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-slate-300 font-semibold mb-1">Perfil do Solicitante</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#0b111e] border border-slate-700 rounded-xl p-3 text-white focus:border-amber-500 outline-none"
                >
                  <option value="Comprador Estratégico">Comprador Estratégico (Indústria/Grupo Setorial)</option>
                  <option value="Fundo de Private Equity / Venture Capital">Fundo de Private Equity / Venture Capital</option>
                  <option value="Family Office / Investidor Individual">Family Office / Investidor Qualificado</option>
                  <option value="Assessor / Advogado de M&A">Assessor ou Advogado Representante</option>
                </select>
              </div>

              <div className="p-3.5 bg-[#0b111e] rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreeNda}
                    onChange={(e) => setFormData({ ...formData, agreeNda: e.target.checked })}
                    className="mt-0.5 rounded border-slate-700 text-amber-500 focus:ring-amber-500 w-4 h-4"
                  />
                  <span>
                    Concordo em manter o mais estrito sigilo sobre a existência desta oportunidade e comprometo-me eletronicamente aos termos do <strong className="text-amber-400">Acordo de Não-Divulgação (NDA)</strong> da WS M&amp;A Consultant LTDA.
                  </span>
                </label>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3.5 px-6 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Enviar Solicitação e Assinar NDA
                </button>
                <button
                  type="button"
                  onClick={() => setNdaStep('info')}
                  className="py-3.5 px-5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}

          {ndaStep === 'success' && (
            <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-display font-extrabold text-2xl text-white">
                Solicitação Recebida com Sucesso!
              </h4>
              <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Prezado(a) <strong className="text-white">{formData.name}</strong>, nossa diretoria de M&amp;A validará o alinhamento de perfil em até <strong className="text-amber-400">2 horas úteis</strong>.
              </p>
              <div className="p-4 bg-[#0b111e] rounded-2xl border border-slate-800 max-w-md mx-auto text-xs text-left space-y-2 text-slate-400">
                <div className="flex items-center justify-between text-slate-200 font-medium">
                  <span>Protocolo de Atendimento:</span>
                  <span className="font-mono text-amber-400">VDR-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Código do Ativo:</span>
                  <span className="font-mono text-slate-300">{asset.code}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Status do NDA:</span>
                  <span className="text-emerald-400 font-semibold">Assinatura Eletrônica Registrada</span>
                </div>
              </div>
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-8 py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-amber-500 text-[#0b111e] hover:bg-amber-400 transition-colors"
                >
                  Concluir e Voltar
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
