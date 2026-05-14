// Data extracted from Maspero, "Rapports sur la marche du Service des
// antiquités, 1899–1910" (Le Caire: Imprimerie nationale, 1912).
// Every series carries a `src` key referring to an entry in sources.js,
// so each figure can be traced back to a verbatim OCR excerpt + page #.

export const years = [1899, 1900, 1901, 1902, 1903, 1904, 1905, 1906, 1907, 1908, 1909, 1910, 1911];

// Annual state budget (Chap. XIV → Chap. XXVIII, Min. des Travaux Publics)
export const budget = {
  src: "budget-master-table",
  personnelClasse:    [5182, 6782, 7042, 7042, 7226, 7448, 9142, 10140, 10170, 10172, 11471, 11683, 11889],
  agentsHorsCadre:    [2500, 2500, 2650, 3000, 3600, 3600, 3600,  3600,  3600,  3000,  3900,  3900,  4247],
  depensesGenerales:  [2532, 2612, 2780, 3200, 3200, 3200, 3900,  3900,  4294,  4204,  4244,  4244,  4244],
  entretien:          [   0,    0,    0,    0,    0,    0, 4000,  5120,  5000,  6000,  5000,  5750,  5750],
  // Totals are component-derived (Personnel classé + Agents hors cadre +
  // Dépenses générales + Entretien). For 1899–1907, 1909, 1910 these match
  // the printed totals exactly. Two anomalies in the source:
  //   • 1908: components sum to 23,376; printed table says 23,276 (–100).
  //   • 1911: components sum to 26,130 — and Maspero's PROSE on p. VII
  //     also gives 26,130 — but the printed table says 26,180 (+50, OCR
  //     or typesetting error). We follow the prose / arithmetic.
  total:             [10214, 11894, 12472, 13242, 14026, 14248, 20642, 22760, 23064, 23376, 24615, 25577, 26130],
};

// Extra-budgetary revenue streams, 1899–1910.
export const extraBudgetYears = [1899, 1900, 1901, 1902, 1903, 1904, 1905, 1906, 1907, 1908, 1909, 1910];
export const extraBudget = {
  touristes:     { values: [2609, 2719, 3123, 3796, 3951, 5009, 5910, 6797, 7022, 6556, 6575, 8124], src: "extra-tourists-table" },
  museumEntries: { values: [ 646,  557,  601,  626,  714, 1003,  950, 1086, 1148, 1035, 1207, 1250], src: "extra-summary-table" },
  salleVente:    { values: [ 387,  403,  913,  917, 1051, 2476, 1258, 1486, 1065, 1692, 2118, 2101], src: "extra-summary-table" },
  materiaux:     { values: [   0,  291,  634,  379,  544,  582, 1302,  704, 1659, 1322, 1276, 1004], src: "extra-sebakh-table" },
  publications:  { values: [   0,   20,   17,  243,  574,  585,  696, 1388,  910, 1210, 1227,  958], src: "extra-publications-table" },
  total:         { values: [3642, 3991, 5289, 5960, 6834, 9656,10117,11460,11803,11815,12403,13437], src: "extra-summary-table" },
};

export const ghafirs = {
  src: "ghafirs-table",
  years: [1900, 1901, 1902, 1903, 1904, 1905, 1906, 1907, 1908, 1909, 1910],
  count: [ 191,  197,  212,  220,  225,  239,  256,  252,  263,  270,  270],
};

export const annotations = [
  { year: 1900, note: "Caisse de la Dette grants L.E. 2,000 supplement for Karnak works.", src: "supplementary-grants" },
  { year: 1903, note: "Salle de vente revenue spikes; first big year of Catalogue Général sales.", src: "extra-publications-table" },
  { year: 1904, note: "Salle de vente peak (L.E. 2,476) — Anglo-French accord releases Caisse reserves.", src: "extra-summary-table" },
  { year: 1905, note: "First year with 'Entretien et réparations' subchapter (+L.E. 4,000) — total budget jumps 45%.", src: "annotation-1905-reform" },
  { year: 1907, note: "L.E. 31,000 one-off grant for Nubian temple rescue (not in regular budget).", src: "supplementary-grants" },
  { year: 1908, note: "Personnel split into Cadre technique / Cadre administratif.", src: "annotation-1908-cadre-split" },
  { year: 1910, note: "Personnel hors-cadres divided into Agents hors cadres and Gens de service.", src: "annotation-1908-cadre-split" },
  { year: 1908, note: "Source anomaly: printed table total (L.E. 23,276) is 100 L.E. less than the sum of the four subchapters (L.E. 23,376). Likely an OCR or original typesetting error.", src: "budget-master-table" },
  { year: 1911, note: "Source anomaly: printed table total (L.E. 26,180) differs from Maspero's prose (L.E. 26,130) on the same page. The prose figure matches the component sum exactly; we follow it.", src: "annotation-1905-reform" },
];

