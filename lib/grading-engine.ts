export type GradingInputs = {
  centeringScore: number; cornersScore: number; edgesScore: number; surfaceScore: number;
  rawValue: number; psa9Value: number; psa10Value: number; purchasePrice: number;
  gradingFee: number; shippingFee: number; sellingFeePercent: number;
};

export function predictPsa10Probability(i: GradingInputs) {
  const weights = { centering: .32, corners: .25, edges: .18, surface: .25 };
  const quality = i.centeringScore * weights.centering + i.cornersScore * weights.corners + i.edgesScore * weights.edges + i.surfaceScore * weights.surface;
  const probability = Math.max(0.02, Math.min(0.98, (quality - 55) / 45));
  return Math.round(probability * 1000) / 10;
}

export function gradeDecision(i: GradingInputs) {
  const p10 = predictPsa10Probability(i) / 100;
  const p9 = Math.max(0, Math.min(1 - p10, 0.75 - p10 * .25));
  const pRawOrWorse = Math.max(0, 1 - p10 - p9);
  const expectedSale = p10 * i.psa10Value + p9 * i.psa9Value + pRawOrWorse * i.rawValue;
  const fees = expectedSale * (i.sellingFeePercent / 100);
  const totalCost = i.purchasePrice + i.gradingFee + i.shippingFee + fees;
  const expectedProfit = expectedSale - totalCost;
  return {
    psa10Probability: Math.round(p10 * 1000) / 10,
    expectedSale: Math.round(expectedSale * 100) / 100,
    expectedProfit: Math.round(expectedProfit * 100) / 100,
    decision: expectedProfit > 30 && p10 >= .45 ? 'GRADE' : expectedProfit > 10 ? 'MAYBE_GRADE' : 'SELL_RAW'
  };
}
