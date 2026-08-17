export interface PredictionParams {
  location: string;
  sizeSqFt: number;
  rooms: number;
  employmentRate: number;
  sentiment: 'negative' | 'neutral' | 'positive';
}

export function simulatePrediction(params: PredictionParams): number {
  // Base model logic
  let basePrice = 12000000;

  // Location multiplier
  const locationMult =
    {
      downtown: 2.0,
      suburb: 1.3,
      rural: 0.85,
    }[params.location] || 1.0;

  // Size contribution (~14,400 INR per sq ft on average)
  const sizeContribution = params.sizeSqFt * 14400;

  // Room contribution (premium for more rooms)
  const roomContribution = params.rooms * 1000000;

  // Employment rate (baseline 95%, every 1% above adds 3%, below subtracts 3%)
  const empDiff = params.employmentRate - 95;
  const empMult = 1 + empDiff * 0.03;

  // Sentiment multiplier
  const sentimentMult =
    {
      negative: 0.88,
      neutral: 1.0,
      positive: 1.12,
    }[params.sentiment] || 1.0;

  const finalPrice =
    (basePrice + sizeContribution + roomContribution) *
    locationMult *
    empMult *
    sentimentMult;

  // Add a tiny bit of random noise for realism
  const noise = (Math.random() - 0.5) * 800000;

return Math.round(finalPrice + noise);
}