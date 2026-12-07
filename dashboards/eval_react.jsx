import React, { useState } from "react";
import { Controls, useQuery } from "@malloyyo/dashboard";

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

const CHART = {
  width: 920,
  left: 150,
  right: 24,
  top: 10,
  rowHeight: 28,
  barHeight: 9,
};

function numberValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatMae(value) {
  return numberValue(value).toFixed(2);
}

function formatCount(value) {
  return numberValue(value).toLocaleString();
}

function averageMae(row) {
  return (numberValue(row.model_a_mae) + numberValue(row.model_b_mae)) / 2;
}

function MaeChart({ rows }) {
  const [activeRow, setActiveRow] = useState(null);
  const chartRows = rows.slice().sort(
    (a, b) =>
      averageMae(b) - averageMae(a) ||
      String(a.track_genre).localeCompare(String(b.track_genre)),
  );
  const maxMae = Math.max(
    1,
    ...chartRows.flatMap((row) => [numberValue(row.model_a_mae), numberValue(row.model_b_mae)]),
  );
  const domainMax = Math.ceil(maxMae / 5) * 5 || 5;
  const plotWidth = CHART.width - CHART.left - CHART.right;
  const chartHeight = CHART.top + chartRows.length * CHART.rowHeight + 50;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  function showTooltip(row, modelLabel) {
    setActiveRow({ ...row, hoveredModel: modelLabel });
  }

  return (
    <div
      className="react-chart-container"
      onPointerLeave={() => setActiveRow(null)}
    >
      {activeRow ? (
        <aside className="react-tooltip" aria-live="polite">
          <div className="react-tooltip-heading">
            <strong>{activeRow.track_genre}</strong>
            <span>Hovered: {activeRow.hoveredModel}</span>
          </div>
          <div className="react-tooltip-metrics">
            <div>
              <span>Model A MAE</span>
              <strong>{formatMae(activeRow.model_a_mae)}</strong>
            </div>
            <div>
              <span>Model B MAE</span>
              <strong>{formatMae(activeRow.model_b_mae)}</strong>
            </div>
            <div>
              <span>MAE difference (B - A)</span>
              <strong>{numberValue(activeRow.mae_b_minus_a) > 0 ? "+" : ""}
                {formatMae(activeRow.mae_b_minus_a)}
              </strong>
            </div>
            <div>
              <span>Test rows (A / B)</span>
              <strong>
                {formatCount(activeRow.model_a_test_count)} / {formatCount(activeRow.model_b_test_count)}
              </strong>
            </div>
          </div>
        </aside>
      ) : (
        <div className="react-tooltip-placeholder">
          Hover or focus a bar to compare both MAEs, their difference, and sample sizes.
        </div>
      )}

      <div className="react-chart-scroll">
        <svg
          className="react-mae-chart"
          viewBox={`0 0 ${CHART.width} ${chartHeight}`}
          role="group"
          aria-label="Paired horizontal bar chart of mean absolute error by genre"
        >
          {ticks.map((tick) => {
            const x = CHART.left + plotWidth * tick;
            return (
              <g key={tick}>
                <line
                  x1={x}
                  x2={x}
                  y1={CHART.top - 4}
                  y2={chartHeight - 35}
                  stroke={GRID}
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={chartHeight - 19}
                  fill={MUTED}
                  fontSize="11"
                  textAnchor="middle"
                >
                  {(domainMax * tick).toFixed(0)}
                </text>
              </g>
            );
          })}
          {chartRows.map((row, index) => {
            const rowY = CHART.top + index * CHART.rowHeight;
            const barX = (value) => CHART.left + (numberValue(value) / domainMax) * plotWidth;
            const modelABarY = rowY + 2;
            const modelBBarY = rowY + 14;

            return (
              <g key={row.track_genre}>
                <text
                  x={CHART.left - 12}
                  y={rowY + 15}
                  fill={TEXT}
                  fontSize="11"
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {row.track_genre}
                </text>
                <rect
                  x={CHART.left}
                  y={modelABarY}
                  width={Math.max(0, barX(row.model_a_mae) - CHART.left)}
                  height={CHART.barHeight}
                  rx="3"
                  fill={MODEL_A}
                  tabIndex="0"
                  role="img"
                  aria-label={`${row.track_genre}, ${MODEL_A_LABEL}, MAE ${formatMae(row.model_a_mae)}`}
                  onPointerEnter={() => showTooltip(row, MODEL_A_LABEL)}
                  onFocus={() => showTooltip(row, MODEL_A_LABEL)}
                />
                <rect
                  x={CHART.left}
                  y={modelBBarY}
                  width={Math.max(0, barX(row.model_b_mae) - CHART.left)}
                  height={CHART.barHeight}
                  rx="3"
                  fill={MODEL_B}
                  tabIndex="0"
                  role="img"
                  aria-label={`${row.track_genre}, ${MODEL_B_LABEL}, MAE ${formatMae(row.model_b_mae)}`}
                  onPointerEnter={() => showTooltip(row, MODEL_B_LABEL)}
                  onFocus={() => showTooltip(row, MODEL_B_LABEL)}
                />
              </g>
            );
          })}
          <text
            x={CHART.left + plotWidth / 2}
            y={chartHeight - 3}
            fill={MUTED}
            fontSize="11"
            textAnchor="middle"
          >
            Mean absolute error (lower is better)
          </text>
        </svg>
      </div>
    </div>
  );
}

