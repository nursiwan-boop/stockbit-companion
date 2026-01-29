
export enum UserProfile {
  INVESTOR = 'INVESTOR',
  TRADER = 'TRADER',
  NONE = 'NONE'
}

export enum MarketCondition {
  GOOD = 'GOOD',
  NEUTRAL = 'NEUTRAL',
  BAD = 'BAD'
}

export interface StockData {
  ticker: string;
  revenue: number;
  netIncome: number;
  liabilities: number;
  assets: number;
  per: number;
  pbv: number;
  roe: number;
  sector: string;
}

export interface MacroIndicators {
  biRate: number;
  inflation: number;
  rupiahRate: number;
  gdpGrowth: number;
}
