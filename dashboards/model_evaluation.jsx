import React from "react";
import { Controls, VegaChart, useQuery } from "@malloyyo/dashboard";

const BG = "#121212";
const CARD = "#181818";
const BORDER = "#2E2E2E";
const TEXT = "#FFFFFF";
const MUTED = "#B3B3B3";
const MODEL_A = "#9CA3AF";
const MODEL_B = "#1DB954";
const MODEL_A_LABEL = "Model A: Overall average";
const MODEL_B_LABEL = "Model B: Genre-based average";

const METRICS = [
  {
    title: "Reduce the average absolute miss",
    description: "Mean absolute error; lower is better.",
    modelAField: "model_a_mae",
    modelBField: "model_b_mae",
    differenceField: "mae_b_minus_a",
    differenceTitle: "MAE difference (B - A)",
    format: ".2f",
    lowerIsBetter: true,
  },
  {
    title: "Limit large prediction errors",
    description: "Root mean squared error; lower is better.",
    modelAField: "model_a_rmse",
    modelBField: "model_b_rmse",
    differenceField: "rmse_b_minus_a",
    differenceTitle: "RMSE difference (B - A)",
    format: ".2f",
    lowerIsBetter: true,
  },
  {
    title: "Keep predictions close to neutral",
    description: "Signed bias; positive values mean overprediction.",
    modelAField: "model_a_bias",
    modelBField: "model_b_bias",
    differenceField: "bias_b_minus_a",
    differenceTitle: "Bias difference (B - A)",
    format: "+.2f",
    lowerIsBetter: null,
  },
  {
    title: "Increase predictions within 10 points",
    description: "Share of test rows within 10 popularity points; higher is better.",
    modelAField: "model_a_within_10",
    modelBField: "model_b_within_10",
    differenceField: "within_10_b_minus_a",
    differenceTitle: "Within-10 difference (B - A)",
    format: ".1%",
    differenceFormat: "+.1%",
    lowerIsBetter: false,
  },
];

const VEGA_CONFIG = {
  background: "transparent",
  view: { stroke: "transparent" },
  axis: {
    labelColor: MUTED,
    titleColor: MUTED,
    gridColor: "#292929",
    domainColor: "#3A3A3A",
    tickColor: "#3A3A3A",
    labelFontSize: 11,
    titleFontSize: 11,
  },
};

function makeComparisonSpec(metric) {
  const differenceFormat = metric.differenceFormat || metric.format;
  return {
    height: 520,
    padding: { top: 8, right: 24, bottom: 8, left: 8 },
    config: VEGA_CONFIG,
    transform: [
      {
        fold: [metric.modelAField, metric.modelBField],
        as: ["model_key", "value"],
      },
      {
        calculate: `datum.model_key === '${metric.modelAField}' ? '${MODEL_A_LABEL}' : '${MODEL_B_LABEL}'`,
        as: "model_label",
      },
    ],
    mark: {
      type: "bar",
      cornerRadiusEnd: 3,
      tooltip: true,
    },
    encoding: {
      y: {
        field: "track_genre",
        type: "nominal",
        sort: "-x",
        title: null,
        axis: { labelLimit: 160 },
      },
      yOffset: {
        field: "model_label",
        type: "nominal",
        scale: { domain: [MODEL_A_LABEL, MODEL_B_LABEL] },
      },
      x: {
        field: "value",
        type: "quantitative",
        title: null,
        scale: { zero: true },
        axis: { format: metric.format },
      },
      color: {
        field: "model_label",
        type: "nominal",
        scale: {
          domain: [MODEL_A_LABEL, MODEL_B_LABEL],
          range: [MODEL_A, MODEL_B],
        },
        legend: null,
      },
      tooltip: [
        { field: "track_genre", type: "nominal", title: "Genre" },
        { field: "model_label", type: "nominal", title: "Model" },
        { field: "value", type: "quantitative", title: "Metric value", format: metric.format },
        {
          field: "model_a_test_count",
          type: "quantitative",
          title: "Model A test rows",
          format: ",.0f",
        },
        {
          field: "model_b_test_count",
          type: "quantitative",
          title: "Model B test rows",
          format: ",.0f",
        },
        {
          field: metric.differenceField,
          type: "quantitative",
          title: metric.differenceTitle,
          format: differenceFormat,
        },
      ],
    },
  };
}

function formatValue(value, format) {
  if (value == null || !Number.isFinite(Number(value))) return "—";
  const numeric = Number(value);
  if (format && format.indexOf("%") >= 0) return `${(numeric * 100).toFixed(1)}%`;
  if (format && format.indexOf("+") >= 0 && numeric > 0) return `+${numeric.toFixed(2)}`;
  return numeric.toFixed(2);
}

function formatCount(value) {
  if (value == null || !Number.isFinite(Number(value))) return "—";
  return Number(value).toLocaleString();
}

function differenceTone(metric, difference) {
  if (metric.lowerIsBetter == null || difference == null) return "neutral";
  const value = Number(difference);
  if (!Number.isFinite(value) || value === 0) return "neutral";
  const improves = metric.lowerIsBetter ? value < 0 : value > 0;
  return improves ? "better" : "worse";
}

