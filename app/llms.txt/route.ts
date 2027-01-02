import { calculators } from '@/lib/calculators';
import { publishedGuides } from '@/lib/guide-calendar';
import { SITE_ORIGIN } from '@/lib/seo';

const llmsTxt = `# ProAge Atlas (gerontology.app)

> US guides to biological age, lab tests, healthy aging and planning for care. Articles link to primary research and explain how each study applies to people. The content is educational and cannot diagnose a condition or prescribe treatment.

## Interactive Tools

${Object.values(calculators).map(c => `- [${c.name}](${SITE_ORIGIN}${c.path}): ${c.summary}`).join('\n')}

- [Clinical PhenoAge Biological Age Calculator](${SITE_ORIGIN}/calculators/phenoage-biological-age-calculator): Free browser-based calculator implementing the Levine et al. (2018) clinical PhenoAge equation (PMID 29676998) using chronological age and 9 routine blood markers in US conventional units with SI toggle.
- [PhenoAge Explorer](${SITE_ORIGIN}/tools/phenoage): Interactive view of the clinical PhenoAge model with assumptions, equations, and reference links.
- [All Calculators & Self Check-Ins](${SITE_ORIGIN}/tools): Directory of ProAge Atlas interactive aging calculators and private, in-browser health check-ins.
- [Aging-in-Place Readiness Check-In](${SITE_ORIGIN}/check-ins/aging-in-place): Private 2-minute browser-only functional and home-safety readiness check-in for older adults and US families.
- [SARC-F Muscle Function Check-In](${SITE_ORIGIN}/tools/check-ins/muscle-function): Official 5-question SARC-F sarcopenia screening questionnaire run strictly in browser memory.
- [Memory & Attention Check-In](${SITE_ORIGIN}/tools/check-ins/memory): Private unscored self-reflection check-in for tracking everyday recall and focus patterns.
- [GAD-7 Anxiety Check-In](${SITE_ORIGIN}/tools/check-ins/anxiety): Official GAD-7 anxiety questionnaire scored locally in browser memory.
- [PHQ-9 Mood Check-In](${SITE_ORIGIN}/tools/check-ins/mood): Official PHQ-9 mood questionnaire scored locally in browser memory.
- [Evidence Copilot](${SITE_ORIGIN}/laboratory/ask): Public PubMed-grounded research assistant retrieving up to six abstracts via Europe PMC or curated source notes with citation validation.
- [Clinical Trial Sample Size Planner](${SITE_ORIGIN}/tools/study-planner): Interactive study planning utility for researchers and clinicians.

## Commercial & Planning Hubs

- [ProAge Atlas Home](${SITE_ORIGIN}/): Overview of the two tracks for healthy aging (routine US bloodwork and longevity guides vs. independent living and family care planning) plus Evidence Copilot.
- [Compare Longevity Lab Tests & DNA Tests](${SITE_ORIGIN}/tests): Side-by-side US comparison of routine PhenoAge blood panels at Quest and Labcorp versus Function Health, InsideTracker, Superpower, and TruDiagnostic DNA methylation tests.
- [PhenoAge Blood Test Panel Guide](${SITE_ORIGIN}/tests/phenoage-blood-test-panel): Practical US ordering guide for the 9 routine lab markers (CMP, CBC with differential, and hs-CRP) required for clinical PhenoAge.
- [Function Health Review (2026)](${SITE_ORIGIN}/tests/function-health-review): Independent US review of Function Health's Quest Diagnostics membership cost, 100+ biomarkers, NY/NJ/RI rules, and comparison to InsideTracker, Superpower, and a 9-marker PhenoAge panel.
- [Function Health vs. Superpower (2026)](${SITE_ORIGIN}/tests/function-health-vs-superpower): Side-by-side US cost, draw cadence, add-on fees, and Clinical PhenoAge readiness comparison of Function Health, Superpower, and a routine Quest/Labcorp panel.
- [Superpower Blood Test Review (2026)](${SITE_ORIGIN}/tests/superpower-blood-test-review): Objective US review of the Superpower annual blood test membership (~$199/year base tier) vs. Function Health and routine Quest/Labcorp PhenoAge testing.
- [TruDiagnostic Review (2026)](${SITE_ORIGIN}/tests/trudiagnostic-review): Evidence-based US review of TruDiagnostic (TruAge and DunedinPACE epigenetic clocks, ~$399–$849 per kit), scientific limits, and comparison to Clinical PhenoAge blood panels.
- [Healthy Aging & Longevity Guides Hub](${SITE_ORIGIN}/healthy-aging): Filterable index of all PubMed-cited ProAge Atlas evidence reviews across biomarkers, fitness, muscle, supplements, brain health, and AI literacy.
- [Aging in Place Checklist by Room](${SITE_ORIGIN}/care-planning): Choose from 18 tasks across six areas of the home, print a plan, discuss five family questions and compare care options.

## Evidence-Based Reviews (PubMed-Cited)

- [Biological Age: What Can PhenoAge Really Tell You?](${SITE_ORIGIN}/articles/phenoage-biological-age): Explains the 9 routine blood markers in clinical PhenoAge, NHANES validation, and differences from 513-CpG DNAm PhenoAge (PMID 29676998).
- [Creatine After 60: Does It Help Build Muscle?](${SITE_ORIGIN}/articles/creatine-after-60): Meta-analytic review of creatine paired with resistance training in older adults, dosing (3–5 g/day), and benign serum creatinine effects on lab panels (PMID 29138605, PMID 24576864, PMID 33557850).
- [NMN and NAD+: What Did the Human Trial Actually Show?](${SITE_ORIGIN}/articles/nmn-nad-human-trial): Reviews human RCTs on oral nicotinamide mononucleotide blood NAD+ increases, muscle insulin sensitivity, walking distance, and biomarker-vs-lifespan gaps (PMID 35479740, PMID 33888596, PMID 36482258).
- [Is opening a jar a grip strength test?](${SITE_ORIGIN}/articles/grip-strength-test) — Watch Sunday Jam and learn how to interpret a hand dynamometer reading, compare like-for-like results and use the SARC-F questionnaire.
- [Strength Training After 80: Is It Too Late to Get Stronger?](${SITE_ORIGIN}/articles/strength-training-after-80): Covers the Fiatarone 1994 NEJM trial in frail octogenarians, a 22-RCT meta-analysis in adults 75+/80+, and ICFSR exercise guidelines (PMID 8190152, PMID 32740889, PMID 34409961, PMID 2342214).
- [Rapamycin and Muscle Strength: What Did the Human Trial Find?](${SITE_ORIGIN}/articles/rapamycin-muscle-strength-human-trial): Analyzes the 13-week RAPA-EX-01 trial of weekly sirolimus 6 mg plus exercise alongside earlier pilot, TORC1 immune, and PEARL trials (PMID 41985884, PMID 29408453, PMID 29997249, PMID 40188830).
- [Partial Reprogramming and Memory: What Happened in Mice?](${SITE_ORIGIN}/articles/partial-reprogramming-memory-mice): Reviews the 2026 Neuron study on OSK reprogramming in mouse engram neurons alongside foundational OSKM/OSK mouse milestones and human translation limits (PMID 41672073, PMID 27984723, PMID 33268865, PMID 37118377).
- [SuperAgers and Memory: What Do Brain Scans Reveal?](${SITE_ORIGIN}/articles/superagers-memory-brain-scans): Compares the longitudinal Vallecas Project MRI cohort and Northwestern SuperAging cortical thickness studies while explaining observational limits (PMID 37454673, PMID 23158231, PMID 23198888).
- [VO2 Max: How Accurate Is Your Watch's Fitness Score?](${SITE_ORIGIN}/articles/vo2-max-smartwatch-accuracy): Evaluates Apple Watch Series 10 and Garmin VO2 max accuracy against lab indirect calorimetry alongside long-term fitness mortality and aging cohorts (PMID 42094313, PMID 40770433, PMID 31443347, PMID 30646252, PMID 16043637).
- [AI Longevity Advice: Can You Trust the Answer?](${SITE_ORIGIN}/articles/ai-longevity-advice-verification): 3-step manual verification checklist (Source, Subjects, Outcome) grounded in ChatGPT citation audits and RAPA-EX-01 (PMID 37679503, PMID 37337480, PMID 41985884).
- [hs-CRP Blood Test Normal Range: Quest/Labcorp Units & PhenoAge Guide](${SITE_ORIGIN}/articles/hs-crp-blood-test-normal-range): Explains AHA/CDC hs-CRP cardiovascular risk tiers, converting Quest/Labcorp mg/L values to mg/dL for PhenoAge, and temporary spike factors (PMID 12551878, PMID 12551853, PMID 29676998).
- [Biological vs. Chronological Age: How Each Is Measured & What Matters](${SITE_ORIGIN}/articles/biological-vs-chronological-age): Compares clinical blood biomarker models (PhenoAge), DNA methylation clocks (GrimAge, DunedinPACE), and physical function measures with key limits (PMID 29676998, PMID 30669119, PMID 35029144).
- [High Alkaline Phosphatase (ALP) on a Blood Test: Normal Range & Causes](${SITE_ORIGIN}/articles/high-alkaline-phosphatase-blood-test): US adult ALP reference ranges (~44 to 147 U/L), liver vs. bone causes with GGT context, warning symptoms, and ALP's role in Clinical PhenoAge (PMID 29676998).
- [High RDW on a Blood Test: Normal Range, Causes & Biological Age](${SITE_ORIGIN}/articles/high-rdw-blood-test-meaning): Compares RDW-CV (%) vs. RDW-SD (fL), explains MCV + RDW pattern clues, and details why RDW-CV carries a strong weight in Clinical PhenoAge (PMID 29676998).
- [Copper Peptides (GHK-Cu) for Skin: Human Evidence & Limits](${SITE_ORIGIN}/articles/copper-peptides-for-skin): Reviews GHK-Cu gene-expression and laboratory collagen findings alongside SPF and retinoid evidence tiers (PMID 29986520, PMID 22666519, PMID 31809714).
- [Ferritin Normal Range: US Lab Units, Low vs. High Causes](${SITE_ORIGIN}/articles/ferritin-normal-range): Explains serum ferritin ng/mL (µg/L) iron-reserve tiers and how acute inflammation falsely elevates ferritin (PMID 18835072, PMID 20304033, PMID 9028338).
- [AI Blood Test Interpretation: Safe Prompts, Errors & Citations](${SITE_ORIGIN}/articles/ai-blood-test-interpretation): Safe workflow combining browser-only calculators with grounded PubMed AI, unit-swap traps, and citation-hallucination audits (PMID 37679503, PMID 37337480, PMID 38626948).
- [TG/HDL Ratio Explained: US Cutoffs, Units & ApoB Context](${SITE_ORIGIN}/articles/triglyceride-to-hdl-ratio-explained): Explains US mg/dL vs. SI mmol/L TG/HDL cutoffs, insulin resistance sensitivity limits, and why ApoB adds precision (PMID 16054467, PMID 22449634, PMID 26791067, PMID 22453571).
- [Back & Posture Strength After 50: Evidence & 3 Core Movements](${SITE_ORIGIN}/articles/posture-and-back-strength-after-50): Summarizes the SHEAF kyphosis RCT, ESPEN protein guidance (1.0–1.2 g/kg/day), and three joint-friendly resistance-band movements (PMID 28689306, PMID 20511692, PMID 24814383).
- [How to Fall Asleep Faster: Evidence-Based Methods & CBT-I Tools](${SITE_ORIGIN}/articles/how-to-fall-asleep-faster): Covers CBT-I stimulus control, fixed wake times, evening light cues, and evidence limits on magnesium (PMID 38231522, PMID 26054060, PMID 26434673).
- [Vitamin B12 Deficiency Symptoms & US Lab Cutoffs (pg/mL)](${SITE_ORIGIN}/articles/vitamin-b12-deficiency-symptoms): Explains fatigue, tingling, and cognitive symptoms alongside US serum B12 (pg/mL), MMA, and homocysteine thresholds (PMID 23301732, PMID 15289425, PMID 15189123).
- [Daily Mobility Routine: 12-Minute Evidence-Based Plan](${SITE_ORIGIN}/articles/daily-mobility-routine): Six controlled joint-friendly movements targeting ankles, hips, thoracic spine, and shoulders grounded in ROM reviews (PMID 26642915, PMID 26618062, PMID 22579072).
- [Mediterranean Diet Meal Plan: 7-Day US Grocery Guide](${SITE_ORIGIN}/articles/mediterranean-diet-meal-plan): Practical 7-day US grocery meal plan pairing extra-virgin olive oil, legumes, fish, and high protein with 2018 PREDIMED trial data (PMID 29897866, PMID 21392646, PMID 22905215).

## Medical Oversight & Editorial Standards

- [Medical Review Board](${SITE_ORIGIN}/medical-review-board): Academic physician-reviewers overseeing consumer health accuracy (Prof. Andrei Ilnitski, MD, PhD and Prof. Kiryl Prashchayeu, MD, PhD, Open Institute of Age and Aging).
- [Prof. Andrei Ilnitski, MD, PhD](${SITE_ORIGIN}/people/andrei-ilnitski): Academic Director, Open Institute of Age and Aging; gerontology, geriatrics, internal medicine, frailty, and rehabilitation.
- [Prof. Kiryl Prashchayeu, MD, PhD](${SITE_ORIGIN}/people/kiryl-prashchayeu): Director, Open Institute of Age and Aging; gerontology, geriatrics, biomarkers of aging, internal medicine, and perioperative care.
- [Editorial Policy](${SITE_ORIGIN}/editorial-policy): Source verification rules, evidence hierarchy standards, US units defaults, and update policies.
- [Affiliate Disclosure](${SITE_ORIGIN}/affiliate-disclosure): FTC compliance disclosure explaining commercial independence and partner link rules.
- [Medical Disclaimer](${SITE_ORIGIN}/medical-disclaimer): Scope boundaries clarifying that tools and articles provide educational information, not medical advice.
- [About ProAge Atlas](${SITE_ORIGIN}/about): Independent research software initiative overview and institutional affiliations.
- [Open Institute of Age and Aging](${SITE_ORIGIN}/institute): Academic partner overview and gerontology mission.
- [Research & Laboratory Methods](${SITE_ORIGIN}/laboratory/biomarkers): Technical documentation comparing clinical blood-chemistry clocks, DNA methylation clocks, and functional measures.
- [AI Evaluation Standards](${SITE_ORIGIN}/laboratory/ai-evaluation): Criteria used to evaluate biomedical literature assistants for source fidelity and unsupported claims.
- [Sitemap](${SITE_ORIGIN}/sitemap.xml): Complete XML sitemap of published gerontology.app URLs.
`;

export const dynamic = 'force-dynamic';

export function GET() {
  const guides = publishedGuides().map(({title, slug}) =>
    `- [${title}](${SITE_ORIGIN}/articles/${slug})`
  );
  const appendix = guides.length ? '\n## Practical guides\n\n' + guides.join('\n') + '\n' : '';
  return new Response(llmsTxt + appendix, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache',
    },
  });
}
