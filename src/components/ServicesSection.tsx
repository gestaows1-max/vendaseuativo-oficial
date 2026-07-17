import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  Handshake, 
  Coins, 
  BarChart3, 
  Scale, 
  Factory, 
  TrendingUp, 
  ChevronRight, 
  X, 
  CheckCircle2 
} from 'lucide-react';
import { SERVICES_DATA } from '../data/mockAssets';
import { ServiceItem } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-6 h-6 text-amber-400" />,
  Search: <Search className="w-6 h-6 text-amber-400" />,
  Handshake: <Handshake className="w-6 h-6 text-amber-400" />,
  Coins: <Coins className="w-6 h-6 text-amber-400" />,
  BarChart3: <BarChart3 className="w-6 h-6 text-amber-400" />,
  Scale: <Scale className="w-6 h-6 text-amber-400" />,
  Factory: <Factory className="w-6 h-6 text-amber-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-amber-400" />
};

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="servicos" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Expertise Institucional
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Nossos Serviços
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Soluções completas e estruturadas para alienação societária, aquisição estratégica, captação de dívida e gestão de ativos corporativos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#0b111e] border border-slate-800 flex items-center justify-center mb-5 group-hover:border-amber-500/40 transition-colors">
                  {iconMap[service.iconName] || <Building2 className="w-6 h-6 text-amber-400" />}
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:text-amber-300">
                <span>Ver metodologia</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b111e]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                {iconMap[selectedService.iconName]}
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Assessoria Especializada
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              {selectedService.fullDetails}
            </p>

            <div className="space-y-3 mb-8 bg-[#0b111e] p-5 rounded-2xl border border-slate-800">
              <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-amber-300">
                Principais Entregáveis &amp; Etapas:
              </h4>
              <ul className="space-y-2">
                {selectedService.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#anunciar"
                onClick={() => setSelectedService(null)}
                className="flex-1 text-center py-3.5 px-6 rounded-xl font-display font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-[#0b111e] shadow-lg shadow-amber-500/20 hover:scale-[1.01] transition-transform"
              >
                Solicitar Este Serviço
              </a>
              <button
                onClick={() => setSelectedService(null)}
                className="py-3.5 px-6 rounded-xl font-display font-semibold text-xs uppercase tracking-wider bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
