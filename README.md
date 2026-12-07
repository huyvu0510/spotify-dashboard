# Spotify Music Analytics Dashboard

## Dataset
The Spotify Tracks Dataset contains 114,000 records across 114 music genres. Each row represents a track associated with a genre

Source: https://huggingface.co/datasets/huyvu0510/spotify-music-analytics

## Data Access
I chose Option B to access the Parquet file through a public Hugging Face URL.

## Dashboard Features
- Genre: Compare music genres
- Artist: Explore selected artists
- Popularity: Filter tracks by popularity scores

The dashboard includes four KPIs and four interactive charts

## Model Evaluation Dashboard
The model evaluation dashboard compares the overall-average baseline with the
genre-based popularity estimate using the existing held-out MAE, RMSE, bias,
and within-10-point measures. It includes a genre selector, a per-genre test
sample-size range, and charts for the 20 highest-sample genres whose tooltips
show both model sample counts and the Model B minus Model A difference.

## MAE by Genre Dashboard Versions

The MAE-by-genre comparison is available in three implementations:

- [Vega-Lite](dashboards/eval_vega.malloy) with its [dashboard component](dashboards/eval_vega.jsx)
- [React](dashboards/eval_react.malloy) with its [dashboard component](dashboards/eval_react.jsx)
- [Plotly](dashboards/eval_plotly.malloy) with its [dashboard component](dashboards/eval_plotly.jsx)

All three use the existing held-out MAE and test-count measures, with the same
Genre and Test rows filters. Defaults include all genres and test-row counts
from 0 to 5,000, so results appear immediately. Each shows the same 20
highest-sample genres, ordered by mean MAE descending with genre name as a
tie-breaker. Model A is gray and Model B is green; tooltips show both MAEs,
the Model B minus Model A difference, and both sample counts. React is the
selected final design.

## Challenges
The AI initially used a local file path that failed after bundling. I identified the error during browser testing and solved it by using a public Hugging Face URL

## Tools
Malloy, malloyyo, DuckDB-WASM, Antigravity, and VS Code

## Original semantic model baseline (before popularity-model changes)

The original model in `spotify.malloy` compiled successfully before any modeling
changes. Its dashboard query also executed successfully and returned all four
KPI values and all four chart result sets.

The source is one row per `(track_id, track_genre)` association. The baseline
contains 114,000 rows and 89,741 distinct track IDs, so popularity and audio
feature averages are row-weighted when a track appears under multiple genres.
The model also exposes distinct track count, explicit-track share, duration in
minutes, popularity tiers, musical key/mode, and tempo bands.

| Original-model measure | Baseline result |
|---|---:|
| Row count | 114,000 |
| Distinct track IDs | 89,741 |
| Average popularity | 33.2385 |
| Average danceability | 0.5668 |
| Average energy | 0.6414 |
| Average tempo (BPM) | 122.1478 |
| Average duration (minutes) | 3.8005 |
| Explicit share | 8.5847% |

These are descriptive baseline values from the full source, not held-out
prediction metrics. Existing dashboard filters, KPIs, and chart definitions
remain in `dashboards/overview.malloy` and `dashboards/overview.jsx`.

## Popularity estimation models

`popularity_models.malloy` compares an overall training-set popularity mean
with a training-set popularity mean by genre. A deterministic hash ordering of
distinct, non-null `track_id` values assigns the rounded 80% to training and
the remaining 20% to testing. Every genre appearance of a track receives the
same split, preventing a track from leaking across partitions. Training
averages are calculated only from training rows at the source's
track-genre-row grain; a multi-genre track contributes once per association
to the overall average. Held-out metrics use test rows only.

The evaluation grain is one `(track_id, track_genre)` row per model. The same
test rows are scored by both models. Consequently, a track listed under
multiple genres contributes once per track-genre association, matching the
source grain; `test_count` counts these predictions per model, not unique
tracks.

| Measure | Formula, over test rows |
|---|---|
| Test count | Number of evaluated predictions |
| MAE | `mean(abs(prediction - actual))` |
| RMSE | `sqrt(mean((prediction - actual)^2))` |
| Bias | `mean(prediction - actual)`; positive means overprediction |
| Within 10 points | `count(abs(prediction - actual) <= 10) / test_count` |

Rows with null `track_id` cannot be assigned and are excluded. Rows with null
popularity are omitted from training averages and test evaluation. Rows with
null genre are omitted from both models' test comparison; they remain eligible
for the overall training average but not genre averages. If a test genre has
no training observations, Model B falls back to the overall training average.
MAE, RMSE, and bias are null when there are no eligible test predictions;
`within_10_pct` is null when its denominator is zero. No test target is used to
fit either estimator.

## Semantic-model field visibility

Both `spotify.malloy` and `popularity_models.malloy` enable the experimental
`access_modifiers` feature and use `include` blocks. In the Spotify source,
`artists`, `popularity`, and `track_genre` remain public for dashboard filters,
grouping, and suggestions. `track_id`, `column00`, `duration_ms`, `explicit`,
`danceability`, `energy`, `key`, `mode`, and `tempo` are internal: source
extensions can use them to define measures and derived dimensions, but queries
cannot select them directly. The resulting derived fields, measures, and views
remain available to the dashboard. Raw fields omitted from the include lists
are private, including `album_name`, `track_name`, `loudness`, `speechiness`,
`acousticness`, `instrumentalness`, `liveness`, `valence`, and
`time_signature`.

In the popularity evaluation source, `model_name`, `track_genre`, and the
comparison/audit measures are public. The raw IDs, actual/predicted values,
split counts, and error-helper dimensions are internal; the Malloy measures
use them without exposing them as queryable detail columns. The
`popularity_model_comparison_by_genre` query groups those measures by genre.

`index.malloy` exports the curated `spotify_tracks` and
`popularity_test_predictions` sources plus their intended filters, suggestions,
and comparison/audit queries; the raw `spotify_raw` source is not exported.