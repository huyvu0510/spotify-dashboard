import React from "react";
import { Controls, VegaChart, useQuery } from "@malloyyo/dashboard";

const SPOTIFY_GREEN = "#1DB954";
const SPOTIFY_BG = "#121212";
const SPOTIFY_CARD = "#181818";
const SPOTIFY_BORDER = "#282828";
const SPOTIFY_TEXT = "#FFFFFF";
const SPOTIFY_MUTED = "#B3B3B3";

const DARK_THEME_VARS = {
  "--dash-font": "Inter, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
  "--dash-bg": SPOTIFY_BG,
  "--dash-fg": SPOTIFY_TEXT,
  "--dash-muted": SPOTIFY_MUTED,
  "--dash-border": "#2E2E2E",
  "--dash-accent": SPOTIFY_GREEN,
  "--dash-accent-fg": "#000000",
  "--dash-control-bg": "#242424",
  "--dash-controls-bg": SPOTIFY_CARD,
  "--dash-chip-bg": SPOTIFY_GREEN,
  "--dash-chip-fg": "#000000",
  "--dash-panel-bg": SPOTIFY_CARD,
  "--dash-radius": "10px",
};

const BASE_VEGA_CONFIG = {
  background: "transparent",
  view: { stroke: "transparent" },
  axis: {
    labelColor: SPOTIFY_MUTED,
    titleColor: SPOTIFY_MUTED,
    gridColor: "#262626",
    domainColor: "#333333",
    tickColor: "#333333",
    labelFontSize: 12,
    titleFontSize: 12,
    labelPadding: 8,
  },
  title: { color: SPOTIFY_TEXT },
};

function makeBarSpec({ categoryField, categoryTitle, metricField, metricTitle, format, secondaryField, secondaryTitle, secondaryFormat, domainMax }) {
  return {
    height: 360,
    padding: { top: 6, right: 48, bottom: 6, left: 6 },
    config: BASE_VEGA_CONFIG,
    encoding: {
      y: {
        field: categoryField,
        type: "nominal",
        sort: null,
        title: null,
        axis: { labelLimit: 170 },
      },
      x: {
        field: metricField,
        type: "quantitative",
        title: metricTitle,
        scale: domainMax != null ? { domain: [0, domainMax] } : { zero: true },
      },
    },
    layer: [
      {
        mark: {
          type: "bar",
          color: SPOTIFY_GREEN,
          size: 14,
          cornerRadiusEnd: 4,
          tooltip: true,
        },
        encoding: {
          tooltip: [
            { field: categoryField, type: "nominal", title: categoryTitle },
            { field: metricField, type: "quantitative", title: metricTitle, format },
            { field: secondaryField, type: "quantitative", title: secondaryTitle, format: secondaryFormat },
          ],
        },
      },
      {
        mark: {
          type: "text",
          align: "left",
          baseline: "middle",
          dx: 6,
          clip: false,
          color: "#E5E5E5",
          fontSize: 11,
          fontWeight: 500,
        },
        encoding: {
          text: { field: metricField, type: "quantitative", format },
        },
      },
    ],
  };
}

const CHARTS = [
  {
    key: "popularity_by_genre",
    title: "Popularity by Genre",
    subtitle: "Top 20 genres by mean Spotify popularity (0–100)",
    spec: makeBarSpec({
      categoryField: "track_genre",
      categoryTitle: "Genre",
      metricField: "avg_popularity",
      metricTitle: "Average Popularity",
      format: ".1f",
      secondaryField: "track_count",
      secondaryTitle: "Unique Tracks",
      secondaryFormat: ",.0f",
      domainMax: 100,
    }),
  },
  {
    key: "top_artists",
    title: "Top Artists",
    subtitle: "Top 20 artists by distinct track count",
    spec: makeBarSpec({
      categoryField: "artists",
      categoryTitle: "Artist",
      metricField: "track_count",
      metricTitle: "Unique Tracks",
      format: ",.0f",
      secondaryField: "avg_popularity",
      secondaryTitle: "Average Popularity",
      secondaryFormat: ".1f",
    }),
  },
  {
    key: "danceability_by_genre",
    title: "Danceability by Genre",
    subtitle: "Top 20 genres by mean danceability (0.0–1.0)",
    spec: makeBarSpec({
      categoryField: "track_genre",
      categoryTitle: "Genre",
      metricField: "avg_danceability",
      metricTitle: "Average Danceability",
      format: ".3f",
      secondaryField: "track_count",
      secondaryTitle: "Unique Tracks",
      secondaryFormat: ",.0f",
      domainMax: 1,
    }),
  },
  {
    key: "energy_by_genre",
    title: "Energy by Genre",
    subtitle: "Top 20 genres by mean energy (0.0–1.0)",
    spec: makeBarSpec({
      categoryField: "track_genre",
      categoryTitle: "Genre",
      metricField: "avg_energy",
      metricTitle: "Average Energy",
      format: ".3f",
      secondaryField: "track_count",
      secondaryTitle: "Unique Tracks",
      secondaryFormat: ",.0f",
      domainMax: 1,
    }),
  },
];

