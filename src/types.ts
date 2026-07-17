export type AssetCategory = 
  | 'all'
  | 'empresas-venda'
  | 'investimento'
  | 'credito'
  | 'precatorios'
  | 'industriais'
  | 'imoveis'
  | 'participacoes'
  | 'outros'
  | (string & {});

export interface AssetOpportunity {
  id: string;
  code: string;
  title: string;
  category: AssetCategory;
  categoryLabel: string;
  sector: string;
  state: string;
  stateCode: string;
  revenue?: string; // e.g. "R$ 12 MM/ano"
  ebitda?: string;  // e.g. "R$ 2,5 MM"
  price: string;    // e.g. "R$ 18 MM" or "Consulte"
  priceNumeric: number; // For sorting
  summary: string;
  fullDescription: string;
  highlights: string[];
  status: 'Disponível' | 'Em Negociação Privada' | 'Exclusividade';
  confidential: boolean;
  image: string;
  images?: string[];
  createdAt: string;
  ticketMinimum?: string;
  multiple?: string; // e.g. "7.2x EBITDA"
  minFunding?: string; // e.g. "R$ 5,0 MM"
  maxFunding?: string; // e.g. "R$ 100,0 MM"
  term?: string;       // e.g. "60 meses"
  rate?: string;       // e.g. "CDI + 2.5% a.a."
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string; // Lucide icon identifier
  shortDescription: string;
  fullDetails: string;
  deliverables: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface LeadSubmission {
  fullName: string;
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  state: string;
  assetType: string;
  targetPrice: string;
  description: string;
  filesCount: number;
}

export interface InvestorSubmission {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  profileType: 'pf' | 'pj' | 'fundo' | 'family';
  availableCapital: string;
  sectorsOfInterest: string[];
  notes?: string;
}
