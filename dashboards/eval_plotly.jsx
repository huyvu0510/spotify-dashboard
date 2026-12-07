import React, { useEffect, useRef, useState } from "react";
import { Controls, useQuery } from "@malloyyo/dashboard";
import Plotly from "plotly.js-dist-min";

const BG = "#121212";
const CARD = "#181818";
const BORDER = "#2E2E2E";
const TEXT = "#FFFFFF";
const MUTED = "#B3B3B3";
const GRID = "#292929";
const MODEL_A = "#9CA3AF";
const MODEL_B = "#1DB954";
const MODEL_A_LABEL = "Model A: Overall average";
const MODEL_B_LABEL = "Model B: Genre-based average";

function numberValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function averageMae(row) {
  return (numberValue(row.model_a_mae) + numberValue(row.model_b_mae)) / 2;
}

function makeTraces(orderedRows) {
  const modelAData = orderedRows.map((row) => [
    numberValue(row.model_b_mae),
    numberValue(row.mae_b_minus_a),
    numberValue(row.model_a_test_count),
    numberValue(row.model_b_test_count),
  ]);
  const modelBData = orderedRows.map((row) => [
    numberValue(row.model_a_mae),
    numberValue(row.mae_b_minus_a),
    numberValue(row.model_a_test_count),
    numberValue(row.model_b_test_count),
  ]);

  const traces = [
    {
      type: "bar",
      orientation: "h",
      name: MODEL_A_LABEL,
      x: orderedRows.map((row) => numberValue(row.model_a_mae)),
      y: orderedRows.map((row) => row.track_genre),
      customdata: modelAData,
      marker: { color: MODEL_A },
      hovertemplate:
        "<b>%{y}</b><br>Hovered: Model A<br>" +
        "Model A MAE: %{x:.2f}<br>" +
        "Model B MAE: %{customdata[0]:.2f}<br>" +
        "MAE difference (B - A): %{customdata[1]:+.2f}<br>" +
        "Test rows (A / B): %{customdata[2]:,.0f} / %{customdata[3]:,.0f}" +
        "<extra></extra>",
    },
    {
      type: "bar",
      orientation: "h",
      name: MODEL_B_LABEL,
      x: orderedRows.map((row) => numberValue(row.model_b_mae)),
      y: orderedRows.map((row) => row.track_genre),
      customdata: modelBData,
      marker: { color: MODEL_B },
      hovertemplate:
        "<b>%{y}</b><br>Hovered: Model B<br>" +
        "Model A MAE: %{customdata[0]:.2f}<br>" +
        "Model B MAE: %{x:.2f}<br>" +
        "MAE difference (B - A): %{customdata[1]:+.2f}<br>" +
        "Test rows (A / B): %{customdata[2]:,.0f} / %{customdata[3]:,.0f}" +
        "<extra></extra>",
    },
  ];
  return traces.reverse();
}

function PlotlyMaeChart({ rows }) {
  const chartRef = useRef(null);
  const [plotError, setPlotError] = useState(null);

  useEffect(() => {
    const node = chartRef.current;
    if (!node) return undefined;

    let active = true;
    setPlotError(null);
    const orderedRows = rows.slice().sort(
      (a, b) =>
        averageMae(b) - averageMae(a) ||
        String(a.track_genre).localeCompare(String(b.track_genre)),
    );
    const layout = {
      autosize: true,
      height: Math.max(420, orderedRows.length * 30 + 110),
      barmode: "group",
      bargap: 0.24,
      bargroupgap: 0.08,
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
      font: { color: TEXT, family: "Inter, system-ui, sans-serif", size: 12 },
      margin: { l: 105, r: 24, t: 42, b: 62 },
      xaxis: {
        title: { text: "Mean absolute error (lower is better)", font: { color: MUTED, size: 12 } },
        rangemode: "tozero",
        gridcolor: GRID,
        zerolinecolor: "#3A3A3A",
        tickfont: { color: MUTED },
      },
      yaxis: {
        automargin: true,
        categoryorder: "array",
        categoryarray: orderedRows.map((row) => row.track_genre),
        gridcolor: "rgba(0,0,0,0)",
        tickfont: { color: MUTED },
      },
      legend: {
        orientation: "h",
        traceorder: "reversed",
        x: 0,
        y: 1.08,
        font: { color: MUTED, size: 11 },
      },
      hovermode: "closest",
      hoverlabel: {
        bgcolor: "#202020",
        bordercolor: BORDER,
        font: { color: TEXT, size: 12 },
        align: "left",
      },
    };

    Plotly.react(node, makeTraces(orderedRows), layout, {
      responsive: true,
      displayModeBar: false,
    }).catch((error) => {
      if (active) setPlotError(String(error));
    });

    return () => {
      active = false;
      Plotly.purge(node);
    };
  }, [rows]);

  return (
    <>
      {plotError && <div className="plotly-error">Chart error: {plotError}</div>}
      <div ref={chartRef} className="plotly-chart" aria-label="Mean absolute error by genre" />
    </>
  );
}

