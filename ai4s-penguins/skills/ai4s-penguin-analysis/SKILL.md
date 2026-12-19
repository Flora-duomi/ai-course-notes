---
name: ai4s-penguin-analysis
description: Reproducibly analyze Palmer Penguins ecological measurements with data-quality checks, summary statistics, correlations, regressions, and web-ready outputs. Use for the course AI4S penguin case study or compatible Palmer Penguins CSV data.
---

# AI4S Palmer Penguins Analysis

Turn the Palmer Penguins field-observation table into a reproducible, web-ready AI4S report. Preserve the source CSV and make every reported number reproducible from the included script.

## Research Scope

Use this skill to investigate how species, island, and sex relate to four morphological measurements:

- bill length (`bill_length_mm`)
- bill depth (`bill_depth_mm`)
- flipper length (`flipper_length_mm`)
- body mass (`body_mass_g`)

The work reproduces descriptive and correlational themes from the published Palmer Penguins research. Treat results as observational patterns, not evidence of causality.

## Inputs

The input must be a UTF-8 CSV containing:

```text
species,island,bill_length_mm,bill_depth_mm,flipper_length_mm,body_mass_g,sex,year
```

Read [references/data-schema.md](references/data-schema.md) before changing column handling or validation rules. For the intended statistics and acceptance criteria, read [references/analysis-method.md](references/analysis-method.md).

## Workflow

1. Keep the source CSV unchanged and record its SHA-256 checksum.
2. Run the deterministic analysis script:

   ```bash
   python3 scripts/analyze_penguins.py \
     --input <penguins.csv> \
     --json-output <analysis_results.json> \
     --summary-output <summary_tables.md> \
     --js-output <penguins-data.js>
   ```

3. Review the quality report before interpreting results:
   - row count and schema checks;
   - missing-value counts;
   - duplicate-row check;
   - complete-case counts used by each statistic.
4. Interpret results in this order:
   - sample composition by species, island, and sex;
   - species-level central tendency and spread;
   - sex differences within species;
   - Pearson correlations and simple linear regressions;
   - limitations caused by missingness and observational design.
5. Publish the report as static HTML with raw data, script, JSON result, visual assets, and Skill/invocation records kept together.

## Statistical Rules

- Use pairwise deletion for correlations and listwise deletion for regressions.
- Report both `n` and the number of complete observations for every headline metric.
- Compute Pearson `r` only when both valid values exist and each variable has non-zero variance.
- Compute a univariate OLS regression of body mass on flipper length; report slope, intercept, `R²`, and `n`.
- Compare male and female means and medians within each species, but do not test causality.
- Do not round source values before aggregation; round only final output.

## Required Outputs

The analysis must produce:

1. `analysis_results.json`: machine-readable metadata, quality checks, summaries, correlations, regressions, and headline findings.
2. `summary_tables.md`: Markdown tables for audit and report reuse.
3. `penguins-data.js`: browser-ready data and results for offline/GitHub Pages rendering.

The report must also retain:

- raw `penguins.csv`;
- the analysis script and Skill files;
- the workflow invocation log;
- the published HTML report.

## Quality Gate

Before publishing, confirm:

- all required columns exist and numeric columns parse correctly;
- the reported row count matches the input;
- every statistic declares its complete-case `n`;
- correlations lie in `[-1, 1]`;
- regressions have a non-zero denominator and show `R²` in `[0, 1]`;
- the report distinguishes observation from causal claim;
- the page names the data source, paper DOI, dataset DOI, and CC0 license;
- the website loads without external JavaScript libraries and remains usable on mobile.

## Boundaries

Do not fabricate records, silently drop malformed rows, overwrite the raw CSV, or publish identifiable personal information. Do not describe regression coefficients as causal effects.
