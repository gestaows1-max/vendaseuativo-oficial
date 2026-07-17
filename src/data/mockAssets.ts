import { AssetOpportunity, ServiceItem, FaqItem } from '../types';

export const BRAZIL_STATES = [
  { code: 'AC', name: 'Acre' },
  { code: 'AL', name: 'Alagoas' },
  { code: 'AP', name: 'Amapá' },
  { code: 'AM', name: 'Amazonas' },
  { code: 'BA', name: 'Bahia' },
  { code: 'CE', name: 'Ceará' },
  { code: 'DF', name: 'Distrito Federal' },
  { code: 'ES', name: 'Espírito Santo' },
  { code: 'GO', name: 'Goiás' },
  { code: 'MA', name: 'Maranhão' },
  { code: 'MT', name: 'Mato Grosso' },
  { code: 'MS', name: 'Mato Grosso do Sul' },
  { code: 'MG', name: 'Minas Gerais' },
  { code: 'PA', name: 'Pará' },
  { code: 'PB', name: 'Paraíba' },
  { code: 'PR', name: 'Paraná' },
  { code: 'PE', name: 'Pernambuco' },
  { code: 'PI', name: 'Piauí' },
  { code: 'RJ', name: 'Rio de Janeiro' },
  { code: 'RN', name: 'Rio Grande do Norte' },
  { code: 'RS', name: 'Rio Grande do Sul' },
  { code: 'RO', name: 'Rondônia' },
  { code: 'RR', name: 'Roraima' },
  { code: 'SC', name: 'Santa Catarina' },
  { code: 'SP', name: 'São Paulo' },
  { code: 'SE', name: 'Sergipe' },
  { code: 'TO', name: 'Tocantins' }
];

export const CATEGORIES_LIST: { id: AssetOpportunity['category']; label: string; icon: string; count: number }[] = [
  { id: 'all', label: 'Todos os Ativos', icon: 'LayoutGrid', count: 19 },
  { id: 'empresas-venda', label: 'Empresas à Venda', icon: 'Building2', count: 7 },
  { id: 'investimento', label: 'Empresas para Investimento', icon: 'TrendingUp', count: 3 },
  { id: 'credito', label: 'Crédito Empresarial', icon: 'Landmark', count: 2 },
  { id: 'precatorios', label: 'Precatórios Federal/Estadual', icon: 'Scale', count: 2 },
  { id: 'industriais', label: 'Ativos Industriais', icon: 'Factory', count: 2 },
  { id: 'imoveis', label: 'Imóveis Corporativos', icon: 'Building', count: 1 },
  { id: 'participacoes', label: 'Participações Societárias', icon: 'Users', count: 1 },
  { id: 'outros', label: 'Outros Ativos Estratégicos', icon: 'Briefcase', count: 1 }
];

