'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import type { Measurement } from '@/lib/calculators';
import { egfrCkdEpi2021, heartRate, homaIr, lipids, nonHdl, proteinTarget, waistRatio } from '@/lib/measurements';
import { BeAnimatedNumber } from '@/components/motion/BeAnimatedNumber';
import { BeButton } from '@/components/motion/BeButton';
import { BeRangeSlider } from '@/components/motion/BeRangeSlider';
import { BeSwitch } from '@/components/motion/BeSwitch';
import { BeTabs } from '@/components/motion/BeTabs';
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

type SliderSpec = [min: number, max: number, step: number];

const US_SLIDERS: Record<Measurement, SliderSpec[]> = {
  lipids: [[40, 400, 5], [20, 100, 1]],
  zone: [[18, 100, 1], [35, 110, 1]],
  waist: [[22, 60, 0.5], [4, 7, 1], [0, 11, 1]],
  homa: [[60, 220, 1], [1, 40, 0.5]],
  nonHdl: [[110, 350, 5], [20, 100, 1], [40, 250, 5]],
  protein: [[80, 350, 2], [18, 100, 1]],
  egfr: [[0.4, 3.5, 0.05], [18, 100, 1]],
};

const SI_SLIDERS: Partial<Record<Measurement, SliderSpec[]>> = {
  lipids: [[0.4, 4.5, 0.1], [0.5, 2.6, 0.05]],
  waist: [[55, 150, 1], [130, 215, 1]],
  homa: [[3.3, 12.2, 0.1], [7, 280, 2]],
  nonHdl: [[2.8, 9.0, 0.1], [0.5, 2.6, 0.05], [1.0, 6.5, 0.1]],
  protein: [[36, 160, 1], [18, 100, 1]],
  egfr: [[35, 310, 2], [18, 100, 1]],
};

const EXAMPLE_US: Record<Measurement, string[]> = {
  lipids: ['120', '55', ''],
  zone: ['45', '60', ''],
  waist: ['34', '5', '8'],
  homa: ['90', '7', ''],
  nonHdl: ['195', '55', '115'],
  protein: ['160', '66', ''],
  egfr: ['0.95', '55', ''],
};

const EXAMPLE_SI: Partial<Record<Measurement, string[]>> = {
  lipids: ['1.35', '1.42', ''],
  waist: ['86', '173', ''],
  homa: ['5.0', '48', ''],
  nonHdl: ['5.0', '1.4', '3.0'],
  protein: ['72', '66', ''],
  egfr: ['84', '55', ''],
};

function formatSliderNumber(value: number, step: number): string {
  const decimals = step < 0.1 ? 2 : step < 1 ? 1 : 0;
  return decimals > 0 ? Number(value.toFixed(decimals)).toString() : String(Math.round(value));
}

