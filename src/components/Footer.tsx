import React from 'react';
import { Phone, Mail, Linkedin, Globe, Shield, ArrowUp } from 'lucide-react';
import { LogoWS } from './LogoWS';
import { useVisualEditor } from '../context/VisualEditorContext';

export const Footer: React.FC = () => {
  const { content } = useVisualEditor();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contato" className="bg-[#070b13] text-slate-400 border-t border-slate-800/80 pt-16 pb-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center">
              <LogoWS />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Especialistas em intermediação de M&amp;A, venda de empresas consolidadas, ativos empresariais de alta liquidez, crédito estruturado e conexão com fundos qualificados.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Conformidade Societária &amp; Sigilo Institucional</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              Navegação Rápida
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="hover:text-amber-400 transition-colors block">Home</a>
              </li>
              <li>
                <a href="#oportunidades" className="hover:text-amber-400 transition-colors block">Oportunidades Disponíveis</a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-amber-400 transition-colors block">Serviços de Intermediação</a>
              </li>
              <li>
                <a href="#equipe" className="hover:text-amber-400 transition-colors block">Equipe de Diretoria</a>
              </li>
              <li>
                <a href="#noticias" className="hover:text-amber-400 transition-colors block">Notícias &amp; Radar M&amp;A</a>
              </li>
              <li>
                <a href="#investidores" className="hover:text-amber-400 transition-colors block">Cadastro de Investidores</a>
              </li>
              <li>
                <a href="#anunciar" className="text-amber-400 hover:underline font-semibold block">Anunciar Meu Ativo</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white">
              Canais Diretoria &amp; Consultoria
            </h4>
            <p className="text-xs text-slate-400">
              Atendimento executivo agendado em todo o território nacional ou virtual via sala segura.
            </p>

            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={`https://wa.me/${content.whatsappNumber || '5511999999999'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/30 text-emerald-300 transition-colors text-xs font-semibold group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-normal">Atendimento WhatsApp</span>
                  <span>+{content.whatsappNumber || '55 11 99999-9999'}</span>
                </div>
              </a>

              <a
                href={`mailto:${content.contactEmail || 'contato@vendaseuativo.com'}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors text-xs font-semibold group"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-normal">Correio Institucional</span>
                  <span>{content.contactEmail || 'contato@vendaseuativo.com'}</span>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors text-xs font-semibold group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-normal">Página Oficial LinkedIn</span>
                  <span>WS M&amp;A Consultant LTDA</span>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} WS M&amp;A Consultant LTDA. Todos os direitos reservados. CNPJ sob consulta.
          </p>

          <div className="flex items-center gap-6">
            <span>Política de Sigilo &amp; NDA</span>
            <span>Termos de Uso</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold transition-colors"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
