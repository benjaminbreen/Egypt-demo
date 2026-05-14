// Source register. Every numerical claim in data.js points to one of these
// entries via its `src` key. The `line` field refers to the line number in
// the master OCR transcript (elaine1.txt) so a reader can independently
// verify any quote in seconds. Pages refer to the 1912 Imprimerie nationale
// edition (BnF Gallica ark:/12148/bpt6k5773307g).

export const sources = {
  "budget-master-table": {
    page: "VII",
    line: 91,
    quote: "Le tableau suivant montrera année par année quelle marche notre budget a suivi depuis 1889 : … Personnel Classé 5.182 6.782 7.042 7.042 7.226 7.448 9.142 10.140 10.170 10.172 11.471 11.683 11.889 … TOTAL 10.214 11.894 12.472 13.242 14.026 14.248 20.642 22.760 23.064 23.276 24.615 25.577 26.180",
    note: "Maspero's master budget table covering 1899–1911, in §1 'Du budget du Service des Antiquités'.",
  },

  "extra-tourists-table": {
    page: "XI",
    line: 114,
    quote: "Voici, en un tableau, quel a été le progrès de nos recettes touristes : 1899 1900 … 1910 — 2.609 400 2.719 350 3.123 450 3.796 500 3.951 100 5.009 400 5.910 200 6.796 950 7.021 950 6.555 900 6.575 150 8.124 000",
    note: "Tourist-card receipts (L.E.) 1899–1910.",
  },

  "extra-sebakh-table": {
    page: "XII",
    line: 125,
    quote: "1899 1900 1901 1902 … 1910 — 291 240 633 681 378 582 513 841 581 744 1.302 047 1.387 862 1.658 820 1.381 963 1.275 702 1.003 805 — vente des matériaux, dits recette des chakfs",
    note: "Sébakh / matériaux sales (vente des chakfs) by year. Note: the standalone sébakh table OCR (this row) and the all-streams summary table on p. XIV diverge for 1906 and 1908. The values used here follow the summary table because they sum exactly to the printed column totals; the standalone-table figures (1.387 / 1.381) appear to be OCR mis-reads. Worth re-verifying against the original PDF.",
  },

  "extra-publications-table": {
    page: "XIII",
    line: 134,
    quote: "1899 1900 1901 1902 … 1910 — 19 627 17 086 242 670 574 072 584 650 696 337 1.387 802 910 289 1.209 977 1.227 491 958 101 — produit des publications",
    note: "Revenue from publications (Catalogue Général etc.).",
  },

  "extra-summary-table": {
    page: "XIV",
    line: 150,
    quote: "Si l'on réunit en un tableau d'ensemble ces données éparses … TOTAL 3.642 290 3.990 787 5.288 516 5.959 912 6.833 988 9.655 864 10.116 829 11.460 322 11.803 371 11.814 745 12.403 168 13.436 736",
    note: "Summary of all extra-budgetary streams (Sakkarah/touristes, entrées au Musée, salle de vente, vente de matériaux, publications) plus annual totals.",
  },

  "roster-1899": {
    page: "XV",
    line: 159,
    quote: "En 1899, le personnel non classé était inscrit au budget de l'Etat sous la rubrique générale Gens de service, et le personnel cadré se composait ainsi qu'il suit : … 1 Directeur Général (hors classe) 1.000 ; 1 Conservateur 500-600 (550) ; … 6 Surveillants de 3ᵐᵉ classe 48-72 (360=60×6) ; 1 Magasinier 48-72 (60) — TOTAL 24 — 5.182",
    note: "Personnel cadré roster as of October 1899 (24 staff, L.E. 5,182).",
  },

  "director-raise-1899": {
    page: "XV",
    line: 180,
    quote: "Ceci était l'état de choses à la fin d'octobre 1899 ; dès le 1er novembre, le traitement du Directeur Général fut élevé à L.E. 1.500, et deux inspecteurs en chef, aux appointements de L.E. 400-600, furent désignés pour prendre rang à partir du 1er janvier 1900.",
    note: "Maspero's salary bump and the creation of the inspecteurs en chef positions.",
  },

  "roster-1911": {
    page: "XVII",
    line: 184,
    quote: "Le 1er Janvier 1911, le personnel payé sur le budget de l'Etat comprenait les espèces suivantes : … Cadre technique : 1 Directeur Général 1.500 ; 1 Conservateur 900 ; … Cadre administratif : 1 Directeur 564-780 (672) ; … Agents hors cadres : 1 Sculpteur 168 ; … 153 Gens de service moins de L.E. 60 chacun 3.641 — TOTAL 197 — 16.136",
    note: "Reorganised personnel as of 1 Jan 1911 (197 total, L.E. 16,136).",
  },

  "ghafirs-table": {
    page: "XVIII",
    line: 221,
    quote: "ANNÉE — Nombre des ghafîrs … 1900 191 ; 1901 197 ; 1902 212 ; 1903 220 ; 1904 225 ; 1905 239 ; 1906 256 ; 1907 252 ; 1908 263 ; 1909 270 ; 1910 270",
    note: "Headcount of ghafîrs (site guards) per year.",
  },

  "committee-founding": {
    page: "V",
    line: 86,
    quote: "Il se composait, au moment où j'y parus pour la première fois, de huit membres titulaires : LL.EE. Moustapha Pacha Fehmy, président du Conseil des Ministres ; Artin Pacha Yacoub … Tigrane Pacha … MM. Eldon Gorst … William Garstin … Nicour bey … Lyons … F.W. de Bissing.",
    note: "Founding membership of the Comité consultatif d'Archéologie, Nov 1899.",
  },

  "committee-changes": {
    page: "VI",
    line: 88,
    quote: "Nicour Bey a été remplacé par Boinet Pacha en 1902, Sir Eldon Gorst par M. Corbet en 1904 et celui-ci par Sir Paul Harvey en 1908, M. de Bissing par M. Machell en 1901 puis par M. Farnall en 1909, Sir William Garstin par M. Webb en 1908 puis par M. Dupuis en 1909. M. de Roccaserra a succédé à Tigrane Pacha en 1906, et des places nouvelles ont été créées en 1907 pour le professeur Ludwig Borchardt, en 1909 pour S.E. Rouchdi Pacha, en 1910 pour M. Ronald Graham.",
    note: "Year-by-year changes in committee membership.",
  },

  "committee-1911": {
    page: "VI",
    line: 92,
    quote: "Le Comité comprend donc actuellement dix membres titulaires : LL.EE. Moustapha Pacha Fehmy … Hussein Rouchdi Pacha … Yacoub Pacha Artin … Sir Paul Harvey … MM. de Roccaserra … Dupuis … Ronald Graham … Farnall … S.E. Boinet Pacha … M. L. Borchardt.",
    note: "Comité composition as of 1911.",
  },

  "supplementary-grants": {
    page: "VIII",
    line: 102,
    quote: "L.E. 8.500 de 1900 à 1903 pour le transfert du Musée de Ghizéh au Caire, L.E. 2.454 en 1902 pour nos frais dans la consolidation de Philae, L.E. 2.500 en 1903 pour notre participation à l'Exposition Universelle de St.-Louis, … L.E. 31.000 en 1907 pour la restauration et la publication des temples immergés de la Nubie, … de 1900 à 1904 L.E. 20.000 payées par la Caisse de la Dette en annuités de L.E. 4.000 pour Karnak et pour le Catalogue Général.",
    note: "One-off supplementary grants outside the regular budget.",
  },

  "annotation-1905-reform": {
    page: "VII",
    line: 90,
    quote: "actuellement nous sommes inscrits pour L.E. 26.130 au Chapitre XXVIII du Budget général du Ministère des Travaux Publics, avec trois sous-chapitres : 1° Le Personnel … 2° Les Dépenses générales … 3° L'Entretien et les réparations, où l'on trouve cinq articles : Travaux du temple de Karnak, Catalogue scientifique, Travaux de Sakkarah, Entretien et eau du jardin du Musée, Traitement de l'architecte du Musée.",
    note: "Introduction of the third subchapter (Entretien et réparations), 1905.",
  },

  "annotation-1908-cadre-split": {
    page: "XVI",
    line: 181,
    quote: "tant qu'enfin en 1908, le personnel classé fut divisé en deux cadres indépendants : Cadre technique, Cadre administratif, et qu'en 1910, le personnel non classé fut partagé à son tour en Agents hors cadres, peintre, sculpteur, menuisier, réïs, chef des farraches, et en Gens de service.",
    note: "1908 split of the personnel into two cadres; 1910 split of non-classified personnel.",
  },

  "fraud-estimate": {
    page: "XII",
    line: 119,
    quote: "Je pense qu'elle ne nous prive plus que d'un huitième environ des sommes que la vente des cartes devrait nous rapporter. … comparant le nombre des touristes qui visitent la Haute Egypte avec notre recette réelle, il me semble que celle-ci aurait dû être en 1910 de L.E. 8.900 environ, au lieu de 8.124 L.E. qu'elle a été.",
    note: "Maspero's estimate that fraud costs roughly 1/8 of potential tourist-card revenue.",
  },

  "ghafir-funding": {
    page: "XVIII",
    line: 237,
    quote: "Nous avons ainsi passé de 191 ghafîrs coûtant ensemble 695,400 + 258,000 + 1.466,400 + 27,000 = 2.446 L.E. 800 mill. en 1900, à 270 ghafîrs coûtant ensemble 1.051,800 + 3.295,200 = L.E. 4.347,000 en 1910.",
    note: "Funding mix for site guards — chiefly drawn from the tourist fund, hence the dependence on tourism.",
  },
};

// Returns the relevant excerpt of the OCR file (loaded once, lazily) around
// a given source's line number, with the matching line highlighted.
let ocrCache = null;
async function loadOcr() {
  if (ocrCache) return ocrCache;
  // The file is served from the project root via a fetch — see vite.config or
  // the public/ folder fallback. For the demo we ship a trimmed copy.
  try {
    const res = await fetch("/elaine1.txt");
    ocrCache = (await res.text()).split("\n");
  } catch {
    ocrCache = null;
  }
  return ocrCache;
}

export async function getContext(srcId, radius = 4) {
  const s = sources[srcId];
  if (!s) return null;
  const lines = await loadOcr();
  if (!lines) return null;
  const start = Math.max(0, s.line - 1 - radius);
  const end = Math.min(lines.length, s.line - 1 + radius + 1);
  return {
    line: s.line,
    excerpt: lines.slice(start, end).map((text, i) => ({
      n: start + i + 1,
      text,
      hit: start + i + 1 === s.line,
    })),
  };
}
