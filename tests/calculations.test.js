import { calculateSolarSavings, DEFAULT_CALCULATOR_INPUTS } from '@/utils/calculations';

describe('calculateSolarSavings', () => {
  it('returns a bounded, positive recommendation for the default scenario', () => {
    const result = calculateSolarSavings(DEFAULT_CALCULATOR_INPUTS);
    expect(result.recommendedCapacity).toBeGreaterThan(0);
    expect(result.monthlyGeneration).toBeGreaterThan(0);
    expect(result.monthlySavings).toBeLessThanOrEqual(DEFAULT_CALCULATOR_INPUTS.monthlyBill);
    expect(result.paybackYears).toBeGreaterThan(0);
    expect(result.carbonAvoided).toBeGreaterThan(0);
  });

  it('guards empty or negative inputs without producing invalid values', () => {
    const result = calculateSolarSavings({ monthlyBill: -100, tariff: 0, rooftopArea: -40, peakSunHours: -2, efficiency: 5 });
    expect(result.recommendedCapacity).toBeGreaterThan(0);
    expect(Number.isFinite(result.monthlySavings)).toBe(true);
    expect(result.monthlySavings).toBeGreaterThanOrEqual(0);
    expect(result.paybackYears).toBe(0);
  });
});
