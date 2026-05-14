import "./style.css";
import "./modal.js";
import { years, budget, extraBudget, annotations, committee } from "./data.js";
import { sources } from "./sources.js";
import { mountOrgChart } from "./orgchart.js";
import {
  renderBudgetChart, renderExtraChart, renderCombinedChart, renderGhafirChart,
} from "./charts.js";

const app = document.querySelector("#app");

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "budget", label: "State Budget" },
  { id: "extra", label: "Extra-budgetary" },
  { id: "org", label: "Org Chart" },
  { id: "committee", label: "Comité Consultatif" },
  { id: "sources", label: "Sources" },
];

function fmt(n) { return "L.E. " + n.toLocaleString(); }
function pill(srcId, label = "source") {
  return srcId ? `<button class="src-pill" data-src="${srcId}">§ ${label}</button>` : "";
}

app.innerHTML = `
  <header class="masthead">
    <div class="kicker">Bibliothèque nationale de France · BnF Gallica</div>
    <h1>Service des Antiquités de l'Égypte</h1>
    <div class="sub">Finances and personnel under Gaston Maspero, 1899–1911 — drawn from the <i>Rapports sur la marche du Service des antiquités</i> (Le Caire, 1912)</div>
    <div class="provenance-note">Every figure on this site carries a <span class="src-pill demo">§ source</span> link to the verbatim French passage and its line in the OCR transcript. Click any chart point or pill to verify.</div>
  </header>
  <nav class="tabs">
    ${tabs.map((t, i) => `<button data-tab="${t.id}" class="${i === 0 ? "active" : ""}">${t.label}</button>`).join("")}
  </nav>

  <section class="panel active" data-panel="overview">
    <h2>The Service in numbers</h2>
    <p class="lede">Between 1899 and 1911, Maspero more than doubled the state allocation, roughly quadrupled extra-budgetary revenue, and grew permanent staff from 24 to 197. The headline figures below come directly from the introduction to his collected reports — click any card's § pill to see the passage.</p>
    <div class="cards">
      <div class="card"><div class="label">Budget 1899</div><div class="value">L.E. 10,214</div><div class="delta">Chap. XIV, Travaux Publics ${pill(budget.src)}</div></div>
      <div class="card"><div class="label">Budget 1911</div><div class="value">L.E. 26,130</div><div class="delta">+156% over 12 yrs ${pill(budget.src)}</div></div>
      <div class="card"><div class="label">Extra-budgetary 1899</div><div class="value">L.E. 3,642</div><div class="delta">tourists, sales, sébakh ${pill(extraBudget.total.src)}</div></div>
      <div class="card"><div class="label">Extra-budgetary 1910</div><div class="value">L.E. 13,437</div><div class="delta">+269% ${pill(extraBudget.total.src)}</div></div>
      <div class="card"><div class="label">Classified staff 1899</div><div class="value">24</div><div class="delta">payroll L.E. 5,182 ${pill("roster-1899")}</div></div>
      <div class="card"><div class="label">Total staff 1911</div><div class="value">197</div><div class="delta">payroll L.E. 16,136 ${pill("roster-1911")}</div></div>
      <div class="card"><div class="label">Site guards 1900</div><div class="value">191</div><div class="delta">ghafîrs ${pill("ghafirs-table")}</div></div>
      <div class="card"><div class="label">Site guards 1910</div><div class="value">270</div><div class="delta">+41% ${pill("ghafirs-table")}</div></div>
    </div>

    <h3>Combined revenue: state vs. extra-budgetary</h3>
    <div class="chart-wrap"><canvas id="c-combined"></canvas></div>

    <h3>Years worth flagging</h3>
    <ul class="notes">
      ${annotations.map(a => `<li><b>${a.year}</b>${a.note} ${pill(a.src)}</li>`).join("")}
    </ul>
  </section>

  <section class="panel" data-panel="budget">
    <h2>State budget — Chap. XIV / Chap. XXVIII, Min. des Travaux Publics ${pill(budget.src)}</h2>
    <p class="lede">The state line item rose from L.E. 10,214 in 1899 to L.E. 26,130 in 1911 (+156%). The single biggest jump came in 1905, when an "Entretien et réparations" subchapter was added (+L.E. 4,000) and personnel pay was restructured (+L.E. 1,694). ${pill("annotation-1905-reform", "1905 reform")}</p>
    <div class="controls">
      <button class="active" data-mode="line">Total over time</button>
      <button data-mode="stacked">Composition (stacked)</button>
    </div>
    <div class="chart-wrap"><canvas id="c-budget"></canvas></div>

    <h3>Annual change</h3>
    <div class="cards">
      ${years.slice(1).map((y, i) => {
        const prev = budget.total[i];
        const cur = budget.total[i + 1];
        const delta = cur - prev;
        const pctV = ((delta / prev) * 100).toFixed(1);
        const positive = delta >= 0;
        return `<div class="card"><div class="label">${y}</div><div class="value">${fmt(cur)}</div><div class="delta" style="color:${positive ? 'var(--olive,#6b7a3a)' : 'var(--accent)'}">${positive ? '+' : ''}${pctV}% (${positive ? '+' : ''}L.E. ${delta.toLocaleString()})</div></div>`;
      }).join("")}
    </div>
  </section>

  <section class="panel" data-panel="extra">
    <h2>Extra-budgetary revenue, 1899–1910 ${pill(extraBudget.total.src)}</h2>
    <p class="lede">Tourist tickets were the single largest extra-budgetary stream — and the most fragile. Maspero notes that fraud and free-card abuse cost the Service roughly an eighth of potential card revenue, and that he kept a 1,000–2,000 L.E. annual reserve against any tourism shock ${pill("fraud-estimate", "fraud estimate")}. The 1907 spike in <i>vente de matériaux</i> (sébakh sales) reflects the brief favourable judicial regime before fellah expropriation eroded receipts ${pill("extra-sebakh-table")}.</p>
    <div class="chart-wrap"><canvas id="c-extra"></canvas></div>

    <h3>Site guards (ghafîrs) employed ${pill("ghafirs-table")}</h3>
    <p class="lede">Funded chiefly from the tourist fund — making the protection of provincial sites directly dependent on the seasonal tourist trade ${pill("ghafir-funding", "funding mix")}.</p>
    <div class="chart-wrap"><canvas id="c-ghafir"></canvas></div>
  </section>

  <section class="panel" data-panel="org"><div id="org-mount"></div></section>

  <section class="panel" data-panel="committee">
    <h2>Comité consultatif d'Archéologie</h2>
    <p class="lede">An advisory board recruited from the heads of the ministries the Service worked with daily. Its composition tracks the Anglo-French-Egyptian power balance of the period.</p>

    <h3>Founding membership (Nov 1899) ${pill(committee.founding1899.src)}</h3>
    <ul>${committee.founding1899.members.map(m => `<li>${m}</li>`).join("")}</ul>

    <h3>Changes to membership, 1899–1910 ${pill(committee.changes.src)}</h3>
    <table class="committee">
      <thead><tr><th>Year</th><th>Change</th></tr></thead>
      <tbody>${committee.changes.entries.map(c => `<tr><td>${c.year}</td><td>${c.change}</td></tr>`).join("")}</tbody>
    </table>

    <h3>Composition as of 1911 ${pill(committee.current1911.src)}</h3>
    <ul>${committee.current1911.members.map(m => `<li>${m}</li>`).join("")}</ul>
  </section>

  <section class="panel" data-panel="sources">
    <h2>Source register</h2>
    <p class="lede">Every numeric series and named claim on this site references one of the entries below. Each row gives the page in the 1912 Cairo printing, the line number in the OCR transcript (<code>elaine1.txt</code>), and the verbatim French passage. Click any pill to open the line in its surrounding context.</p>
    <table class="committee sources-table">
      <thead><tr><th>ID</th><th>Page</th><th>Line</th><th>Verbatim excerpt (truncated)</th><th></th></tr></thead>
      <tbody>
        ${Object.entries(sources).map(([id, s]) => `
          <tr>
            <td><code>${id}</code></td>
            <td>${s.page}</td>
            <td>${s.line}</td>
            <td><span class="src-excerpt">${s.quote.slice(0, 180)}${s.quote.length > 180 ? "…" : ""}</span><br/><small style="color:var(--ink-soft); font-style:italic;">${s.note || ""}</small></td>
            <td>${pill(id, "open")}</td>
          </tr>`).join("")}
      </tbody>
    </table>
    <p style="margin-top:1.5rem; font-style:italic; color:var(--ink-soft);">
      Provenance cascade: raw OCR (<code>elaine1.txt</code>, 3,258 lines) → structured excerpts (<code>src/sources.js</code>) → numeric data with source pointers (<code>src/data.js</code>) → visualisations.
      Each layer is human-readable and independently inspectable.
    </p>
  </section>

  <footer>
    Source: Gaston Maspero (ed.), <i>Rapports sur la marche du Service des antiquités de 1899 à 1910</i>, Imprimerie nationale, Le Caire 1912 — BnF Gallica, <a href="https://gallica.bnf.fr/ark:/12148/bpt6k5773307g" target="_blank" rel="noopener">ark:/12148/bpt6k5773307g</a>.
  </footer>
`;

