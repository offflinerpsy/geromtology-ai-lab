# Calculator methods

This document describes the calculations implemented in `lib/phenoage.ts` and `lib/study-planner.ts`. It does not establish clinical validity or add a new research claim. The numerical fixtures are in `tests/power-fixtures.json` and are exercised by `tests/science.test.mjs`.

## PhenoAge Explorer

### Method identifier and sources

The code reports the version as **`Levine 2018 · original coefficients`** (`PHENOAGE_VERSION`). This is the clinical Phenotypic Age model, not the 513-CpG DNA-methylation PhenoAge model.

Sources used for the audit:

- Levine ME, Lu AT, Quach A, et al. “An epigenetic biomarker of aging for lifespan and healthspan.” *Aging (Albany NY)*. 2018;10(4):573–591. [DOI](https://doi.org/10.18632/aging.101414), [open-access article](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/).
- [Article Table 1, “Phenotypic aging measures and Gompertz coefficients”](https://pmc.ncbi.nlm.nih.gov/articles/PMC5940111/#t1): variable definitions, units and rounded weights.
- The authors’ BioAge implementation, [`phenoage_calc.R`, `orig=TRUE` branch, lines 109–116](https://github.com/dayoonkwon/BioAge/blob/9bc4566193addc28e8b4e329a306ba6982b983d4/R/phenoage_calc.R#L109-L116): full-precision coefficients and constants used by this implementation. Commit `9bc4566193addc28e8b4e329a306ba6982b983d4` was inspected.

### Inputs, units and accepted ranges

All ten values are required and must be finite numbers. Validation converts conventional inputs to SI and then applies the inclusive SI bounds below. These bounds are data-entry guardrails, not clinical reference intervals or a claim about the model’s validated range.

| Input | SI unit and accepted range | Conventional unit | Conversion to SI |
| --- | --- | --- | --- |
| Chronological age `age` | 20–100 years | years | Unchanged |
| Albumin `albumin` | 1–80 g/L | g/dL | g/dL × 10 |
| Creatinine `creatinine` | 1–2000 µmol/L | mg/dL | mg/dL × 88.4 |
| Glucose `glucose` | 0.1–60 mmol/L | mg/dL | mg/dL ÷ 18.0182 |
| C-reactive protein `crp` | 0.00001–1000 mg/L | mg/dL | mg/dL × 10 |
| Lymphocytes `lymphocytes` | 0–100% | % | Unchanged |
| Mean cell volume `mcv` | 10–200 fL | fL | Unchanged |
| Red cell distribution width `rdw` | 1–50% (RDW-CV) | % | Unchanged |
| Alkaline phosphatase `alp` | 1–3000 U/L | U/L | Unchanged |
| White blood cells `wbc` | 0.01–200 × 10⁹/L | 10³/µL | Unchanged numerically |

The reverse conversion divides albumin by 10, divides creatinine by 88.4, multiplies glucose by 18.0182 and divides CRP by 10. Conversion does not round values inside the library.

The WBC units are numerically equivalent:

```text
1 × 10⁹/L = 1 × 10³/µL = 1,000 cells/µL
```

Lymphocytes remain a percentage, not an absolute count. If needed for unit checking, `lymphocyte fraction = lymphocyte percent / 100`; an absolute lymphocyte count is that fraction multiplied by the WBC count expressed in the same cells-per-volume unit. The calculator does not accept or infer an absolute lymphocyte count. RDW-SD is not interchangeable with the required RDW-CV percentage.

A missing value, NaN, infinity, an out-of-range value or a zero/negative CRP prevents calculation. A below-detection CRP is not imputed.

### Formula

First normalize all inputs to the SI units in the table. CRP is transformed exactly once:

```text
lnCRP = ln(CRP in mg/dL) = ln(CRP in mg/L / 10)
```

The linear predictor is:

```text
xb = -19.90667
     - 0.03359355  × albumin (g/L)
     + 0.009506491 × creatinine (µmol/L)
     + 0.1953192   × glucose (mmol/L)
     + 0.09536762  × lnCRP
     - 0.01199984  × lymphocytes (%)
     + 0.02676401  × MCV (fL)
     + 0.3306156   × RDW-CV (%)
     + 0.001868778 × ALP (U/L)
     + 0.05542406  × WBC (10⁹/L or 10³/µL)
     + 0.08035356  × chronological age (years)
```

The original Gompertz probability-space form is:

```text
H = exp(xb) × 1.51714 / 0.007692696
mortality = 1 - exp(-H)
PhenoAge = 141.50225 + ln(-0.0055305 × ln(1 - mortality)) / 0.090165
```

For numerical stability, the implementation evaluates the algebraically equivalent log-hazard form:

```text
PhenoAge = 141.50225
           + [ln(0.0055305 × 1.51714 / 0.007692696) + xb] / 0.090165
```

It also returns:

```text
chronologicalAge = normalized age
difference = PhenoAge - chronologicalAge
```

The difference is not a population-adjusted acceleration residual, an aging rate or an estimate of remaining lifespan.

### Worked example

For the synthetic example in `sampleBiomarkers`:

```text
age = 50 years; albumin = 44 g/L; creatinine = 80 µmol/L
 glucose = 5.1 mmol/L; CRP = 1 mg/L; lymphocytes = 32%
MCV = 90 fL; RDW = 13%; ALP = 65 U/L; WBC = 5.5 × 10⁹/L
```

The CRP transform is `ln(1 / 10) = -2.3025850929940455`. Evaluating the terms above gives:

```text
xb = -9.080981340166318
exp(xb) = 0.00011380986644451658
H = 0.022445382058206106
mortality = 0.02219535858810073
PhenoAge = 41.75015731945774 years
chronologicalAge = 50 years
difference = -8.249842680542258 years
```

The independent fixture was calculated with Python 3.12.12 `math.expm1` and `math.log1p` in the probability-space formula, not by importing the application. The application’s log-hazard form agrees within the test’s absolute tolerance of `1e-8`.

### Limitations

- The calculation applies fixed published coefficients; it does not retrain or recalibrate the model for the entered population.
- The accepted input bounds permit extrapolation. A finite result, including one outside a usual human age range, is not evidence that the input is physiologically plausible or that the estimate is clinically meaningful.
- The output is for research and education. It is not a diagnosis, treatment guide, DNA-methylation measurement, pace-of-aging estimate or prediction of an individual’s remaining lifespan.
- A change in the calculated value does not by itself establish a change in health or lifespan.

## Study Planner

### Method identifier and sources

There is no separate exported study-planner version constant. Exports identify the method as **`Two-sided pooled-variance t test; noncentral t numerical integration`**.

Sources used for the audit:

- [R `stats::power.t.test` documentation](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/power.t.test.html): two-sample t-test power and the `strict=TRUE` inclusion of rejection in the direction opposite the true effect.
- [SciPy `scipy.stats.nct` documentation](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.nct.html): independent noncentral-t distribution used to generate the fixtures.

### Inputs and accepted ranges

All six assumptions must be finite numbers. The UI enters target power and dropout as percentages and divides them by 100 before calling the library.

| Input | Unit | Accepted range |
| --- | --- | --- |
| Meaningful difference `difference` | Outcome units | Greater than 0; the standardized effect must also satisfy the bounds below |
| Common standard deviation `sd` | Same outcome units | Greater than 0 |
| Standardized effect `effect = difference / sd` | Cohen’s d | 0.02–5 inclusive |
| Significance level `alpha` | Probability, two-sided | 0.001–0.10 inclusive |
| Target power `power` | Probability | 0.50–0.99 inclusive |
| Allocation `ratio` | B:A | 0.25–4 inclusive |
| Expected dropout `dropout` | Fraction | 0–0.50 inclusive |

### Power formula

The design assumes two independent groups, independent observations, a continuous normally distributed outcome and a common variance. For evaluable integer group sizes `nA ≥ 2` and `nB ≥ 2`:

```text
d = difference / sd
df = nA + nB - 2
critical = t quantile at 1 - alpha/2 with df degrees of freedom
nc = abs(d) / sqrt(1/nA + 1/nB)
```

For `T` following a noncentral t distribution with `df` degrees of freedom and noncentrality `nc`, strict two-sided power is:

```text
power = Pr(T > critical) + Pr(T < -critical)
```

Both rejection tails are included. A zero effect therefore gives power equal to alpha, apart from numerical approximation. Changing the sign of the effect does not change power.

The implementation obtains the central-t critical value by bisection using a regularized incomplete-beta implementation. It integrates the two conditional rejection tails over the chi distribution with 256 composite-Simpson intervals (257 grid points), using a normal-CDF approximation for the conditional normal tails, and clamps the final value to `[0, 1]`. These are numerical approximations; the independent test tolerance is `2e-5` absolute power, not a scientific or clinical tolerance.

### Sample-size and dropout algorithm

For a candidate integer `a = nA`, allocation is applied as:

```text
nB(a) = max(2, ceil(a × ratio))
```

The planner searches for the smallest `nA` whose achieved power is at least the target. It doubles an upper bound from 4, then uses integer bisection. If the target is not reached with `nA = 100,000` and the corresponding `nB`, it returns an error instead of a design.

Dropout is applied only after solving the evaluable integer sample sizes. With dropout fraction `q`, recruitment is inflated and rounded up separately in each group:

```text
recruitA = ceil(nA / (1 - q))
recruitB = ceil(nB / (1 - q))
recruitTotal = recruitA + recruitB
```

`achievedPower` is calculated from the evaluable `nA` and `nB`, not from the inflated recruitment counts. Separate rounding means the recruited B:A ratio can differ slightly from the requested ratio.

### Worked examples

For `difference = 5`, `sd = 10`, `alpha = 0.05`, target power `0.80`, ratio `1` and dropout `0.15`:

```text
d = 0.5
nA = nB = 64 evaluable participants
df = 126
critical = 1.9789706019906288
nc = 2.82842712474619
```

SciPy 1.18.1 evaluates the two independent reference tails as:

```text
same-direction tail    = 0.8014586233679296
opposite-tail rejection = 0.0000009345543243578606
power                   = 0.801459557922254
```

The application returns approximately `0.8014595980345427`. Recruitment is:

```text
recruitA = ceil(64 / 0.85) = 76
recruitB = ceil(64 / 0.85) = 76
recruitTotal = 152
```

Two unequal-allocation fixtures demonstrate the order of operations:

| Effect, alpha, target | Ratio B:A | Dropout | Evaluable A/B | Recruit A/B | Total recruitment |
| --- | ---: | ---: | ---: | ---: | ---: |
| d = 0.5, 0.05, 0.80 | 2 | 0.20 | 48 / 96 | 60 / 120 | 180 |
| d = 0.5, 0.05, 0.80 | 3 | 0.50 | 43 / 129 | 86 / 258 | 344 |

A boundary fixture independently solves `d = 0.025`, `alpha = 0.01`, target power `0.99`, equal allocation and no dropout at `76,902` evaluable participants per group.

### Limitations

- This is a planning calculation under the stated effect and variance assumptions, not evidence that an intervention works or that a protocol has been reviewed.
- Paired data, clustering, repeated measures, binary outcomes, unequal variances and multiplicity require different methods.
- Dropout is a deterministic inflation factor. The calculation does not model missingness mechanisms, follow-up time, adherence or loss that differs by arm.
- The normal-outcome and common-variance assumptions may not be appropriate for a particular endpoint. An actual study protocol requires appropriate statistical review.

## Independent fixture provenance

The fixtures were regenerated locally without adding anything to repository dependencies:

```sh
python3.12 -m venv /tmp/proage4-scipy-venv
/tmp/proage4-scipy-venv/bin/python -m pip install --disable-pip-version-check scipy
/tmp/proage4-scipy-venv/bin/python /tmp/proage4-generate-fixtures.py
```

The environment contained Python `3.12.12`, SciPy `1.18.1` and NumPy `2.5.5`. The generator’s SHA-256 was `796daf5f059f062756046a8e82aff40ec4f57c7a825897018a7f770f08571067`. Each fixture group in `tests/power-fixtures.json` records its tool, version and generation command.

The power oracle used the following independent distribution calls; the second survival-function term equals the lower rejection tail by reflection symmetry:

```python
from math import sqrt
from scipy.stats import nct, t

def reference_power(nA, nB, effect, alpha):
    df = nA + nB - 2
    critical = t.isf(alpha / 2, df)
    nc = abs(effect) / sqrt(1 / nA + 1 / nB)
    return nct.sf(critical, df, nc) + nct.sf(critical, df, -nc)
```

Sample-size references used `scipy.optimize.brentq` on the continuous power equation, followed by an independent integer search with `nB = max(2, ceil(nA × ratio))`. The previous integer allocation was checked to be below target. Recruitment references used Python `math.ceil(n / (1 - dropout))` separately per group.

The 18 committed power fixtures cover equal and unequal allocation, 1:2 and 1:3 designs, alpha from `0.001` to `0.10`, power below `0.20` and above `0.99`, zero and negative effects, minimum group sizes and `100,000` participants per group. Six sample-size fixtures cover integer minimality and dropout. Four PhenoAge fixtures cover the synthetic example, an older panel, accepted minimum boundaries and fractional inputs. Tests also cover every unit conversion, every accepted field boundary and NaN rejection. A broader deterministic audit of 250 additional SciPy cases found no implementation deviation requiring a formula change.
