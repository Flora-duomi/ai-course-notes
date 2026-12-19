# Analysis and Acceptance Method

## Questions

1. How are observations distributed across species, island, sex, and year?
2. How do morphology and body mass differ among the three species?
3. Within each species, how large are male–female differences?
4. How strongly do flipper length and body mass co-vary overall and within species?
5. How well does a simple body-mass-on-flipper-length regression describe each species?

## Statistics

- **Counts:** rows by species, island, sex, and year.
- **Summary:** `n`, mean, sample standard deviation, minimum, median, maximum, and missing count.
- **Sex comparison:** male mean − female mean and male median − female median within each species.
- **Correlation:** Pearson `r` on complete pairs, with `n` recorded.
- **Regression:** univariate OLS with `x = flipper_length_mm`, `y = body_mass_g`; report slope, intercept, and `R²`.

## Regressions to compute

Compute body mass on flipper length for:

- all penguins;
- Adelie;
- Chinstrap;
- Gentoo.

## Quality gate

- All reported descriptive statistics state complete-case `n`.
- Correlation coefficients remain within `[-1, 1]`.
- Regression `R²` remains within `[0, 1]`.
- The report explains that group differences and correlations are observational.
- The source and citation metadata are visible on the final website.
