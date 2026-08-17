export interface PredictionParams {
  location: string;
  sizeSqFt: number;
  rooms: number;
  employmentRate: number;
  sentiment: 'negative' | 'neutral' | 'positive';
}

export interface HistoricalDataPoint {
  year: string;
  price: number;
}
