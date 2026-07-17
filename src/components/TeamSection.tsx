import React, { useState } from 'react';
import { Users, Linkedin, Mail, Award, Briefcase, GraduationCap, ShieldCheck, Sparkles, ChevronRight, X, Edit3 } from 'lucide-react';
import { useVisualEditor } from '../context/VisualEditorContext';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  area: string;
  photo: string;
  shortBio: string;
  fullBio: string[];
  credentials: string[];
  experienceYears: string;
  linkedin?: string;
  email: string;
}

const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'ws-founder',
    name: 'Leonardo Oliveira',
    role: 'Managing Partner & Founder (Sócio Fundador)',
    area: 'M&A Estratégico & valuation',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    shortBio: 'Especialista em negociação e alienação de ativos empresariais complexos, com mais de 18 anos atuando em fusões e reestruturação societária.',
    fullBio: [
      'Liderou mais de R$ 1,8 Bilhão em transações societárias no Middle Market brasileiro ao longo de sua trajetória executiva.',
      'Atuou como conselheiro e negociador estratégico em operações envolvendo fundos de Private Equity europeus, norte-americanos e Faria Lima.',
      'Sólida expertise em avaliação econômico-financeira (Valuation FDC/Múltiplos), auditoria preventiva e maximização de valor na saída de fundadores.'
    ],
    credentials: ['MBA em Finanças Corporativas (FGV)', 'Certificação CGA/CFA Nível II', 'Membro IBGC'],
    experienceYears: '+18 Anos',
    linkedin: 'https://linkedin.com',
    email: 'leonardo@vendaseuativo.com'
  },
  {
    id: 'ws-head-ib',
    name: 'Carlos Eduardo Mendes',
    role: 'Head de Corporate Finance & Capital Markets',
    area: 'Estruturação de Dívida & Crédito',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    shortBio: 'Ex-diretor de Investment Banking com histórico de liderança em captação de recursos, emissão de debêntures e operações estruturadas.',
    fullBio: [
      'Construiu carreira executiva de 15 anos em instituições bancárias de primeira linha em São Paulo e Nova York.',
      'Especializado na modelagem de alavancagem financeira, estruturação de CRI/CRA e conexão com Family Offices institucionais.',
      'Responsável por conduzir auditorias financeiras (Due Diligence) de alta precisão em negociações industriais tier 1.'
    ],
    credentials: ['Mestrado em Economia (INSPER)', 'Ex-Big 4 Transaction Services'],
    experienceYears: '+15 Anos',
    linkedin: 'https://linkedin.com',
    email: 'carlos.mendes@vendaseuativo.com'
  },
  {
    id: 'ws-head-legal',
    name: 'Dra. Beatriz Alcantara',
    role: 'Diretora Jurídica & Governança Societária',
    area: 'Direito Societário & Tributário',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    shortBio: 'Advogada especialista em fusões, cisões, contratos de SPA (Stock Purchase Agreement) e blindagem tributária de patrimônio empresarial.',
    fullBio: [
      'Coordena a estruturação legal e sigilosa de todas as operações da WS M&A Consultant, garantindo risco zero para vendedores e compradores.',
      'Profunda vivência na elaboração de Acordos de Confidencialidade (NDA), pactos de sócios e resolução de litígios societários em empresas familiares.',
      'Pós-graduada em Direito Tributário Internacional com foco em eficiência fiscal no fechamento de transações.'
    ],
    credentials: ['LL.M em Direito Societário (USP)', 'Especialista em Planejamento Patrimonial'],
    experienceYears: '+14 Anos',
    linkedin: 'https://linkedin.com',
    email: 'beatriz.alcantara@vendaseuativo.com'
  },
  {
    id: 'ws-head-pe',
    name: 'Rodrigo Vasconcelos',
    role: 'Head de Investor Relations & Private Equity',
    area: 'Conexão com Fundos & Compradores',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    shortBio: 'Responsável pela originação e relacionamento contínuo com mais de 350 fundos de investimento institucionais e grupos industriais compradores.',
    fullBio: [
      'Gerencia o deal flow confidencial e o matching de oportunidades de venda de ativos com a tese exata de cada comprador homologado.',
      'Vasta rede de contatos com decisores de M&A em multinacionais e holdings nacionais em busca de consolidação inorgânica.',
      'Experiência em roadshows de captação e precificação competitiva de ativos no setor agro e varejo.'
    ],
    credentials: ['B.S. Engenharia de Produção (Poli-USP)', 'Especialista em Negociação Estratégica'],
    experienceYears: '+12 Anos',
    linkedin: 'https://linkedin.com',
    email: 'rodrigo.vasconcelos@vendaseuativo.com'
  }
];

