export enum AssetCategory {
  STOCKS = 'Ações Brasileiras',
  STOCKS_BASE10 = 'Ações Base 10 (Acessíveis)',
  FIIS = 'Fundos Imobiliários (FIIs)',
  FIIS_BASE10 = 'FIIs Base 10 (Acessíveis)',
  BANCO_DO_BRASIL = 'Investimentos Banco do Brasil',
  XP_INVESTIMENTOS = 'Investimentos XP',
  NUBANK = 'Investimentos Nubank',
  FUNDS = 'Fundos de Investimento',
  PRIVATE_CREDIT = 'Crédito Privado (CRI/CRA/Debêntures)',
  FIXED_INCOME = 'Renda Fixa (Tesouro/CDB/LCI)',
  ETFS = 'ETFs e Índices',
  GLOBAL = 'Internacional (BDRs/Reits)',
  COMMODITIES = 'Commodities (Ouro/Agro)',
  CRYPTO = 'Criptomoedas'
}

export interface InvestmentRecommendation {
  ticker: string;
  name: string;
  currentPrice: string;
  change24h: string;
  riskLevel: 'Baixo' | 'Médio' | 'Alto';
  rationale: string;
  trend: 'positive' | 'negative' | 'neutral';
  sector: string;
}

export interface MarketAnalysis {
  summary: string;
  sentiment: 'Otimista' | 'Pessimista' | 'Neutro';
  recommendations: InvestmentRecommendation[];
  lastUpdated: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}