function result(kind: Measurement, metric: boolean, flag: boolean, values: string[]) {
  if (!values.some(Boolean)) {
    return <p className={styles.resultPlaceholder}>Enter measurements or drag a slider to see your estimate.</p>;
  }
  const [a, b, c] = values.map(Number);
  if (values.some(value => value && !/^(?:\d+\.?\d*|\.\d+)$/.test(value))) {
    return <p className={styles.resultError}>Use numbers with a decimal point if needed.</p>;
  }
  if (kind === 'zone') {
    if (!Number.isInteger(a) || a < 18 || a > 100) {
      return <p className={styles.resultError}>Enter an adult age from 18 to 100 years.</p>;
    }
    const { tanaka, fox, reserve } = heartRate(a, values[1] ? b : undefined);
    if (values[1] && (!reserve || b <= 0)) {
      return <p className={styles.resultError}>Resting pulse must be positive and below the estimated maximum.</p>;
    }
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={tanaka[0]} decimals={0} />
            {'–'}
            <BeAnimatedNumber value={tanaka[1]} decimals={0} suffix=" bpm" />
          </span>
          <span className={styles.resultBand}>Tanaka Zone 2</span>
        </div>
        <div className={styles.resultMetaList}>
          <span>Fox · <BeAnimatedNumber value={fox[0]} decimals={0} />–<BeAnimatedNumber value={fox[1]} decimals={0} suffix=" bpm" /></span>
          {reserve && (
            <span>Karvonen reserve · <BeAnimatedNumber value={reserve[0]} decimals={0} />–<BeAnimatedNumber value={reserve[1]} decimals={0} suffix=" bpm" /></span>
          )}
        </div>
      </div>
    );
  }
  if (!(a > 0 && b > 0)) {
    return <p className={styles.resultError}>Enter two positive measurements.</p>;
  }
  if (kind === 'lipids') {
    const { mass, molar, band } = lipids(a, b, metric);
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={metric ? molar : mass} decimals={2} />
          </span>
          <span className={styles.resultBand}>{band} · illustrative band</span>
        </div>
        <div className={styles.resultMetaList}>
          <span><BeAnimatedNumber value={mass} decimals={2} /> using mg/dL</span>
          <span><BeAnimatedNumber value={molar} decimals={2} /> using mmol/L</span>
        </div>
      </div>
    );
  }
  if (kind === 'waist') {
    if (!metric && (!Number.isInteger(b) || c >= 12)) {
      return <p className={styles.resultError}>Use whole feet and fewer than 12 extra inches.</p>;
    }
    const { ratio, band } = waistRatio(a, metric ? b : b * 12 + c);
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={ratio} decimals={3} />
          </span>
          <span className={styles.resultBand}>{band}</span>
        </div>
        <small>Classification uses the unrounded ratio.</small>
      </div>
    );
  }
  if (kind === 'homa') {
    const { homa, quicki, band } = homaIr(a, b, metric);
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={homa} decimals={2} />
          </span>
          <span className={styles.resultBand}>{band}</span>
        </div>
        <div className={styles.resultMetaList}>
          <span>QUICKI · <BeAnimatedNumber value={quicki} decimals={3} /></span>
        </div>
        <small>Illustrative fasting estimate, not a diagnosis.</small>
      </div>
    );
  }
  if (kind === 'nonHdl') {
    if (a <= b) {
      return <p className={styles.resultError}>Total cholesterol must exceed HDL cholesterol.</p>;
    }
    const { mgdl, mmol, remnantMgdl, band } = nonHdl(a, b, metric, values[2] ? c : undefined);
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={metric ? mmol : mgdl} decimals={metric ? 2 : 0} suffix={metric ? ' mmol/L' : ' mg/dL'} />
          </span>
          <span className={styles.resultBand}>{band}</span>
        </div>
        <div className={styles.resultMetaList}>
          <span>{metric ? <BeAnimatedNumber value={mgdl} decimals={0} suffix=" mg/dL" /> : <BeAnimatedNumber value={mmol} decimals={2} suffix=" mmol/L" />}</span>
          {remnantMgdl !== null && (
            <span>Remnant · <BeAnimatedNumber value={remnantMgdl} decimals={0} suffix=" mg/dL" /></span>
          )}
        </div>
      </div>
    );
  }
  if (kind === 'protein') {
    if (!Number.isInteger(b) || b < 18 || b > 110) {
      return <p className={styles.resultError}>Enter an adult age from 18 to 110 years.</p>;
    }
    const p = proteinTarget(a, metric, b, flag);
    return (
      <div className={styles.resultStack}>
        <div className={styles.resultPrimaryRow}>
          <span className={styles.resultHero}>
            <BeAnimatedNumber value={p.low} decimals={0} />
            {'–'}
            <BeAnimatedNumber value={p.high} decimals={0} suffix=" g/day" />
          </span>
          <span className={styles.resultBand}>{p.gPerKgRange}</span>
        </div>
        <div className={styles.resultMetaList}>
          <span>US RDA baseline · <BeAnimatedNumber value={p.rda} decimals={0} suffix=" g/day" /></span>
          <span>Per meal (3 meals) · ~<BeAnimatedNumber value={p.perMealLow} decimals={0} />–<BeAnimatedNumber value={p.perMealHigh} decimals={0} suffix=" g" /></span>
        </div>
      </div>
    );
  }
  if (!Number.isInteger(b) || b < 18 || b > 110) {
    return <p className={styles.resultError}>Enter an adult age from 18 to 110 years.</p>;
  }
  const e = egfrCkdEpi2021(a, b, flag, metric);
  return (
    <div className={styles.resultStack}>
      <div className={styles.resultPrimaryRow}>
        <span className={styles.resultHero}>
          <BeAnimatedNumber value={Math.round(e.egfr)} decimals={0} suffix=" mL/min/1.73 m²" />
        </span>
        <span className={styles.resultBand}>{e.stage}</span>
      </div>
      <small>2021 CKD-EPI race-free creatinine equation.</small>
    </div>
  );
}

