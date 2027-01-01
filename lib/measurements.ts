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
