import { sources, getContext } from "./sources.js";

let modalEl = null;

function ensureModal() {
  if (modalEl) return modalEl;
  modalEl = document.createElement("div");
  modalEl.className = "src-modal hidden";
  modalEl.innerHTML = `
    <div class="src-modal-backdrop"></div>
    <div class="src-modal-card" role="dialog" aria-modal="true">
      <button class="src-modal-close" aria-label="Close">×</button>
      <div class="src-modal-body"></div>
    </div>
  `;
  document.body.appendChild(modalEl);
  modalEl.querySelector(".src-modal-backdrop").addEventListener("click", hideSource);
  modalEl.querySelector(".src-modal-close").addEventListener("click", hideSource);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hideSource(); });
  return modalEl;
}

export async function showSource(srcId) {
  const s = sources[srcId];
  if (!s) return;
  const m = ensureModal();
  const body = m.querySelector(".src-modal-body");
  body.innerHTML = `
    <div class="src-meta">
      <span class="src-tag">Source</span>
      <span>p. <b>${s.page}</b> · line <b>${s.line}</b> of <code>elaine1.txt</code></span>
    </div>
    <h3 class="src-h">${s.note || "Excerpt"}</h3>
    <blockquote class="src-quote">${s.quote}</blockquote>
    <div class="src-context-label">Surrounding lines from the OCR transcript:</div>
    <pre class="src-context">Loading…</pre>
    <div class="src-citation">Maspero (ed.), <i>Rapports sur la marche du Service des antiquités de 1899 à 1910</i> (Le Caire: Imprimerie nationale, 1912), p. ${s.page}. <a href="https://gallica.bnf.fr/ark:/12148/bpt6k5773307g" target="_blank" rel="noopener">BnF Gallica</a>.</div>
  `;
  m.classList.remove("hidden");
  const ctx = await getContext(srcId, 5);
  const pre = body.querySelector(".src-context");
  if (!ctx) {
    pre.textContent = "(OCR file not available — quote above is the canonical excerpt.)";
    return;
  }
  pre.innerHTML = ctx.excerpt.map(l =>
    `<span class="${l.hit ? 'ocr-hit' : 'ocr-line'}"><span class="ocr-n">${l.n}</span>${escapeHtml(l.text) || " "}</span>`
  ).join("\n");
}

export function hideSource() {
  if (modalEl) modalEl.classList.add("hidden");
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Expose globally so chart click-handlers can call it.
window.__showSource = showSource;

// Delegate clicks on any .src-pill anywhere in the document
document.addEventListener("click", (e) => {
  const pill = e.target.closest(".src-pill");
  if (pill) {
    e.preventDefault();
    showSource(pill.dataset.src);
  }
});
