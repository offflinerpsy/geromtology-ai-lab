'use client';

import { useState } from 'react';
import type { Measurement } from '@/lib/calculators';
import { egfrCkdEpi2021, heartRate, homaIr, lipids, nonHdl, proteinTarget, waistRatio } from '@/lib/measurements';
import styles from './measure.module.css';

const fields: Record<Measurement, string[][]> = {
  lipids: [['Triglycerides', 'mg/dL'], ['HDL cholesterol', 'mg/dL']],
  zone: [['Age', 'years'], ['Resting pulse (optional)', 'bpm']],
  waist: [['Waist', 'in'], ['Height', 'ft'], ['Extra inches', 'in']],
  homa: [['Fasting glucose', 'mg/dL'], ['Fasting insulin', 'µIU/mL']],
  nonHdl: [['Total cholesterol', 'mg/dL'], ['HDL cholesterol', 'mg/dL'], ['LDL-C (optional)', 'mg/dL']],
  protein: [['Body weight', 'lb'], ['Age', 'years']],
  egfr: [['Serum creatinine', 'mg/dL'], ['Age', 'years']],
};

const metricFields: Partial<Record<Measurement, string[][]>> = {
  lipids: [['Triglycerides', 'mmol/L'], ['HDL cholesterol', 'mmol/L']],
  waist: [['Waist', 'cm'], ['Height', 'cm']],
  homa: [['Fasting glucose', 'mmol/L'], ['Fasting insulin', 'pmol/L']],
  nonHdl: [['Total cholesterol', 'mmol/L'], ['HDL cholesterol', 'mmol/L'], ['LDL-C (optional)', 'mmol/L']],
  protein: [['Body weight', 'kg'], ['Age', 'years']],
  egfr: [['Serum creatinine', 'µmol/L'], ['Age', 'years']],
};

const unitLabels: Partial<Record<Measurement, [string, string]>> = {
  lipids: ['mg/dL', 'mmol/L'],
  waist: ['ft / in', 'cm'],
  homa: ['mg/dL · µIU/mL', 'mmol/L · pmol/L'],
  nonHdl: ['mg/dL', 'mmol/L'],
  protein: ['lb', 'kg'],
  egfr: ['mg/dL', 'µmol/L'],
};

function result(kind: Measurement, metric: boolean, flag: boolean, values: string[]) {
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
  if (kind === 'waist') {
    if (!metric && (!Number.isInteger(b) || c >= 12)) return 'Use whole feet and fewer than 12 extra inches.';
    const { ratio, band } = waistRatio(a, metric ? b : b * 12 + c);
    return <>{ratio.toFixed(3)} · {band}<br/><small>Classification uses the unrounded ratio.</small></>;
  }
  if (kind === 'homa') {
    const { homa, quicki, band } = homaIr(a, b, metric);
    return <>HOMA-IR · {homa.toFixed(2)} ({band})<br/>QUICKI · {quicki.toFixed(3)}<br/><small>Illustrative fasting estimate, not a diagnosis.</small></>;
  }
  if (kind === 'nonHdl') {
    if (a <= b) return 'Total cholesterol must exceed HDL cholesterol.';
    const { mgdl, mmol, remnantMgdl, band } = nonHdl(a, b, metric, values[2] ? c : undefined);
    return <>Non-HDL · {mgdl.toFixed(0)} mg/dL ({mmol.toFixed(2)} mmol/L)<br/>{band}
      {remnantMgdl !== null && <><br/>Remnant · {remnantMgdl.toFixed(0)} mg/dL</>}</>;
  }
  if (kind === 'protein') {
    if (!Number.isInteger(b) || b < 18 || b > 110) return 'Enter an adult age from 18 to 110 years.';
    const p = proteinTarget(a, metric, b, flag);
    return <>Target range · {p.low}–{p.high} g/day ({p.gPerKgRange})<br/>US RDA baseline · {p.rda} g/day<br/><small>Per meal (3 meals): ~{p.perMealLow}–{p.perMealHigh} g</small></>;
  }
  if (!Number.isInteger(b) || b < 18 || b > 110) return 'Enter an adult age from 18 to 110 years.';
  const e = egfrCkdEpi2021(a, b, flag, metric);
  return <>eGFR · {Math.round(e.egfr)} mL/min/1.73 m²<br/>{e.stage}<br/><small>2021 CKD-EPI race-free creatinine equation.</small></>;
}

export default function Inputs({ kind }: { kind: Measurement }) {
  const [metric, setMetric] = useState(false);
  const [flag, setFlag] = useState(false); // protein: active; egfr: female
  const [values, setValues] = useState(['', '', '']);
  const labels = metric && metricFields[kind] ? metricFields[kind]! : fields[kind];
  const uLabels = unitLabels[kind];
  const reset = () => setValues(['', '', '']);
  return <section className={styles.panel} aria-label="Calculator">
    {uLabels && <fieldset>
      <legend>Units · switching clears entries</legend>
      {uLabels.map((label, i) =>
        <button type="button" key={label} aria-pressed={metric === Boolean(i)}
          onClick={() => { if (metric !== Boolean(i)) { reset(); setMetric(Boolean(i)); } }}>{label}</button>)}
    </fieldset>}
    {(kind === 'protein' || kind === 'egfr') && <fieldset>
      <legend>{kind === 'protein' ? 'Activity level' : 'Sex (for 2021 CKD-EPI factor)'}</legend>
      {(kind === 'protein' ? ['Light / everyday', 'Active / training'] : ['Male', 'Female']).map((label, i) =>
        <button type="button" key={label} aria-pressed={flag === Boolean(i)}
          onClick={() => setFlag(Boolean(i))}>{label}</button>)}
    </fieldset>}
    {labels.map(([label, unit], i) => <label key={label}>
      {label}
      <span><input inputMode="decimal" autoComplete="off" maxLength={9} value={values[i]}
        onChange={event => setValues(values.map((v, j) => j === i ? event.target.value : v))}/>{unit}</span>
    </label>)}
    <output>{result(kind, metric, flag, values)}</output>
    <button type="button" onClick={reset}>Clear</button>
    <small>Calculated in this tab. Your measurements stay on this device.</small>
  </section>;
}
