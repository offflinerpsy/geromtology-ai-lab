export function lipids(tg: number, hdl: number, metric: boolean) {
  const mass = metric ? (tg * 88.57) / (hdl * 38.67) : tg / hdl;
  const molar = mass * 38.67 / 88.57;
  return { mass, molar, band: mass < 2 ? 'Favorable' : mass <= 3.5 ? 'Borderline' : 'High' };
}

export function heartRate(age: number, rest?: number) {
  const max = 208 - 0.7 * age;
  const band = (peak: number, base = 0) =>
    [0.6, 0.7].map(fraction => Math.round(base + fraction * (peak - base)));
  return {
    max, tanaka: band(max), fox: band(220 - age),
    reserve: rest !== undefined && rest < max ? band(max, rest) : null,
  };
}

export function waistRatio(waist: number, height: number) {
  const ratio = waist / height;
  const band = ratio < 0.4 ? 'Below the NICE chart' : ratio < 0.5 ? 'Healthy central adiposity'
    : ratio < 0.6 ? 'Increased central adiposity' : 'High central adiposity';
  return { ratio, band };
}

export function homaIr(glucose: number, insulin: number, metric: boolean) {
  const gMg = metric ? glucose * 18.0182 : glucose;
  const iUiu = metric ? insulin / 6.945 : insulin;
  const homa = (gMg * iUiu) / 405;
  const quicki = 1 / (Math.log10(iUiu) + Math.log10(gMg));
  const band =
    homa < 1.0 ? 'Optimal sensitivity' :
    homa < 2.0 ? 'Typical range' :
    homa < 2.9 ? 'Early insulin resistance signal' :
    'Elevated insulin resistance signal';
  return { homa, quicki, gMg, iUiu, band };
}

export function nonHdl(total: number, hdl: number, metric: boolean, ldl?: number) {
  const value = total - hdl;
  const mgdl = metric ? value * 38.67 : value;
  const mmol = mgdl / 38.67;
  const remnant = ldl !== undefined && total - hdl - ldl >= 0 ? total - hdl - ldl : null;
  const remnantMgdl = remnant !== null ? (metric ? remnant * 38.67 : remnant) : null;
  const band =
    mgdl < 130 ? 'Desirable' :
    mgdl < 160 ? 'Near-optimal / borderline' :
    mgdl < 190 ? 'High' :
    'Very high';
  return { mgdl, mmol, remnantMgdl, band };
}

export function proteinTarget(weight: number, metric: boolean, age: number, active: boolean) {
  const kg = metric ? weight : weight / 2.20462;
  const [lo, hi] = age >= 65 ? (active ? [1.2, 1.5] : [1.0, 1.2]) : (active ? [1.2, 1.6] : [0.8, 1.0]);
  return {
    kg,
    rda: Math.round(0.8 * kg),
    low: Math.round(lo * kg),
    high: Math.round(hi * kg),
    perMealLow: Math.round((lo * kg) / 3),
    perMealHigh: Math.round((hi * kg) / 3),
    gPerKgRange: `${lo.toFixed(1)}–${hi.toFixed(1)} g/kg`,
  };
}

export function egfrCkdEpi2021(creatinine: number, age: number, female: boolean, metric: boolean) {
  const scr = metric ? creatinine / 88.4 : creatinine;
  const kappa = female ? 0.7 : 0.9;
  const alpha = female ? -0.241 : -0.302;
  const sexFactor = female ? 1.012 : 1.0;
  const ratio = scr / kappa;
  const egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.2) * Math.pow(0.9938, age) * sexFactor;
  const stage =
    egfr >= 90 ? 'G1 · Normal or high' :
    egfr >= 60 ? 'G2 · Mildly decreased' :
    egfr >= 45 ? 'G3a · Mild to moderate' :
    egfr >= 30 ? 'G3b · Moderate to severe' :
    egfr >= 15 ? 'G4 · Severely decreased' :
    'G5 · Kidney failure range';
  return { egfr, scr, stage };
}
