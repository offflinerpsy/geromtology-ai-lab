'use client';

import { useState } from 'react';
import type { Measurement } from '@/lib/calculators';
import { heartRate, lipids, waistRatio } from '@/lib/measurements';
import styles from './measure.module.css';

const fields = {
  lipids: [['Triglycerides', 'mg/dL'], ['HDL cholesterol', 'mg/dL']],
  zone: [['Age', 'years'], ['Resting pulse (optional)', 'bpm']],
  waist: [['Waist', 'in'], ['Height', 'ft'], ['Extra inches', 'in']],
};
const metricFields = {
  lipids: [['Triglycerides', 'mmol/L'], ['HDL cholesterol', 'mmol/L']],
  waist: [['Waist', 'cm'], ['Height', 'cm']],
};

function result(kind: Measurement, metric: boolean, values: string[]) {
  if (!values.some(Boolean)) return 'Enter your measurements to see the result.';
  const [a, b, c] = values.map(Number);
  if (values.some(value => value && !/^(?:\d+\.?\d*|\.\d+)$/.test(value))) return 'Use numbers with a decimal point if needed.';
  if (kind === 'zone') {
    if (!Number.isInteger(a) || a < 18 || a > 100) return 'Enter an adult age from 18 to 100 years.';
    const { tanaka, fox, reserve } = heartRate(a, values[1] ? b : undefined);
    if (values[1] && (!reserve || b <= 0)) return 'Resting pulse must be positive and below the estimated maximum.';
    return <>Tanaka · {tanaka.join('–')} bpm<br/>Fox · {fox.join('–')} bpm
      {reserve && <><br/>Karvonen · {reserve.join('–')} bpm</>}</>;
  }
  if (!(a > 0 && b > 0)) return 'Enter two positive measurements.';
  if (kind === 'lipids') {
    const { mass, molar, band } = lipids(a, b, metric);
    return <>{band} · illustrative band<br/>{mass.toFixed(2)} using mg/dL<br/>{molar.toFixed(2)} using mmol/L</>;
  }
  if (!metric && (!Number.isInteger(b) || c >= 12)) return 'Use whole feet and fewer than 12 extra inches.';
  const { ratio, band } = waistRatio(a, metric ? b : b * 12 + c);
  return <>{ratio.toFixed(3)} · {band}<br/><small>Classification uses the unrounded ratio.</small></>;
}

export default function Inputs({ kind }: { kind: Measurement }) {
  const [metric, setMetric] = useState(false);
  const [values, setValues] = useState(['', '', '']);
  const labels = kind !== 'zone' && metric ? metricFields[kind] : fields[kind];
  const reset = () => setValues(['', '', '']);
  return <section className={styles.panel} aria-label="Calculator">
    {kind !== 'zone' && <fieldset>
      <legend>Units · switching clears entries</legend>
      {(kind === 'waist' ? ['ft / in', 'cm'] : ['mg/dL', 'mmol/L']).map((label, i) =>
        <button type="button" key={label} aria-pressed={metric === Boolean(i)}
          onClick={() => { if (metric !== Boolean(i)) { reset(); setMetric(Boolean(i)); } }}>{label}</button>)}
    </fieldset>}
    {labels.map(([label, unit], i) => <label key={label}>
      {label}
      <span><input inputMode="decimal" autoComplete="off" maxLength={9} value={values[i]}
        onChange={event => setValues(values.map((v, j) => j === i ? event.target.value : v))}/>{unit}</span>
    </label>)}
    <output>{result(kind, metric, values)}</output>
    <button type="button" onClick={reset}>Clear</button>
    <small>Calculated in this tab. Your measurements stay on this device.</small>
  </section>;
}
