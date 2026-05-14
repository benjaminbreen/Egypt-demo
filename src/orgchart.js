import { roster1899, roster1911 } from "./data.js";

function srcPill(srcId, label = "source") {
  if (!srcId) return "";
  return `<button class="src-pill" data-src="${srcId}" title="View OCR excerpt">§ ${label}</button>`;
}

function renderRoster(roster) {
  const groupsHtml = roster.groups.map((g) => {
    const totalHeads = g.members.reduce((s, m) => s + m.count, 0);
    const totalPay = g.members.reduce((s, m) => s + m.total, 0);
    const items = g.members.map((m) => `
      <div class="org-member">
        <div class="role">
          ${m.title}
          ${m.note ? `<span class="extra">${m.note}</span>` : ""}
        </div>
        <div class="qty">×${m.count}</div>
        <div class="sal">L.E. ${m.total.toLocaleString()}</div>
      </div>
    `).join("");
    return `
      <div class="org-group">
        <h4>${g.label} <span style="float:right; color:var(--ink-soft); font-weight:400;">${totalHeads} pers · L.E. ${totalPay.toLocaleString()}</span></h4>
        ${items}
      </div>
    `;
  }).join("");

  return `
    <div class="org">
      <div class="org-director">
        <div class="t">${roster.director.title}</div>
        ${roster.director.note ? `<div class="n">${roster.director.note}</div>` : ""}
        <div class="n">L.E. ${roster.director.salary.toLocaleString()} / an</div>
        ${roster.director.srcExtra ? `<div style="margin-top:0.4rem;">${srcPill(roster.director.srcExtra, "salary note")}</div>` : ""}
      </div>
      <div class="org-connector"></div>
      <div class="org-groups">${groupsHtml}</div>
    </div>
    <div class="summary-bar">
      <span><b>${roster.totalStaff}</b> staff total</span>
      <span><b>L.E. ${roster.totalSalary.toLocaleString()}</b> total payroll</span>
      <span>${srcPill(roster.src, "view source for full roster")}</span>
    </div>
  `;
}

export function mountOrgChart(container) {
  let current = "1899";
  function paint() {
    container.innerHTML = `
      <h2>Organisational chart</h2>
      <p class="lede">The Service was reorganised twice during Maspero's second tenure: in 1908 the personnel was split into a Cadre technique and a Cadre administratif, and in 1910 the unclassified personnel was further divided. Compare the two snapshots below — click any § pill to view the verbatim OCR passage.</p>
      <div class="org-toggle">
        <button data-y="1899" class="${current === "1899" ? "active" : ""}">31 Oct 1899 — on Maspero's return</button>
        <button data-y="1911" class="${current === "1911" ? "active" : ""}">1 Jan 1911 — after reform</button>
      </div>
      <div id="org-body">${renderRoster(current === "1899" ? roster1899 : roster1911)}</div>
    `;
    container.querySelectorAll(".org-toggle button").forEach((b) =>
      b.addEventListener("click", () => { current = b.dataset.y; paint(); })
    );
  }
  paint();
}
