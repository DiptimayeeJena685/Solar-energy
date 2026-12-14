'use client';

import { useEffect, useMemo, useState } from 'react';
import { Bookmark, RotateCcw, Save } from 'lucide-react';
import { calculateSolarSavings, DEFAULT_CALCULATOR_INPUTS, formatCurrency, formatNumber } from '@/utils/calculations';
import { readStorage, writeStorage } from '@/utils/storage';

const fields = [
  { key: 'monthlyBill', label: 'Monthly electricity bill', min: 1000, max: 100000, step: 500, unit: '₹' },
  { key: 'tariff', label: 'Electricity tariff', min: 3, max: 30, step: .5, unit: '₹ / kWh' },
  { key: 'rooftopArea', label: 'Available rooftop area', min: 10, max: 3000, step: 5, unit: 'm²' },
  { key: 'peakSunHours', label: 'Daily peak sunlight', min: 2, max: 9, step: .1, unit: 'hours' },
];

export default function SolarCalculator({ compact = false }) {
  const [inputs, setInputs] = useState(DEFAULT_CALCULATOR_INPUTS);
  const [saved, setSaved] = useState(false);
  const result = useMemo(() => calculateSolarSavings(inputs), [inputs]);

  useEffect(() => {
    const stored = readStorage('solarvista-calculator', null);
    if (stored) setInputs((current) => ({ ...current, ...stored }));
  }, []);

  const update = (key, value) => setInputs((current) => ({ ...current, [key]: Number(value) }));
  const save = () => { writeStorage('solarvista-calculator', inputs); setSaved(true); window.setTimeout(() => setSaved(false), 2400); };
  const reset = () => { setInputs(DEFAULT_CALCULATOR_INPUTS); setSaved(false); };
  const barHeights = [54, 67, 82, 100, 91, 73, 58];

  return <div className={`calculator-shell ${compact ? 'calculator-shell--compact' : ''}`}>
    <div className="calculator-inputs">
      <span className="eyebrow">Illustrative planning tool</span>
      <h3>Tell us about your energy.</h3>
      {fields.map((field) => <div key={field.key}><label className="calculator-label" htmlFor={`calc-${field.key}`}><span>{field.label}</span><em>{field.unit}</em></label><div className="range-value">{field.key === 'monthlyBill' ? formatCurrency(inputs[field.key]) : `${formatNumber(inputs[field.key], field.key === 'tariff' || field.key === 'peakSunHours' ? 1 : 0)} ${field.unit}`}</div><input id={`calc-${field.key}`} className="range-input" type="range" min={field.min} max={field.max} step={field.step} value={inputs[field.key]} onChange={(e) => update(field.key, e.target.value)} /></div>)}
      <label className="calculator-label" htmlFor="calc-property"><span>Property type</span><em>changes cost model</em></label>
      <div className="segmented" id="calc-property"><button className={inputs.propertyType === 'residential' ? 'active' : ''} onClick={() => setInputs((current) => ({ ...current, propertyType: 'residential' }))}>Residential</button><button className={inputs.propertyType === 'commercial' ? 'active' : ''} onClick={() => setInputs((current) => ({ ...current, propertyType: 'commercial' }))}>Commercial</button></div>
      <div className="calculator-actions"><button className="button button--dark button--compact" onClick={save}><Save size={15} /> Save scenario</button><button className="button button--ghost button--compact" onClick={reset}><RotateCcw size={14} /> Reset</button></div>
      {saved ? <p className="calculator-saved"><Bookmark size={12} /> Saved locally on this device.</p> : null}
      <p className="calculator-footnote">Illustrative assumptions: 82% system efficiency, 0.7 kg CO₂ avoided per generated kWh, and a simplified installation cost model. Not a quote or guarantee.</p>
    </div>
    <div className="calculator-results">
      <span className="eyebrow">Your first view</span>
      <h3>A system sized around your life.</h3>
      <div className="calculator-result-hero"><div><p>Recommended solar capacity</p><strong>{formatNumber(result.recommendedCapacity, 1)} <span>kW</span></strong></div><span className="badge badge--lime">Demo estimate</span></div>
      <div className="calc-chart"><div><div className="calc-bars" aria-label="Illustrative weekly solar production"><span className="calc-bar" style={{ height: `${barHeights[0]}%` }}><span>Mon</span></span><span className="calc-bar" style={{ height: `${barHeights[1]}%` }}><span>Tue</span></span><span className="calc-bar" style={{ height: `${barHeights[2]}%` }}><span>Wed</span></span><span className="calc-bar" style={{ height: `${barHeights[3]}%` }}><span>Thu</span></span><span className="calc-bar" style={{ height: `${barHeights[4]}%` }}><span>Fri</span></span><span className="calc-bar" style={{ height: `${barHeights[5]}%` }}><span>Sat</span></span><span className="calc-bar" style={{ height: `${barHeights[6]}%` }}><span>Sun</span></span></div></div><div className="calc-ring" style={{ background: `conic-gradient(var(--lime) 0 ${Math.min(98, result.selfUse)}%, var(--surface-2) ${Math.min(98, result.selfUse)}% 100%)` }}><strong>{formatNumber(result.selfUse, 0)}%<small>estimated self-use</small></strong></div></div>
      <div className="result-grid"><div className="result-card"><span>Monthly generation</span><strong>{formatNumber(result.monthlyGeneration, 0)} kWh</strong></div><div className="result-card"><span>Monthly savings</span><strong>{formatCurrency(result.monthlySavings)}</strong></div><div className="result-card"><span>Annual savings</span><strong>{formatCurrency(result.annualSavings)}</strong></div><div className="result-card"><span>Install estimate</span><strong>{formatCurrency(result.installationCost)}</strong></div><div className="result-card"><span>Payback estimate</span><strong>{formatNumber(result.paybackYears, 1)} yrs</strong></div><div className="result-card"><span>CO₂ avoided / yr</span><strong>{formatNumber(result.carbonAvoided, 1)} t</strong></div></div>
    </div>
  </div>;
}