function KpiCard({ metric, row }) {
  const difference = row[metric.differenceField];
  const differenceFormat = metric.differenceFormat || metric.format;
  const tone = differenceTone(metric, difference);

  return (
    <article className="evaluation-card">
      <h2>{metric.title}</h2>
      <p className="card-description">{metric.description}</p>
      <div className="metric-values">
        <div className="model-value model-a">
          <span>Model A</span>
          <strong>{formatValue(row[metric.modelAField], metric.format)}</strong>
        </div>
        <div className="model-value model-b">
          <span>Model B</span>
          <strong>{formatValue(row[metric.modelBField], metric.format)}</strong>
        </div>
      </div>
      <div className={`difference ${tone}`}>
        <span>Difference (B - A)</span>
        <strong>{formatValue(difference, differenceFormat)}</strong>
      </div>
      <div className="sample-size">
        Test rows: A {formatCount(row.model_a_test_count)} · B {formatCount(row.model_b_test_count)}
      </div>
    </article>
  );
}

function ChartCard({ metric, rows }) {
  return (
    <article className="chart-card">
      <h2>{metric.title}</h2>
      <p className="card-description">{metric.description}</p>
      {rows.length === 0 ? (
        <div className="empty-chart">No genres match the selected filters.</div>
      ) : (
        <VegaChart spec={makeComparisonSpec(metric)} data={rows} />
      )}
    </article>
  );
}

export default function ModelEvaluationDashboard({ dashboard, givens }) {
  const {
    rows: kpiRows,
    loading: kpiLoading,
    error: kpiError,
  } = useQuery({ query: "model_evaluation_kpis", givens });
  const {
    rows: genreRows,
    loading: genreLoading,
    error: genreError,
  } = useQuery({ query: "model_evaluation_by_genre", givens });
  const kpi = kpiRows?.[0] ?? {};
  const charts = Array.isArray(genreRows) ? genreRows : [];
  const error = kpiError || genreError;
  const loading = kpiLoading || genreLoading;

  return (
    <main className="evaluation-page">
      <style>{`
        html, body { margin: 0; background: ${BG}; color: ${TEXT}; }
        .evaluation-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${BG};
          color: ${TEXT};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .evaluation-header { margin-bottom: 20px; }
        .evaluation-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .evaluation-header p { max-width: 900px; margin: 8px 0 0; color: ${MUTED}; font-size: 13px; }
        .model-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${MUTED}; font-size: 12px; }
        .legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .legend-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .evaluation-kpis, .evaluation-charts {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 14px;
          margin: 18px 0;
        }
        .evaluation-card, .chart-card {
          min-width: 0;
          background: ${CARD};
          border: 1px solid ${BORDER};
          border-radius: 12px;
          padding: 18px;
        }
        .evaluation-card { border-top: 3px solid ${MODEL_B}; }
        .evaluation-card h2, .chart-card h2 { margin: 0; font-size: 15px; line-height: 1.4; }
        .card-description { min-height: 32px; margin: 6px 0 14px; color: ${MUTED}; font-size: 12px; line-height: 1.45; }
        .metric-values { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .model-value { display: flex; flex-direction: column; gap: 5px; }
        .model-value span, .difference span { color: ${MUTED}; font-size: 11px; }
        .model-value strong { font-size: 24px; line-height: 1.2; }
        .model-a strong { color: ${MODEL_A}; }
        .model-b strong { color: ${MODEL_B}; }
        .difference { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid ${BORDER}; }
        .difference strong { font-size: 16px; }
        .difference.better strong { color: ${MODEL_B}; }
        .difference.worse strong { color: #FCA5A5; }
        .difference.neutral strong { color: ${TEXT}; }
        .sample-size { margin-top: 10px; color: ${MUTED}; font-size: 11px; }
        .chart-card { overflow: hidden; }
        .chart-card .card-description { min-height: 18px; margin-bottom: 8px; }
        .empty-chart { height: 300px; display: grid; place-items: center; color: ${MUTED}; font-size: 13px; }
        .evaluation-note { color: ${MUTED}; font-size: 12px; line-height: 1.6; }
        .query-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 640px) {
          .evaluation-page { padding: 18px 14px 28px; }
          .evaluation-header h1 { font-size: 22px; }
        }
      `}</style>

      <header className="evaluation-header">
        <h1>{dashboard?.title || "Choose a popularity model by genre"}</h1>
        <p>
          Compare the overall-average baseline with the genre-based estimate on the same held-out
          track-genre rows. Model A is neutral gray; Model B is green.
        </p>
      </header>

      <Controls />

      <div className="model-legend" aria-label="Model legend">
        <span className="legend-item">
          <span className="legend-swatch" style={{ background: MODEL_A }} />
          {MODEL_A_LABEL}
        </span>
        <span className="legend-item">
          <span className="legend-swatch" style={{ background: MODEL_B }} />
          {MODEL_B_LABEL}
        </span>
      </div>

      {error && <div className="query-error">Query error: {String(error)}</div>}
      {loading && <p className="evaluation-note">Loading held-out model results…</p>}

      <section className="evaluation-kpis" aria-label="Overall model comparison">
        {METRICS.map((metric) => (
          <KpiCard key={metric.differenceField} metric={metric} row={kpi} />
        ))}
      </section>

      <p className="evaluation-note">
        Differences are Model B minus Model A. Negative MAE/RMSE differences indicate lower error;
        positive within-10 differences indicate more predictions within 10 points. The test-row
        range filters the genre charts, which show up to the 20 genres with the largest Model A
        test sample. The genre selector scopes both charts and KPI cards.
      </p>

      <section className="evaluation-charts" aria-label="Model performance by genre">
        {METRICS.map((metric) => (
          <ChartCard key={metric.differenceField} metric={metric} rows={charts} />
        ))}
      </section>
    </main>
  );
}