export const TeamSection: React.FC = () => {
  const { content, isEditorActive, openEditorForSection } = useVisualEditor();
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const activeMembers = content?.teamMembers || INITIAL_TEAM;

  return (
    <section id="equipe" className="py-20 bg-gradient-to-b from-[#0b111e] via-[#0f172a] to-[#0b111e] border-y border-slate-800/80 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Interactive Visual Edit Indicator */}
        {isEditorActive && (
          <div className="mb-6 flex justify-center animate-bounce">
            <button
              onClick={() => openEditorForSection('team')}
              className="px-4 py-2 rounded-xl bg-amber-500 text-[#0b111e] font-display font-bold text-xs shadow-xl flex items-center gap-2 hover:bg-amber-400 transition-colors border border-amber-300"
            >
              <Edit3 className="w-4 h-4" />
              <span>Clique aqui para Alterar Fotos, Nomes ou Adicionar Membros na Equipe</span>
            </button>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div 
            onClick={() => isEditorActive && openEditorForSection('team')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider ${
              isEditorActive ? 'cursor-pointer ring-2 ring-amber-500/50' : ''
            }`}
          >
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Diretoria &amp; Consultores Executivos</span>
          </div>

          <h2 
            onClick={() => isEditorActive && openEditorForSection('team')}
            className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight ${
              isEditorActive ? 'cursor-pointer hover:text-amber-200 p-2 rounded-xl border border-dashed border-amber-500/40' : ''
            }`}
          >
            Nossa Equipe de Sócios &amp; Especialistas
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Transações milionárias e sigilosas exigem mentes experientes. Conheça a liderança executiva responsável por conduzir o Valuation, a governança e o fechamento vitorioso das nossas negociações.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {activeMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 hover:border-amber-500/40 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:-translate-y-1.5"
            >
              {/* Photo & Area Badge */}
              <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-950">
                <img
                  src={member.photo || null}
                  alt={member.name}
                  className="w-full h-full object-cover object-top filter grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Experience Tag */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0b111e]/80 backdrop-blur-md border border-amber-500/30 text-amber-300 font-mono text-[10px] font-bold uppercase shadow-md">
                  {member.experienceYears}
                </div>

                {/* Area Label overlay */}
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500 text-[#0b111e] font-display font-bold text-[10px] uppercase tracking-wider mb-1">
                    {member.area}
                  </span>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-white group-hover:text-amber-300 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-amber-400 font-semibold mt-0.5">
                    {member.role}
                  </p>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed line-clamp-3">
                    {member.shortBio}
                  </p>
                </div>

                {/* Credentials Preview */}
                <div className="pt-3 border-t border-slate-800/80 space-y-1.5">
                  {(member.credentials || []).filter(cred => cred.trim() !== '').slice(0, 2).map((cred, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-400">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">{cred}</span>
                    </div>
                  ))}
                </div>

                {/* Actions Button */}
                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedMember(member)}
                    className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-[#0b111e] text-xs font-display font-semibold text-white transition-all flex items-center justify-center gap-1 group/btn"
                  >
                    <span>Ver Currículo Completo</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>

                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white transition-colors shrink-0"
                      title="Perfil LinkedIn"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Assurance Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-white">
                Atendimento Sigiloso &amp; Direto com Sócio Executivo
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Na WS M&amp;A Consultant o seu ativo nunca é atendido por intermediários juniores. Toda negociação é liderada diretamente pela nossa diretoria executiva.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0b111e] font-display font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition-all shrink-0"
          >
            Agendar Reunião Confidencial
          </a>
        </div>

      </div>

      {/* Member Full Bio Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#0b111e] border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="p-6 sm:p-8 border-b border-slate-800 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left bg-slate-900/50">
              <img
                src={selectedMember.photo || null}
                alt={selectedMember.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-amber-500/40 shadow-xl shrink-0"
              />
              <div className="space-y-1.5 flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                  {selectedMember.area} • {selectedMember.experienceYears}
                </span>
                <h3 className="font-display font-extrabold text-2xl text-white">
                  {selectedMember.name}
                </h3>
                <p className="text-sm text-amber-400 font-semibold">
                  {selectedMember.role}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    <span>{selectedMember.email}</span>
                  </a>

                  {selectedMember.linkedin && (
                    <a
                      href={selectedMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs text-blue-300 font-medium transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>Conectar no LinkedIn</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-300">
              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" />
                  <span>Trajetória &amp; Experiência em M&amp;A</span>
                </h4>
                <div className="space-y-3 leading-relaxed">
                  {(selectedMember.fullBio || []).filter(p => p.trim() !== '').map((paragraph, idx) => (
                    <p key={idx} className="bg-slate-900/40 p-3.5 rounded-xl border border-slate-800/60">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>Credenciais &amp; Formação Acadêmica</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(selectedMember.credentials || []).filter(cred => cred.trim() !== '').map((cred, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-200 font-medium"
                    >
                      <GraduationCap className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">Atendimento executivo agendado e confidencial</span>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0b111e] font-display font-bold text-xs transition-colors"
                >
                  Fechar Janela
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
