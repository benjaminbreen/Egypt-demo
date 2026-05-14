import { Chart, registerables } from "chart.js";
import { years, budget, extraBudget, extraBudgetYears, ghafirs } from "./data.js";
import { sources } from "./sources.js";

Chart.register(...registerables);

const palette = {
  ink: "#1a1612",
  accent: "#8b2e1f",
  accent2: "#2e5266",
  gold: "#b8860b",
  olive: "#6b7a3a",
  rust: "#a85a32",
};

const baseFont = { family: '"Iowan Old Style", Palatino, Georgia, serif' };

function srcFooter(srcId) {
  const s = sources[srcId];
  return s ? `Source: p. ${s.page} · line ${s.line} (click point for excerpt)` : "";
}

function commonOpts(titleY, srcId) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    onClick: (evt, els, chart) => {
      if (!els.length) return;
      const ds = chart.data.datasets[els[0].datasetIndex];
      const sid = ds._srcId || srcId;
      if (sid && window.__showSource) window.__showSource(sid);
    },
    plugins: {
      legend: { position: "bottom", labels: { font: baseFont, color: palette.ink } },
      tooltip: {
        backgroundColor: palette.ink,
        titleFont: baseFont,
        bodyFont: baseFont,
        footerFont: { ...baseFont, style: "italic", weight: "normal", size: 11 },
        callbacks: {
          label: (c) => `${c.dataset.label}: L.E. ${c.parsed.y.toLocaleString()}`,
          footer: (items) => {
            const sid = items[0].dataset._srcId || srcId;
            return srcFooter(sid);
          },
        },
      },
    },
    scales: {
      x: { grid: { color: "rgba(0,0,0,0.04)" }, ticks: { font: baseFont, color: palette.ink } },
      y: {
        grid: { color: "rgba(0,0,0,0.06)" },
        ticks: { font: baseFont, color: palette.ink, callback: (v) => "L.E. " + v.toLocaleString() },
        title: { display: !!titleY, text: titleY, font: baseFont, color: palette.ink },
      },
    },
  };
}

let charts = {};

export function renderBudgetChart(canvas, mode) {
  charts.budget?.destroy();
  const datasets = mode === "stacked"
    ? [
        { label: "Personnel classé", data: budget.personnelClasse, backgroundColor: palette.accent, borderColor: palette.accent, stack: "a", _srcId: budget.src },
        { label: "Agents hors cadre", data: budget.agentsHorsCadre, backgroundColor: palette.gold, borderColor: palette.gold, stack: "a", _srcId: budget.src },
        { label: "Dépenses générales", data: budget.depensesGenerales, backgroundColor: palette.accent2, borderColor: palette.accent2, stack: "a", _srcId: budget.src },
        { label: "Entretien et réparations", data: budget.entretien, backgroundColor: palette.olive, borderColor: palette.olive, stack: "a", _srcId: budget.src },
      ]
    : [
        { label: "Total budget de l'État (L.E.)", data: budget.total, borderColor: palette.accent, backgroundColor: "rgba(139,46,31,0.1)", borderWidth: 2.5, fill: true, tension: 0.25, pointRadius: 4, pointBackgroundColor: palette.accent, _srcId: budget.src },
      ];

  const opts = commonOpts("Egyptian Pounds", budget.src);
  if (mode === "stacked") { opts.scales.x.stacked = true; opts.scales.y.stacked = true; }

  charts.budget = new Chart(canvas, {
    type: mode === "stacked" ? "bar" : "line",
    data: { labels: years, datasets },
    options: opts,
  });
}

export function renderExtraChart(canvas) {
  charts.extra?.destroy();
  const datasets = [
    { label: "Cartes touristes", data: extraBudget.touristes.values, _srcId: extraBudget.touristes.src, borderColor: palette.accent, backgroundColor: palette.accent },
    { label: "Salle de vente", data: extraBudget.salleVente.values, _srcId: extraBudget.salleVente.src, borderColor: palette.accent2, backgroundColor: palette.accent2 },
    { label: "Entrées au Musée", data: extraBudget.museumEntries.values, _srcId: extraBudget.museumEntries.src, borderColor: palette.gold, backgroundColor: palette.gold },
    { label: "Vente de matériaux (sébakh)", data: extraBudget.materiaux.values, _srcId: extraBudget.materiaux.src, borderColor: palette.olive, backgroundColor: palette.olive },
    { label: "Publications", data: extraBudget.publications.values, _srcId: extraBudget.publications.src, borderColor: palette.rust, backgroundColor: palette.rust },
  ].map((d) => ({ ...d, borderWidth: 2, pointRadius: 3, fill: false, tension: 0.25 }));

  charts.extra = new Chart(canvas, {
    type: "line",
    data: { labels: extraBudgetYears, datasets },
    options: commonOpts("Egyptian Pounds", "extra-summary-table"),
  });
}

export function renderCombinedChart(canvas) {
  charts.combined?.destroy();
  const extraTotalAligned = [...extraBudget.total.values, null];
  charts.combined = new Chart(canvas, {
    type: "line",
    data: {
      labels: years,
      datasets: [
        { label: "Budget de l'État", data: budget.total, _srcId: budget.src, borderColor: palette.accent, backgroundColor: "rgba(139,46,31,0.15)", fill: true, tension: 0.25, borderWidth: 2.5, pointRadius: 4 },
        { label: "Recettes extra-budgétaires", data: extraTotalAligned, _srcId: extraBudget.total.src, borderColor: palette.accent2, backgroundColor: "rgba(46,82,102,0.12)", fill: true, tension: 0.25, borderWidth: 2.5, pointRadius: 4 },
      ],
    },
    options: commonOpts("Egyptian Pounds"),
  });
}

export function renderGhafirChart(canvas) {
  charts.ghafir?.destroy();
  const opts = commonOpts("Number of guards", ghafirs.src);
  opts.plugins.legend = { display: false };
  opts.plugins.tooltip.callbacks.label = (c) => `${c.parsed.y} ghafîrs`;
  opts.scales.y.ticks.callback = (v) => v;
  charts.ghafir = new Chart(canvas, {
    type: "bar",
    data: {
      labels: ghafirs.years,
      datasets: [{ label: "Ghafîrs", data: ghafirs.count, backgroundColor: palette.olive, borderColor: palette.olive, _srcId: ghafirs.src }],
    },
    options: opts,
  });
}
