export const DEFAULT_CALCULATOR_INPUTS = {
  monthlyBill: 12000,
  tariff: 8.5,
  rooftopArea: 80,
  peakSunHours: 5,
  propertyType: 'residential',
  efficiency: 0.82,
};

const safeNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

export function calculateSolarSavings(rawInputs = {}) {
  const inputs = { ...DEFAULT_CALCULATOR_INPUTS, ...rawInputs };
  const monthlyBill = Math.max(0, safeNumber(inputs.monthlyBill));
  const tariff = Math.max(0.01, safeNumber(inputs.tariff, 8.5));
  const rooftopArea = Math.max(1, safeNumber(inputs.rooftopArea, 80));
  const peakSunHours = Math.min(12, Math.max(1, safeNumber(inputs.peakSunHours, 5)));
  const efficiency = Math.min(1, Math.max(0.5, safeNumber(inputs.efficiency, 0.82)));
  const propertyType = inputs.propertyType === 'commercial' ? 'commercial' : 'residential';

  const usableAreaFactor = propertyType === 'commercial' ? 0.92 : 0.86;
  const roofCapacity = rooftopArea * usableAreaFactor * 0.14;
  const monthlyUsage = monthlyBill / tariff;
  const billDrivenCapacity = monthlyUsage / (peakSunHours * 30 * efficiency);
  const recommendedCapacity = Math.max(0.5, Math.min(roofCapacity, billDrivenCapacity * 0.92));
  const monthlyGeneration = recommendedCapacity * peakSunHours * 30 * efficiency;
  const usableGeneration = Math.min(monthlyGeneration, monthlyUsage * 0.98);
  const monthlySavings = usableGeneration * tariff;
  const annualSavings = monthlySavings * 12;
  const costPerKw = propertyType === 'commercial' ? 62000 : 70000;
  const installationCost = recommendedCapacity * costPerKw;
  const paybackYears = annualSavings > 0 ? installationCost / annualSavings : 0;
  const annualGeneration = usableGeneration * 12;
  const carbonAvoided = annualGeneration * 0.7 / 1000;
  const selfUse = monthlyBill > 0 ? Math.min(98, (monthlySavings / monthlyBill) * 100) : 0;

  return {
    recommendedCapacity,
    monthlyGeneration: usableGeneration,
    monthlySavings,
    annualSavings,
    installationCost,
    paybackYears,
    carbonAvoided,
    annualGeneration,
    selfUse,
    assumptions: {
      systemEfficiency: efficiency,
      carbonFactor: 0.7,
      costPerKw,
      usableAreaFactor,
    },
  };
}

export function formatCurrency(value, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Math.max(0, safeNumber(value)));
}

export function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(Math.max(0, safeNumber(value)));
}