export const roster1899 = {
  src: "roster-1899",
  director: { title: "Directeur Général (hors classe)", count: 1, salary: 1000, total: 1000, note: "Gaston Maspero (returned 1 Nov 1899; raised to 1,500 L.E.)", srcExtra: "director-raise-1899" },
  groups: [
    {
      label: "Administration centrale",
      members: [
        { title: "Secrétaire-comptable", count: 1, salary: 300, total: 300 },
        { title: "Écrivain-traducteur 4ᵉ classe", count: 1, salary: 198, total: 198 },
        { title: "Écrivain-traducteur 5ᵉ classe", count: 1, salary: 132, total: 132 },
        { title: "Écrivain-traducteur 6ᵉ classe", count: 1, salary: 60, total: 60 },
        { title: "Magasinier", count: 1, salary: 60, total: 60 },
      ],
    },
    {
      label: "Musée",
      members: [
        { title: "Conservateur", count: 1, salary: 550, total: 550 },
        { title: "Conservateurs-adjoints", count: 2, salary: 350, total: 700 },
        { title: "Conservateur-réparateur", count: 1, salary: 250, total: 250 },
        { title: "Nazir", count: 1, salary: 250, total: 250 },
      ],
    },
    {
      label: "Inspection & surveillance",
      members: [
        { title: "Conservateur-inspecteur", count: 1, salary: 350, total: 350 },
        { title: "Inspecteur-dessinateur", count: 1, salary: 350, total: 350, note: "G. Legrain (replaced G. Foucart 1894)" },
        { title: "Opérateur", count: 1, salary: 154, total: 154 },
        { title: "Surveillant 1ʳᵉ classe", count: 1, salary: 144, total: 144 },
        { title: "Surveillants 2ᵉ classe", count: 3, salary: 108, total: 324 },
        { title: "Surveillants 3ᵉ classe", count: 6, salary: 60, total: 360 },
      ],
    },
  ],
  totalStaff: 24,
  totalSalary: 5182,
};

export const roster1911 = {
  src: "roster-1911",
  director: { title: "Directeur Général (hors classe)", count: 1, salary: 1500, total: 1500, note: "Gaston Maspero" },
  groups: [
    {
      label: "Cadre technique",
      members: [
        { title: "Conservateur", count: 1, salary: 900, total: 900 },
        { title: "Conservateurs-adjoints", count: 2, salary: 600, total: 1200 },
        { title: "Nazir", count: 1, salary: 315, total: 315 },
        { title: "Inspecteurs en chef", count: 4, salary: 600, total: 2400 },
        { title: "Directeurs de travaux", count: 2, salary: 450, total: 900 },
        { title: "Directeur-adjoint de travaux", count: 1, salary: 300, total: 300 },
        { title: "Inspecteurs 1ʳᵉ classe", count: 3, salary: 216, total: 648 },
        { title: "Inspecteurs 2ᵉ classe", count: 8, salary: 120, total: 960 },
      ],
    },
    {
      label: "Cadre administratif",
      members: [
        { title: "Directeur", count: 1, salary: 672, total: 672 },
        { title: "Sous-chef de bureau", count: 1, salary: 312, total: 312 },
        { title: "Commis 1ʳᵉ classe", count: 2, salary: 240, total: 480 },
        { title: "Commis 2ᵉ classe", count: 2, salary: 168, total: 336 },
        { title: "Commis 3ᵉ classe", count: 1, salary: 120, total: 120 },
        { title: "Bibliothécaire", count: 1, salary: 240, total: 240 },
        { title: "Caissier-comptable", count: 1, salary: 120, total: 120 },
        { title: "Magasinier", count: 1, salary: 96, total: 96 },
        { title: "Commis", count: 5, salary: 66, total: 330 },
        { title: "Commis", count: 1, salary: 60, total: 60 },
      ],
    },
    {
      label: "Agents hors cadres",
      members: [
        { title: "Sculpteur", count: 1, salary: 168, total: 168 },
        { title: "Peintre", count: 1, salary: 168, total: 168 },
        { title: "Menuisier", count: 1, salary: 120, total: 120 },
        { title: "Surveillant des ouvriers", count: 1, salary: 90, total: 90 },
        { title: "Chef réis des fouilles", count: 1, salary: 60, total: 60 },
      ],
    },
    {
      label: "Gens de service",
      members: [
        { title: "Gens de service (variés)", count: 153, salary: 24, total: 3641, note: "Average ~24 L.E./yr; less than 60 each" },
      ],
    },
  ],
  totalStaff: 197,
  totalSalary: 16136,
};

export const committee = {
  founding1899: { src: "committee-founding", members: [
    "Moustapha Pacha Fehmy (Président du Conseil)",
    "Yacoub Pacha Artin (Sous-secrétaire, Instr. Publique)",
    "Tigrane Pacha (ancien Ministre)",
    "Eldon Gorst (Conseiller financier)",
    "William Garstin (Sous-secrétaire, Travaux Publics)",
    "Nicour Bey (Sec. Gén., Travaux Publics)",
    "H. G. Lyons (Dir. Gén., Cadastre)",
    "F. W. de Bissing (Catalogue Général)",
  ]},
  changes: { src: "committee-changes", entries: [
    { year: 1901, change: "de Bissing → Machell" },
    { year: 1902, change: "Nicour Bey → Boinet Pacha" },
    { year: 1904, change: "Gorst → Corbet" },
    { year: 1906, change: "Tigrane Pacha † → de Roccaserra" },
    { year: 1907, change: "+ Ludwig Borchardt (Inst. archéo. allemand)" },
    { year: 1908, change: "Corbet → Sir Paul Harvey;  Garstin → Webb" },
    { year: 1909, change: "Webb → Dupuis;  Machell → Farnall;  + Hussein Rouchdi Pacha" },
    { year: 1910, change: "+ Ronald Graham" },
  ]},
  current1911: { src: "committee-1911", members: [
    "Moustapha Pacha Fehmy",
    "Hussein Rouchdi Pacha",
    "Yacoub Pacha Artin",
    "Sir Paul Harvey",
    "M. de Roccaserra",
    "M. Dupuis",
    "Ronald Graham",
    "M. Farnall",
    "Boinet Pacha",
    "Ludwig Borchardt",
  ]},
};