export const MOCK_ASSETS: AssetOpportunity[] = [
  {
    id: 'ma-mineracao-to',
    code: 'COD-TO-5501',
    title: 'Mineração de Ouro Aluvionar e Filão (Portaria de Lavra PLG Ativa)',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Mineração e Recursos Naturais',
    state: 'Tocantins',
    stateCode: 'TO',
    revenue: 'R$ 68,0 MM/ano',
    ebitda: 'R$ 28,5 MM/ano',
    price: 'R$ 85,0 MM',
    priceNumeric: 85000000,
    summary: 'Jazida aurífera em operação no estado do Tocantins (TO), com direitos minerais e portaria de lavra 100% regularizados na ANM (Agência Nacional de Mineração) e licenças ambientais vigentes.',
    fullDescription: 'Ativo de mineração em plena operação na região do Tocantins. Área com mais de 3.200 hectares com pesquisa geológica certificada (padrão NI 43-101 / JORC), teor médio de 2,8g a 4,5g por tonelada de minério. Planta de beneficiamento gravimétrico e lixiviação instalada e operando com capacidade de processamento de 1.200 toneladas/dia. Acesso facilitado por rodovias pavimentadas, subestação de energia própria ligada ao grid nacional e captação de água outorgada. Baixo custo operacional (AISC) e alto potencial de expansão das reservas cubadas por prospecção profunda.',
    highlights: [
      'Direitos minerais e Portaria de Lavra definitivos e 100% regularizados junto à ANM',
      'Planta de beneficiamento gravimétrico e lixiviação com capacidade de 1.200 t/dia em operação',
      'Pesquisa geológica certificada com teor médio de 2,8g a 4,5g/t e reservas cubadas de alta longevidade',
      'Margem EBITDA operacional superior a 41% com baixo custo de extração (AISC otimizado)'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
      'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-heavy-machinery-excavating-41712-large.mp4',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2026-07-01',
    multiple: '3.0x EBITDA'
  },
  {
    id: 'ma-metal-01',
    code: 'COD-SP-9402',
    title: 'Indústria Metalúrgica de Autopeças Tier 1',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Metalurgia / Automotivo',
    state: 'São Paulo',
    stateCode: 'SP',
    revenue: 'R$ 48,5 MM/ano',
    ebitda: 'R$ 8,2 MM/ano',
    price: 'R$ 45,0 MM',
    priceNumeric: 45000000,
    summary: 'Empresa consolidada com 25 anos de mercado, fornecedora homologada de grandes montadoras automotivas e agrícolas com contratos de longo prazo.',
    fullDescription: 'Ativo industrial de alta tecnologia localizado no interior de São Paulo em parque próprio de 14.000m². Parque de maquinário automatizado com células robotizadas de solda e estampagem pesada. Certificações ISO 9001 e IATF 16949 ativas. Baixo endividamento bancário e gestão executiva de mercado pronta para transição.',
    highlights: [
      'Contratos de fornecimento plurianuais com montadoras Tier 1',
      'Parque fabril de 14.000m² avaliado em R$ 15 MM incluso na transação',
      'Margem EBITDA sólida e recorrente de ~17%',
      'Equipe técnica e diretoria operacional que permanece na transação'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      'https://assets.mixkit.co/videos/preview/mixkit-business-people-walking-in-a-corporate-building-42646-large.mp4',
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-15',
    multiple: '5.4x EBITDA'
  },
  {
    id: 'ma-saas-02',
    code: 'COD-PR-8104',
    title: 'SaaS B2B de Gestão Logística e Roteirização IA',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Tecnologia / Software',
    state: 'Paraná',
    stateCode: 'PR',
    revenue: 'R$ 14,2 MM/ano (ARR)',
    ebitda: 'R$ 4,8 MM/ano',
    price: 'R$ 38,0 MM',
    priceNumeric: 38000000,
    summary: 'Software SaaS proprietário com receita 100% recorrente, atendendo mais de 450 transportadoras e grandes operadores logísticos em todo o Sul/Sudeste.',
    fullDescription: 'Plataforma em nuvem com algoritmos proprietários de otimização de frota e rastreamento IoT. Churn anual inferior a 3.5% e Net Revenue Retention (NRR) de 118%. Crescimento orgânico consistente superior a 35% ao ano nos últimos 3 anos.',
    highlights: [
      'Receita Anual Recorrente (ARR) de R$ 14.2 milhões com 34% de margem EBITDA',
      'Mais de 450 clientes ativos corporativos de médio e grande porte',
      'Propriedade intelectual de algoritmos de roteirização com inteligência artificial',
      'Possibilidade de aquisição de 100% ou controle (80%)'
    ],
    status: 'Exclusividade',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
      'https://assets.mixkit.co/videos/preview/mixkit-modern-office-with-glass-walls-41484-large.mp4',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-20',
    multiple: '7.9x EBITDA'
  },
  {
    id: 'ma-agro-03',
    code: 'COD-MT-7210',
    title: 'Grupo Agroindustrial de Armazenagem e Grãos',
    category: 'investimento',
    categoryLabel: 'Empresas para Investimento',
    sector: 'Agronegócio / Logística',
    state: 'Mato Grosso',
    stateCode: 'MT',
    revenue: 'R$ 180,0 MM/ano',
    ebitda: 'R$ 22,5 MM/ano',
    price: 'R$ 40,0 MM (Aporte de Mezanino)',
    priceNumeric: 40000000,
    summary: 'Busca investidor financeiro ou fundo para expansão da capacidade estática de silos em eixo rodoviário estratégico de escoamento agrícola.',
    fullDescription: 'Grupo com 4 unidades de recebimento e beneficiamento de soja e milho estrategicamente localizados ao longo da BR-163. Operação busca aporte primário para dobrar capacidade de armazenagem e expansão de financiamento de insumos (barter).',
    highlights: [
      'Localização geográfica imbatível no coração da produção de grãos de MT',
      'Carteira de produtores fidelizada com mais de 30.000 hectares contratados',
      'Garantias reais robustas (imóveis industriais e recebíveis agrícolas)',
      'Governança estruturada auditada por Big Four'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-18'
  },
  {
    id: 'ma-saude-04',
    code: 'COD-RJ-5501',
    title: 'Rede de Clínicas de Diagnóstico por Imagem e Laboratório',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Saúde / Medicina',
    state: 'Rio de Janeiro',
    stateCode: 'RJ',
    revenue: 'R$ 28,0 MM/ano',
    ebitda: 'R$ 6,1 MM/ano',
    price: 'R$ 32,0 MM',
    priceNumeric: 32000000,
    summary: 'Rede de 5 unidades premium na capital fluminense, com equipamentos de ressonância magnética e tomografia de última geração quitados.',
    fullDescription: 'Atendimento credenciado com todos os principais convênios médicos do país e forte fluxo particular. Parque tecnológico modernizado com inteligência artificial para laudos rápidos. Operação sem contingências jurídicas relevantes.',
    highlights: [
      '5 unidades estrategicamente situadas em pontos nobres do Rio de Janeiro',
      'Mais de 180.000 exames realizados anualmente',
      'Equipamentos de ressonância de alto campo 100% quitados e em garantia',
      'Sinergia imediata para grandes redes hospitalares ou fundos de Private Equity'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-25',
    multiple: '5.2x EBITDA'
  },
  {
    id: 'ma-precatorio-05',
    code: 'COD-DF-1092',
    title: 'Precatório Federal Natureza Alimentar - TRF1',
    category: 'precatorios',
    categoryLabel: 'Precatórios',
    sector: 'Ativos Judiciais',
    state: 'Distrito Federal',
    stateCode: 'DF',
    price: 'R$ 14,5 MM (Face Value: R$ 21,8 MM)',
    priceNumeric: 14500000,
    summary: 'Precatório federal alimentar incontroverso inscrito no orçamento de 2026, com deságio atrativo para compensação tributária ou rentabilidade.',
    fullDescription: 'Ativo judicial federal sem discussão de mérito ou pendência recursal, titularidade única de servidor público federal aposentado. Certidão de regularidade fiscal emitida, excelente para fundos FIDC ou empresas com grande exposição a impostos federais.',
    highlights: [
      'Deságio negociável na faixa de 33% sobre o valor de face atualizado',
      'Natureza Alimentar Federal (prioridade na fila de pagamentos)',
      'Auditoria jurídica completa com Due Diligence pré-aprovada por escritório parceiro',
      'Transação rápida com cessão de crédito em cartório por escritura pública'
    ],
    status: 'Disponível',
    confidential: false,
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-28'
  },
  {
    id: 'ma-cred-06',
    code: 'COD-SC-3341',
    title: 'Operação de Crédito Estruturado CRA / Debêntures (Indústria Têxtil)',
    category: 'credito',
    categoryLabel: 'Crédito Empresarial',
    sector: 'Têxtil / Exportação',
    state: 'Santa Catarina',
    stateCode: 'SC',
    revenue: 'R$ 110,0 MM/ano',
    ebitda: 'R$ 18,0 MM/ano',
    price: 'Captação: R$ 25,0 MM',
    priceNumeric: 25000000,
    minFunding: 'R$ 15,0 MM',
    maxFunding: 'R$ 30,0 MM',
    term: '60 meses',
    rate: 'CDI + 4,2% a.a.',
    summary: 'Indústria exportadora catarinense busca emissão de debêntures com garantia imobiliária (alienação fiduciária de planta fabril avaliada em R$ 45 MM).',
    fullDescription: 'Empresa líder na fabricação de tecidos técnicos com forte exportação para EUA e Europa (receita dolarizada de 40%). Operação visa alongamento de perfil de dívida e aquisição de teares alemães de alta produtividade. Remuneração sugerida: CDI + 4,2% a.a.',
    highlights: [
      'Garantia real imobiliária com índice de cobertura LTV de 180%',
      'Receita em dólar provê proteção natural contra oscilações cambiais',
      'Rating de crédito interno BBB+ com histórico de inadimplência zero',
      'Prazo proposto de 60 meses com carência de 12 meses para principal'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-22'
  },
  {
    id: 'ma-ind-07',
    code: 'COD-MG-4412',
    title: 'Planta Industrial Metalmecânica Desativada + Terreno 50.000m²',
    category: 'industriais',
    categoryLabel: 'Ativos Industriais',
    sector: 'Infraestrutura / Industrial',
    state: 'Minas Gerais',
    stateCode: 'MG',
    price: 'R$ 22,0 MM',
    priceNumeric: 22000000,
    summary: 'Complexo industrial moderno em Betim/MG próximo a rodovias federais, galpão de 12.000m² com pontes rolantes de até 30 toneladas.',
    fullDescription: 'Ativo ideal para instalação imediata de indústrias pesadas, centros de distribuição ou siderurgia. Subestação elétrica própria de 5 MVA instalada, piso de alta capacidade de carga (8 ton/m²) e poço artesiano outorgado com vazão de 40.000 litros/hora.',
    highlights: [
      'Terreno plano de 50.000m² com 12.000m² de área construída em pré-moldado',
      'Equipado com 4 pontes rolantes em perfeito estado operacional',
      'Subestação de energia própria de 5 MVA e poço artesiano homologado',
      'Pronto para ocupação imediata sem débitos fiscais ou trabalhistas vinculados'
    ],
    status: 'Disponível',
    confidential: false,
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-19'
  },
  {
    id: 'ma-varejo-08',
    code: 'COD-SP-6019',
    title: 'Rede de Supermercados Gourmet de Bairro (8 Lojas)',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Varejo Alimentício',
    state: 'São Paulo',
    stateCode: 'SP',
    revenue: 'R$ 135,0 MM/ano',
    ebitda: 'R$ 11,5 MM/ano',
    price: 'R$ 52,0 MM',
    priceNumeric: 52000000,
    summary: 'Rede supermercadista de alto padrão localizada em bairros nobres da Grande São Paulo com excelente ticket médio e adega especializada.',
    fullDescription: 'Marca fortíssima junto ao público AB, com padaria artesanal e rotisseria própria de alta margem. Centro de distribuição próprio alugado estrategicamente no Rodoanel. Venda por motivos de sucessão familiar.',
    highlights: [
      '8 lojas físicas reformadas nos últimos 2 anos com equipamentos de refrigeração eficientes',
      'Forte operação de e-commerce e delivery próprio representando 18% das vendas',
      'Margem bruta acima da média do setor (31%) devido aos produtos importados e perecíveis premium',
      'Nenhum passivo bancário de curto prazo relevante'
    ],
    status: 'Em Negociação Privada',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-10',
    multiple: '4.5x EBITDA'
  },
  {
    id: 'ma-imovel-09',
    code: 'COD-PR-9011',
    title: 'Edifício Corporativo AAA Triplo em Curitiba (Renda de 9,8% a.a.)',
    category: 'imoveis',
    categoryLabel: 'Imóveis Corporativos',
    sector: 'Real Estate / Corporativo',
    state: 'Paraná',
    stateCode: 'PR',
    price: 'R$ 68,0 MM',
    priceNumeric: 68000000,
    summary: 'Prédio comercial monousuário locado para multinacional de tecnologia em contrato atípico de 10 anos (Built to Suit residual).',
    fullDescription: 'Edifício com certificação LEED Gold no Batel, 6.400m² de ABL, estacionamento para 180 veículos e geradores para 100% da carga. Fluxo de caixa limpo e garantido por fiança bancária de banco de primeira linha.',
    highlights: [
      'Cap Rate contratado de aproximadamente 9,8% ao ano corrigido pelo IPCA',
      'Inquilino multinacional com faturamento global na casa de bilhões de dólares',
      'Sem vacância ou custos de manutenção estrutural a cargo do locador',
      'Oportunidade ideal para Fundos Imobiliários (FIIs) ou Family Offices'
    ],
    status: 'Disponível',
    confidential: false,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    createdAt: '2025-06-14'
  },
  {
    id: 'ma-part-10',
    code: 'COD-RS-2201',
    title: 'Venda de Participação Minoritária (30%) em Operadora de Telecom ISP',
    category: 'participacoes',
    categoryLabel: 'Participações Societárias',
    sector: 'Telecomunicações / Fibra Óptica',
    state: 'Rio Grande do Sul',
    stateCode: 'RS',
    revenue: 'R$ 62,0 MM/ano',
    ebitda: 'R$ 24,0 MM/ano',
    price: 'R$ 28,0 MM (30% das cotas)',
    priceNumeric: 28000000,
    summary: 'Provedor de internet fibra óptica FTTH líder em 14 municípios gaúchos, com mais de 75.000 assinantes residenciais e corporativos ativos.',
    fullDescription: 'Rede 100% fibra própria com mais de 3.200 km de backbone e redes de acesso. ARPU estável de R$ 98,00 e infraestrutura redundante. Aporte visa consolidação inorgânica (aquisição de 3 ISPs vizinhos menores).',
    highlights: [
      'Mais de 75.000 clientes ativos com baixíssimo índice de cancelamento',
      'Margem EBITDA excepcional de 38,7%',
      'Acionistas majoritários experientes com histórico comprovado de crescimento',
      'Assento no Conselho de Administração e pacto de acionistas de proteção'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-27',
    multiple: '3.8x EBITDA'
  },
  {
    id: 'ma-edu-11',
    code: 'COD-SP-1144',
    title: 'Faculdade Particular de Medicina e Cursos da Saúde',
    category: 'empresas-venda',
    categoryLabel: 'Empresas à Venda',
    sector: 'Educação Superior',
    state: 'São Paulo',
    stateCode: 'SP',
    revenue: 'R$ 72,0 MM/ano',
    ebitda: 'R$ 21,5 MM/ano',
    price: 'R$ 130,0 MM',
    priceNumeric: 130000000,
    summary: 'Instituição de ensino superior credenciada com nota máxima no MEC (CC 5), com 120 vagas anuais autorizadas para Medicina e cursos da saúde.',
    fullDescription: 'Campus próprio moderno com laboratórios de anatomia e simulação realística de nível internacional. Parceria de internato firmada com 4 hospitais regionais de grande porte. Inadimplência inferior a 2%.',
    highlights: [
      '120 vagas de Medicina autorizadas com processo seletivo concorrido (15 candidatos/vaga)',
      'Margem operacional líquida e previsibilidade de receita em contratos de 6 anos',
      'Sem passivo fiscal ou tributário pendente',
      'Ativo cobiçado por grandes grupos educacionais de capital aberto'
    ],
    status: 'Exclusividade',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-08',
    multiple: '6.0x EBITDA'
  },
  {
    id: 'ma-outros-12',
    code: 'COD-BA-7731',
    title: 'Concessão PCH (Pequena Central Hidrelétrica) em Operação 12 MW',
    category: 'outros',
    categoryLabel: 'Outros Ativos',
    sector: 'Energia Renovável',
    state: 'Bahia',
    stateCode: 'BA',
    revenue: 'R$ 21,0 MM/ano',
    ebitda: 'R$ 16,5 MM/ano',
    price: 'R$ 95,0 MM',
    priceNumeric: 95000000,
    summary: 'Usina hidrelétrica em operação com PPA (Contrato de Compra e Venda de Energia) assinado no mercado livre por mais 14 anos com indexação ao IGPM.',
    fullDescription: 'Ativo gerador de energia limpa com turbinas Kaplan em excelente estado de conservação, outorga da ANEEL válida até 2048. Custos de O&M (operação e manutenção) extremamente otimizados, gerando caixa livre robusto mensalmente.',
    highlights: [
      'Geração média de 7,8 MW médios garantidos por histórico hidrológico de 10 anos',
      'EBITDA margem na casa de 78% (característico de ativos hidrelétricos consolidados)',
      'Contrato de longo prazo com consumidor eletrointensivo com rating AA',
      'Estruturada em SPE (Sociedade de Propósito Específico) limpa'
    ],
    status: 'Disponível',
    confidential: true,
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80'
    ],
    createdAt: '2025-06-26'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'venda-empresas',
    title: 'Venda de Empresas (Sell-Side Advisory)',
    iconName: 'Building2',
    shortDescription: 'Avaliação estratégica (Valuation), elaboração do teaser corporativo, info memo confidencial e condução de negociações até o fechamento.',
    fullDetails: 'Nossa equipe atua em todo o ciclo de alienação da sua empresa. Realizamos o diagnóstico financeiro detalhado, estruturação de Valuation por Fluxo de Caixa Descontado e Múltiplos, elaboração de memorando de informações (CIM), prospecção confidencial em nossa base com +500 fundos e players estratégicos, e negociação de contratos (MOU, SPA e Acordo de Acionistas).',
    deliverables: [
      'Laudo de Valuation (DCF e Múltiplos de Transação)',
      'Teaser Confidencial e Information Memorandum (CIM)',
      'Organização e coordenação de Virtual Data Room (VDR)',
      'Suporte na negociação do Term Sheet e contrato de compra e venda (SPA)'
    ]
  },
  {
    id: 'compra-empresas',
    title: 'Compra de Empresas (Buy-Side Advisory)',
    iconName: 'Search',
    shortDescription: 'Mapeamento de alvos estratégicos, análise preliminar de sinergias, auditoria de mercado e representação do comprador.',
    fullDetails: 'Para investidores corporativos, fundos de Private Equity ou empresários buscando expansão inorgânica, mapeamos ativamente o mercado brasileiro em busca de ativos que se encaixem exatamente na tese de investimento. Conduzimos a abordagem confidencial com os acionistas dos alvos, avaliamos riscos e estruturamos a oferta aquisitiva.',
    deliverables: [
      'Mapeamento de mercado (Long List e Short List de targets)',
      'Abordagem sigilosa de acionistas sem revelar o comprador inicialmente',
      'Avaliação prévia e modelagem de sinergias operacionais',
      'Coordenação de Due Diligence contábil, jurídica e tributária'
    ]
  },
  {
    id: 'ma-fusoes',
    title: 'Fusões e Joint Ventures (M&A)',
    iconName: 'Handshake',
    shortDescription: 'Estruturação de alianças estratégicas, trocas de ações (share swap), fusões horizontais/verticais e governança corporativa.',
    fullDetails: 'Em operações complexas de união de negócios ou constituição de Joint Ventures estratégicas, harmonizamos os interesses dos sócios, definimos paridades contábeis e econômicas, e desenhamos o modelo de governança corporativa para garantir o sucesso sustentável da nova entidade combinada.',
    deliverables: [
      'Definição de paridade de troca de participações societárias',
      'Estruturação de Acordo de Acionistas e regras de saída (Tag-along / Drag-along)',
      'Modelagem tributária da reestruturação societária',
      'Plano de integração operacional e cultural'
    ]
  },
  {
    id: 'captacao-recursos',
    title: 'Captação de Recursos & Crédito Estruturado',
    iconName: 'Coins',
    shortDescription: 'Emissão de Debêntures, CRIs, CRAs, FIDC, Project Finance e dívida corporativa junto a fundos de crédito e bancos de investimento.',
    fullDetails: 'Apoiamos empresas com faturamento acima de R$ 20 MM na captação de recursos de médio e longo prazo com custos competitivos. Evitamos a dependência exclusiva de linhas tradicionais de varejo bancário, conectando a empresa diretamente ao mercado de capitais e fundos de crédito estruturado (Special Situations e Mezanino).',
    deliverables: [
      'Diagnóstico de estrutura de capital e capacidade de alavancagem',
      'Estruturação de recebíveis (FIDC) ou títulos securitizados (CRA/CRI)',
      'Roadshow com gestoras de crédito e bancas de investimento',
      'Assessoria na negociação de taxas, covenants e garantias'
    ]
  },
  {
    id: 'fundos-investimento',
    title: 'Conexão com Fundos & Private Equity',
    iconName: 'BarChart3',
    shortDescription: 'Acesso direto a gestoras de Private Equity, Venture Capital, Family Offices nacionais e internacionais para rodadas de aporte.',
    fullDetails: 'Nosso relacionamento institucional contínuo com mais de 320 fundos de investimento no Brasil, Estados Unidos e Europa permite apresentar sua tese de crescimento diretamente aos decisores (Partners e Managing Directors), maximizando o valuation e garantindo smart money com contribuição estratégica de governança.',
    deliverables: [
      'Preparação do Pitch Deck executivo e modelo financeiro de 5 anos',
      'Curadoria de fundos alinhados ao setor e estágio de maturação da empresa',
      'Agendamento e acompanhamento de reuniões executivas',
      'Assessoria na estruturação de rodadas primárias e secundárias'
    ]
  },
  {
    id: 'precatorios',
    title: 'Monetização de Precatórios e Direitos Creditórios',
    iconName: 'Scale',
    shortDescription: 'Compra, venda, antecipação e estruturação fiscal de precatórios federais e estaduais com segurança jurídica.',
    fullDetails: 'Conectamos titulares de precatórios federais e estaduais a fundos compradores institucionais que garantem liquidez à vista com os menores deságios do mercado. Também assessoramos empresas que desejam adquirir precatórios com deságio para pagamento de outorgas ou quitação de dívidas tributárias.',
    deliverables: [
      'Auditoria de higidez jurídica e preferência orçamentária do precatório',
      'Cotação competitiva com múltiplos fundos para obtenção do melhor preço',
      'Elaboração de escritura pública de cessão de crédito em cartório',
      'Acompanhamento da homologação judicial no tribunal de origem'
    ]
  },
  {
    id: 'ativos-empresariais',
    title: 'Intermediação de Ativos Industriais & Imobiliários',
    iconName: 'Factory',
    shortDescription: 'Desmobilização de plantas fabris, galpões logísticos, maquinário industrial pesado e imóveis corporativos de renda.',
    fullDetails: 'Para empresas em reestruturação ou desmobilização patrimonial, atuamos como canal comercial executivo para venda rápida e sigilosa de ativos imobiliários corporativos, terrenos industriais, portfólios de marcas/patentes e parques fabris completos.',
    deliverables: [
      'Avaliação patrimonial por engenharia especializada',
      'Campanha direcionada a indústrias congêneres e fundos imobiliários (FIIs)',
      'Estruturação de operações Sale & Leaseback (venda com locação reversa)',
      'Negociação com liquidez assegurada'
    ]
  },
  {
    id: 'consultoria-financeira',
    title: 'Consultoria Financeira Especial & Valuation',
    iconName: 'TrendingUp',
    shortDescription: 'Reestruturação de passivos, turn-around, preparação contábil pré-M&A e laudos de avaliação independentes.',
    fullDetails: 'Antes de levar uma empresa ao mercado de M&A, é fundamental realizar o "grooming" (preparação): saneamento de contingências, reclassificação contábil de despesas de acionistas (add-backs ao EBITDA) e laudo de Valuation independente para respaldar a pedida financeira.',
    deliverables: [
      'Laudo de Valuation executivo certificado',
      'Ajuste contábil de EBITDA normalizado (EBITDA Ajustado)',
      'Plano de otimização fiscal e sucessória pré-transação',
      'Assessoria em renegociação bancária de longo prazo'
    ]
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Venda de Empresas',
    question: 'Como funciona o processo de venda de uma empresa com a WS M&A Consultant?',
    answer: 'O processo inicia-se com uma reunião inicial sigilosa para entender o momento do sócio e da empresa. Em seguida, assinamos um NDA (Acordo de Confidencialidade) e elaboramos o Valuation e o material descritivo confidencial (Teaser e CIM). Selecionamos da nossa base os potenciais compradores mais qualificados e conduzimos as reuniões iniciais sem revelar a identidade da sua empresa até que o interessado assine o NDA e demonstre capacidade financeira real.'
  },
  {
    id: 'faq-2',
    category: 'Confidencialidade',
    question: 'Como vocês garantem que clientes, funcionários e concorrentes não saibam da venda?',
    answer: 'A confidencialidade é o nosso pilar central. Nos anúncios em nossa plataforma e materiais iniciais, usamos descrições genéricas do setor e região (ex: "Indústria Metalúrgica no Interior de SP"), sem citar nome, CNPJ, marcas ou endereço exato. Qualquer interessado é obrigado a assinar um rigoroso Acordo de Confidencialidade (NDA) e passar por nossa checagem antes de receber o Information Memorandum com a identificação.'
  },
  {
    id: 'faq-3',
    category: 'Custos e Remuneração',
    question: 'Qual é o modelo de remuneração pelos serviços de intermediação?',
    answer: 'Trabalhamos predominantemente no modelo "Success Fee" (taxa de sucesso paga no momento do fechamento e recebimento dos recursos pela venda ou captação), alinhando 100% dos nossos interesses aos do cliente. Em operações de maior complexidade que exijam preparação extensa de Valuation ou Data Room, pode ser acordado um pequeno "Retainer Fee" (honorário de preparação) abatido na taxa final.'
  },
  {
    id: 'faq-4',
    category: 'Captação de Recursos',
    question: 'Qual o perfil de empresa e faturamento mínimo para captação de recursos ou dívida?',
    answer: 'Atendemos prioritariamente empresas de médio e grande porte com faturamento anual superior a R$ 10 milhões para operações de crédito estruturado (CRA, CRI, FIDC, Debêntures) ou equity com fundos de investimento. Para empresas em rápido crescimento (scale-ups), avaliamos a métrica de crescimento e recorrência de receita.'
  },
  {
    id: 'faq-5',
    category: 'Precatórios',
    question: 'Como é calculada a cotação e o deságio na compra e venda de precatórios?',
    answer: 'O deságio depende de 4 fatores principais: a natureza do precatório (Alimentar ou Comum), o ente devedor (Federal tem o menor deságio; Estaduais e Municipais variam conforme o estado), o ano de previsão orçamentária e a ausência de pendências jurídicas ou penhoras. A WS M&A conecta o credor a múltiplos fundos para garantir a melhor cotação à vista.'
  },
  {
    id: 'faq-6',
    category: 'Prazos de Operação',
    question: 'Quanto tempo demora, em média, para concluir uma operação de M&A ou captação?',
    answer: 'Uma operação estruturada de venda de empresa leva em média de 6 a 12 meses desde a preparação inicial, roadshow, emissão de propostas vinculantes, Due Diligence até o closing formal. Operações de captação de crédito estruturado ou venda de precatórios costumam ser mais ágeis, variando entre 30 e 90 dias.'
  }
];
