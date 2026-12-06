# Part 1: Executive Decision Brief

## 1. Business Context & Analytical Models Compared

This dashboard helps music marketing managers estimate song popularity by comparing an overall training-set average with a genre-based training-set average. Both are evaluated on the same held-out test tracks.

## 2. Performance Metrics Chosen & Why

| Metric | Definition |
|---|---|
| Test Count | Number of test track-genre predictions per model |
| MAE | `mean(abs(prediction - actual))` |
| RMSE | `sqrt(mean((prediction - actual)^2))` |
| Bias | `mean(prediction - actual)`; positive means overprediction |
| Within 10 Points | `count(abs(prediction - actual) <= 10) / test_count` |

## 3. Held-Out Performance Comparison

The split is by distinct `track_id`: 71,793 training IDs and 17,948 test IDs
(89,741 total). Both models were scored on 22,816 test track-genre rows; the
test set contains 17,948 distinct IDs.

| Model | Test Count | MAE | RMSE | Bias | Within 10 Points |
|---|---:|---:|---:|---:|---:|
| Overall average | 22,816 | 18.80 | 22.21 | -0.12 | 28.30% |
| Genre-based average | 22,816 | 14.12 | 19.21 | -0.12 | 51.90% |

The genre-based average improves MAE and RMSE on this split. Test metrics are
Malloy measures in `popularity_models.malloy`; its missing-value and
zero-denominator rules and evaluation grain are documented in `README.md`.

## 4. Step 2e: Model results

The overall query was:

```malloy
run: popularity_model_comparison
```

It uses the existing `test_count`, `mae`, `rmse`, `bias`, and `within_10_pct`
measures. The genre model is more accurate overall: its MAE is 14.12 versus
18.80, and its RMSE is 19.21 versus 22.21.

I treated a large error as an error greater than 10 popularity points. The
existing `within_10_pct` measure counts predictions at or below 10, so its
complement is the large-error rate:

| Model | Within 10 points | Greater than 10 points |
|---|---:|---:|
| Overall average | 28.30% | 71.70% |
| Genre-based average | 51.90% | 48.10% |

The genre-based model makes fewer large errors overall.

For the genre comparison, I filtered the existing measures by model:

```malloy
run: popularity_test_predictions -> {
  group_by: track_genre
  aggregate:
    overall_mae is mae { where: model_name = 'Overall average' }
    genre_mae is mae { where: model_name = 'Genre-based average' }
    overall_within_10 is within_10_pct { where: model_name = 'Overall average' }
    genre_within_10 is within_10_pct { where: model_name = 'Genre-based average' }
}
```

MAE was lower for the genre model in 102 of 114 genres. It was tied in house
and higher in electro, blues, funk, german, disco, spanish, dancehall, garage,
hardcore, rock-n-roll, and club. By within-10 rate, it was higher in 83 genres, tied in 9, and lower in 22. The
tied genres were alt-rock, dance, dancehall, disco, electro, hip-hop, house,
rock-n-roll, and trip-hop. The lower-rate genres were reggae, reggaeton,
country, jazz, rock, alternative, soul, latino, funk, german, garage, blues,
psych-rock, metalcore, synth-pop, groove, club, spanish, study, techno, party,
and salsa. A higher within-10 rate means fewer errors above 10 points.

The existing measures were used; I did not redefine the metrics. The
genre-based model's largest MAE improvements included Iranian (30.62 to 3.31)
and romance (29.66 to 4.65). Electro was one of its weaker genres (34.04 to
34.33).

## 5. AI behavior before and after the model improvements

Before the improvements, metric meanings and evaluation rules were not clear
in the model, so the AI had to infer them. After adding descriptions, agent
rules, and a public genre field, the AI could reuse the existing measures and
compare genres using the same test-only rules. This made the answer easier to
check and less likely to use a different metric by mistake.