function KpiCard({ label, value, caption, loading }) {
  return (
    <div
      style={{
        background: SPOTIFY_CARD,
        border: `1px solid ${SPOTIFY_BORDER}`,
        borderTop: `3px solid ${SPOTIFY_GREEN}`,
        borderRadius: 12,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: SPOTIFY_MUTED,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 30,
          fontWeight: 700,
          lineHeight: 1.15,
          color: SPOTIFY_TEXT,
          opacity: loading ? 0.55 : 1,
          transition: "opacity 0.15s",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: SPOTIFY_MUTED }}>{caption}</div>
    </div>
  );
}

export default function Dashboard({ dashboard, givens }) {
  const { rows, loading, error } = useQuery({ query: "overview", givens });
  const row = rows?.[0] ?? {};

  const kpis = [
    {
      label: "Total Unique Tracks",
      value: row.track_count != null ? Number(row.track_count).toLocaleString() : "—",
      caption: "Distinct track IDs matching filters",
    },
    {
      label: "Average Popularity",
      value: row.avg_popularity != null ? Number(row.avg_popularity).toFixed(1) : "—",
      caption: "Scale 0 – 100",
    },
    {
      label: "Average Danceability",
      value: row.avg_danceability != null ? Number(row.avg_danceability).toFixed(3) : "—",
      caption: "Scale 0.000 – 1.000",
    },
    {
      label: "Average Energy",
      value: row.avg_energy != null ? Number(row.avg_energy).toFixed(3) : "—",
      caption: "Scale 0.000 – 1.000",
    },
  ];

  return (
    <div
      style={{
        ...DARK_THEME_VARS,
        minHeight: "100vh",
        background: SPOTIFY_BG,
        color: SPOTIFY_TEXT,
        fontFamily: DARK_THEME_VARS["--dash-font"],
        boxSizing: "border-box",
        padding: "24px 28px 40px",
      }}
    >
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          background: ${SPOTIFY_BG};
          color: ${SPOTIFY_TEXT};
        }
        .spotify-grid-kpis {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 14px;
          margin-bottom: 18px;
        }
        .spotify-grid-charts {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
          gap: 16px;
        }
      `}</style>

      <header style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
        <span
          style={{
            width: 10,
            height: 28,
            borderRadius: 999,
            background: SPOTIFY_GREEN,
            display: "inline-block",
            flexShrink: 0,
          }}
        />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>
            {dashboard?.title || "Spotify Music Analytics"}
          </h1>
          {dashboard?.description && (
            <p style={{ margin: "4px 0 0", fontSize: 13, color: SPOTIFY_MUTED }}>
              {dashboard.description}
            </p>
          )}
        </div>
      </header>

      <Controls />

      {error && (
        <div
          style={{
            background: "#2a1215",
            border: "1px solid #f87171",
            color: "#fecaca",
            borderRadius: 10,
            padding: "12px 16px",
            marginBottom: 16,
            fontSize: 13,
          }}
        >
          Query error: {String(error)}
        </div>
      )}

      <section className="spotify-grid-kpis">
        {kpis.map((k) => (
          <KpiCard key={k.label} {...k} loading={loading} />
        ))}
      </section>

      <section className="spotify-grid-charts">
        {CHARTS.map((chart) => {
          const data = Array.isArray(row[chart.key]) ? row[chart.key] : [];
          return (
            <div
              key={chart.key}
              style={{
                background: SPOTIFY_CARD,
                border: `1px solid ${SPOTIFY_BORDER}`,
                borderRadius: 12,
                padding: "18px 20px 14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: SPOTIFY_GREEN,
                    display: "inline-block",
                  }}
                />
                <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: SPOTIFY_TEXT }}>
                  {chart.title}
                </h2>
              </div>
              <p style={{ margin: "0 0 10px", fontSize: 12, color: SPOTIFY_MUTED }}>
                {chart.subtitle}
              </p>
              {data.length === 0 && !loading ? (
                <div
                  style={{
                    height: 360,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: SPOTIFY_MUTED,
                    fontSize: 13,
                  }}
                >
                  No tracks match the current filters.
                </div>
              ) : (
                <VegaChart spec={chart.spec} data={data} />
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