export default function EvalPlotlyDashboard({ dashboard, givens }) {
  const { rows, loading, error } = useQuery({ query: "eval_plotly", givens });
  const chartRows = Array.isArray(rows) ? rows : [];

  return (
    <main className="plotly-eval-page">
      <style>{`
        html, body { margin: 0; background: ${BG}; color: ${TEXT}; }
        .plotly-eval-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${BG};
          color: ${TEXT};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .plotly-eval-header { margin-bottom: 18px; }
        .plotly-eval-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .plotly-eval-header p { max-width: 900px; margin: 8px 0 0; color: ${MUTED}; font-size: 13px; }
        .plotly-eval-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${MUTED}; font-size: 12px; }
        .plotly-eval-legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .plotly-eval-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .plotly-eval-card {
          background: ${CARD};
          border: 1px solid ${BORDER};
          border-radius: 12px;
          padding: 18px;
          overflow: hidden;
        }
        .plotly-eval-card h2 { margin: 0; font-size: 16px; }
        .plotly-eval-note { margin: 7px 0 10px; color: ${MUTED}; font-size: 12px; line-height: 1.5; }
        .plotly-chart { width: 100%; min-height: 300px; }
        .plotly-loading, .plotly-empty { min-height: 280px; display: grid; place-items: center; color: ${MUTED}; font-size: 13px; }
        .plotly-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 640px) {
          .plotly-eval-page { padding: 18px 14px 28px; }
          .plotly-eval-header h1 { font-size: 22px; }
        }
      `}</style>

      <header className="plotly-eval-header">
        <h1>{dashboard?.title || "Compare absolute error by genre (Plotly)"}</h1>
        <p>
          Compare the existing held-out MAE measures for the overall-average baseline and
          genre-based estimate. Model A is gray; Model B is green.
        </p>
      </header>

      <Controls />

      <div className="plotly-eval-legend" aria-label="Model legend">
        <span className="plotly-eval-legend-item">
          <span className="plotly-eval-swatch" style={{ background: MODEL_A }} />
          {MODEL_A_LABEL}
        </span>
        <span className="plotly-eval-legend-item">
          <span className="plotly-eval-swatch" style={{ background: MODEL_B }} />
          {MODEL_B_LABEL}
        </span>
      </div>

      {error && <div className="plotly-error">Query error: {String(error)}</div>}
      {loading ? (
        <div className="plotly-loading">Loading held-out MAE by genre...</div>
      ) : (
        <section className="plotly-eval-card" aria-label="Mean absolute error by genre">
          <h2>Choose the lower-error model by genre</h2>
          <p className="plotly-eval-note">
            Hover either bar for both MAE values, the Model B minus Model A difference, and both
            held-out sample sizes.
          </p>
          {chartRows.length === 0 ? (
            <div className="plotly-empty">No genres match the selected filters.</div>
          ) : (
            <PlotlyMaeChart rows={chartRows} />
          )}
        </section>
      )}
    </main>
  );
}