export default function EvalReactDashboard({ dashboard, givens }) {
  const { rows, loading, error } = useQuery({ query: "eval_react", givens });
  const chartRows = Array.isArray(rows) ? rows : [];

  return (
    <main className="react-eval-page">
      <style>{`
        html, body { margin: 0; background: ${BG}; color: ${TEXT}; }
        .react-eval-page {
          min-height: 100vh;
          box-sizing: border-box;
          padding: 28px;
          background: ${BG};
          color: ${TEXT};
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .react-eval-header { margin-bottom: 18px; }
        .react-eval-header h1 { margin: 0; font-size: 26px; letter-spacing: -0.02em; }
        .react-eval-header p { max-width: 900px; margin: 8px 0 0; color: ${MUTED}; font-size: 13px; }
        .react-eval-legend { display: flex; flex-wrap: wrap; gap: 18px; margin: 18px 0; color: ${MUTED}; font-size: 12px; }
        .react-eval-legend-item { display: inline-flex; align-items: center; gap: 7px; }
        .react-eval-swatch { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .react-eval-card {
          background: ${CARD};
          border: 1px solid ${BORDER};
          border-radius: 12px;
          padding: 18px;
        }
        .react-eval-card h2 { margin: 0; font-size: 16px; }
        .react-eval-note { margin: 7px 0 10px; color: ${MUTED}; font-size: 12px; line-height: 1.5; }
        .react-tooltip, .react-tooltip-placeholder {
          min-height: 68px;
          margin: 12px 0;
          padding: 12px 14px;
          box-sizing: border-box;
          border: 1px solid ${BORDER};
          border-radius: 8px;
          background: #202020;
        }
        .react-tooltip { display: grid; grid-template-columns: minmax(150px, 1fr) 3fr; gap: 12px; }
        .react-tooltip-heading { display: flex; flex-direction: column; gap: 5px; }
        .react-tooltip-heading strong { color: ${TEXT}; font-size: 14px; }
        .react-tooltip-heading span, .react-tooltip-metrics span { color: ${MUTED}; font-size: 11px; }
        .react-tooltip-metrics { display: grid; grid-template-columns: repeat(4, minmax(100px, 1fr)); gap: 10px; }
        .react-tooltip-metrics div { display: flex; flex-direction: column; gap: 5px; }
        .react-tooltip-metrics strong { color: ${TEXT}; font-size: 13px; }
        .react-tooltip-placeholder { display: flex; align-items: center; color: ${MUTED}; font-size: 12px; }
        .react-chart-scroll { overflow-x: auto; }
        .react-mae-chart { display: block; width: 100%; min-width: 680px; overflow: visible; }
        .react-mae-chart rect { cursor: pointer; outline: none; }
        .react-mae-chart rect:focus { stroke: ${TEXT}; stroke-width: 2; }
        .react-eval-loading, .react-eval-empty { min-height: 280px; display: grid; place-items: center; color: ${MUTED}; font-size: 13px; }
        .react-eval-error { margin: 12px 0; padding: 12px 16px; border: 1px solid #F87171; border-radius: 8px; background: #2A1215; color: #FECACA; font-size: 13px; }
        @media (max-width: 760px) {
          .react-eval-page { padding: 18px 14px 28px; }
          .react-eval-header h1 { font-size: 22px; }
          .react-tooltip { grid-template-columns: 1fr; }
          .react-tooltip-metrics { grid-template-columns: repeat(2, minmax(120px, 1fr)); }
        }
      `}</style>

      <header className="react-eval-header">
        <h1>{dashboard?.title || "Compare absolute error by genre (React)"}</h1>
        <p>
          Compare the existing held-out MAE measures for the overall-average baseline and
          genre-based estimate. Model A is gray; Model B is green.
        </p>
      </header>

      <Controls />

      <div className="react-eval-legend" aria-label="Model legend">
        <span className="react-eval-legend-item">
          <span className="react-eval-swatch" style={{ background: MODEL_A }} />
          {MODEL_A_LABEL}
        </span>
        <span className="react-eval-legend-item">
          <span className="react-eval-swatch" style={{ background: MODEL_B }} />
          {MODEL_B_LABEL}
        </span>
      </div>

      {error && <div className="react-eval-error">Query error: {String(error)}</div>}
      {loading ? (
        <div className="react-eval-loading">Loading held-out MAE by genre...</div>
      ) : (
        <section className="react-eval-card" aria-label="Mean absolute error by genre">
          <h2>Choose the lower-error model by genre</h2>
          <p className="react-eval-note">
            Hover either bar for both MAE values, the Model B minus Model A difference, and both
            held-out sample sizes.
          </p>
          {chartRows.length === 0 ? (
            <div className="react-eval-empty">No genres match the selected filters.</div>
          ) : (
            <MaeChart rows={chartRows} />
          )}
        </section>
      )}
    </main>
  );
}
