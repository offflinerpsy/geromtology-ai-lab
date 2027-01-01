const pheno = ['/calculators/phenoage-biological-age-calculator', 'Calculate clinical PhenoAge'];
const tests = ['/tests', 'Compare US blood panels'];
const paper = (id: number, label: string) => ['https://pubmed.ncbi.nlm.nih.gov/' + id + '/', label];

export const calculators = {
  lipids: {
    path: '/calculators/triglyceride-hdl-ratio',
    name: 'Triglyceride to HDL ratio calculator',
    summary: 'Divide triglycerides by HDL cholesterol from the same blood draw. A result of 3.00 using mg/dL becomes about 1.31 using mmol/L. The difference comes from the units.',
    method: 'For a report in mg/dL, divide triglycerides by 88.57 and HDL by 38.67 to get mmol/L. The molar ratio is the mass ratio divided by about 2.29. Compare the unrounded mass ratio with the first numeric column.',
    columns: ['Illustrative band', 'mg/dL inputs', 'mmol/L inputs (approx.)'],
    rows: [['Favorable', 'Below 2.0', 'Below 0.87'], ['Borderline', '2.0–3.5', '0.87–1.53'], ['High', 'Above 3.5', 'Above 1.53']],
    limit: 'These teaching bands vary across studies and populations. McLaughlin and colleagues studied a cutoff of 3.5 in overweight adults. The bands are neither NLA treatment targets nor a test for insulin resistance. A recent meal can change triglycerides.',
    faq: [
      { question: 'Can a favorable ratio rule out heart disease?', answer: 'No. Two people with the same ratio can have very different LDL cholesterol, blood pressure and family histories. Review the full lipid panel with a clinician.' },
      { question: 'Which HDL number should I use?', answer: 'Use HDL-C, measured in the same units as triglycerides. Leave out non-HDL cholesterol and total cholesterol.' },
    ],
    sources: [paper(16054467, 'McLaughlin et al. · Lipid ratios and insulin resistance'), paper(36900073, 'Kosmas et al. · TG/HDL-C review (PMC10001260)'), paper(21502576, 'American Heart Association · Triglycerides and cardiovascular disease'), paper(34802986, 'National Lipid Association · Lipid measurements')],
    links: [pheno, tests],
  },
  zone: {
    path: '/calculators/zone-2-heart-rate',
    name: 'Zone 2 heart rate calculator',
    summary: 'At age 40, a starting estimate for Zone 2 is 108–126 beats per minute (bpm) using 60–70% of predicted maximum heart rate. Add your resting pulse to compare the heart rate reserve method.',
    method: 'Tanaka estimates maximum heart rate as 208 − 0.7 × age. Fox uses 220 − age. Multiply each maximum by 0.60 and 0.70. For Karvonen, subtract resting pulse from the Tanaka maximum, multiply that reserve by each fraction, then add resting pulse back. Round only the final bpm.',
    columns: ['Example at age 40', '60–70% range'],
    rows: [['Tanaka maximum', '108–126 bpm'], ['Fox maximum', '108–126 bpm'], ['Reserve with 60 bpm at rest', '132–144 bpm']],
    limit: 'Zone definitions vary. The same percentage of reserve usually means harder exercise. These estimates cannot locate your ventilatory threshold. Beta-blockers can blunt your pulse response, and wrist optical sensors can misread movement. Ask your clinician about safe effort if you take heart medication.',
    faq: [
      { question: 'How do I use the talk test?', answer: 'Try saying a full sentence at your usual speaking pace. If you need to stop for breath every few words, ease off. Comfortable speech is a practical check on effort.' },
      { question: 'When should I measure resting pulse?', answer: 'Count beats for a full minute while relaxed before getting up in the morning. Use a typical morning reading.' },
    ],
    sources: [paper(11153730, 'Tanaka et al. · Age and maximum heart rate'), paper(13470504, 'Karvonen et al. · Training and heart rate'), paper(9502363, 'Swain et al. · Heart rate reserve'), paper(25536539, 'Talk test and exercise intensity')],
    links: [['/articles/vo2-max-smartwatch-accuracy', 'How accurate is watch VO₂ max?'], ['/tools/check-ins', 'Health check-ins'], pheno],
  },
  waist: {
    path: '/calculators/waist-to-height-ratio',
    name: 'Waist-to-height ratio calculator and chart',
    summary: 'Divide waist circumference by height in the same units. A 34-inch waist at 5 feet 8 inches gives 0.50, the point where NICE marks increased central adiposity in adults.',
    method: 'Stand upright. Find the bottom of your ribs and the top of your hips. Wrap a tape halfway between them, level and snug without squeezing. Read it after breathing out normally. Measure height without shoes. Multiply feet by 12 and add inches before dividing.',
    columns: ['Waist / height', 'NICE adult chart'],
    rows: [['Below 0.40', 'Outside the classified range'], ['0.40 to below 0.50', 'Healthy central adiposity'], ['0.50 to below 0.60', 'Increased risk'], ['0.60 or higher', 'Higher risk']],
    limit: 'NICE NG246 recommends this measure alongside BMI in adults with BMI below 35 kg/m². Skip this chart during pregnancy. A tape measure cannot distinguish fat from abdominal swelling or diagnose diabetes.',
    faq: [
      { question: 'What does half my height mean?', answer: 'For someone 170 cm tall, half their height is 85 cm. A waist below 85 cm gives a ratio below 0.50.' },
      { question: 'Can I use my trouser size?', answer: 'Measure directly. Clothing labels vary by brand and the waistband may sit below the measurement point.' },
    ],
    sources: [['https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity', 'NICE NG246 · Central adiposity classification'], paper(22106927, 'Ashwell et al. · Cardiometabolic screening meta-analysis')],
    links: [pheno, ['/calculators/triglyceride-hdl-ratio', 'Calculate the triglyceride to HDL ratio'], tests],
  },
};
export type Measurement = keyof typeof calculators;
