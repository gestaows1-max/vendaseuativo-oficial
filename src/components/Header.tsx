import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck, Calculator, Sparkles } from 'lucide-react';
import { LogoWS } from './LogoWS';

interface HeaderProps {
  onOpenCalculator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCalculator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Oportunidades', href: '#oportunidades' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Equipe', href: '#equipe' },
    { label: 'Notícias M&A', href: '#noticias' },
    { label: 'Investidores', href: '#investidores' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b111e]/95 backdrop-blur-md py-3 shadow-xl border-b border-slate-800/80'
          : 'bg-gradient-to-b from-[#0b111e]/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center transition-transform hover:scale-[1.02]">
            <LogoWS />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/50 rounded-lg transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-all"
              title="Calcular estimativa de Valuation"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>Valuation IA</span>
            </button>

            <a
              href="#anunciar"
              className="relative group inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0b111e] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 rounded-lg shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5 font-display font-bold">
                <Sparkles className="w-3.5 h-3.5" /> Anunciar Ativo
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenCalculator}
              className="p-2 text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg"
              title="Calcular Valuation"
            >
              <Calculator className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white bg-slate-800/80 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b111e]/98 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200 shadow-2xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:text-amber-400 hover:bg-slate-800/60 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg"
            >
              <Calculator className="w-4 h-4" />
              Calculadora de Valuation M&A
            </button>

            <a
              href="#anunciar"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wider text-[#0b111e] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 rounded-lg shadow-lg shadow-amber-500/20"
            >
              <Sparkles className="w-4 h-4" />
              Anunciar Seu Ativo Agora
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
