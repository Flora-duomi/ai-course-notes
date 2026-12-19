# Evidence Codebook

## Study-level fields

| Field | Allowed values / format | Meaning |
| --- | --- | --- |
| `study_type` | `meta_analysis`, `review`, `primary_*` | Synthesized vs original evidence |
| `evidence_verification` | `abstract_verified`, `metadata_only` | Maximum claim level supported by retrieved content |
| `fertilizer_families` | semicolon-separated categories | Fertilizer families evaluated or synthesized |
| `application_methods` | semicolon-separated categories | Foliar, soil, hydroponic, soaking, etc. |
| `evidence_domains` | semicolon-separated categories | Which research questions the study informs |
| Directional flags | `yes`, `no`, `unknown` | Whether the study directly reports that directional pattern |
| `soil_ecology_effect` | `yes`, `no`, `unknown` | Whether native/rhizosphere soil ecology is directly assessed |
| `next_generation_signal` | `yes`, `no`, `unknown` | Whether nano, microbial, precision or integrated design is evaluated or identified as an outlook |

## Evidence domains

- `uptake_transport`: crop absorption, allocation and translocation.
- `speciation_conversion`: inorganic-to-organic transformation and Se species.
- `agronomic_efficiency`: application method, dose, timing, cultivar, growth and yield.
- `soil_ecology`: rhizosphere/native microbial structure, diversity, function or soil accumulation.
- `quality_nutrition`: amino acids, sugars, protein, bioactive compounds and edible quality.
- `next_generation`: nano-Se, microbial Se, integrated biofortification or future design.

## Fertilizer families

- `inorganic_selenite`
- `inorganic_selenate`
- `inorganic_both`
- `organic_se`
- `nano_se`
- `microbial_se`
- `multiple`

## Directional flag semantics

- `foliar_advantage`: foliar application outperforms soil/fertigation in the reported context.
- `selenate_uptake_advantage`: selenate produces higher total uptake/accumulation than comparators.
- `selenite_special_advantage`: selenite has a context-specific grain, conversion, growth or safety advantage.
- `dose_nonlinearity`: benefit peaks at a moderate dose or high dose becomes detrimental.
- `organic_se_assessed`: the study measures/synthesizes organic-Se forms or proportion.
- `next_generation_signal`: the study evaluates or identifies nano/microbial/precision strategies.

## Interpretation guardrails

- Directional flags are review-coding decisions, not effect sizes.
- `metadata_only` rows may contribute to domain/count coverage but not directional conclusions.
- `fertilizer_profiles.csv` is an expert synthesis matrix and must remain visibly separate from study-derived statistics.
