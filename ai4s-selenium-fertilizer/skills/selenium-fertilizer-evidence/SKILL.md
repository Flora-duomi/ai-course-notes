---
name: selenium-fertilizer-evidence
description: Synthesize verified recent literature on crop selenium biofortification, selenium-fertilizer forms, application efficiency, organic-Se transformation, and soil ecological effects. Use for agricultural AI4S evidence mapping and GitHub Pages reporting.
---

# Selenium Fertilizer Evidence Synthesis

Convert a curated literature table into a transparent agricultural evidence map. Separate verified findings, metadata-only records, and future research outlook so the report does not overstate certainty.

## Research Scope

Address four linked questions:

1. How do inorganic, organic, nano, and microbial Se fertilizers differ in crop uptake and speciation?
2. How do dose, timing, crop, cultivar, and application route alter biofortification efficiency?
3. What is the evidence for short- and long-term soil ecological effects?
4. Which tradeoffs should guide next-generation high-efficiency ecological Se fertilizers?

Read [references/evidence-codebook.md](references/evidence-codebook.md) before changing columns or categorical coding. Read [references/research-framework.md](references/research-framework.md) for the course lineage and inclusion logic.

## Inputs

Use two CSV files:

- `literature_evidence.csv`: one row per study, with DOI, study type, verification status, categories, directional flags, and key finding.
- `fertilizer_profiles.csv`: qualitative decision matrix for fertilizer families; this is expert synthesis, not a meta-analytic effect size.

## Workflow

1. Validate CSV shape, unique DOI/study ID, allowed categories, and verification labels.
2. Count literature coverage by year, study type, crop, fertilizer family, application method, and evidence domain.
3. Summarize directional evidence using `yes / no / unknown` counts; never convert these counts into an agronomic effect size.
4. Report meta-analyses, reviews, and primary studies separately.
5. Highlight full-text verification gaps for records marked `metadata_only`.
6. Run the deterministic analysis:

   ```bash
   python3 scripts/analyze_selenium_evidence.py \
     --evidence <literature_evidence.csv> \
     --profiles <fertilizer_profiles.csv> \
     --benchmarks <quantitative_benchmarks.csv> \
     --json-output <analysis_results.json> \
     --summary-output <summary_tables.md> \
     --js-output <selenium-data.js>
   ```

7. Produce four Markdown documents and a GitHub Pages report that distinguish:
   - established findings;
   - conditional or heterogeneous findings;
   - research gaps and future outlook.

## Interpretation rules

- `abstract_verified` means claims were checked against a retrieved abstract or publisher summary.
- `metadata_only` means title, DOI, year and bibliographic metadata were verified, but directional claims must not be extracted.
- Counts of papers describe evidence coverage, not effect magnitude.
- Soil ecology findings from pot experiments cannot be presented as long-term field conclusions.
- Organic-Se proportion is a product-quality/speciation outcome, not automatically equivalent to environmental safety.
- Cost and environmental-friendliness statements belong to the clearly labeled synthesis matrix unless directly measured by a cited study.

## Required outputs

1. `analysis_results.json`: validation, corpus counts, domain coverage, directional evidence, soil ecology evidence, profiles, and gaps.
2. `summary_tables.md`: Markdown evidence tables.
3. `selenium-data.js`: browser-ready data and results.

Retain all raw inputs, script, Skill resources, invocation log, Markdown documents, and deployment evidence in the repository.

## Quality gate

- Confirm unique study IDs and DOIs.
- Confirm every row has a year, study type, verification status, and at least one evidence domain.
- Confirm directional counts match the sum of `yes + no + unknown`.
- Confirm `metadata_only` studies are not converted into directional claims.
- Confirm soil-ecology claims state experiment duration and scale when known.
- Confirm citations resolve to DOI links.
- Confirm the website labels literature evidence counts separately from quantitative benchmarks.

## Boundaries

Do not invent study results, meta-analytic effect sizes, long-term soil outcomes, or cost measurements. Do not state that nano- or microbial-Se fertilizers are universally safe. Do not treat the strategy matrix as a substitute for a systematic review or field trial.
