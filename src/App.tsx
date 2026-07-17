import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TeamSection } from './components/TeamSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { NewsSection } from './components/NewsSection';
import { MarketplaceSection } from './components/MarketplaceSection';
import { BenefitsAndHowItWorks } from './components/BenefitsAndHowItWorks';
import { LeadFormSection } from './components/LeadFormSection';
import { InvestorRegistrationSection } from './components/InvestorRegistrationSection';
import { SocialProofSection } from './components/SocialProofSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AssetDetailModal } from './components/AssetDetailModal';
import { ValuationCalculatorModal } from './components/ValuationCalculatorModal';
import { VisualEditorModal } from './components/VisualEditorModal';
import { useVisualEditor } from './context/VisualEditorContext';
import { AssetOpportunity, AssetCategory } from './types';

export default function App() {
  const [selectedAsset, setSelectedAsset] = useState<AssetOpportunity | null>(null);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState<boolean>(false);
  const { content } = useVisualEditor();

  const currentSelectedAsset = selectedAsset
    ? content.customAssets?.find(a => a.id === selectedAsset.id) || selectedAsset
    : null;

  // Filters forwarded from Hero search directly into the Marketplace
  const [heroSearchQuery, setHeroSearchQuery] = useState<string>('');
  const [heroCategory, setHeroCategory] = useState<AssetCategory>('all');
  const [heroState, setHeroState] = useState<string>('');

  // Auto-filled valuation price if user uses the Calculator
  const [prefilledValuationPrice, setPrefilledValuationPrice] = useState<string>('');

  const handleHeroSearchFilter = (query: string, category: AssetCategory, state: string) => {
    setHeroSearchQuery(query);
    setHeroCategory(category);
    setHeroState(state);
  };

  const handleAnnounceWithValuation = (estimatedRange: string) => {
    setPrefilledValuationPrice(estimatedRange);
    const element = document.getElementById('anunciar');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b111e] text-slate-200 font-sans selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Sticky Header */}
      <Header onOpenCalculator={() => setIsCalculatorOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection onSearchFilter={handleHeroSearchFilter} />

        {/* Corporate Profile Section */}
        <AboutSection />

        {/* Executive Leadership & Team Section */}
        <TeamSection />

        {/* Video Pitch & Teasers Section */}
        <VideoShowcaseSection />

        {/* Advisory Services Section */}
        <ServicesSection />

        {/* Asset Marketplace Grid */}
        <MarketplaceSection
          externalQuery={heroSearchQuery}
          externalCategory={heroCategory}
          externalState={heroState}
          onSelectAsset={(asset) => setSelectedAsset(asset)}
        />

        {/* M&A Market Radar & Landmark News */}
        <NewsSection />

        {/* Benefits & How It Works */}
        <BenefitsAndHowItWorks />

        {/* Seller Lead Capture Form (#anunciar) */}
        <LeadFormSection prefilledPrice={prefilledValuationPrice} />

        {/* Buyer & Investor Club Registration (#investidores) */}
        <InvestorRegistrationSection />

        {/* Social Proof Stats */}
        <SocialProofSection />

        {/* FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {currentSelectedAsset && (
        <AssetDetailModal
          asset={currentSelectedAsset}
          onClose={() => setSelectedAsset(null)}
        />
      )}

      {isCalculatorOpen && (
        <ValuationCalculatorModal
          onClose={() => setIsCalculatorOpen(false)}
          onAnnounceWithValuation={handleAnnounceWithValuation}
        />
      )}

      {/* Floating Visual Editor Panel & Action Bar */}
      <VisualEditorModal />

    </div>
  );
}