const panels = app.querySelectorAll("section.panel");
const tabBtns = app.querySelectorAll("nav.tabs button");
const initialised = { overview: false, budget: false, extra: false, org: false };

function activate(tabId) {
  tabBtns.forEach(b => b.classList.toggle("active", b.dataset.tab === tabId));
  panels.forEach(p => p.classList.toggle("active", p.dataset.panel === tabId));
  initIfNeeded(tabId);
}
tabBtns.forEach(b => b.addEventListener("click", () => activate(b.dataset.tab)));

function initIfNeeded(tabId) {
  if (initialised[tabId]) return;
  if (tabId === "overview") {
    renderCombinedChart(document.getElementById("c-combined"));
  } else if (tabId === "budget") {
    const canvas = document.getElementById("c-budget");
    renderBudgetChart(canvas, "line");
    app.querySelectorAll('.controls button[data-mode]').forEach(btn =>
      btn.addEventListener("click", () => {
        app.querySelectorAll('.controls button[data-mode]').forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderBudgetChart(canvas, btn.dataset.mode);
      })
    );
  } else if (tabId === "extra") {
    renderExtraChart(document.getElementById("c-extra"));
    renderGhafirChart(document.getElementById("c-ghafir"));
  } else if (tabId === "org") {
    mountOrgChart(document.getElementById("org-mount"));
  }
  initialised[tabId] = true;
}

initIfNeeded("overview");
