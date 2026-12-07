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

function averageMae(row) {
  return (Number(row.model_a_mae) + Number(row.model_b_mae)) / 2;
}

function sortGenres(rows) {
  return rows
    .slice()
    .sort(
      (a, b) =>
        averageMae(b) - averageMae(a) ||
        String(a.track_genre).localeCompare(String(b.track_genre)),
    )
    .map((row) => row.track_genre);
}

function makeMaeByGenreSpec(rows) {
  return {
    height: 520,
    padding: { top: 8, right: 24, bottom: 8, left: 8 },
    config: {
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
    },
    transform: [
      {
        fold: ["model_a_mae", "model_b_mae"],
        as: ["model_key", "mae"],
      },
      {
        calculate: "datum.model_key === 'model_a_mae' ? 'Model A: Overall average' : 'Model B: Genre-based average'",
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
        sort: sortGenres(rows),
        title: null,
        axis: { labelLimit: 160 },
      },
      yOffset: {
        field: "model_label",
        type: "nominal",
        scale: { domain: [MODEL_A_LABEL, MODEL_B_LABEL] },
      },
      x: {
        field: "mae",
        type: "quantitative",
        title: "Mean absolute error",
        scale: { zero: true },
        axis: { format: ".2f" },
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
        { field: "model_label", type: "nominal", title: "Hovered model" },
        { field: "model_a_mae", type: "quantitative", title: "Model A MAE", format: ".2f" },
        { field: "model_b_mae", type: "quantitative", title: "Model B MAE", format: ".2f" },
        {
          field: "mae_b_minus_a",
          type: "quantitative",
          title: "Model B - Model A",
          format: "+.2f",
        },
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
      ],
    },
  };
}

export default function EvalVegaDashboard({ dashboard, givens }) {
  const { rows, loading, error } = useQuery({ query: "eval_vega", givens });
  const chartData = Array.isArray(rows) ? rows : [];

  return (
    <main className="eval-vega-page">
      <style>{`
        html, body { margin: 0; background: ${BG}; color: ${TEXT}; }
        .eval-vega-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${BG};
          color: ${TEXT};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .eval-vega-header { margin-bottom: 18px; }
        .eval-vega-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .eval-vega-header p { max-width: 900px; margin: 8px 0 0; color: ${MUTED}; font-size: 13px; }
        .eval-vega-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${MUTED}; font-size: 12px; }
        .eval-vega-legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .eval-vega-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .eval-vega-card {
          background: ${CARD};
          border: 1px solid ${BORDER};
          border-radius: 12px;
          padding: 18px;
          overflow: hidden;
        }
        .eval-vega-card h2 { margin: 0; font-size: 16px; }
        .eval-vega-note { margin: 7px 0 10px; color: ${MUTED}; font-size: 12px; line-height: 1.5; }
        .eval-vega-loading, .eval-vega-empty { min-height: 280px; display: grid; place-items: center; color: ${MUTED}; font-size: 13px; }
        .eval-vega-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 640px) {
          .eval-vega-page { padding: 18px 14px 28px; }
          .eval-vega-header h1 { font-size: 22px; }
        }
      `}</style>

      <header className="eval-vega-header">
        <h1>{dashboard?.title || "Compare absolute error by genre"}</h1>
        <p>
          Compare the existing held-out MAE measures for the overall-average baseline and
          genre-based estimate. Model A is gray; Model B is green.
        </p>
      </header>

      <Controls />

      <div className="eval-vega-legend" aria-label="Model legend">
        <span className="eval-vega-legend-item">
          <span className="eval-vega-swatch" style={{ background: MODEL_A }} />
          {MODEL_A_LABEL}
        </span>
        <span className="eval-vega-legend-item">
          <span className="eval-vega-swatch" style={{ background: MODEL_B }} />
          {MODEL_B_LABEL}
        </span>
      </div>

      {error && <div className="eval-vega-error">Query error: {String(error)}</div>}
      {loading ? (
        <div className="eval-vega-loading">Loading held-out MAE by genre…</div>
      ) : (
        <section className="eval-vega-card" aria-label="Mean absolute error by genre">
          <h2>Choose the lower-error model by genre</h2>
          <p className="eval-vega-note">
            Hover either bar for both MAE values, the Malloy-calculated Model B minus Model A
            difference, and both held-out sample sizes.
          </p>
          {chartData.length === 0 ? (
            <div className="eval-vega-empty">No genres match the selected filters.</div>
          ) : (
            <VegaChart spec={makeMaeByGenreSpec(chartData)} data={chartData} />
          )}
        </section>
      )}
    </main>
  );
}
