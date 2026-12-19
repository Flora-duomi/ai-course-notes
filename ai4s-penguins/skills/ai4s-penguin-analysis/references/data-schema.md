# Palmer Penguins Data Schema

The course case study uses the simplified `penguins.csv` distributed by the `palmerpenguins` project.

## Column contract

| Column | Type | Unit / domain | Rule |
| --- | --- | --- | --- |
| `species` | categorical | `Adelie`, `Chinstrap`, `Gentoo` | Required; preserve spelling |
| `island` | categorical | `Biscoe`, `Dream`, `Torgersen` | Required |
| `bill_length_mm` | numeric | millimetres | Positive; missing allowed |
| `bill_depth_mm` | numeric | millimetres | Positive; missing allowed |
| `flipper_length_mm` | numeric | millimetres | Positive; missing allowed |
| `body_mass_g` | numeric | grams | Positive; missing allowed |
| `sex` | categorical | `female`, `male` | Missing allowed |
| `year` | integer | 2007–2009 in the distributed dataset | Required |

The raw CSV contains 344 rows. Missing values are expected in measurement fields and `sex`; malformed numeric values are not expected.

## Provenance

- Source package: Allison Horst, Alison Hill, and Kristen Gorman, `palmerpenguins` 0.1.1.
- Original research: Gorman KB, Williams TD, Fraser WR (2014), *Ecological Sexual Dimorphism and Environmental Variability within a Community of Antarctic Penguins (Genus Pygoscelis)*, PLoS ONE 9(3): e90081.
- Paper DOI: <https://doi.org/10.1371/journal.pone.0090081>
- Dataset DOI: <https://doi.org/10.5281/zenodo.3960218>
- License: CC0.

## Integrity rules

- Preserve the original CSV without in-place edits.
- Record a SHA-256 checksum in the analysis result.
- Count rows as part of the quality report.
- Use pairwise deletion for each correlation and listwise deletion for regressions.