export default function Inputs({ kind }: { kind: Measurement }) {
  const [metric, setMetric] = useState(false);
  const [flag, setFlag] = useState(false); // protein: active; egfr: female
  const [values, setValues] = useState(['', '', '']);

  const labels = metric && metricFields[kind] ? metricFields[kind]! : fields[kind];
  const sliders = metric && SI_SLIDERS[kind] ? SI_SLIDERS[kind]! : US_SLIDERS[kind];
  const uLabels = unitLabels[kind];

  const reset = () => setValues(['', '', '']);

  const loadExample = () => {
    const example = metric && EXAMPLE_SI[kind] ? EXAMPLE_SI[kind]! : EXAMPLE_US[kind];
    setValues([...example]);
    toast.message('Example values loaded');
  };

  const handleToggleUnits = (nextMetric: boolean) => {
    if (nextMetric === metric) return;
    reset();
    setMetric(nextMetric);
    if (uLabels) {
      toast.message(`Switched to ${nextMetric ? uLabels[1] : uLabels[0]} units`);
    }
  };

  const updateValue = (index: number, next: string) => {
    setValues((prev) => prev.map((v, j) => (j === index ? next : v)));
  };

  return (
    <section className={styles.panel} aria-label="Calculator">
      {uLabels && (
        <div className={styles.controlBlock}>
          <BeSwitch
            checked={metric}
            onCheckedChange={handleToggleUnits}
            label={`Switch to ${uLabels[1]} (SI)`}
            description={`Active: ${metric ? uLabels[1] : uLabels[0]} · Switching clears entries`}
          />
        </div>
      )}

      {(kind === 'protein' || kind === 'egfr') && (
        <div className={styles.controlBlock}>
          <span className={styles.controlLegend}>
            {kind === 'protein' ? 'Activity level' : 'Sex (for 2021 CKD-EPI factor)'}
          </span>
          <BeTabs
            ariaLabel={kind === 'protein' ? 'Activity level' : 'Sex factor'}
            variant="segment"
            value={flag ? 'alt' : 'base'}
            onValueChange={(next) => setFlag(next === 'alt')}
            items={
              kind === 'protein'
                ? [
                    { value: 'base', label: 'Light / everyday' },
                    { value: 'alt', label: 'Active / training' },
                  ]
                : [
                    { value: 'base', label: 'Male' },
                    { value: 'alt', label: 'Female' },
                  ]
            }
          />
        </div>
      )}

      <div className={styles.fields}>
        {labels.map(([label, unit], i) => {
          const [min, max, step] = sliders[i] ?? [0, 100, 1];
          const parsed = Number(values[i]);
          const sliderVal =
            values[i] !== '' && Number.isFinite(parsed)
              ? parsed
              : Number(((min + max) / 2).toFixed(step < 0.1 ? 2 : step < 1 ? 1 : 0));
          const inputId = `calc-${kind}-${i}`;
          return (
            <div key={label} className={styles.field}>
              <label htmlFor={inputId} className={styles.fieldLabel}>
                {label}
              </label>
              <div className={styles.inputBox}>
                <input
                  id={inputId}
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={9}
                  placeholder="—"
                  value={values[i]}
                  onChange={(event) => updateValue(i, event.target.value)}
                />
                <span className={styles.unitTag}>{unit}</span>
              </div>
              <div className={styles.sliderWrap}>
                <BeRangeSlider
                  label={`${label} slider`}
                  value={sliderVal}
                  min={min}
                  max={max}
                  step={step}
                  unit={unit}
                  onValueChange={(next) => updateValue(i, formatSliderNumber(next, step))}
                />
                <div className={styles.sliderBounds} aria-hidden="true">
                  <span>{min}</span>
                  <span>{max} {unit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <output className={styles.output} aria-live="polite">
        {result(kind, metric, flag, values)}
      </output>

      <div className={styles.actions}>
        <BeButton variant="secondary" size="md" onClick={loadExample}>
          Try example
        </BeButton>
        <BeButton variant="ghost" size="md" onClick={reset}>
          Clear
        </BeButton>
      </div>

      <small className={styles.privacyNote}>
        Calculated in this tab. Your measurements stay on this device.
      </small>
    </section>
  );
}
