// Projects, from the owner's "Draf Website Portofolio Data Analyst" doc (Indonesian
// source; English is a faithful translation). `[[...]]` = detail still to be supplied.
// Layer 1 = card, layer 2 = summary page, layer 3 = full case study (only where the
// owner's full portfolio file exists — see `fullCase`).

import type { Lang } from "./i18n";
import addedProjects from "./data/projects.json";

export type L = Record<Lang, string>;
export type ProjectCategory = "data" | "bsa";

export type Project = {
  slug: string;
  code: string;
  /** Project name, shown as the main title in lists and cards (e.g. the Windata course name for "CASE 9"). */
  name?: L;
  /** Industry of the business in the case, shown in lists and cards and used as a filter. */
  industry?: L;
  /** Business area the case is about (sales, supply chain, HR…), shown beside the industry and used as a filter. */
  field?: L;
  /** Tools used, for the tool filter. Proper names, the same in both languages. */
  tools?: string[];
  category: ProjectCategory;
  featured?: boolean;
  title: L;
  sentence: L;
  tags: L[];
  info: L[];
  /** `srcEn`: English version of the chart, shown on English pages when it exists. */
  figure: { src?: string; srcEn?: string; label: L };
  summary: L;
  data: L;
  decisions: L[];
  findings: L[];
  recommendation: L;
  limits: L;
  files: { label: L; href?: string; note?: L }[];
  /** Slug of the full case study page (layer 3), when the full file exists. */
  fullCase?: string;
  /** Business & System Analyst format; when present the summary page uses its sections instead of the data-analysis ones. */
  bsa?: BsaDetail;
};

/** Two-cell table row: `label` on the left (role, feedback, test aspect, next step), `text` on the right. */
export type BsaRow = { label: L; text: L };

/** How a system was scoped, built, and accepted. `data` then reads as the requirement sources,
    `decisions` as design decisions, `findings` as the main results, and `recommendation` as the lead-in to `roadmap`. */
export type BsaDetail = {
  /** How the process ran before the system. */
  asIs: L;
  rootCauses: L[];
  /** Role → what they need from the system. */
  stakeholders: BsaRow[];
  /** User feedback → what changed, in iteration order. */
  iterations: BsaRow[];
  modules: L[];
  /** How the system was tested and by whom. */
  testing: L;
  /** Test aspect → score. */
  acceptance: BsaRow[];
  /** Next step → why, in priority order. */
  roadmap: BsaRow[];
};

const t = (en: string, id: string): L => ({ en, id });
const tag = {
  python: t("Python", "Python"),
  sql: t("SQL", "SQL"),
  spreadsheet: t("Spreadsheet", "Spreadsheet"),
  stats: t("Statistics", "Statistik"),
  clustering: t("Clustering", "Clustering"),
  dashboard: t("Dashboard", "Dashboard"),
  kpi: t("KPI", "KPI"),
  stakeholder: t("Stakeholder", "Stakeholder"),
  finance: t("Financial Analysis", "Analisis Keuangan"),
  basket: t("Market Basket", "Market Basket"),
  cleaning: t("Data Cleaning", "Data Cleaning"),
  hr: t("HR Analytics", "HR Analytics"),
  forecasting: t("Forecasting", "Forecasting"),
  inventory: t("Inventory", "Inventory"),
  marketing: t("Marketing Analytics", "Marketing Analytics"),
  cohort: t("Cohort", "Kohort"),
  segmentation: t("Segmentation", "Segmentasi"),
  funnel: t("Funnel", "Funnel"),
  rules: t("Rule-based Scoring", "Rule-based Scoring"),
  supplyChain: t("Supply Chain", "Supply Chain"),
  experiment: t("Experimentation", "Eksperimen"),
  systems: t("Systems Analysis", "Analisis Sistem"),
  powerbi: t("Power BI", "Power BI"),
  sales: t("Sales Analysis", "Sales Analysis"),
  workforce: t("Workforce Analytics", "Workforce Analytics"),
  pilot: t("Pilot Design", "Pilot Design"),
  viz: t("Data Visualization", "Visualisasi Data"),
  capacity: t("Capacity Planning", "Perencanaan Kapasitas"),
  budget: t("Budget Allocation", "Alokasi Anggaran"),
  reorder: t("Reorder Point Analysis", "Reorder Point Analysis"),
  roas: t("ROAS Analysis", "ROAS Analysis"),
  healthOps: t("Healthcare Operations Analytics", "Healthcare Operations Analytics"),
  statTesting: t("Statistical Testing", "Statistical Testing"),
  customerAnalytics: t("Customer Analytics", "Customer Analytics"),
  customerSegmentation: t("Customer Segmentation", "Customer Segmentation"),
};
/** Business areas, shared so the field filter groups projects under one label. */
const field = {
  sales: t("Sales", "Penjualan"),
  marketing: t("Digital marketing", "Pemasaran digital"),
  customer: t("Customer analytics", "Analitik pelanggan"),
  finance: t("Finance", "Keuangan"),
  hr: t("Human resources", "SDM"),
  supplyChain: t("Supply chain & inventory", "Rantai pasok & persediaan"),
  operations: t("Service operations", "Operasional layanan"),
  manufacturing: t("Manufacturing & operations", "Manufaktur & operasi"),
  risk: t("Risk & fraud", "Risiko & fraud"),
  product: t("Product analytics", "Analitik produk"),
  reporting: t("Performance reporting", "Pelaporan kinerja"),
  asset: t("Asset management", "Manajemen aset"),
};
const windata = t("Windata Academy", "Windata Academy");
const windataMeta = [windata, t("October 2026", "Oktober 2026"), t("Simulated data", "Data simulasi")];
const windataNov = [windata, t("November 2026", "November 2026"), t("Simulated data", "Data simulasi")];
const windataDec = [windata, t("December 2026", "Desember 2026"), t("Simulated data", "Data simulasi")];
const img = (folder: string, file: string) => `/studi-kasus/${folder}/images/${file}`;
const folderNote = (en: string, id: string) => t(en, id);

const builtInProjects: Project[] = [
  /* ---------------- Featured ---------------- */
  {
    slug: "telkom-m2",
    fullCase: "telkom-m2",
    code: "Telkom M2",
    name: t("OCA Client Segmentation", "Segmentasi Klien OCA"),
    industry: t("Telecommunications", "Telekomunikasi"),
    field: field.customer,
    tools: ["Python"],
    category: "data",
    featured: true,
    title: t("20 clients, 3 segments, and only sending volume tells them apart", "20 klien, 3 segmen, dan hanya volume kirim yang membedakan mereka"),
    sentence: t(
      "RFM and K-Means segmentation of OCA's 20 clients, with an early churn signal the brief didn't ask for",
      "Segmentasi RFM dan K-Means untuk 20 klien OCA, lengkap dengan sinyal churn dini yang tidak ada di brief",
    ),
    tags: [tag.python, tag.stats, tag.clustering],
    info: [t("Python, Google Colab", "Python, Google Colab"), t("Solo", "Dikerjakan sendiri"), t("RevoU x Telkom Indonesia", "RevoU x Telkom Indonesia")],
    figure: { src: img("telkom-m2", "gambar-1.png"), label: t("Figure 1: messages vs revenue per client, by segment (slide 10)", "Gambar 1: pesan dan revenue per klien menurut segmen (slide 10)") },
    summary: t(
      "OCA didn't know which clients were at risk of churning, ready for an upsell, or in need of re-onboarding. With RFM and K-Means, the 20 clients split into three clearly separated segments. The brief's churn rule didn't catch a single client, so I added an early churn signal.",
      "OCA belum tahu klien mana yang berisiko churn, siap di-upsell, atau perlu onboarding ulang. Dengan RFM dan K-Means, 20 klien terbagi ke tiga segmen yang terpisah jauh. Aturan churn dari brief tidak menangkap satu klien pun, jadi saya menambahkan sinyal churn dini.",
    ),
    data: t(
      "122,749 transactions across four channels, January to March 2025. No rows were dropped. Years recorded as \"0025\" were fixed, the charge column was standardized, and 863 extreme Call prices were capped at 925 for clustering only.",
      "122.749 transaksi dari empat channel, Januari sampai Maret 2025. Tidak ada baris yang dibuang. Tahun yang tercatat \"0025\" diperbaiki, kolom charge diseragamkan, dan 863 harga ekstrem dari Call dibatasi di 925 khusus untuk clustering.",
    ),
    decisions: [
      t("Recency, active days, and channel count were left out because they were identical for every client.", "Recency, hari aktif, dan jumlah channel tidak dipakai karena nilainya sama untuk semua klien."),
      t("Quantile splits were rejected because they put clients with 1,552 and 6,010 messages in the same group. The cut-offs were moved to the data's natural gaps.", "Pembagian kuantil ditolak karena memasukkan klien dengan 1.552 dan 6.010 pesan ke kelompok yang sama. Ambang dipindah ke celah alami data."),
      t("The K-Means result (k = 3, silhouette 0.985) was cross-checked against manual rules, and 20 of 20 clients landed in the same segment.", "Hasil K-Means (k = 3, silhouette 0,985) dicek ulang dengan aturan manual, dan 20 dari 20 klien mendapat segmen yang sama."),
    ],
    findings: [
      t("Loyal Premium: 3 clients, 60% of revenue. Mid Tier: 5 clients, 25%. Potential: 12 clients, 15%.", "Loyal Premium: 3 klien, 60% revenue. Mid Tier: 5 klien, 25%. Potential: 12 klien, 15%."),
      t("Send times, channel choice, and success rates were the same across segments. Only volume differed.", "Waktu kirim, pilihan channel, dan tingkat keberhasilan sama di semua segmen. Yang berbeda hanya volume."),
      t("Revenue fell 10% from January to March in every segment, and no client stopped.", "Revenue turun 10% dari Januari ke Maret di semua segmen, dan tidak ada klien yang berhenti."),
    ],
    recommendation: t(
      "A dedicated Account Manager for Loyal Premium, volume discounts for Mid Tier, and industry-specific re-onboarding for Potential, starting with Hospitality. Six clients whose daily non-email messages dropped by more than 10% get contacted in April.",
      "Account Manager khusus untuk Loyal Premium, diskon volume untuk Mid Tier, dan onboarding ulang per industri untuk Potential, dimulai dari Hospitality. Enam klien yang pesan non-email per harinya turun lebih dari 10% dihubungi pada April.",
    ),
    limits: t(
      "Only 20 clients and one quarter, so the early churn signal can't yet be tested against churn that actually happened.",
      "Hanya 20 klien dan satu kuartal, jadi sinyal churn dini belum bisa diuji terhadap churn yang benar terjadi.",
    ),
    files: [
      { label: t("Telkom OCA portfolio draft", "Draf Portofolio Telkom OCA"), href: "https://docs.google.com/document/d/1N3b0rFtYR_GkUegV0S4qsOpnzbfs6ruBC1LwkiVYz6U/edit" },
      { label: t("Notebook (GitHub)", "Notebook (GitHub)") },
      { label: t("Presentation slides, PDF", "Slide presentasi, PDF") },
    ],
  },
  {
    slug: "telkom-m1",
    fullCase: "telkom-m1",
    code: "Telkom M1",
    name: t("OCA Messaging Performance Dashboard", "Dashboard Kinerja Pesan OCA"),
    industry: t("Telecommunications", "Telekomunikasi"),
    field: field.reporting,
    tools: ["Tableau"],
    category: "data",
    featured: true,
    title: t("OCA's message volume fell 28%, and email was the main cause", "Volume pesan OCA turun 28%, dan email jadi penyebab utamanya"),
    sentence: t("A Tableau dashboard for four reader groups, built from 122,749 transactions", "Dashboard Tableau untuk empat kelompok pembaca dari 122.749 transaksi"),
    tags: [tag.dashboard, tag.kpi, tag.stakeholder],
    info: [t("Tableau Public", "Tableau Public"), t("Solo", "Dikerjakan sendiri"), t("RevoU x Telkom Indonesia", "RevoU x Telkom Indonesia")],
    figure: { label: t("Screenshot of the dashboard's main page", "Tangkapan layar halaman utama dashboard") },
    summary: t(
      "OCA Blast's four channel reports were still separate, so the source of the Q1 2025 volume drop wasn't visible. I brought 122,749 transactions into one Tableau dashboard for four reader groups. Result: 12,000 of the 14,042 lost messages came from email.",
      "Laporan empat channel OCA Blast masih terpisah, jadi penurunan volume di Q1 2025 tidak terlihat sumbernya. Saya menyatukan 122.749 transaksi ke satu dashboard Tableau untuk empat kelompok pembaca. Hasilnya, 12.000 dari 14.042 pesan yang hilang berasal dari email.",
    ),
    data: t(
      "Four channel tables and one client table, January to March 2025. The four tables were combined, joined to the client table, and 15 message statuses were mapped to successful or unsuccessful.",
      "Empat tabel channel dan satu tabel klien, Januari sampai Maret 2025. Keempat tabel disatukan, dihubungkan ke tabel klien, lalu 15 status pesan dipetakan menjadi berhasil atau tidak berhasil.",
    ),
    decisions: [
      t("The dashboard is split by reader: one summary page for C-level and one page for each team.", "Dashboard dibagi per pembaca: satu halaman ringkasan untuk C-level dan satu halaman untuk tiap tim."),
      t("Emails with a clicked status count as successful. With this definition the overall success rate is 79.54%; without clicked it's 78.65%.", "Email berstatus clicked dihitung berhasil. Dengan definisi ini tingkat keberhasilan keseluruhan 79,54%. Tanpa clicked angkanya 78,65%."),
    ],
    findings: [
      t("Volume fell 28% (49,534 to 35,492 messages), and email alone fell 60%.", "Volume turun 28% (49.534 menjadi 35.492 pesan), dan email sendiri turun 60%."),
      t("SMS succeeded 99.67% of the time and brought 38.7% of revenue, but held only 16% of volume. Call succeeded only 21.87%.", "SMS berhasil 99,67% dan menyumbang 38,7% revenue, tapi hanya memegang 16% volume. Call hanya berhasil 21,87%."),
      t("The top three clients brought about 60% of revenue.", "Tiga klien teratas menyumbang sekitar 60% revenue."),
    ],
    recommendation: t(
      "Investigate the email drop before Q2. Limit Call to high-value cases. Add a minimum 85% success rate per channel to the Q2 KPIs.",
      "Penurunan email diselidiki sebelum Q2. Call dibatasi untuk kasus bernilai tinggi. Tingkat keberhasilan minimal 85% per channel masuk KPI Q2.",
    ),
    limits: t(
      "The data covers one quarter and has no technical email logs, so the cause of the email drop can't be confirmed yet.",
      "Data hanya satu kuartal dan tidak memuat log teknis email, jadi penyebab penurunan email belum bisa dipastikan.",
    ),
    files: [
      { label: t("Telkom OCA portfolio draft", "Draf Portofolio Telkom OCA"), href: "https://docs.google.com/document/d/1N3b0rFtYR_GkUegV0S4qsOpnzbfs6ruBC1LwkiVYz6U/edit" },
      { label: t("Tableau Public dashboard", "Dashboard Tableau Public"), href: "https://public.tableau.com/views/OCAIndonesia-UnifiedChannelPerformance/OCAIndonesia-UnifiedChannelPerformance" },
      { label: t("Presentation slides, PDF", "Slide presentasi, PDF") },
    ],
  },
  {
    slug: "case-14",
    fullCase: "pertumbuhan-tahunan",
    code: "CASE 14",
    name: t("YoY Growth Analysis", "YoY Growth Analysis"),
    industry: t("Distribution", "Distribusi"),
    field: field.sales,
    tools: ["SQL"],
    category: "data",
    featured: true,
    title: t("2025 revenue grew 12.37% and cleared the 10% bar, while Grocery lost 8.35% of its orders", "Pendapatan 2025 tumbuh 12,37% dan melewati ambang 10%, sementara Grocery kehilangan 8,35% pesanan"),
    sentence: t("Year-on-year growth analysis ahead of a Rp 12 billion funding decision", "Analisis pertumbuhan tahunan sebelum keputusan pendanaan Rp 12 miliar"),
    tags: [tag.sql, tag.finance],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("pertumbuhan-tahunan", "gambar-1.png"), srcEn: "/cards-en/case-14.png", label: t("Figure 1: year-on-year revenue growth by month, 2025", "Gambar 1: pertumbuhan pendapatan tahun ke tahun per bulan 2025") },
    summary: t(
      "A distributor needed proof of growth above 10% to apply for Rp 12 billion in funding. 2025 revenue rose 12.37% over 2024, or 12.27% after returns are subtracted. That figure held up after cleaning and stayed above 10% in three of four quarters.",
      "Sebuah distributor butuh bukti pertumbuhan di atas 10% untuk mengajukan pendanaan Rp 12 miliar. Pendapatan 2025 naik 12,37% dari 2024, atau 12,27% setelah retur dikurangkan. Angka itu bertahan setelah data dibersihkan dan tetap di atas 10% di tiga dari empat kuartal.",
    ),
    data: t(
      "40,800 raw rows, 38,780 used. Dropped: 800 duplicate orders, 485 with no value, 593 returns, and 142 orders after the cut-off date. Without cleaning, growth reads 13.09%.",
      "40.800 baris mentah, 38.780 dipakai. Yang dibuang: 800 pesanan ganda, 485 tanpa nilai, 593 retur, dan 142 pesanan setelah tanggal batas. Tanpa pembersihan, pertumbuhan terbaca 13,09%.",
    ),
    decisions: [
      t("For duplicate orders, I kept the earliest-dated row with a value filled in. 120 order numbers had failed attempts on the same date. The rule puts date first, so a valid later-dated transaction can be dropped too; if every 2024 duplicate turned out to be valid, growth would still be 10.99%.", "Untuk pesanan ganda, yang disimpan adalah baris tanggal paling awal yang nilainya terisi. Ada 120 nomor pesanan yang punya percobaan gagal di tanggal yang sama. Aturan ini mendahulukan tanggal, jadi transaksi sah bertanggal lebih akhir bisa ikut terbuang; kalau seluruh duplikat 2024 ternyata sah, pertumbuhan masih 10,99%."),
      t("No seasonal index was used to adjust growth, because a year-on-year comparison already compares the same months. The index is calculated from 24 full months so January to March aren't lifted by 2026 data.", "Indeks musim tidak dipakai untuk mengoreksi pertumbuhan, karena perbandingan tahun ke tahun sudah membandingkan bulan yang sama. Indeksnya dihitung dari 24 bulan penuh supaya Januari sampai Maret tidak terangkat oleh data 2026."),
    ],
    findings: [
      t("Quarterly growth was 9.59% to 13.89%. Monthly figures swing from 3.83% to 24.31%, and six months fell below 10%. Two years of data isn't enough to tell whether that is a weakening or a temporary variation.", "Per kuartal pertumbuhannya 9,59% sampai 13,89%. Angka bulanan bergoyang dari 3,83% sampai 24,31%, dan enam bulan jatuh di bawah 10%. Dua tahun data belum cukup untuk memastikan apakah itu pelemahan atau variasi sementara."),
      t("Grocery, the largest line with 24.98% of revenue, fell 1.67% in rupiah. Its orders fell 8.35% (4,802 to 4,401) in all five regions, while its rupiah per order rose 7.29%.", "Grocery, lini terbesar dengan 24,98% pendapatan, turun 1,67% dalam rupiah. Pesanannya turun 8,35% (4.802 ke 4.401) di kelima wilayah, sementara rupiah per pesanannya naik 7,29%."),
      t("Growth came from what's inside each order: orders rose 4.72%, units per order rose 10.34%, and rupiah per unit in each line stayed almost flat. Snacks and Beverages contributed 416.36 of the extra 633.43 million. All 200 outlets ordered in both years, and 112 of them grew above 10%.", "Pertumbuhan datang dari isi pesanan: pesanan naik 4,72%, unit per pesanan naik 10,34%, dan rupiah per unit di tiap lini hampir tetap. Snacks dan Beverages menyumbang 416,36 dari tambahan 633,43 juta. Ke-200 outlet memesan di kedua tahun, dan 112 di antaranya tumbuh di atas 10%."),
    ],
    recommendation: t(
      "Use 12.37% in the meeting together with the quarterly and per-line breakdown, after checking it against the revenue definition in the term sheet. Log the drop in Grocery orders as a commercial risk with an owner and a deadline, because this line holds almost a quarter of revenue.",
      "Pakai 12,37% di rapat bersama rincian per kuartal dan per lini, setelah dicocokkan dengan definisi pendapatan di lembar ketentuan. Catat penurunan pesanan Grocery sebagai risiko niaga dengan pemilik dan tenggat, karena lini ini memegang hampir seperempat pendapatan.",
    ),
    limits: t(
      "The data only covers sales, so the cause of the drop in Grocery orders isn't visible yet. The revenue definition in the term sheet needs checking, and whether the funding makes sense needs material beyond this data.",
      "Data hanya berisi penjualan, jadi sebab turunnya pesanan Grocery belum terlihat. Definisi pendapatan di lembar ketentuan perlu dicek, dan layak tidaknya pendanaan butuh bahan lain di luar data ini.",
    ),
    files: [
      {
        label: t("CASE 14 folder", "Folder CASE 14"),
        href: "https://drive.google.com/drive/folders/1KmSMKyHa7fL0Gdp-20WZ4ePFMs4QqNUi",
        note: folderNote("decision memo, SQL queries, and query results", "memo keputusan, kueri SQL, dan hasil kueri"),
      },
    ],
  },
  {
    slug: "case-9",
    fullCase: "analisis-keranjang",
    code: "CASE 9",
    name: t("Market Basket Analysis", "Market Basket Analysis"),
    industry: t("Beauty e-commerce", "E-commerce kecantikan"),
    field: field.sales,
    tools: ["SQL"],
    category: "data",
    featured: true,
    title: t("The top-scoring product pair appears in only 146 of 3,000 baskets", "Pasangan produk dengan angka tertinggi hanya ada di 146 dari 3.000 keranjang"),
    sentence: t("Choosing three product bundles for an Rp 80 million campaign", "Pemilihan tiga bundel produk untuk kampanye Rp 80 juta"),
    tags: [tag.sql, tag.stats, tag.basket],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("analisis-keranjang", "gambar-1.png"), srcEn: "/cards-en/case-9.png", label: t("Figure 1: times-chance co-occurrence and basket count, 105 product pairs", "Gambar 1: kali lipat kemunculan bersama dan jumlah keranjang, 105 pasangan produk") },
    summary: t(
      "A beauty e-commerce business was preparing an Rp 80 million bundle campaign. Of 105 product pairs, three qualified as bundles, but most orders holding one product of each pair already hold both. I rejected the pair with the highest association score for the campaign because it appears in too few orders.",
      "Sebuah e-commerce kecantikan menyiapkan kampanye bundel Rp 80 juta. Dari 105 pasangan produk, tiga lolos sebagai bundel, tetapi sebagian besar order yang memuat salah satu produknya sudah memuat keduanya. Pasangan dengan angka hubungan tertinggi saya tolak untuk kampanye karena terlalu sedikit ordernya.",
    ),
    data: t(
      "18,815 order-item rows, 3,000 baskets, January 2025 to March 2026. 1,556 rows (8.3%) were dropped: 835 duplicates, 374 with no product code, 200 with negative quantities (likely returns), and 147 priced at zero. There's no customer code, so every figure is per order.",
      "18.815 baris item order, 3.000 keranjang, Januari 2025 sampai Maret 2026. Sebanyak 1.556 baris (8,3%) dibuang: 835 duplikat, 374 tanpa kode produk, 200 berjumlah negatif (kemungkinan retur), dan 147 berharga nol. Tidak ada kode pelanggan, jadi semua angka dihitung per order.",
    ),
    decisions: [
      t("Baskets are counted from unique products per order. Using raw rows raises the pair count by 14.2%, and unevenly.", "Keranjang dihitung dari produk unik per order. Kalau baris mentah dipakai, jumlah pasangan naik 14,2% dan kenaikannya tidak merata."),
      t("A pair has to pass three tests at once: more frequent than chance, present in at least 200 baskets, and a significant difference, also after correcting for 105 tests. Ranking by a single measure would put the 146-basket pair first.", "Pasangan harus lolos tiga syarat sekaligus: lebih sering dari kebetulan, ada di minimal 200 keranjang, dan selisihnya signifikan, juga setelah koreksi untuk 105 uji. Mengurutkan dengan satu ukuran saja akan menaruh pasangan 146 keranjang di posisi pertama."),
      t("The 200-basket threshold was tested from 0 to 1,500. The same three bundles come out for thresholds from 147 to 1,231, and again on the last six months alone.", "Ambang 200 keranjang diuji dari 0 sampai 1.500. Tiga bundel yang sama keluar untuk ambang 147 sampai 1.231, dan juga pada enam bulan terakhir saja."),
    ],
    findings: [
      t("The three bundles appear in 1,231 to 1,395 baskets and occur together 1.41 to 1.68 times more often than chance. Their six products are the six best sellers, with 2.1 to 2.4 baskets holding both for every basket holding one.", "Tiga bundel ada di 1.231 sampai 1.395 keranjang dan muncul bersama 1,41 sampai 1,68 kali lipat dari kebetulan. Keenam produknya enam produk terlaris, dengan 2,1 sampai 2,4 keranjang berisi keduanya untuk tiap keranjang berisi salah satu."),
      t("The rejected pair occurs together 13.46 times more often than chance, but appears in only 146 baskets (4.9%).", "Pasangan yang ditolak muncul bersama 13,46 kali lipat dari kebetulan, tapi hanya ada di 146 keranjang (4,9%)."),
      t("47 of 105 pairs look associated, but only 4 have a difference too large to be chance, and all four still pass after the correction for 105 tests.", "47 dari 105 pasangan tampak berhubungan, tapi hanya 4 yang selisihnya terlalu besar untuk kebetulan, dan keempatnya tetap lolos setelah koreksi untuk 105 uji."),
    ],
    recommendation: t(
      "Run the three bundles as a test with a comparison group, because only the gap between groups shows extra sales. Move the rejected pair to recommendations on the product page, which cost less per pair than a campaign slot.",
      "Jalankan tiga bundel sebagai uji dengan kelompok pembanding, karena hanya selisih antarkelompok yang menunjukkan penjualan tambahan. Pasangan yang ditolak dipindah ke rekomendasi di halaman produk, yang biaya per pasangannya lebih kecil daripada slot kampanye.",
    ),
    limits: t(
      "The data has no promotion results or margins, so the bundles' added sales and profit can't be estimated. The equal budget per bundle is my assumption, and the last-six-months check overlaps the full data. Ramadan pair patterns weren't checked separately.",
      "Data tidak memuat hasil promosi atau margin, jadi tambahan penjualan dan untung bundel tidak bisa diperkirakan. Anggaran yang sama per bundel adalah asumsi saya, dan uji enam bulan terakhir masih bagian dari data penuh. Pola pasangan selama Ramadan belum diperiksa terpisah.",
    ),
    files: [
      {
        label: t("CASE 9 folder", "Folder CASE 9"),
        href: "https://drive.google.com/drive/folders/1f3TngZSC0yYUtq99YapCx0EVR-mSsTjG",
        note: folderNote("decision memo, evidence appendix, and SQL queries", "memo keputusan, lampiran bukti, dan kueri SQL"),
      },
    ],
  },

  {
    slug: "case-21",
    code: "CASE 21",
    name: t("Fifth Warehouse Capacity Projection", "Proyeksi Kapasitas Gudang Kelima"),
    industry: t("Cold-chain logistics", "Logistik rantai dingin"),
    field: field.supplyChain,
    tools: ["Power BI"],
    category: "data",
    featured: true,
    title: t("The April 2027 full date is one of three scenarios", "Tanggal penuh April 2027 ternyata satu dari tiga skenario"),
    sentence: t("Separating fact from forecast before a Rp 48 billion warehouse decision", "Memisahkan fakta dari tebakan sebelum keputusan gudang Rp 48 miliar"),
    tags: [tag.powerbi, tag.viz, tag.forecasting],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("garis-belum-terjadi", "gambar-5.png"), label: t("Figure 5: the one-page Power BI dashboard", "Gambar 5: dashboard Power BI satu halaman") },
    summary: t(
      "An investment committee was weighing a fifth warehouse worth Rp 48 billion with a 14-month build, based on a chart that showed it full by April 2027. I redrew that chart without changing its numbers, separating 30 months of actual demand from 12 months of projection and showing the planning team's three growth scenarios.",
      "Komite investasi harus memutuskan gudang kelima senilai Rp 48 miliar yang butuh 14 bulan sampai siap, berdasarkan grafik yang bilang gudang penuh April 2027. Saya menggambar ulang grafik itu tanpa mengubah angkanya, memisahkan 30 bulan data asli dari 12 bulan proyeksi, dan menampilkan tiga skenario laju dari tim perencanaan.",
    ),
    data: t(
      "42 months of warehouse orders (30 actual, 12 projected in three scenarios from the planning team), capacity, last year's forecast, and the board target.",
      "42 bulan pesanan gudang (30 asli, 12 proyeksi dalam tiga skenario dari tim perencanaan), kapasitas, ramalan tahun lalu, dan target direksi.",
    ),
    decisions: [
      t("A dated boundary line at June 2026 and dashed projection lines, because dashes alone disappear when the chart is shrunk.", "Garis batas bertanggal di Juni 2026 dan garis proyeksi putus-putus, karena garis putus-putus saja hilang kalau grafiknya diperkecil."),
      t("All three scenarios are shown, because the meeting chart only used the medium one.", "Ketiga skenario ditampilkan, karena grafik rapat hanya memakai skenario sedang."),
      t("Installed capacity is separated from extra racks that aren't installed yet.", "Kapasitas terpasang dipisahkan dari rak tambahan yang belum dipasang."),
    ],
    findings: [
      t("Capacity runs out in February 2027 (fast) or April 2027 (medium). The slow scenario stays within capacity through June 2027 only if the planned racks are installed; without them it also runs out in June 2027.", "Kapasitas terlampaui Februari 2027 (cepat) dan April 2027 (sedang). Skenario pelan belum terlampaui sampai Juni 2027 jika rak tambahan terpasang; tanpa rak itu, skenario pelan pun terlampaui Juni 2027."),
      t("A forecast made a year earlier was 17.1% too high on average, more than the 13.7% gap between the medium and slow scenarios in April 2027.", "Ramalan yang dibuat setahun sebelumnya rata-rata 17,1% terlalu tinggi, lebih besar dari jarak skenario sedang dan pelan di April 2027 (13,7%)."),
      t("A warehouse decided in July 2026 is ready after June 2027, so up to then the medium scenario needs about 3 months of emergency rent (Rp 5.7 billion) and the fast one 5 months (Rp 9.5 billion).", "Gudang yang diputuskan Juli 2026 baru siap setelah Juni 2027, jadi sampai saat itu skenario sedang butuh sekitar 3 bulan sewa darurat (Rp 5,7 miliar) dan skenario cepat 5 bulan (Rp 9,5 miliar)."),
    ],
    recommendation: t(
      "No build call, as the mandate asked. The analysis shows the consequence of each scenario, the July to September 2026 orders that will separate them, and a third option: start early work (permits, design, site selection) while waiting for the data. The cost of cancelling that work isn't in the data.",
      "Tidak memberi keputusan bangun atau tidak, sesuai mandat. Analisis menunjukkan akibat tiap skenario, pesanan Juli sampai September 2026 yang akan memisahkannya, dan opsi ketiga: memulai pekerjaan awal (izin, desain, pemilihan lahan) sambil menunggu data. Biaya kalau pekerjaan itu batal belum ada di data.",
    ),
    limits: t(
      "The three rates come from the planning team and aren't judged for likelihood. 17.1% is how far a past forecast overshot, not a statistical range. Rent is counted to June 2027 only, so it is a lower bound.",
      "Ketiga laju dari tim perencanaan dan tidak dinilai mana yang paling mungkin. 17,1% adalah kelebihan ramalan di masa lalu, tidak sama dengan rentang ketidakpastian statistik. Biaya sewa dihitung sampai Juni 2027 saja, jadi batas bawah.",
    ),
    files: [
      { label: t("CASE 21 folder", "Folder CASE 21"), href: "https://drive.google.com/drive/folders/1PvX-B1ly-Fcafq6_kds5Z9JRw26iFyu8", note: folderNote("Power BI dashboard, design decisions, validation notes, and investment committee memo", "dashboard Power BI, catatan keputusan desain, catatan validasi, dan memo komite investasi") },
    ],
    fullCase: "garis-belum-terjadi",
  },
  {
    slug: "case-22",
    code: "CASE 22",
    name: t("Sixth Line Capacity Analysis", "Analisis Kapasitas Lini Keenam"),
    industry: t("Food manufacturing", "Manufaktur makanan"),
    field: field.manufacturing,
    tools: ["Spreadsheet"],
    category: "data",
    featured: true,
    title: t("A sixth line, or capacity that hasn't been seen yet?", "Lini keenam atau kapasitas yang belum terlihat?"),
    sentence: t("Investigating production capacity losses and testing alternatives before a proposed Rp 68 billion line investment", "Menelusuri kapasitas produksi yang hilang dan menguji alternatif sebelum usulan investasi lini Rp 68 miliar"),
    tags: [tag.spreadsheet, tag.capacity, tag.supplyChain],
    info: [t("Google Sheets, Python (charts)", "Google Sheets, Python (grafik)"), t("Solo", "Dikerjakan sendiri"), ...windataNov],
    figure: { src: img("lini-keenam", "gambar-1.png"), srcEn: img("lini-keenam", "figure-1.png"), label: t("Figure 1: where the 46,000 scheduled hours go", "Gambar 1: penguraian 46.000 jam terjadwal") },
    summary: t(
      "A food manufacturer's board was close to signing Rp 68 billion for a sixth production line after 18 months of unmet orders. I broke down 46,000 scheduled hours across five lines over 24 months. SKU changeovers took 18.3% (recorded) and unrecorded short stops an estimated 8.7%, two losses a new line doesn't remove on its own.",
      "Direksi hampir menandatangani lini produksi keenam senilai Rp 68 miliar karena pesanan tidak terpenuhi selama 18 bulan. Saya mengurai 46.000 jam terjadwal kelima lini selama 24 bulan. Pergantian SKU memakai 18,3% (tercatat) dan henti pendek tak tercatat diperkirakan 8,7%, dua hal yang tidak otomatis selesai dengan lini baru.",
    ),
    data: t(
      "Daily production (3,655 rows, 731 days), five line descriptions, monthly orders (44 rows), and 34 products. No disruption types, third-shift costs, orders per customer, or next year's orders.",
      "Produksi harian (3.655 baris, 731 hari), keterangan lima lini, pesanan bulanan (44 baris), dan 34 produk. Tidak ada jenis gangguan, biaya shift ketiga, pesanan per pelanggan, dan pesanan tahun depan.",
    ),
    decisions: [
      t("Scheduled hours were broken down until they added up exactly to 46,000, instead of stopping at how much capacity is short.", "Jam terjadwal diurai sampai menjumlah tepat 46.000, tidak berhenti di berapa kapasitas yang kurang."),
      t("Lines weren't compared by availability, because three of them record stops by hand.", "Lini tidak dibandingkan lewat ketersediaan, karena tiga di antaranya mencatat henti dengan tangan."),
      t("Demand wasn't projected, because the busiest months fall within a contract that has ended. The shortfall was calculated on three period bases instead.", "Permintaan tidak diproyeksikan, karena bulan tersibuk jatuh di masa kontrak yang sudah berakhir. Kekurangannya dihitung pada tiga dasar periode."),
    ],
    findings: [
      t("27.1% of scheduled hours go to SKU changeovers (18.3%, recorded) and estimated unrecorded short stops (8.7%). Not all of that time can be recovered.", "Sebanyak 27,1% jam terjadwal terpakai untuk pergantian SKU (18,3%, tercatat) dan henti pendek tak tercatat (8,7%, estimasi). Belum tentu seluruhnya bisa dipulihkan."),
      t("The largest shortfall, 450 t a month, occurred during a private-label contract that has ended; in the last six months it was 51 t.", "Kekurangan terbesar, 450 ton per bulan, terjadi selama kontrak private label yang sudah berakhir; di enam bulan terakhir tinggal 51 ton."),
      t("Against nominal capacity, manually recorded lines run 19.9 points below sensor lines. That is an observed difference, not proof of cause and effect.", "Laju terhadap kapasitas nominal lini catat manual 19,9 poin di bawah lini sensor. Ini perbedaan yang teramati, belum bukti sebab-akibat."),
      t("The Rp 68 billion proposal was evaluated against three alternatives on the existing lines: recording stops automatically, dedicating a line to an SKU group, and running a third shift.", "Usulan Rp 68 miliar dinilai terhadap tiga alternatif di lini yang ada: pencatatan henti otomatis, lini khusus kelompok SKU, dan shift ketiga."),
    ],
    recommendation: t(
      "Delay signing by two quarters and run three tests on the existing lines: an automatic stop counter, dedicated lines per SKU group, and a third shift on one line, each with its own measure. Sign if a contract of 855 t a month arrives before the end of March 2027, or if confirmed orders need capacity before a delayed sixth line could run. If the tests fail, reopen the evaluation.",
      "Tunda tanda tangan dua kuartal dan jalankan tiga uji di lini yang ada: penghitung henti otomatis, lini khusus per kelompok SKU, dan shift ketiga di satu lini, masing-masing dengan ukuran. Tanda tangan diteruskan kalau kontrak 855 ton per bulan masuk sebelum akhir Maret 2027, atau kalau pesanan terkonfirmasi butuh kapasitas sebelum lini keenam yang ditunda bisa beroperasi. Kalau uji gagal, evaluasi dibuka kembali.",
    ),
    limits: t(
      "The 4,021 hours of unrecorded stops are a conditional estimate using a 93% reference rate. Machine condition, third-shift cost, and next year's orders aren't in the data, and this isn't a full investment analysis: there is no NPV or payback.",
      "4.021 jam henti tak tercatat adalah estimasi bersyarat dengan laju acuan 93%. Kondisi mesin, biaya shift ketiga, dan pesanan tahun depan tidak ada di data, dan ini bukan analisis investasi lengkap: belum ada NPV atau payback.",
    ),
    files: [
      { label: t("CASE 22 folder", "Folder CASE 22"), href: "https://drive.google.com/drive/folders/1wSidaRVf16rEgK9_DR_779ItImdZOxhH", note: folderNote("workbook, memo, evidence appendix, and deck", "workbook, memo, lampiran bukti, dan deck") },
    ],
    fullCase: "lini-keenam",
  },

  /* ---------------- CASE 1–8 (full case studies available) ---------------- */
  {
    slug: "case-1",
    code: "CASE 1",
    name: t("Retail Sales Analysis", "Analisis Penjualan Ritel"),
    industry: t("Retail", "Ritel"),
    field: field.sales,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("Rows from outside 2025 added 23.6% to the pre-cleaning 2025 sales total", "Baris di luar 2025 menambah 23,6% ke total penjualan 2025 sebelum pembersihan"),
    sentence: t("Cleaning a ten-branch POS export before setting Eid branch priorities", "Membersihkan ekspor kasir sepuluh cabang sebelum memilih cabang prioritas Lebaran"),
    tags: [tag.spreadsheet, tag.cleaning, tag.sales],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("penjualan-ritel", "gambar-1.png"), label: t("Figure 1: from the raw export to the clean 2025 total", "Gambar 1: dari ekspor mentah ke total bersih 2025") },
    summary: t(
      "A ten-branch retail chain needed to decide which branches to evaluate first for Eid readiness. Its POS export mixed in 1,000 rows from outside 2025, which added 23.6% to the 2025 sales total before data-quality cleaning and made the first ranking unreliable. After the period was fixed and the data-quality problems were cleared, two branches stood out as clear leaders for the year. The Ramadan month showed a different order, so the annual lead was not enough to set Eid stock and staff.",
      "Jaringan ritel sepuluh cabang perlu menentukan cabang mana yang dievaluasi lebih dulu untuk kesiapan Lebaran. Ekspor kasirnya ikut memuat 1.000 baris di luar 2025, yang menambah 23,6% ke total penjualan 2025 sebelum pembersihan kualitas data dan membuat peringkat awal tidak bisa dipakai. Setelah periode dibatasi dan masalah kualitas data dibereskan, dua cabang unggul jelas sepanjang tahun. Bulan Ramadan menunjukkan urutan yang berbeda, jadi keunggulan setahun itu belum cukup untuk menentukan stok dan staf Lebaran.",
    ),
    data: t(
      "5,145 POS export rows, 4,112 clean 2025 rows. 1,000 rows fell outside the period (Rp 4.78 billion). Inside 2025 there were 21 duplicates, 7 inconsistent rows, and 5 rows with a zero Price, worth Rp 220.7 million.",
      "5.145 baris ekspor kasir, 4.112 baris bersih 2025. Sebanyak 1.000 baris jatuh di luar periode (Rp 4,78 miliar). Di dalam 2025 ada 21 duplikat, 7 baris tidak konsisten, dan 5 baris Price nol, senilai Rp 220,7 juta.",
    ),
    decisions: [
      t("The analysis started by fixing the reporting period, because out-of-period rows moved the total far more (23.6%) than all data-quality problems inside 2025 (1.09%).", "Analisis dimulai dengan membatasi periode, karena baris di luar periode menggeser total jauh lebih besar (23,6%) daripada seluruh masalah kualitas data di dalam 2025 (1,09%)."),
      t("Anomalies were checked from Qty × Price, not only TotalSales. TotalSales held no negative values at all, even though seven rows had a negative Qty or Price.", "Anomali dicek dari Qty × Price, tidak hanya dari TotalSales. Kolom TotalSales tidak memuat satu pun nilai minus, padahal tujuh baris punya Qty atau Price minus."),
      t("Every conclusion was tested again: start of month against five other date windows, months by median and daily spread, and branch order in March 2025 (Ramadan).", "Setiap kesimpulan diuji ulang: awal bulan dengan lima jendela tanggal lain, bulan dengan median dan sebaran harian, dan urutan cabang di Maret 2025 (Ramadan)."),
    ],
    findings: [
      t("Yogyakarta and Medan lead third place by Rp 321.9 million, while places 3 to 7 sit within Rp 119.4 million of each other.", "Yogyakarta dan Medan unggul Rp 321,9 juta dari peringkat 3, sedangkan peringkat 3 sampai 7 hanya terpaut Rp 119,4 juta."),
      t("In March 2025 (Ramadan), Semarang, 6th for the full year, leads, followed by Yogyakarta and Medan, though each branch has only 29 to 40 rows that month.", "Di Maret 2025 (Ramadan), Semarang yang setahun di peringkat 6 justru teratas, disusul Yogyakarta dan Medan, meski tiap cabang hanya punya 29 sampai 40 baris di bulan itu."),
      t("Days 1 to 5 (+11.2%) and days 21 to 25 (+10.2%) are almost equally strong, and the start-of-month gap isn't proven significant (p = 0.11).", "Tanggal 1 sampai 5 (+11,2%) dan 21 sampai 25 (+10,2%) hampir sama kuat, dan selisih awal bulan belum terbukti signifikan (p = 0,11)."),
    ],
    recommendation: t(
      "Make Yogyakarta and Medan the first branches in the Eid readiness evaluation, and treat the five middle branches as one priority group. Hold stock and staff allocation until Eid demand is validated. Test days 1 to 5 and days 21 to 25 together before making either a promotion rule.",
      "Jadikan Yogyakarta dan Medan prioritas awal evaluasi kesiapan Lebaran, dan jadikan lima cabang tengah satu kelompok prioritas. Alokasi stok dan staf menunggu validasi kebutuhan Lebaran. Uji tanggal 1 sampai 5 dan 21 sampai 25 bersamaan sebelum salah satunya dijadikan aturan promo.",
    ),
    limits: t(
      "There is no cost, promotion, stock, or transaction ID data, and only one year. If the inconsistent rows are valid returns, Surabaya East drops from 4th to 7th; the top two branches don't change.",
      "Tidak ada data biaya, promo, stok, atau ID transaksi, dan data hanya satu tahun. Kalau baris tidak konsisten ternyata retur sah, Surabaya East turun dari peringkat 4 ke 7; dua cabang teratas tidak berubah.",
    ),
    files: [
      { label: t("CASE 1 folder", "Folder CASE 1"), href: "https://drive.google.com/drive/folders/1o_GxkwEQzL3tGqDM0sd5p1mxmnrChTwD", note: folderNote("workbook, memo, and decision log", "workbook, memo, dan catatan keputusan") },
    ],
    fullCase: "penjualan-ritel",
  },
  {
    slug: "case-2",
    code: "CASE 2",
    name: t("Employee Retention Analysis", "Analisis Retensi Karyawan"),
    industry: t("Technology", "Teknologi"),
    field: field.hr,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("Department alone couldn't show where resignation risk was concentrated", "Departemen saja tidak bisa menunjukkan di mana risiko resign terkumpul"),
    sentence: t("Using working hours and satisfaction to choose employees for a retention pilot", "Memakai jam kerja dan kepuasan untuk memilih peserta percontohan retensi"),
    tags: [tag.spreadsheet, tag.workforce, tag.pilot],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("retensi-karyawan", "gambar-1.png"), label: t("Figure 1: resignation range across five ways of grouping", "Gambar 1: rentang resign pada lima cara pengelompokan") },
    summary: t(
      "A tech company's retention budget only covers two departments. Resignation rates across all seven differ by only 7.3 points, not strong enough to set priorities. Working hours and satisfaction show much wider gaps in historical resignation rates (ranges of 56.1 and 69.0 points), so the analysis moved from departments to employee-level patterns. I proposed a cross-department workload rebalancing pilot, with 158 active employees working 11 or more hours a day as the candidate pool.",
      "Anggaran retensi sebuah perusahaan teknologi hanya cukup untuk dua departemen. Tingkat resign ketujuhnya hanya berselisih 7,3 poin, belum cukup kuat untuk dijadikan dasar prioritas. Jam kerja dan kepuasan menunjukkan selisih tingkat resign historis yang jauh lebih lebar (rentang 56,1 dan 69,0 poin), jadi analisis bergeser dari departemen ke pola di tingkat karyawan. Saya mengusulkan percontohan pengaturan ulang beban kerja lintas departemen, dengan 158 karyawan aktif berjam kerja 11 jam per hari ke atas sebagai calon sasaran.",
    ),
    data: t(
      "2,010 rows of HR data, 1,980 clean employees (352 resigned, 1,628 active), snapshot as of 1 April 2026. Five employees were recorded working 26 to 29 hours a day, and 240 promotion dates fell after the reference date.",
      "2.010 baris data kepegawaian, 1.980 karyawan bersih (352 resign, 1.628 aktif), potret per 1 April 2026. Lima karyawan tercatat bekerja 26 sampai 29 jam sehari, dan 240 tanggal promosi jatuh setelah tanggal acuan.",
    ),
    decisions: [
      t("Rows with an empty promotion date were kept, because empty is assumed to mean never promoted. Dropping them would remove 32.0% of employees.", "Baris dengan tanggal promosi kosong dipertahankan, karena kosong diasumsikan berarti belum pernah dipromosikan. Membuangnya akan menghapus 32,0% karyawan."),
      t("The per-department analysis was done first and tested with chi-square, then five ways of grouping were compared and the two strongest crossed.", "Analisis per departemen dikerjakan lebih dulu dan diuji dengan chi-square, lalu lima cara pengelompokan dibandingkan dan dua yang terkuat disilangkan."),
    ],
    findings: [
      t("Resignation by department ranges from 14.2% to 21.5%, without sufficient evidence that the rates differ (chi-square p = 0.30).", "Resign per departemen berkisar 14,2% sampai 21,5%, tanpa bukti yang cukup bahwa tingkatnya berbeda (chi-square p = 0,30)."),
      t("The 360 employees working 11 or more hours a day are 18.2% of staff and 57.4% of all resignations. 202 of them have already resigned, leaving 158 active.", "360 karyawan berjam kerja 11 jam per hari ke atas adalah 18,2% karyawan dan menyumbang 57,4% dari seluruh resign. Sebanyak 202 di antaranya sudah resign, tersisa 158 yang aktif."),
      t("Among employees working 11 hours or more, satisfaction below 3.0 goes with a historical resignation rate of 68.1%, against 20.0% for 3.0 and above.", "Pada karyawan yang bekerja 11 jam ke atas, kepuasan di bawah 3,0 berkaitan dengan tingkat resign historis 68,1%, dibanding 20,0% pada kepuasan 3,0 ke atas."),
      t("Performance scores and salary barely separate who resigns.", "Skor performa dan gaji hampir tidak membedakan siapa yang resign."),
    ],
    recommendation: t(
      "Measure working hours and satisfaction again for active employees, then run a three-month workload rebalancing pilot with the 86 active employees who work 11 or more hours a day and score below 3.0 on satisfaction. They are assigned at random, 43 to the pilot and 43 to a comparison group, within departments. The pilot reviews each participant's task allocation, finds the sources of excess hours, and redistributes work where feasible.\n\nBoth groups go through the same baseline assessment. The main measures are changes in working hours and satisfaction, and resignations are tracked as a secondary outcome. The 11-hour threshold is a monitoring indicator, not a working-hours target. The result decides whether the program is extended.",
      "Ukur ulang jam kerja dan kepuasan karyawan aktif, lalu jalankan percontohan pengaturan ulang beban kerja selama tiga bulan pada 86 karyawan aktif yang bekerja 11 jam per hari ke atas dan punya skor kepuasan di bawah 3,0. Mereka dibagi acak menjadi 43 peserta dan 43 pembanding, dengan departemen sebagai strata. Percontohan meninjau pembagian tugas tiap peserta, mencari sumber jam berlebih, dan membagi ulang pekerjaan bila memungkinkan.\n\nKedua kelompok menjalani pengukuran awal yang sama. Ukuran utamanya perubahan jam kerja dan kepuasan, dan resign dipantau sebagai ukuran pendamping. Batas 11 jam menjadi indikator pantauan, belum target jam kerja. Hasilnya menentukan apakah program diperluas.",
    ),
    limits: t(
      "The data is a single snapshot, so it shows association only and doesn't predict who will leave. It doesn't say when the hours and satisfaction of resigned employees were recorded, and has no program cost per person. With 43 employees per group, the pilot can detect only large differences in resignation (around 30 points).",
      "Data adalah potret satu waktu, jadi yang terlihat hanya kaitan dan tidak meramalkan siapa yang akan keluar. Berkas tidak menyebut kapan jam kerja dan kepuasan karyawan yang resign dicatat, dan tidak memuat biaya program per orang. Dengan 43 orang per kelompok, percontohan hanya bisa menangkap selisih resign yang besar (sekitar 30 poin).",
    ),
    files: [
      { label: t("CASE 2 folder", "Folder CASE 2"), href: "https://drive.google.com/drive/folders/1SIBIEpJSDc2486DC2OuuOqIV4GWfMd3r", note: folderNote("workbook, memo, and decision log", "workbook, memo, dan catatan keputusan") },
    ],
    fullCase: "retensi-karyawan",
  },
  {
    slug: "case-3",
    code: "CASE 3",
    name: t("Revenue Forecasting", "Ramalan Pendapatan"),
    industry: t("Mid-sized business", "Usaha menengah"),
    field: field.finance,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("All of the 24.6% growth came from one volume jump in early 2025", "Seluruh pertumbuhan 24,6% datang dari satu lompatan volume di awal 2025"),
    sentence: t("A revenue forecast range with quarterly triggers, for the budget meeting", "Ramalan pendapatan berbentuk rentang, dengan pemicu per kuartal untuk rapat anggaran"),
    tags: [tag.spreadsheet, tag.forecasting, tag.finance],
    info: [t("Spreadsheet", "Spreadsheet"), windata, t("October 2026, revised December 2026", "Oktober 2026, direvisi Desember 2026"), t("Simulated data", "Data simulasi")],
    figure: { src: img("ramalan-pendapatan", "gambar-3.png"), label: t("Figure 3: monthly transactions with each period's average line", "Gambar 3: jumlah transaksi bulanan dengan garis rata-rata tiap periode") },
    summary: t(
      "The finance lead wanted to set the annual target by extending 24.6% growth. All of that growth came from the number of transactions, and that number rose once in January 2025, then stayed flat for 15 months. I built a forecast as a range from the current volume level, one budget figure with its reasoning, and quarterly monitoring triggers.",
      "Pimpinan keuangan ingin menyusun target tahunan dengan melanjutkan pertumbuhan 24,6%. Seluruh kenaikan itu datang dari jumlah transaksi, dan jumlah itu naik satu kali di Januari 2025, lalu datar selama 15 bulan. Saya menyusun ramalan berbentuk rentang dari level volume sekarang, satu angka anggaran beserta alasannya, dan pemicu pemantauan per kuartal.",
    ),
    data: t(
      "500 rows of financial records over 27 months, 482 records after cleaning. The last period contains only three months.",
      "500 baris catatan keuangan selama 27 bulan, 482 bersih. Periode terakhir hanya berisi tiga bulan.",
    ),
    decisions: [
      t("The last three months weren't treated as a yearly point, since that would show a 74.3% drop. I compared January to March with the same period last year.", "Tiga bulan terakhir tidak dijadikan titik tahunan, karena hasilnya akan tampak turun 74,3%. Yang dipakai adalah perbandingan Januari sampai Maret dengan periode yang sama tahun lalu."),
      t("Cleaning was still done even though the total moved only 1.4%, because eleven of twelve monthly figures shifted too, the largest by 18.7%.", "Pembersihan tetap dilakukan walaupun total hanya bergeser 1,4%, karena sebelas dari dua belas angka bulanan ikut bergeser, terbesar 18,7%."),
      t("Before using the growth to forecast, I tested whether it was gradual or a one-time jump, with the slope inside each period and a Welch t-test between the two levels.", "Sebelum dipakai untuk meramal, pertumbuhan diuji: naik bertahap atau melompat sekali. Kemiringan di dalam tiap periode dan uji t Welch antar level menjawabnya."),
    ],
    findings: [
      t("Revenue rose 24.6%, transaction count rose 26.9%, and value per transaction fell 1.8%.", "Pendapatan naik 24,6%, jumlah transaksi naik 26,9%, dan nilai per transaksi turun 1,8%."),
      t("Transactions averaged 15.5 per month in 2024 and 19.7 since January 2025, with no trend inside either period; the gap between the two levels is real (p = 0.0008). Value per transaction has no trend (r = −0.194) and stays around Rp 32.3 million.", "Transaksi rata-rata 15,5 per bulan di 2024, lalu 19,7 sejak Januari 2025, tanpa tren di dalam kedua periode; selisih kedua level nyata (p = 0,0008). Nilai per transaksi tidak punya tren (r = −0,194) dan bertahan di sekitar Rp 32,3 juta."),
      t("On a like-for-like period, revenue fell 12.8% and transaction count fell 10.4%, but the decline in transaction count is not statistically significant (p = 0.59) and comes entirely from Sales.", "Pada periode yang setara, pendapatan turun 12,8% dan jumlah transaksi turun 10,4%, tetapi selisih transaksinya tidak signifikan secara statistik (p = 0,59) dan seluruhnya datang dari Sales."),
    ],
    recommendation: t(
      "Build the target from the stable value per transaction times the transaction level since January 2025. The estimated range is Rp 6.9 to 8.4 billion for the 12 months from 1 April 2026 (historical simulation), with a midpoint of Rp 7.65 billion. The range comes from monthly variation and uncertainty in the level, and it is not calibrated as a 95% interval. The proposed budget figure is Rp 7.6 billion, set just below the midpoint as a conservative figure. Track transactions per quarter: below 50 means volume is falling, above 68 means a new jump. Both are proposed thresholds for an early review, not calibrated limits.",
      "Target disusun dari nilai per transaksi yang stabil dikali level transaksi sejak Januari 2025. Rentang perkiraannya Rp 6,9 sampai 8,4 miliar untuk 12 bulan sejak 1 April 2026 (simulasi historis), dengan titik tengah Rp 7,65 miliar. Rentang ini berasal dari variasi bulanan dan ketidakpastian level, dan belum dikalibrasi sebagai peluang 95%. Angka anggaran yang diusulkan Rp 7,6 miliar, dipilih sedikit di bawah titik tengah sebagai angka konservatif. Jumlah transaksi per kuartal dijadikan indikator: di bawah 50 berarti volume turun, di atas 68 berarti ada lompatan baru. Kedua ambang ini usulan pemicu evaluasi awal, belum dikalibrasi.",
    ),
    limits: t(
      "There's no customer or unit data, so the cause of the January 2025 jump can't be confirmed, and 27 months is too short to claim a seasonal pattern. The method also can't see a jump before it happens: run in January 2025, it would have forecast Rp 5.1 to 7.0 billion, while the actual figure was Rp 7.56 billion.",
      "Tidak ada data pelanggan dan unit, jadi penyebab lompatan Januari 2025 tidak bisa dipastikan, dan 27 bulan terlalu pendek untuk menyatakan pola musim. Metode ini juga tidak bisa melihat lompatan sebelum terjadi: dijalankan pada Januari 2025, ia akan meramalkan Rp 5,1 sampai 7,0 miliar, padahal kenyataannya Rp 7,56 miliar.",
    ),
    files: [
      { label: t("CASE 3 folder", "Folder CASE 3"), href: "https://drive.google.com/drive/folders/17GkkMEL0L_JaDW4AVMdL2ABWmmkXfwPR", note: folderNote("workbook, memo, and decision log", "workbook, memo, dan catatan keputusan") },
    ],
    fullCase: "ramalan-pendapatan",
  },
  {
    slug: "case-4",
    code: "CASE 4",
    name: t("Inventory Analysis", "Analisis Persediaan"),
    industry: t("Distribution", "Distribusi"),
    field: field.supplyChain,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("The reorder point left a two-day buffer, yet the order list was built once a week", "Ambang pemesanan hanya menyisakan cadangan dua hari, padahal daftarnya disusun seminggu sekali"),
    sentence: t("Tracing the reorder formula in an inventory system and testing it against a weekly order cycle", "Melacak rumus ambang di sistem persediaan dan mengujinya pada siklus pesanan mingguan"),
    tags: [tag.spreadsheet, tag.inventory, tag.reorder],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("ambang-persediaan", "gambar-2.png"), label: t("Figure 2: how far the recorded reorder point sits below the benchmark formula, by lead time", "Gambar 2: seberapa jauh ambang tercatat di bawah rumus pembanding, per waktu tunggu") },
    summary: t(
      "Three products sat empty on the shelf for almost a week without ever appearing on the weekly order list. Recalculating the reorder points from their inputs showed the system formula leaves only two days of sales as a buffer above the lead time, while the list is checked once a week. An item that slips past one list can run out before the next one. The result is two action lists: the items to handle that week, and one formula to replace in the system.",
      "Tiga produk sempat kosong di rak hampir seminggu tanpa pernah muncul di daftar pesanan mingguan. Setelah ambang pemesanan dihitung ulang dari bahannya, rumus sistem ternyata hanya menyisakan cadangan dua hari penjualan di atas waktu tunggu, padahal daftar diperiksa seminggu sekali. Barang yang lolos dari satu daftar bisa habis sebelum daftar berikutnya. Hasilnya tindakan untuk dua penerima: 84 barang yang harus ditangani minggu itu, dan satu rumus yang perlu diganti di sistem.",
    ),
    data: t(
      "401 rows of inventory data from three warehouses, 361 clean SKUs. Dropped: duplicates, negative stock, empty or zero prices, and empty lead times. Those rules were written to value inventory, so the 32 dropped SKUs were reassessed for the reorder decision.",
      "401 baris data persediaan dari tiga gudang, 361 SKU bersih. Yang dibuang: duplikat, stok negatif, harga kosong atau nol, dan waktu tunggu kosong. Aturan itu dibuat untuk menghitung nilai persediaan, jadi 32 SKU yang dibuang dinilai ulang untuk keputusan pesan ulang.",
    ),
    decisions: [
      t("The system's calculated columns were recomputed from their inputs. The original columns weren't overwritten, so the two can be compared.", "Kolom hasil hitungan sistem dihitung ulang dari bahannya. Kolom aslinya tidak ditimpa supaya bisa dibandingkan."),
      t("The data wasn't assumed correct just because three cross-column consistency rules passed. Consistency only proves every number came from the same rule.", "Data tidak dianggap benar hanya karena tiga aturan konsistensi antarkolom lolos. Konsistensi hanya membuktikan semua angka lahir dari satu aturan."),
      t("Every reorder rule was tested against the seven-day gap between lists, not only against the benchmark formula (demand during the lead time + safety stock from the system's column).", "Setiap aturan ambang diuji terhadap jeda tujuh hari antar-daftar, tidak hanya terhadap rumus pembanding (permintaan selama waktu tunggu + stok pengaman dari kolom sistem)."),
    ],
    findings: [
      t("The system's reorder point leaves only two days of sales as a buffer above the lead time, on every row (daily sales × (lead time + 2)). It falls below the benchmark formula on 361 of 361 SKUs, short by 24.9 units on average; the 361 of 361 is a mathematical consequence of the two formulas, because every lead time in the data is above 2 days.", "Ambang sistem hanya menyisakan cadangan dua hari penjualan di atas waktu tunggu, di semua baris (penjualan harian × (waktu tunggu + 2)). Hasilnya di bawah rumus pembanding pada 361 dari 361 SKU, rata-rata kurang 24,9 unit; angka 361 dari 361 itu konsekuensi matematis kedua rumus, karena semua waktu tunggu di data lebih dari 2 hari."),
      t("The order list held 118 SKUs, while the benchmark formula gives 193; 75 SKUs are not yet on the list. A different group, 68 SKUs, already had stock below their lead-time requirement, 32 of them in Jakarta. The two groups don't overlap.", "Daftar pesanan berisi 118 SKU, sedangkan rumus pembanding menghasilkan 193; 75 SKU belum masuk daftar. Kelompok lain, 68 SKU, stoknya sudah di bawah kebutuhan selama waktu tunggu, 32 di antaranya di Jakarta. Kedua kelompok tidak beririsan."),
      t("Simulation with constant daily sales: a two-day buffer doesn't cover the seven days between lists. If they miss this week's list, 69 of those 75 SKUs run out before the next week's order arrives. Swapping \"+ 2\" for \"× 2\" alone still leaves 32 SKUs with lead times of 3 to 6 days. These figures show a risk, not a certainty.", "Simulasi dengan penjualan harian tetap: cadangan dua hari tidak menutup jeda tujuh hari antar-daftar. Kalau tidak masuk daftar minggu ini, 69 dari 75 SKU itu habis sebelum pesanan minggu berikutnya tiba. Mengganti \"+ 2\" dengan \"× 2\" saja masih menyisakan 32 SKU berwaktu tunggu 3 sampai 6 hari. Angka ini menunjukkan risiko, belum kepastian."),
    ],
    recommendation: t(
      "Two jobs for two owners. That same week, procurement expedites or transfers stock for the 68 critical SKUs and SKU-0379, starting in Jakarta (the highest share of critical SKUs), and physically checks and reconciles the balance of the 15 SKUs with negative stock before procurement. Before the next list, the system owner replaces the reorder formula with daily sales × max(2 × lead time, lead time + 7), which puts 230 SKUs on the list. Nominal value at the reorder point rises by Rp 954.7 million from Rp 1,429.4 million (not a cash need), so the MaxStock formula is reviewed at the same time, and the rule can be rolled out in stages: stage 1, lead times of 3 to 5 days, Rp 399.2 million on 159 SKUs. This rule is a proposal based on the benchmark formula and the weekly cycle, not the result of cost optimization.",
      "Dua pekerjaan untuk dua penerima. Minggu itu juga, tim pengadaan mempercepat pengiriman atau memindahkan stok 68 SKU kritis dan SKU-0379, dimulai dari Jakarta (porsi SKU kritis tertinggi), dan mengecek fisik dan merekonsiliasi saldo 15 SKU berstok minus sebelum pengadaan. Sebelum daftar berikutnya, pemilik sistem mengganti rumus ambang menjadi penjualan harian × maks(2 × waktu tunggu, waktu tunggu + 7), yang memasukkan 230 SKU ke daftar. Nilai nominal di titik ambang naik Rp 954,7 juta dari Rp 1.429,4 juta (bukan kebutuhan kas), jadi rumus MaxStock ditinjau bersamaan, dan pemasangan bisa bertahap: tahap 1, waktu tunggu 3 sampai 5 hari, Rp 399,2 juta pada 159 SKU. Aturan ini usulan berdasar rumus pembanding dan siklus mingguan, bukan hasil optimasi biaya.",
    ),
    limits: t(
      "There's no holding-cost rate, so only the added nominal value at the reorder point can be computed, and it is not a cash need. The count of items that run out before the next list comes from a simulation with constant daily sales. The system owner needs to confirm which column is wrong, ReorderPoint or SafetyStock. Sales not covered by stock during the lead time, Rp 66.7 million, are an upper bound, and the file has no in-transit orders column.",
      "Tidak ada tarif biaya penyimpanan, jadi yang dihitung hanya tambahan nilai nominal di titik ambang, yang juga bukan kebutuhan kas. Angka barang yang habis sebelum daftar berikutnya berasal dari simulasi penjualan harian tetap. Kolom mana yang keliru, ReorderPoint atau SafetyStock, perlu dipastikan pemilik sistem. Penjualan yang tidak tertutup stok selama masa tunggu, Rp 66,7 juta, adalah batas atas, dan berkas tidak punya kolom pesanan dalam perjalanan.",
    ),
    files: [
      { label: t("CASE 4 folder", "Folder CASE 4"), href: "https://drive.google.com/drive/folders/1YP0nuLTLPG2U77QK-MOC3pW7INbgHFgy", note: folderNote("workbook, memo, decision log, and deck", "workbook, memo, catatan keputusan, dan deck") },
    ],
    fullCase: "ambang-persediaan",
  },
  {
    slug: "case-5",
    code: "CASE 5",
    name: t("Digital Ad Spend Efficiency", "Efisiensi Belanja Iklan Digital"),
    industry: t("Advertising agency", "Agensi periklanan"),
    field: field.marketing,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("Facebook's cost per conversion equals TikTok's; its lead comes from value per conversion", "Biaya per konversi Facebook sama dengan TikTok, keunggulannya datang dari nilai per konversi"),
    sentence: t("Splitting an Rp 200 million Lebaran ad budget across three platforms, with a shift limit set by the data", "Membagi anggaran iklan Lebaran Rp 200 juta di tiga platform, dengan batas geseran dari data"),
    tags: [tag.spreadsheet, tag.marketing, tag.roas],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("efisiensi-iklan", "gambar-1.png"), label: t("Figure 1: share of spend and share of revenue for three platforms", "Gambar 1: porsi belanja dan porsi pendapatan tiga platform") },
    summary: t(
      "The marketing manager wanted to put the Rp 200 million Lebaran budget on the most efficient ad platform. Over the last year Facebook is the most efficient: Rp 3.60 per rupiah, against Rp 1.55 on Instagram with an almost equal share of spend. Split apart, Facebook's cost per conversion equals TikTok's, so its lead comes from revenue per conversion, and where that revenue figure comes from is not yet known. So the proposal is a conservative scenario: a shift toward Facebook of at most 10 points.",
      "Manajer pemasaran ingin menaruh anggaran Lebaran Rp 200 juta di platform iklan paling efisien. Dalam setahun terakhir Facebook memang paling efisien: Rp 3,60 per rupiah, lawan Rp 1,55 di Instagram dengan porsi belanja hampir sama. Dipecah, biaya per konversi Facebook sama dengan TikTok, jadi keunggulannya datang dari pendapatan per konversi, dan asal angka pendapatan itu belum diketahui. Karena itu usulannya skenario konservatif: geseran ke Facebook paling banyak 10 poin.",
    ),
    data: t(
      "1,012 campaign rows on Facebook, Instagram, and TikTok, 970 clean. Five campaigns are dated after the 1 April 2026 data position even though their results are recorded; they were taken out and sent to the recording team. The main answer uses the last year (781 campaigns).",
      "1.012 baris kampanye di Facebook, Instagram, dan TikTok, 970 bersih. Lima kampanye bertanggal sesudah posisi data 1 April 2026 padahal hasilnya sudah tercatat; kelimanya dikeluarkan dan dikirim ke tim pencatat. Jawaban utama memakai setahun terakhir (781 kampanye).",
    ),
    decisions: [
      t("Efficiency is total revenue divided by total spend. The per-campaign average wasn't used because it weights small and large campaigns equally.", "Efisiensi dihitung dari total pendapatan dibagi total belanja. Rata-rata per kampanye tidak dipakai karena memberi bobot sama pada kampanye kecil dan besar."),
      t("ROAS was split into conversions per rupiah and revenue per conversion, to see which side the gap comes from.", "ROAS dipecah menjadi konversi per rupiah dan pendapatan per konversi, untuk melihat dari sisi mana selisihnya datang."),
      t("The budget wasn't split in straight proportion to efficiency (46 : 34 : 20), and no optimum was searched for, because the data has no spend-response curve. A conservative scenario that passes three written conditions is used instead.", "Anggaran tidak dibagi sebanding lurus dengan efisiensi (46 : 34 : 20) dan tidak dicari titik optimalnya, karena data tidak memuat kurva respons belanja. Dipakai skenario konservatif yang lolos tiga syarat tertulis."),
    ],
    findings: [
      t("Over the last year, Facebook returns Rp 3.60 per rupiah, Instagram Rp 1.55. Their shares of spend are almost equal (31.8% and 32.1%). The order is the same over the 15 months of data.", "Setahun terakhir, Facebook menghasilkan Rp 3,60 per rupiah, Instagram Rp 1,55. Porsi belanja keduanya hampir sama (31,8% dan 32,1%). Urutannya sama pada 15 bulan data."),
      t("Facebook's cost per conversion equals TikTok's (Rp 32,102 vs Rp 32,093), but its revenue per conversion is Rp 117,864, against Rp 82,613 and Rp 55,937.", "Biaya per konversi Facebook sama dengan TikTok (Rp 32.102 lawan Rp 32.093), tetapi pendapatan per konversinya Rp 117.864, lawan Rp 82.613 dan Rp 55.937."),
      t("Campaign type explains 44% of the ROAS variation between campaigns, platform 17% (a measure of variation, not of cause). Retargeting returns Rp 4.51 per rupiah, Brand Awareness Rp 1.12.", "Jenis kampanye menjelaskan 44% variasi ROAS antar-kampanye, channel 17% (ukuran variasi, bukan sebab). Retargeting menghasilkan Rp 4,51 per rupiah, Brand Awareness Rp 1,12."),
      t("Facebook leads in four of five campaign types. In Traffic, TikTok leads narrowly (1.84 vs 1.66).", "Facebook unggul di empat dari lima jenis kampanye. Di Traffic, TikTok unggul tipis (1,84 lawan 1,66)."),
      t("In Ramadan 2026, TikTok and Instagram were almost equal (2.44 vs 2.26), while Facebook stayed ahead (3.72).", "Di Ramadan 2026, TikTok dan Instagram hampir sama (2,44 lawan 2,26), sedangkan Facebook tetap di atas (3,72)."),
    ],
    recommendation: t(
      "Facebook Rp 80 million, TikTok Rp 70 million, Instagram Rp 50 million, as a conservative scenario. Put Conversion first, and Retargeting while its audience is large enough; pause Engagement on Instagram until it is judged against engagement KPIs; move Instagram Brand Awareness to TikTok if the goal is reach. Monitor TikTok and Instagram from the first week.",
      "Facebook Rp 80 juta, TikTok Rp 70 juta, Instagram Rp 50 juta, sebagai skenario konservatif. Dahulukan Conversion, juga Retargeting selama audiensnya cukup; jeda Engagement di Instagram sampai dinilai dengan KPI engagement; pindahkan Brand Awareness Instagram ke TikTok bila tujuannya jangkauan. Pantau TikTok dan Instagram sejak minggu pertama.",
    ),
    limits: t(
      "ROAS isn't a profit measure because margins weren't recorded. Monthly spend and ROAS show no significant link yet (TikTok and Facebook point negative), and there is no data above Rp 80.6 million a month for Facebook. The source of the Revenue column, cross-campaign attribution, and engagement measures are not in the data.",
      "ROAS bukan ukuran untung karena margin tidak tercatat. Belanja bulanan dan ROAS belum berhubungan signifikan (arah TikTok dan Facebook negatif), dan di atas Rp 80,6 juta per bulan untuk Facebook tidak ada data. Asal kolom Revenue, atribusi antar-kampanye, dan ukuran engagement tidak ada di data.",
    ),
    files: [
      { label: t("CASE 5 folder", "Folder CASE 5"), href: "https://drive.google.com/drive/folders/17gX1c7eC_3dxxsFRGVF7r2Zfqr4Oe-uZ", note: folderNote("workbook, memo, scope notes, and deck", "workbook, memo, catatan cakupan, dan deck") },
    ],
    fullCase: "efisiensi-iklan",
  },
  {
    slug: "case-6",
    code: "CASE 6",
    name: t("Subscription Retention Analysis", "Analisis Retensi Pelanggan Berlangganan"),
    industry: t("Subscription software", "Software berlangganan"),
    field: field.customer,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("New-cohort retention appears to collapse by 50 points, and most of the drop is an artifact of the observation window", "Retensi kohort baru tampak runtuh 50 poin, dan sebagian besar penurunan itu artefak jendela pengamatan"),
    sentence: t("A retention matrix for an investor presentation, with written comparison conditions", "Matriks retensi untuk presentasi ke investor, dengan syarat perbandingan yang tertulis"),
    tags: [tag.spreadsheet, tag.cohort, tag.stats],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("retensi-kohort", "gambar-2.png"), label: t("Figure 2: month-3 retention range at four levels of conditions", "Gambar 2: rentang retensi bulan ketiga pada empat tingkat syarat") },
    summary: t(
      "A subscription software founder needed a retention matrix for an investor presentation. The matrix as-is showed new cohorts doing much worse, because new cohorts hadn't been observed long enough. On equal windows, six cohorts retained 87% to 93% at month 3, and the remaining 4 to 5 point gap is explained by the calendar months they passed through. No statistical evidence was found that any cohort retains better or worse.",
      "Pendiri perusahaan perangkat lunak berlangganan butuh matriks retensi untuk presentasi ke investor. Matriks apa adanya menunjukkan kohort baru jauh lebih buruk, karena kohort baru belum cukup lama diamati. Pada jendela setara, enam kohort bertahan 87% sampai 93% di bulan ketiga, dan sisa selisih 4 sampai 5 poin terjelaskan oleh bulan kalender yang dilalui. Tidak ditemukan bukti statistik bahwa kohort mana pun bertahan lebih baik atau lebih buruk.",
    ),
    data: t(
      "More than 10,000 users in 15 monthly cohorts. The data only holds the last-active date, so \"retained\" is measured from the gap between sign-up date and last-active date. The file doesn't record when the data was pulled; 38.3% of users were last active in March 2026, so the cut-off date is inferred as the end of March 2026.",
      "Lebih dari 10.000 pengguna dalam 15 kohort bulanan. Data hanya memuat tanggal aktif terakhir, jadi \"bertahan\" diukur dari jarak tanggal daftar ke tanggal aktif terakhir. Berkas tidak mencatat kapan data diambil; 38,3% pengguna terakhir aktif di Maret 2026, jadi tanggal potong disimpulkan akhir Maret 2026.",
    ),
    decisions: [
      t("Cells that couldn't be measured yet were left empty, not written as zero.", "Sel yang belum sempat diukur dikosongkan, tidak ditulis nol."),
      t("Cohorts are only compared with cohorts observed for an equal length of time, and the remaining gap was tested on the same calendar month.", "Kohort hanya dibandingkan dengan kohort yang lama pengamatannya setara, dan sisa selisihnya diuji pada bulan kalender yang sama."),
      t("Retention was calculated three times: by user count, by paying customers, and by revenue.", "Retensi dihitung tiga kali: dari jumlah pengguna, dari pelanggan berbayar, dan dari pendapatan."),
    ],
    findings: [
      t("Almost 40% of users were last active in the month the data was pulled. That's the data cut-off date, not a wave of churn.", "Hampir 40% pengguna tercatat aktif terakhir di bulan data diambil. Itu tanggal potong data, bukan gelombang berhenti."),
      t("47% of matrix cells had never been measured but were written as zero.", "47% sel matriks belum pernah diukur tapi tertulis nol."),
      t("The month-3 retention gap shrinks from 50.2 points to 0.8 points as cohorts are made comparable. The May and June 2025 cohorts sit at 87.7% versus 92.1%, but on the same calendar month their churn rate is almost the same (5.7% vs 5.9% a month, p = 0.79).", "Selisih retensi bulan ketiga menyusut dari 50,2 poin ke 0,8 poin saat kohortnya dibuat setara. Kohort Mei dan Juni 2025 berada di 87,7% lawan 92,1%, tetapi pada bulan kalender yang sama laju kepergiannya hampir sama (5,7% lawan 5,9% sebulan, p = 0,79)."),
      t("The monthly churn rate across all cohorts rose from 3.2% in March to 10.3% in November 2025. The rise may be real, or an artifact of the last-active date.", "Laju kepergian bulanan semua kohort naik dari 3,2% di Maret ke 10,3% di November 2025. Kenaikan ini bisa nyata, bisa juga artefak tanggal aktif terakhir."),
      t("The oldest cohort keeps 71.1% of users, 86.5% of paying customers, and 90.8% of revenue at month 9. At month 12 the figures are 52.2%, 69.8%, and 76.0% (provisional).", "Kohort tertua mempertahankan 71,1% pengguna, 86,5% pelanggan berbayar, dan 90,8% pendapatan di bulan ke-9. Di bulan ke-12 angkanya 52,2%, 69,8%, dan 76,0% (sementara)."),
    ],
    recommendation: t(
      "Show month-3 retention for the six comparable cohorts with the comparison conditions, and the oldest cohort's three figures side by side, the lower one first. State that the same-calendar-month test found no difference between cohorts, and don't claim retention is improving. Before the presentation, request subscription-status data to separate a real rise in churn from a recording artifact.",
      "Tampilkan retensi bulan ketiga enam kohort setara beserta syarat perbandingannya, dan tiga angka kohort tertua berdampingan, yang lebih rendah lebih dulu. Nyatakan bahwa uji pada bulan kalender yang sama tidak menemukan beda antar-kohort, dan jangan klaim retensi membaik. Sebelum presentasi, minta data status langganan untuk memisahkan kenaikan laju kepergian yang nyata dari artefak pencatatan.",
    ),
    limits: t(
      "The last-active date tends to overstate retention compared with subscription status, and can't tell users who stopped from users who rarely log in. MRR is the plan's list price, so discounts and plan changes aren't captured. There's no plan-change history.",
      "Tanggal aktif terakhir cenderung melebihkan retensi dibanding status langganan, dan tidak bisa membedakan pengguna yang berhenti dari yang jarang masuk. MRR adalah harga daftar paket, jadi diskon dan perpindahan paket tidak tertangkap. Tidak ada riwayat perpindahan paket.",
    ),
    files: [
      { label: t("CASE 6 folder", "Folder CASE 6"), href: "https://drive.google.com/drive/folders/1MrsKzDPVZl6rTDuOw3PV4CsxC0IoSgYe", note: folderNote("workbook, memo, recording notes, and deck", "workbook, memo, catatan pencatatan, dan deck") },
    ],
    fullCase: "retensi-kohort",
  },
  {
    slug: "case-7",
    code: "CASE 7",
    name: t("Healthcare Wait Time Analysis", "Analisis Waktu Tunggu Layanan Kesehatan"),
    industry: t("Healthcare", "Kesehatan"),
    field: field.operations,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("Clinic rankings are not enough to guide doctor allocation", "Peringkat cabang klinik tidak cukup untuk menentukan alokasi dokter"),
    sentence: t("Testing waiting-time differences and identifying one unit that needs further validation", "Menguji perbedaan waktu tunggu dan menemukan satu unit yang perlu divalidasi"),
    tags: [tag.spreadsheet, tag.healthOps, tag.statTesting],
    info: [t("Spreadsheet", "Spreadsheet"), ...windataMeta],
    figure: { src: img("waktu-tunggu-klinik", "gambar-2.png"), srcEn: "/cards-en/case-7.png", label: t("Figure 2: average waiting time of 37 units by number of visits", "Gambar 2: rata-rata waktu tunggu 37 unit menurut jumlah kunjungannya") },
    summary: t(
      "An eight-branch clinic network wanted to add doctors at the branch with the longest waiting time. Testing showed that the 4.0-minute gap between the highest and lowest branch can still arise by chance, so the branch ranking is not used as the basis.\n\nOne unit, the Bekasi General Practice Unit, shows a shorter waiting time: 17.3 minutes, against 25.1 minutes in other units. This is a signal to investigate before it is used as an example, because it rests on only 38 visits from two doctors.",
      "Sebuah jaringan klinik dengan delapan cabang ingin menambah dokter di cabang dengan waktu tunggu terlama. Pengujian menunjukkan selisih 4,0 menit antara cabang tertinggi dan terendah masih bisa muncul karena kebetulan, jadi peringkat cabang tidak dipakai sebagai dasar.\n\nSatu unit, poli Umum Bekasi, menunjukkan waktu tunggu lebih rendah: 17,3 menit, dibanding 25,1 menit di unit lain. Temuan ini adalah sinyal yang perlu ditelusuri sebelum dijadikan contoh, karena hanya didasarkan pada 38 kunjungan dari dua dokter.",
    ),
    data: t(
      "782 visit rows, 744 cleaned visits from 744 distinct patients. The data doesn't record visit time, doctors per session, or how WaitTime is measured. The log records an average of 1.6 visits per day across eight branches.",
      "782 baris kunjungan, 744 kunjungan bersih dari 744 pasien berbeda. Data tidak mencatat jam kunjungan, jumlah dokter per sesi, dan cara WaitTime diukur. Log mencatat rata-rata 1,6 kunjungan per hari untuk delapan cabang.",
    ),
    decisions: [
      t("Every difference was tested with permutations of the group labels: 2,000 for branches and clinicians, 20,000 for the 37-unit test.", "Setiap perbedaan diuji dengan mengacak ulang label kelompok: 2.000 kali untuk cabang dan tenaga medis, 20.000 kali untuk uji 37 unit."),
      t("The unit that stood out after the data was opened was tested against all 37 branch and department units at once, so it doesn't look special only because it was picked as the most extreme.", "Unit yang terlihat menonjol sesudah data dibuka diuji terhadap ke-37 unit cabang dan departemen sekaligus, supaya hasilnya tidak terlihat istimewa hanya karena dipilih paling ekstrem."),
      t("Consultation length was controlled for before calling that unit's waiting time shorter; the gap stays at 7.3 minutes.", "Durasi konsultasi dikendalikan sebelum unit itu disebut lebih cepat; selisihnya tetap 7,3 menit."),
      t("I didn't build individual rankings, because the cause of the differences isn't known.", "Saya tidak menyusun peringkat individu, karena penyebab perbedaannya tidak diketahui."),
    ],
    findings: [
      t("The highest and lowest branches differ by 4.0 minutes. 31.8% of permutations produce a gap that large.", "Cabang tertinggi dan terendah berselisih 4,0 menit. Sebanyak 31,8% pengacakan menghasilkan selisih sebesar itu."),
      t("The Bekasi General Practice Unit shows a shorter waiting time, 17.3 minutes against 25.1 minutes in other units. About 0.1% of permutations across 37 units produce any unit that far off. This is not enough to conclude that its operating practice is better.", "Poli Umum Bekasi menunjukkan waktu tunggu lebih rendah, 17,3 menit dibanding 25,1 menit di unit lain. Sekitar 0,1% pengacakan ke 37 unit menghasilkan unit mana pun yang menyimpang sejauh itu. Ini belum cukup untuk menyimpulkan praktik operasionalnya lebih baik."),
      t("Without that unit, the clinician range is 12.9 minutes and 21.9% of permutations reach it.", "Tanpa unit itu, rentang antar-tenaga medis 12,9 menit dan 21,9% pengacakan mencapainya."),
      t("Of 676 recorded branch-days, 611 contain only one visit. This recording volume should be verified with the data team before it is used to assess daily service load.", "Dari 676 hari-cabang yang tercatat, 611 hanya memiliki satu kunjungan. Volume pencatatan ini perlu diverifikasi ke tim data sebelum dipakai untuk menilai beban layanan harian."),
    ],
    recommendation: t(
      "Don't use branch rankings to place doctors. Don't judge waiting time per person: a visit-to-visit variation of 11.5 minutes means an average of few visits is not enough to assess a clinician's performance fairly. Validate how the Bekasi General Practice Unit works before using it as an example. Ask the data team whether the log holds every visit; if it does, record visit time and doctors per session for three months; if it is a sample, pull the full data first.",
      "Jangan pakai peringkat cabang untuk menempatkan dokter. Jangan nilai waktu tunggu per orang: variasi antar-kunjungan 11,5 menit membuat rata-rata dari sedikit kunjungan tidak cukup untuk menilai kinerja tenaga medis secara adil. Validasi cara kerja poli Umum Bekasi sebelum ditiru. Tanyakan ke tim data apakah log memuat semua kunjungan; kalau lengkap, catat jam kunjungan dan jumlah dokter per sesi selama tiga bulan, kalau sampel, tarik data lengkap dulu.",
    ),
    limits: t(
      "The cause of the Bekasi General Practice Unit signal is unknown, and the unit effect cannot yet be separated from the effects of its two clinicians. The data is synthetic: waiting times are close to a uniform distribution between 5 and 45 minutes, so operational results need rechecking with system data.",
      "Penyebab sinyal poli Umum Bekasi belum diketahui, dan efek unit belum terpisah dari efek dua dokternya. Data ini rekaan: waktu tunggu mendekati distribusi seragam antara 5 dan 45 menit, jadi hasil operasionalnya perlu dicek ulang dengan data sistem.",
    ),
    files: [
      { label: t("CASE 7 folder", "Folder CASE 7"), href: "https://drive.google.com/drive/folders/1KcbA2BdzrKAk2l4nnO8rOKA1IBGcFwLU", note: folderNote("workbook, memo, recording notes, portfolio, deck, and charts", "workbook, memo, catatan pencatatan, portofolio, deck, dan grafik") },
    ],
    fullCase: "waktu-tunggu-klinik",
  },
  {
    slug: "case-8",
    code: "CASE 8",
    name: t("RFM Customer Segmentation", "Segmentasi Pelanggan RFM"),
    industry: t("E-commerce marketplace", "Marketplace e-commerce"),
    field: field.customer,
    tools: ["SQL"],
    category: "data",
    title: t("8% of customers hold 28.7% of value, yet the retention budget is split evenly", "8% pelanggan memegang 28,7% nilai, tapi anggaran retensi dibagi rata"),
    sentence: t("RFM segmentation in SQL to guide the allocation of a quarterly retention budget of Rp 150 million", "Segmentasi RFM dengan SQL untuk memutuskan ke mana anggaran retensi Rp 150 juta per kuartal dipusatkan"),
    tags: [tag.sql, tag.customerAnalytics, tag.customerSegmentation],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("segmentasi-rfm", "gambar-1.png"), srcEn: "/cards-en/case-8.png", label: t("Figure 1: customer share and value share by segment", "Gambar 1: pangsa pelanggan dan pangsa nilai per segmen") },
    summary: t(
      "According to the CRM team, the Rp 150 million quarterly retention budget had been split evenly across 5,000 customers, about Rp 30,000 each. RFM segmentation in SQL shows that 400 customers (8%) hold 28.7% of transaction value, and that 900 previously frequent customers have not transacted for more than a quarter.\n\nThe recommendation concentrates the budget on two programs: appreciation for the most valuable customers, and a win-back test with a random comparison group for the customers drifting away.",
      "Menurut tim CRM, anggaran retensi Rp 150 juta per kuartal selama ini dibagi rata ke 5.000 pelanggan, sekitar Rp 30.000 per orang. Segmentasi RFM dengan SQL menunjukkan 400 pelanggan (8%) memegang 28,7% nilai transaksi, dan 900 pelanggan yang dulu rajin sudah lebih dari satu kuartal tidak bertransaksi.\n\nRekomendasinya memusatkan anggaran pada dua program: apresiasi untuk pelanggan paling bernilai, dan uji win-back dengan kelompok pembanding acak untuk pelanggan yang mulai menjauh.",
    ),
    data: t(
      "50,980 transaction rows from 5,000 customers, January 2025 to March 2026. 48,130 rows pass cleaning. Dropped: 2,400 duplicates, 350 empty values, 50 zero or negative values, and 50 rows after 31 March 2026. The negative rows can't be confirmed as refunds, so the Rp 11.10 billion total is called transaction value after cleaning.",
      "50.980 baris transaksi dari 5.000 pelanggan, Januari 2025 sampai Maret 2026. 48.130 baris lolos pembersihan. Yang dibuang: 2.400 duplikat, 350 nilai kosong, 50 nilai nol atau negatif, dan 50 baris setelah 31 Maret 2026. Baris negatif tidak bisa dipastikan sebagai refund, jadi total Rp 11,10 miliar disebut nilai transaksi setelah pembersihan.",
    ),
    decisions: [
      t("The reference date is locked at 31 March 2026 so the results can be reproduced.", "Tanggal acuan dikunci di 31 Maret 2026 supaya hasilnya bisa diulang."),
      t("Segment cut-offs were set after reading the R, F, and M distributions, then sensitivity-tested. Quintile scoring wasn't used because it's harder to explain to the budget owner.", "Ambang segmen ditetapkan setelah membaca sebaran R, F, dan M, lalu diuji kepekaannya. Skoring kuintil tidak dipakai karena lebih sulit dijelaskan ke pemegang anggaran."),
      t("The segment shift from December 2025 to March 2026 was retested with the same 12-month window for both dates, so Frequency doesn't grow only because the history is longer.", "Perpindahan segmen dari Desember 2025 ke Maret 2026 diuji ulang dengan jendela 12 bulan yang sama untuk kedua tanggal, supaya Frequency tidak bertambah hanya karena riwayatnya lebih panjang."),
    ],
    findings: [
      t("Champions: 400 customers, 28.7% of value. Loyal: 1,100 customers, 30.2%. At Risk: 900 customers, 24.7% or Rp 2.74 billion. Lost: 2,600 customers, 16.4%.", "Champions: 400 pelanggan, 28,7% nilai. Loyal: 1.100 pelanggan, 30,2%. At Risk: 900 pelanggan, 24,7% atau Rp 2,74 miliar. Lost: 2.600 pelanggan, 16,4%."),
      t("The Loyal cut-off is the most sensitive: lowering frequency from 8 to 6 moves 824 customers. The Champions recency cut-off moves no one.", "Ambang Loyal paling peka: menurunkan frekuensi dari 8 ke 6 memindahkan 824 pelanggan. Ambang Recency Champions tidak memindahkan siapa pun."),
      t("The first comparison found that 857 of 2,222 Loyal customers as of December 2025 had become At Risk by March 2026, using 12 and 15 months of Frequency history. With the same 12-month window, the figure is 850. All 857 had no transactions from January to March 2026, so they left Loyal because Recency passed 90 days; the length of the Frequency window decides whether they move to At Risk or Lost. The main segmentation stays at 400, 1,100, 900, and 2,600; the 12-month window is used only to test the shift.", "Perbandingan awal mencatat 857 dari 2.222 pelanggan Loyal per Desember 2025 menjadi At Risk pada Maret 2026, dengan jendela Frequency 12 dan 15 bulan. Setelah jendela 12 bulan disamakan, angkanya 850. Ke-857 orang itu tidak memiliki transaksi sepanjang Januari sampai Maret 2026, jadi mereka keluar dari Loyal karena Recency melewati 90 hari; panjang jendela Frequency menentukan apakah mereka masuk At Risk atau Lost. Segmentasi utama tetap 400, 1.100, 900, dan 2.600; jendela 12 bulan dipakai khusus untuk menguji perpindahan."),
      t("Of the 226 At Risk customers as of December 2025, 183 (81%) transacted again the next quarter, while promotions went to all customers. This is a historical result with promotions, not a return rate without a campaign, and it shows that counting returning customers alone can't prove a win-back effect.", "Dari 226 At Risk per Desember 2025, 183 (81%) kembali bertransaksi di kuartal berikutnya, saat promosi dikirim ke semua pelanggan. Angka ini hasil historis dengan promosi, bukan tingkat kembali tanpa kampanye, dan menunjukkan bahwa jumlah pelanggan yang kembali saja tidak cukup untuk membuktikan efek win-back."),
    ],
    recommendation: t(
      "Concentrate the budget instead of splitting it evenly: 40% on non-discount appreciation for Champions, 40% on a win-back test for At Risk, 15% to keep Loyal, and 5% for measurement. For the win-back test, the 900 At Risk customers are randomly assigned to two groups: 720 receive the same win-back message, while 180 do not receive it and serve as the comparison group. The results are measured 90 days after the first message is sent, using the difference in the share of customers who transact again. These shares are an initial proposal, not a result calculated from the data; the test result decides how they shift next quarter.",
      "Pusatkan anggaran, tidak lagi dibagi rata: 40% untuk apresiasi non-diskon bagi Champions, 40% untuk uji win-back At Risk, 15% untuk menjaga Loyal, dan 5% untuk pengukuran. Untuk uji win-back, 900 pelanggan At Risk dibagi acak: 720 menerima pesan win-back yang sama, 180 tidak menerima pesan win-back sebagai kelompok pembanding. Hasilnya dibaca 90 hari setelah kiriman pertama sebagai selisih persentase yang kembali bertransaksi. Porsi ini usulan awal, bukan hasil hitungan data; hasil uji yang menggeser porsi kuartal berikutnya.",
    ),
    limits: t(
      "There are no campaign results or channel costs, so there's no ROI figure. Champions status rests on a March 2026 surge (without it only 285 qualify), and At Risk formed while January and February 2026 transactions fell sharply. With a planning assumption of a return rate around 81%, a 720:180 split, a two-sided 5% test, and 80% power, the test can only detect a difference of about 8 to 9 percentage points; smaller effects may go undetected.",
      "Tidak ada hasil kampanye dan biaya kanal, jadi tidak ada angka ROI. Status Champions bertumpu pada lonjakan Maret 2026 (tanpanya hanya 285 yang lolos), dan At Risk terbentuk saat transaksi Januari dan Februari 2026 turun tajam. Dengan asumsi perencanaan tingkat kembali sekitar 81%, pembagian 720 dan 180, uji dua sisi 5%, dan daya 80%, rancangan uji baru cukup untuk mendeteksi selisih sekitar 8 sampai 9 poin persentase; efek yang lebih kecil berisiko tidak terdeteksi.",
    ),
    files: [
      { label: t("CASE 8 folder", "Folder CASE 8"), href: "https://drive.google.com/drive/folders/1nfn1i2-QGgt1n8RW9PLb0VgzEM8JM8xP", note: folderNote("decision memo, decision log, evidence appendix, portfolio, SQL queries, and chart data", "memo keputusan, catatan keputusan, lampiran bukti, portofolio, kueri SQL, dan data grafik") },
    ],
    fullCase: "segmentasi-rfm",
  },

  /* ---------------- CASE 10–13 ---------------- */
  {
    slug: "case-10",
    fullCase: "analisis-funnel",
    code: "CASE 10",
    name: t("Funnel Analysis", "Funnel Analysis"),
    industry: t("Super-app", "Super-app"),
    field: field.product,
    tools: ["SQL"],
    category: "data",
    title: t("Phone verification holds back 6,787 of 14,874 sign-ups", "Verifikasi nomor telepon menahan 6.787 dari 14.874 pendaftar"),
    sentence: t("A five-stage onboarding funnel to pick the first fix", "Funnel onboarding lima tahap untuk menentukan perbaikan pertama"),
    tags: [tag.sql, tag.funnel, tag.cohort],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("analisis-funnel", "gambar-1.png"), srcEn: "/cards-en/case-10.png", label: t("Figure 1: users at each funnel stage, and those who don't reach the next", "Gambar 1: pengguna di tiap tahap funnel, dan yang tidak sampai ke tahap berikutnya") },
    summary: t(
      "A super-app knew its total conversion was 19.88%, but not at which stage new users were lost. A five-stage funnel shows the phone verification step loses 45.63% of sign-ups. The difference between platforms at that step is too small to split the fix by.",
      "Sebuah super-app tahu konversi totalnya 19,88%, tapi tidak tahu di tahap mana pengguna baru hilang. Funnel lima tahap menunjukkan langkah verifikasi telepon kehilangan 45,63% pendaftar. Selisih antarplatform di langkah itu terlalu kecil untuk memecah perbaikannya.",
    ),
    data: t(
      "80,000 event rows from 20,000 users, 76,204 clean. Dropped: 3,150 duplicate rows, 500 with no event name, and 146 timestamped after the end of the data.",
      "80.000 baris peristiwa dari 20.000 pengguna, 76.204 bersih. Yang dibuang: 3.150 baris kembar, 500 tanpa nama peristiwa, dan 146 berstempel waktu setelah akhir data.",
    ),
    decisions: [
      t("People are counted, once per stage. Counting rows inflates the first stage by 4.32%.", "Yang dihitung adalah orang, sekali per tahap. Kalau baris yang dihitung, tahap pertama membengkak 4,32%."),
      t("Each step's conversion is measured against the stage directly before it, counting only users recorded at both stages.", "Konversi tiap langkah dihitung terhadap tahap tepat sebelumnya, hanya dari pengguna yang tercatat di kedua tahap."),
      t("The recent-period test uses a cohort of new visitors since 1 October 2025. Cutting by date was rejected because it produced 126.87% conversion.", "Uji periode terbaru memakai kohort pengunjung baru sejak 1 Oktober 2025. Potongan per tanggal ditolak karena menghasilkan konversi 126,87%."),
    ],
    findings: [
      t("Verification loses 6,787 of 14,874 sign-ups, more than the last two steps combined. The other three steps lose 25.67% to 30.98%.", "Verifikasi kehilangan 6.787 dari 14.874 pendaftar, lebih banyak dari dua langkah terakhir digabung. Tiga langkah lain kehilangan 25,67% sampai 30,98%."),
      t("Verification conversion by platform is 53.46% to 55.28%. The 1.82-point gap can't yet be told apart from chance (z 1.59), and platform is recorded per stage.", "Konversi verifikasi per platform 53,46% sampai 55,28%. Selisih 1,82 poin belum bisa dibedakan dari kebetulan (z 1,59), dan platform dicatat per tahap."),
      t("159 stage records skip the previous stage, and some first-visit timestamps look defective, so event logging isn't clean yet.", "159 catatan melompati tahap sebelumnya, dan sebagian stempel kunjungan pertama tampak cacat, jadi pencatatan peristiwanya belum bersih."),
    ],
    recommendation: t(
      "One queue at the verification step for all platforms. Start with an audit from sources outside the event table (server verification logs, code delivery rate, resend and wait times, time zones), then test the change with a comparison group assigned randomly per user at sign-up. Baseline to track: 54.37% verification conversion.",
      "Satu antrean di langkah verifikasi untuk semua platform. Mulai dengan audit dari sumber di luar tabel peristiwa (log verifikasi di server, tingkat terkirim kode, waktu tunggu dan kirim ulang, zona waktu), lalu uji perubahannya dengan kelompok pembanding yang dibagi acak per pengguna saat mendaftar. Nilai awal yang dipantau: konversi verifikasi 54,37%.",
    ),
    limits: t(
      "There are no records of verification codes being sent and no experiment data, so the cause and size of any improvement can't be estimated yet. New visitors per month fell 37% from October 2025.",
      "Tidak ada catatan pengiriman kode verifikasi dan tidak ada data percobaan, jadi penyebab dan besar kenaikannya belum bisa diperkirakan. Pengunjung baru per bulan turun 37% sejak Oktober 2025.",
    ),
    files: [
      { label: t("CASE 10 folder", "Folder CASE 10"), href: "https://drive.google.com/drive/folders/1G4zWKbhuikCkt27hnz621Ik5kkPo6I1O", note: folderNote("decision memo, evidence appendix, and SQL queries", "memo keputusan, lampiran bukti, dan kueri SQL") },
    ],
  },
  {
    slug: "case-11",
    fullCase: "deteksi-kecurangan",
    code: "CASE 11",
    name: t("Fraud Detection", "Fraud Detection"),
    industry: t("Digital wallet", "Dompet digital"),
    field: field.risk,
    tools: ["SQL"],
    category: "data",
    title: t("Behind 1,395 suspicious transactions there are only 56 people", "Di balik 1.395 transaksi mencurigakan hanya ada 56 orang"),
    sentence: t("A review priority queue for a digital wallet's risk team", "Antrean prioritas tinjauan untuk tim risiko dompet digital"),
    tags: [tag.sql, tag.rules],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("deteksi-kecurangan", "gambar-3.png"), srcEn: "/cards-en/case-11.png", label: t("Figure 3: users touched at three threshold positions", "Gambar 3: pengguna yang tersentuh pada tiga posisi ambang") },
    summary: t(
      "A digital wallet's risk team can only review 200 cases a day. Four behavioral signals produce a queue of 1,395 transactions belonging to 56 users over 15 months. If full volume comes from 230 times more users with the same pattern, that averages about 705 transactions or 108 user-day cases a day, which only stays under capacity if reviewed by user. Lowering the threshold would touch 2,581 people without adding a single check.",
      "Tim risiko dompet digital hanya sanggup meninjau 200 kasus sehari. Empat isyarat perilaku menghasilkan antrean 1.395 transaksi milik 56 pengguna selama 15 bulan. Kalau volume penuh berasal dari pengguna yang bertambah 230 kali dengan pola yang sama, rata-ratanya sekitar 705 transaksi atau 108 kasus pengguna-hari sehari, yang hanya di bawah kapasitas kalau ditinjau per pengguna. Menurunkan ambang akan menyentuh 2.581 orang tanpa menambah satu pemeriksaan pun.",
    ),
    data: t(
      "101,039 transaction rows from 8,000 users, 98,897 clean. Dropped: 1,200 copies, 148 timestamped after the end of the period, and 794 refunds kept separately.",
      "101.039 baris transaksi dari 8.000 pengguna, 98.897 bersih. Yang dibuang: 1.200 salinan, 148 berstempel setelah akhir periode, dan 794 pengembalian dana yang dipisahkan.",
    ),
    decisions: [
      t("The output is a review priority level (Low, Medium, High), organized by user. A fraud label isn't used because the data contains no review outcomes.", "Keluarannya tingkat prioritas tinjauan (Rendah, Sedang, Tinggi), disusun per pengguna. Label curang tidak dipakai karena data tidak memuat hasil pemeriksaan."),
      t("The score is rule-based. A machine learning model was rejected because there isn't a single labeled example.", "Skornya berbasis aturan. Model machine learning ditolak karena tidak ada satu pun contoh berlabel."),
      t("Thresholds and weights are marked as not yet calibrated everywhere the numbers appear.", "Ambang dan bobot ditandai belum dikalibrasi di setiap tempat angkanya muncul."),
    ],
    findings: [
      t("At most 3 people enter the queue in a day, with a peak of 14 transactions. Capacity is 200.", "Dalam sehari paling banyak 3 orang masuk antrean, dengan puncak 14 transaksi. Kapasitasnya 200."),
      t("A lowered threshold raises the queue to 4,872 transactions and 2,581 people.", "Ambang yang diturunkan menaikkan antrean menjadi 4.872 transaksi dan 2.581 orang."),
      t("Different weights only change the order inside Medium. The level is decided by how many signals fire.", "Bobot yang berbeda hanya mengubah urutan di dalam Sedang. Tingkat ditentukan oleh berapa isyarat yang menyala."),
      t("1,474 of 1,616 amount signals occurred from November 2025 to March 2026, all on transactions above Rp 2 million.", "1.474 dari 1.616 isyarat jumlah terjadi November 2025 sampai Maret 2026, semuanya pada transaksi di atas Rp 2 juta."),
    ],
    recommendation: t(
      "Review by user, one case per person per day, moving to one active case across days once case status is recorded. Record every review outcome as a label from day one, plus 20 random transactions a day from outside the queue. Don't change thresholds before labels are collected, and don't use this list to freeze accounts automatically.",
      "Tinjau per pengguna, satu kasus per orang per hari, lalu pindah ke satu kasus aktif lintas hari begitu status kasus dicatat. Catat hasil tiap tinjauan sebagai label sejak hari pertama, ditambah 20 transaksi acak sehari dari luar antrean. Jangan ubah ambang sebelum label terkumpul, dan jangan pakai daftar ini untuk menahan akun otomatis.",
    ),
    limits: t(
      "The queue's accuracy can't be calculated yet because there are no human review outcomes. Full-volume figures are scaled up from a dataset about 1/230 of daily volume. Three query fixes from the December 2026 review were written but not run because the raw data is no longer available.",
      "Ketepatan antrean belum bisa dihitung karena belum ada hasil tinjauan manusia. Angka volume penuh adalah hasil perkalian dari dataset yang kira-kira 1/230 volume harian. Tiga perbaikan kueri dari review Desember 2026 sudah ditulis tetapi belum dijalankan karena data mentah tidak lagi tersedia.",
    ),
    files: [
      { label: t("CASE 11 folder", "Folder CASE 11"), href: "https://drive.google.com/drive/folders/1dNayzpUA-FOX7Diu8NGoEzT-vdKCQ91R", note: folderNote("decision memo, decision log, and SQL queries", "memo keputusan, catatan keputusan, dan kueri SQL") },
    ],
  },
  {
    slug: "case-12",
    fullCase: "rantai-pasok",
    code: "CASE 12",
    name: t("Supply Chain Analysis", "Supply Chain Analysis"),
    industry: t("Logistics", "Logistik"),
    field: field.supplyChain,
    tools: ["SQL"],
    category: "data",
    title: t("Late-delivery penalties follow volume: three Jakarta routes account for 34.99% of shipments and 34.77% of penalties", "Denda keterlambatan mengikuti volume: tiga jalur Jakarta memegang 34,99% kiriman dan 34,77% denda"),
    sentence: t("SQL analysis of 22,614 shipments to prioritize limited improvement capacity", "Analisis SQL atas 22.614 kiriman untuk memprioritaskan kapasitas perbaikan yang terbatas"),
    tags: [tag.sql, tag.stats, tag.supplyChain],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("rantai-pasok", "gambar-1.png"), srcEn: "/cards-en/case-12.png", label: t("Figure 1: the period's penalties by route", "Gambar 1: denda periode per jalur") },
    summary: t(
      "An intercity delivery company pays an Rp 50,000 penalty for every parcel that arrives after its promised date. Three Jakarta routes account for 34.99% of shipments and 34.77% of penalties, while keeping on-time rates close to the company average. Their penalty totals are driven by shipment volume, not by unusually poor on-time performance. So the improvement priority is taken from volume.",
      "Perusahaan pengiriman antarkota membayar denda Rp 50.000 untuk tiap paket yang tiba melewati janjinya. Tiga jalur dari Jakarta memegang 34,99% kiriman dan 34,77% denda, dengan ketepatan di sekitar rata-rata perusahaan. Total denda mereka didorong volume kiriman, dan data tidak menunjukkan ketepatan ketiganya lebih buruk dari jalur lain. Prioritas perbaikan karena itu diambil dari volume.",
    ),
    data: t(
      "25,800 shipment rows over 15 months, 24,740 valid shipments. 2,126 shipments had no arrival date yet and were kept separate, so 22,614 shipments were measured.",
      "25.800 baris pengiriman selama 15 bulan, 24.740 kiriman sah. Sebanyak 2.126 kiriman belum punya tanggal tiba dan dipisahkan, jadi yang diukur 22.614 kiriman.",
    ),
    decisions: [
      t("Late means arriving after that shipment's own promised date. A single travel-time limit for all routes was rejected because route distances differ.", "Terlambat berarti tiba setelah tanggal janji kiriman itu sendiri. Satu batas lama perjalanan untuk semua jalur ditolak karena jarak antarjalur berbeda."),
      t("Shipments not yet delivered were kept separate, not counted as late.", "Kiriman yang belum tiba dipisahkan, tidak dihitung terlambat."),
      t("Couriers are only rated with at least 30 shipments. Because the bottom ten were picked from 500 couriers, each courier's 95% confidence interval is read as the width of uncertainty, not as evidence of poor performance.", "Kurir baru dinilai kalau punya minimal 30 kiriman. Karena sepuluh terbawah dipilih dari 500 kurir, selang kepercayaan 95% tiap kurir dibaca sebagai lebar ketidakpastian, tidak sebagai bukti kinerja buruk."),
    ],
    findings: [
      t("1,809 late shipments, 92.00% on time, Rp 90.45 million in total penalties.", "1.809 kiriman terlambat, ketepatan 92,00%, total denda Rp 90,45 juta."),
      t("All fifteen routes sit between 90.32% and 92.86%. A chi-square test found no evidence of a difference between routes (p = 0.62), so the on-time ranking can't decide which route to work on first. Pickup days also showed no evidence of a difference (p = 0.87), with an observed gap of 0.97 percentage points. A two-proportion test between two days of about 3,200 shipments each, at an 8.00% late rate, 5% two-sided significance and 80% power, could detect a gap of about 1.9 points.", "Kelima belas jalur berada di 90,32% sampai 92,86%. Uji chi-kuadrat tidak menemukan bukti perbedaan antarjalur (p = 0,62), jadi peringkat ketepatan tidak bisa dipakai menentukan jalur mana yang dikerjakan dulu. Hari pengambilan juga tidak menunjukkan bukti perbedaan (p = 0,87), dengan selisih tercatat 0,97 poin. Uji dua proporsi antara dua hari dengan sekitar 3.200 kiriman masing-masing, laju keterlambatan 8,00%, taraf 5% dua sisi, dan daya uji 80% bisa menangkap selisih sekitar 1,9 poin."),
      t("The bottom ten couriers recorded 78.57% to 82.93%. In 20,000 simulations of 500 couriers sharing the same late rate, all ten observed on-time rates fall within, or at the edge of, the central 95% simulation range for their respective ranks, so the ranking alone does not show that they perform worse. The sharp jump from 82.93% for the 10th courier to 91.30% for the 11th does not fit the simulation: none of the 20,000 simulations put the 11th courier above 86%, and every one left more than 140 couriers between those two figures, where the data has none. The unusually large gap warrants a review of recording practices and operational differences across couriers.", "Sepuluh kurir terbawah tercatat 78,57% sampai 82,93%. Dalam 20.000 simulasi 500 kurir dengan laju keterlambatan yang sama, tiap angka tercatat berada di dalam, atau tepat di batas, rentang 95% tengah simulasi untuk peringkatnya, jadi peringkat saja belum menunjukkan mereka berkinerja lebih buruk. Lompatan dari 82,93% di kurir ke-10 ke 91,30% di kurir ke-11 tidak cocok dengan simulasi: tidak satu pun dari 20.000 simulasi menaruh kurir ke-11 di atas 86%, dan setiap simulasi menyisakan lebih dari 140 kurir di antara kedua angka itu, sedangkan datanya tidak punya satu pun. Celah ini perlu diperiksa, baik cara keterlambatan dicatat per kurir maupun perbedaan operasional antarkurir."),
      t("2,113 shipments without an arrival date are already past their promise by 222 days on average. If they all arrived late, on-time delivery would be 84.14%.", "2.113 kiriman tanpa tanggal tiba sudah lewat janji rata-rata 222 hari. Kalau semuanya ternyata tiba terlambat, ketepatan menjadi 84,14%."),
    ],
    recommendation: t(
      "Before allocating improvement resources, retrieve the latest operational records to establish how the 2,113 overdue shipments are distributed across routes and verify their physical status. The analysis dataset can't answer this. If they don't pile up on one route, direct improvement at the three Jakarta routes in three steps: audit the causes, run a pilot, then measure on-time rate and cost. As a scenario, if all three reach 97%, penalties could decrease by Rp 19.55 million, before the cost of the improvement. The bottom ten couriers go on a check list, with no individual judgment. Start recording the reason for every delay.",
      "Sebelum sumber daya perbaikan dialokasikan, ambil catatan operasional terbaru untuk melihat sebaran 2.113 kiriman yang sudah lewat janji per jalur dan memastikan status fisiknya. Dataset analisis ini tidak bisa menjawabnya. Kalau kelompok itu tidak menumpuk di satu jalur, arahkan perbaikan ke tiga jalur Jakarta dalam tiga tahap: audit penyebab, pilot, lalu ukur ketepatan dan biayanya. Sebagai skenario, kalau ketiganya mencapai 97%, denda bisa turun Rp 19,55 juta, sebelum biaya perbaikan. Sepuluh kurir terbawah masuk daftar periksa, tanpa penilaian perorangan. Mulai catat alasan setiap keterlambatan.",
    ),
    limits: t(
      "There's no delay-cause column, so this analysis shows where delays pile up, not why. No route has ever recorded 97% (the highest is 92.86%). The spread of undelivered shipments by route hasn't been calculated; Makassar to Pontianak would only overtake Jakarta to Bandung if it held about 448 of the 2,113, five times its share of volume.",
      "Tidak ada kolom penyebab keterlambatan, jadi analisis ini menunjukkan di mana keterlambatan terkumpul, belum kenapa. Target 97% belum pernah tercatat di jalur mana pun (tertinggi 92,86%). Sebaran kiriman belum tiba per jalur belum dihitung; Makassar ke Pontianak baru menyalip Jakarta ke Bandung kalau menampung sekitar 448 dari 2.113, lima kali porsi volumenya.",
    ),
    files: [
      { label: t("CASE 12 folder", "Folder CASE 12"), href: "https://drive.google.com/drive/folders/1z1ksCqZQyWMhGfFgOlkHnpAUVc1-hwCC", note: folderNote("decision memo, data reconciliation, query results, portfolio, and SQL queries", "memo keputusan, rekonsiliasi data, hasil kueri, portofolio, dan kueri SQL") },
    ],
  },
  {
    slug: "case-13",
    fullCase: "aktivitas-pengguna",
    code: "CASE 13",
    name: t("User Activity Analysis", "User Activity Analysis"),
    industry: t("Video streaming", "Streaming video"),
    field: field.product,
    tools: ["SQL"],
    category: "data",
    title: t("First-week users of social features return more often a month later, and experiment size decides which test runs first", "Pemakai fitur sosial di pekan pertama lebih sering kembali sebulan kemudian, dan ukuran percobaan menentukan uji mana yang berjalan lebih dulu"),
    sentence: t("Deciding which feature to fund first from an Rp 500 million budget", "Menentukan fitur yang dibiayai lebih dulu dari anggaran Rp 500 juta"),
    tags: [tag.sql, tag.stats, tag.experiment],
    info: [t("SQL", "SQL"), ...windataMeta],
    figure: { src: img("aktivitas-pengguna", "gambar-3.png"), srcEn: "/cards-en/case-13.png", label: t("Figure 3: 30-day return rate with and without social features in the first week", "Gambar 3: tingkat kembali 30 hari dengan dan tanpa fitur sosial di pekan pertama") },
    summary: t(
      "The head of product at a video subscription service had to pick which feature to fund from an Rp 500 million budget. Stickiness had sat around 24% for months, far from the 35% target. First-week social-feature users return more often, but an experiment to test that needs about 1,600 people, and the data can't confirm how many new sign-ups arrive each month.",
      "Kepala produk layanan video berlangganan harus memilih fitur yang dibiayai dari anggaran Rp 500 juta. Stickiness berbulan-bulan di sekitar 24%, jauh dari target 35%. Pemakai fitur sosial di pekan pertama lebih sering kembali, tetapi percobaan untuk mengujinya butuh sekitar 1.600 orang, dan data tidak bisa memastikan berapa pendaftar baru yang datang tiap bulan.",
    ),
    data: t(
      "60,000 activity rows, 57,051 clean, from 2,153 active users, July 2025 to March 2026. The data has no revenue, subscription status, or experiment results.",
      "60.000 baris aktivitas, 57.051 bersih, dari 2.153 pengguna aktif, Juli 2025 sampai Maret 2026. Data tidak memuat pendapatan, status langganan, atau hasil percobaan.",
    ),
    decisions: [
      t("Every user count uses COUNT(DISTINCT). COUNT(*) gives a daily average of 208.2 instead of 204.4, and the error wouldn't be visible.", "Semua cacah pengguna memakai COUNT(DISTINCT). COUNT(*) memberi rata-rata harian 208,2 alih-alih 204,4, dan kesalahannya tidak akan terlihat."),
      t("A full retention curve wasn't used because nine months is only enough for the earliest cohort.", "Kurva retensi penuh tidak dipakai karena sembilan bulan hanya cukup untuk kohort paling awal."),
    ],
    findings: [
      t("First-week social-feature users came back 67.22% of the time, versus 58.76%. After grouping by first-week active days, the gap is still 6.84 points (95% interval 2.72 to 10.96). This sensitivity check isn't clean yet: active days are measured in the same window as feature use.", "Pengguna yang memakai fitur sosial di pekan pertama kembali 67,22%, dibanding 58,76%. Setelah dikelompokkan menurut jumlah hari aktif pekan pertama, selisihnya masih 6,84 poin (selang 95% 2,72 sampai 10,96). Ini uji kepekaan yang belum bersih: hari aktif diukur di jendela yang sama dengan pemakaian fitur."),
      t("If the smallest gap worth detecting is 6.84 points, the experiment needs about 798 people per group, or 532 new sign-ups a month for one quarter. Users first seen in the data fell from 340 to 25 a month, but without a sign-up date that pattern can also come from existing users becoming active.", "Kalau selisih terkecil yang dikejar 6,84 poin, percobaan butuh sekitar 798 orang per kelompok, atau 532 pendaftar baru sebulan selama satu kuartal. Pengguna yang pertama terlihat di data turun dari 340 ke 25 sebulan, tetapi tanpa tanggal daftar pola itu juga muncul dari pengguna lama yang baru aktif."),
      t("Stickiness is 24.17% to 27.08%. Reaching 35% needs 90 extra daily active users every day. February 2026 rose to 227 daily users, while that month's mix of days predicted only 204.4.", "Stickiness 24,17% sampai 27,08%. Untuk mencapai 35%, butuh 90 pengguna aktif harian tambahan setiap hari. Februari 2026 naik ke 227 pengguna harian, padahal campuran hari bulan itu hanya memperkirakan 204,4."),
    ],
    recommendation: t(
      "Open the Rp 500 million in stages as a ceiling. First ask the product team what ran in February, the data team how many new sign-ups arrive per month, and the engineering team for a cost estimate. Then test viewing recommendations on existing users (at most Rp 150 million, main measure active days per user), test a share prompt on new sign-ups once they reach 532 a month or more (at most Rp 150 million, read on everyone prompted), and keep Rp 200 million in reserve only for an experiment that meets success measures written down beforehand.",
      "Rp 500 juta dibuka per tahap sebagai plafon. Tanyakan dulu ke tim produk apa yang berjalan pada Februari, ke tim data berapa pendaftar baru per bulan, dan ke tim teknik berapa taksiran biayanya. Lalu uji rekomendasi tayangan pada pengguna lama (paling banyak Rp 150 juta, ukuran utama hari aktif per pengguna), uji ajakan berbagi pada pendaftar baru saat jumlahnya 532 sebulan atau lebih (paling banyak Rp 150 juta, dibaca pada semua yang diajak), dan Rp 200 juta cadangan hanya untuk percobaan yang lolos ukuran keberhasilan yang ditulis lebih dulu.",
    ),
    limits: t(
      "The social-feature gap is an association among users first seen in the data, who aren't necessarily new sign-ups, and not yet cause and effect. Revenue uplift can't be calculated because there are no rupiah figures in the data.",
      "Selisih fitur sosial adalah hubungan pada pengguna yang pertama terlihat di data, belum tentu pendaftar baru, dan belum sebab akibat. Kenaikan pendapatan tidak bisa dihitung karena tidak ada angka rupiah di data.",
    ),
    files: [
      { label: t("CASE 13 folder", "Folder CASE 13"), href: "https://drive.google.com/drive/folders/1SLtnN9fwUOx-oeWT-u6vaY2YYvxaiatJ", note: folderNote("full portfolio, decision memo, query results, and SQL queries", "portofolio lengkap, memo keputusan, hasil kueri, dan kueri SQL") },
    ],
  },

  /* ---------------- CASE 15–20 (visualization) and 23 ---------------- */
  {
    slug: "case-15",
    code: "CASE 15",
    name: t("Customer Survey Dashboard", "Dashboard Suara Pelanggan"),
    industry: t("Telecommunications", "Telekomunikasi"),
    field: field.customer,
    tools: ["Power BI"],
    category: "data",
    title: t("Satisfaction scores rose while the intent to leave rose too", "Skor kepuasan naik, niat berhenti ikut naik"),
    sentence: t("Rebuilding a board-meeting screen from 4,723 survey responses before a Rp 4.8 billion technician decision", "Menyusun ulang layar rapat dari 4.723 respons survei sebelum keputusan teknisi Rp 4,8 miliar"),
    tags: [tag.powerbi, tag.viz, tag.dashboard],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("suara-pelanggan", "gambar-6.png"), label: t("Figure 6: page 01 of the Power BI dashboard", "Gambar 6: halaman 01 dashboard Power BI") },
    summary: t(
      "A home internet provider was about to spend Rp 4.8 billion a year on 40 field technicians, assuming customers leave because of the network. The meeting screen only showed the overall score going up. I rebuilt that screen from the same survey data until it showed which dimension sets apart the customers who intend to leave.",
      "Sebuah penyedia internet rumahan hendak membelanjakan Rp 4,8 miliar per tahun untuk 40 teknisi lapangan, dengan anggapan pelanggan pergi karena jaringan. Layar rapat hanya menampilkan skor keseluruhan yang naik. Saya menyusun ulang layar itu dari data survei yang sama sampai terlihat dimensi mana yang membedakan pelanggan yang berniat berhenti.",
    ),
    data: t(
      "4,723 survey responses from six cities, January to December 2025: five rated dimensions, an overall score, intent to continue, and complaint categories from 1,564 respondents. June was only surveyed for one week.",
      "4.723 respons survei dari enam kota, Januari sampai Desember 2025: lima dimensi penilaian, skor keseluruhan, niat melanjutkan, dan kategori keluhan dari 1.564 responden. Juni hanya disurvei satu minggu.",
    ),
    decisions: [
      t("The overall score was split into three lines, with customer service the thickest and darkest. A single overall line was rejected because its rise hides the dimension falling beneath it.", "Skor keseluruhan dipecah menjadi tiga garis, dengan layanan pelanggan paling tebal dan paling gelap. Satu garis keseluruhan ditolak karena kenaikannya menutupi dimensi yang turun di bawahnya."),
      t("Scores from those who stay and those who intend to leave sit side by side as paired bars, because a yearly average compares no one.", "Skor yang bertahan dan yang berniat berhenti dijajarkan sebagai batang berpasangan, karena rata-rata setahun tidak membandingkan siapa pun."),
      t("Speed is shown as the spread of ratings per city, because its average falls on the rating respondents chose least often.", "Kecepatan ditampilkan sebagai sebaran nilai per kota, karena rata-ratanya jatuh di nilai yang paling jarang dipilih responden."),
    ],
    findings: [
      t("The overall score rose from 3.40 to 3.65 with the July price promotion, while customer service fell every month, from 3.66 to 2.77.", "Skor keseluruhan naik dari 3,40 ke 3,65 bersama promo harga Juli, sementara layanan pelanggan turun setiap bulan, dari 3,66 ke 2,77."),
      t("Customer service differs by +0.37 between those who stay and those who intend to leave; speed and stability only +0.06.", "Layanan pelanggan berselisih +0,37 antara yang bertahan dan yang berniat berhenti; kecepatan dan stabilitas hanya +0,06."),
      t("1,271 of 1,272 low speed ratings come from Bandung, Medan, and Balikpapan. The network problem is real, but it isn't what sets leavers apart.", "1.271 dari 1.272 nilai kecepatan rendah datang dari Bandung, Medan, dan Balikpapan. Masalah jaringan nyata, tetapi bukan pembeda yang berniat pergi."),
    ],
    recommendation: t(
      "Postpone the 40 technicians until the next meeting to reassess the allocation, and decide again alongside a customer service plan. Start this quarter's customer service work in Jakarta, home to 374 of the 862 respondents who intend to leave, and keep network work in the three legacy cities as a separate, costed proposal.",
      "Tunda 40 teknisi sampai rapat berikutnya untuk menilai ulang alokasinya, lalu putuskan ulang berdampingan dengan rencana layanan pelanggan. Mulai perbaikan layanan pelanggan kuartal ini dari Jakarta, tempat 374 dari 862 responden yang berniat berhenti berada, dan jadikan perbaikan jaringan di tiga kota lama usulan terpisah dengan hitungan biayanya sendiri.",
    ),
    limits: t(
      "The survey measures intent to leave (18.3%), not actual churn (2.6% a month), and the two aren't multiplied into rupiah. The relationships shown are associations, not causes.",
      "Survei mengukur niat berhenti (18,3%), bukan churn aktual (2,6% per bulan), dan keduanya tidak dikalikan menjadi rupiah. Hubungan yang ditunjukkan bersifat asosiasi, bukan sebab.",
    ),
    files: [
      { label: t("CASE 15 folder", "Folder CASE 15"), href: "https://drive.google.com/drive/folders/1x2iE7gseqa-SZi07KUkPvKSEuRGiA7pC", note: folderNote("Power BI dashboard, form rationale, decision memo, and test notes", "dashboard Power BI, alasan bentuk, memo keputusan, dan catatan uji") },
    ],
    fullCase: "suara-pelanggan",
  },
  {
    slug: "case-16",
    code: "CASE 16",
    name: t("Same-Day Delivery Decline Diagnosis", "Diagnosis Penurunan Pengiriman Same-Day"),
    industry: t("Logistics", "Logistik"),
    field: field.supplyChain,
    tools: ["Power BI"],
    category: "data",
    title: t("78.2% of the extra time appears in the dispatch queue, so the 12-van proposal targets a stage that barely changed", "78,2% tambahan waktu muncul di antrean dispatch, jadi usulan 12 van menyasar tahap yang hampir tidak berubah"),
    sentence: t("Diagnosing an on-time drop before a Rp 2.1 billion van lease", "Mendiagnosis turunnya ketepatan waktu sebelum sewa van Rp 2,1 miliar"),
    tags: [tag.powerbi, tag.viz, tag.supplyChain],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("pengiriman-same-day", "gambar-4.png"), label: t("Figure 4: extra minutes per order by process stage", "Gambar 4: tambahan menit per order menurut tahap proses") },
    summary: t(
      "A same-day delivery operator was about to lease 12 vans worth Rp 2.1 billion a year after on-time across all orders fell from 94.2% to 82.6% (same-day alone: 91.9% to 75.9%). The extra time turns out to appear before the vehicles leave: the dispatch queue accounts for 78.2%, last mile for 3.8%.",
      "Sebuah operator pengiriman same-day hendak menyewa 12 van senilai Rp 2,1 miliar per tahun setelah on-time semua order turun dari 94,2% ke 82,6% (same-day saja: 91,9% ke 75,9%). Tambahan waktunya ternyata muncul sebelum kendaraan berangkat: antrean dispatch menyumbang 78,2%, last mile 3,8%.",
    ),
    data: t(
      "72,000 orders from 1 May to 29 June 2026 across eight hubs, with the duration of each process stage, plus hub-day and hub-day-hour summaries. The same-day cut-off moved from 14:00 to 16:00 on 17 June.",
      "72.000 order dari 1 Mei sampai 29 Juni 2026 di delapan hub, dengan durasi tiap tahap proses, ditambah ringkasan hub-hari dan hub-hari-jam. Cut-off same-day digeser dari 14:00 ke 16:00 pada 17 Juni.",
    ),
    decisions: [
      t("The decline is shown as a daily control chart, because two before-and-after bars can't tell a lasting shift from a few bad days.", "Penurunan ditampilkan sebagai grafik kendali harian, karena dua batang sebelum dan sesudah tidak bisa membedakan pergeseran yang bertahan dari beberapa hari buruk."),
      t("Hubs are shown with late count and late rate in two panels, because a count ranking always puts the biggest hub on top.", "Hub ditampilkan dengan jumlah terlambat dan late rate di dua panel, karena peringkat jumlah saja selalu menaruh hub terbesar di puncak."),
      t("Every rate is a total divided by a total. Averaging per hub-day overstated on-time by 1.88 points.", "Setiap rate dihitung sebagai jumlah dibagi jumlah. Rata-rata per hub-hari melebihkan on-time 1,88 poin."),
    ],
    findings: [
      t("All thirteen days after the change sit below the baseline's lower limit of 92.2%.", "Ketiga belas hari sesudah perubahan berada di bawah batas bawah baseline 92,2%."),
      t("Jakarta and Bandung carry 64.1% of the extra lateness. Of all their orders placed 15:00 to 17:59, 49.5% and 59.9% were late.", "Jakarta dan Bandung membawa 64,1% tambahan keterlambatan. Dari semua order mereka pukul 15:00 sampai 17:59, 49,5% dan 59,9% terlambat."),
      t("Same-day orders in that window wait 54.1 minutes at dispatch, up from 31.0. Average van utilization is 65.1%, and no hub is above 69.9%.", "Order same-day di jam itu menunggu 54,1 menit di dispatch, naik dari 31,0 menit. Utilisasi van rata-rata 65,1%, dan tidak ada hub di atas 69,9%."),
    ],
    recommendation: t(
      "Hold the 12-van contract for two weeks. Test extra dispatch staff from 15:00 to 18:00 in Jakarta and Bandung with the number of vans held fixed. Extra staff goes in on 7 of 14 days picked by a draw. It helps if same-day on-time for 15:00 to 17:59 orders is at least 9 points above the other 7 days, and counts as recovered at 87% (26.3% now, 93.0% before). Two weeks at two hubs give early evidence only.",
      "Tunda kontrak 12 van selama dua minggu. Uji tambahan staf dispatch pukul 15:00 sampai 18:00 di Jakarta dan Bandung dengan jumlah van ditahan tetap. Tambahan staf diberikan pada 7 dari 14 hari yang dipilih lewat undian. Ia membantu kalau on-time order same-day pukul 15:00 sampai 17:59 minimal 9 poin di atas 7 hari lainnya, dan disebut pulih kalau mencapai 87% (26,3% sekarang, 93,0% sebelumnya). Dua minggu di dua hub hanya memberi bukti awal.",
    ),
    limits: t(
      "This analysis is observational, so the cut-off change coincides with the decline but isn't proven as the cause. Utilization is a daily average and could hide hourly peaks. Rp 2.1 billion is a contract on hold, not a saving.",
      "Analisis ini observasional, jadi perubahan cut-off bertepatan dengan penurunan tetapi belum terbukti sebagai sebab. Utilisasi adalah rata-rata harian dan bisa menyembunyikan puncak per jam. Rp 2,1 miliar adalah nilai kontrak yang ditunda, belum penghematan.",
    ),
    files: [
      { label: t("CASE 16 folder", "Folder CASE 16"), href: "https://drive.google.com/drive/folders/1QJ--OCQC5WO2xKShJ7HGPMlFzLFvxAov", note: folderNote("Power BI dashboard, design decisions, validation notes, and decision memo", "dashboard Power BI, catatan keputusan desain, catatan validasi, dan memo keputusan") },
    ],
    fullCase: "pengiriman-same-day",
  },
  {
    slug: "case-17",
    code: "CASE 17",
    name: t("Choosing Outlets to Close", "Pemilihan Gerai yang Ditutup"),
    industry: t("Food & beverage", "Makanan & minuman"),
    field: field.sales,
    tools: ["Power BI"],
    category: "data",
    title: t("The cheapest closure list would close fifteen outlets that are still growing", "Daftar penutupan termurah ternyata menutup lima belas gerai yang sedang tumbuh"),
    sentence: t("Choosing 20 of 180 coffee outlets to close from 24 months of revenue", "Memilih 20 dari 180 gerai kopi yang ditutup dari pendapatan 24 bulan"),
    tags: [tag.powerbi, tag.viz, tag.dashboard],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("gerai-ditutup", "gambar-1.png"), label: t("Figure 1: who each ranking method picks, by trajectory group", "Gambar 1: siapa yang dipilih tiap cara mengurutkan, menurut kelompok lintasan") },
    summary: t(
      "A coffee chain had to close 20 of 180 outlets at a fixed cost of Rp 17 billion. The proposed list held the 20 outlets with the lowest latest-month revenue. Splitting that list by each outlet's 24-month trajectory showed 15 of the 20 were newly opened outlets still growing.",
      "Sebuah jaringan kedai kopi harus menutup 20 dari 180 gerai dengan biaya tetap Rp 17 miliar. Daftar usulan berisi 20 gerai dengan pendapatan bulan terakhir terendah. Setelah isinya dipecah menurut lintasan 24 bulan tiap gerai, 15 dari 20 namanya ternyata gerai baru yang masih tumbuh.",
    ),
    data: t(
      "Monthly revenue for 180 outlets, January 2024 to December 2025, 3,975 filled rows. 19 outlets opened mid-period. Revenue only: no costs, profit, or events.",
      "Pendapatan bulanan 180 gerai, Januari 2024 sampai Desember 2025, 3.975 baris terisi. 19 gerai dibuka di tengah periode. Hanya pendapatan: tanpa biaya, laba, atau peristiwa.",
    ),
    decisions: [
      t("Level and direction are drawn on two axes. A combined score was rejected because six pairs of outlets have identical figures in both columns and only their trajectory tells them apart.", "Tingkat dan arah digambar di dua sumbu. Skor gabungan ditolak karena enam pasang gerai punya angka sama persis di kedua kolom dan hanya lintasannya yang memisahkan mereka."),
      t("All three rankings are shown side by side, so the reader sees that equally valid rankings give different lists.", "Ketiga peringkat ditampilkan berdampingan, supaya pembaca melihat bahwa peringkat yang sama sahnya memberi daftar berbeda."),
      t("Both outlet groups are drawn on one index axis, because automatic axes made flat outlets look as steep as ones that fell 38%.", "Kedua kelompok gerai digambar pada satu sumbu indeks, karena sumbu otomatis membuat gerai datar tampak securam gerai yang jatuh 38%."),
    ],
    findings: [
      t("Three valid rankings give three lists with no outlet on all three; annual revenue given up ranges from Rp 4.22 billion to Rp 19.02 billion.", "Tiga peringkat yang sama sahnya memberi tiga daftar tanpa gerai yang ada di ketiganya; pendapatan setahun yang dilepas berkisar Rp 4,22 miliar sampai Rp 19,02 miliar."),
      t("15 of the 20 cheapest outlets opened between May and September 2025, and their revenue has risen 38% to 120% in 4 to 8 months of operation.", "15 dari 20 gerai termurah dibuka Mei sampai September 2025, dan pendapatannya sudah naik 38% sampai 120% dalam 4 sampai 8 bulan beroperasi."),
      t("23 outlets fell together from March to April 2025 while the 122 established outlets outside that group and the 16 declining ones rose 5.5% in total.", "23 gerai turun bersama dari Maret ke April 2025, sementara total pendapatan 122 gerai lama di luar kelompok itu dan di luar 16 gerai yang menurun naik 5,5%."),
    ],
    recommendation: t(
      "Close the 16 gradually declining outlets once Finance has checked their costs. Investigate the 23 April outlets for two weeks before filling the remaining four seats: the deepest April falls if no fixable cause is found, the four smallest established outlets if there is one. Review the 19 new outlets after 12 months of full operation.",
      "Tutup 16 gerai yang menurun bertahap sesudah Keuangan memeriksa biayanya. Telusuri 23 gerai April selama dua minggu sebelum mengisi empat kursi sisanya: untuk gerai April yang turun paling dalam kalau sebabnya tidak bisa diperbaiki, untuk empat gerai lama terkecil kalau bisa. Tinjau ulang 19 gerai baru sesudah 12 bulan beroperasi penuh.",
    ),
    limits: t(
      "The data only holds revenue, so nothing is said about which outlets lose money, and the cause of the April 2025 drop isn't in the data. The Rp 17 billion cost isn't claimed as a saving.",
      "Data hanya memuat pendapatan, jadi tidak ada pernyataan tentang gerai mana yang merugi, dan sebab penurunan April 2025 tidak ada di data. Biaya Rp 17 miliar tidak diklaim sebagai penghematan.",
    ),
    files: [
      { label: t("CASE 17 folder", "Folder CASE 17"), href: "https://drive.google.com/drive/folders/1zeqrcmc0G5HRuh0ePB65YKEn2-bdkypm", note: folderNote("Power BI dashboard, design decisions, validation notes, and closure memo", "dashboard Power BI, catatan keputusan desain, catatan validasi, dan memo penutupan") },
    ],
    fullCase: "gerai-ditutup",
  },
  {
    slug: "case-18",
    code: "CASE 18",
    name: t("Category Margin Analysis", "Analisis Margin Kategori"),
    industry: t("E-commerce", "E-commerce"),
    field: field.finance,
    tools: ["Power BI"],
    category: "data",
    title: t("Combined margin rose 4.84 points while all seven categories fell", "Margin gabungan naik 4,84 poin sementara ketujuh kategori turun"),
    sentence: t("Splitting a combined margin before a Rp 34 billion incentive and a fee increase", "Memecah margin gabungan sebelum insentif Rp 34 miliar dan kenaikan biaya layanan"),
    tags: [tag.powerbi, tag.viz, tag.finance],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("margin-kategori", "gambar-5.png"), label: t("Figure 5: breaking down the +4.84-point rise", "Gambar 5: penguraian kenaikan +4,84 poin") },
    summary: t(
      "A marketplace was about to pay a Rp 34 billion incentive to its pricing team and raise seller fees in every category, because combined gross margin rose from 15.58% to 20.43%. That figure is correct. Split by category without changing a number, all seven category margins moved the other way.",
      "Sebuah marketplace hendak mencairkan insentif Rp 34 miliar untuk tim penetapan harga dan menaikkan biaya layanan penjual di semua kategori, karena margin kotor gabungan naik dari 15,58% ke 20,43%. Angka itu benar. Dipecah per kategori tanpa mengubah satu angka pun, margin ketujuh kategori bergerak ke arah sebaliknya.",
    ),
    data: t(
      "Monthly GMV and gross profit for seven categories, July 2024 to June 2026, 168 rows. No margin column, operating costs, prices, or promotions.",
      "GMV dan laba kotor bulanan tujuh kategori, Juli 2024 sampai Juni 2026, 168 baris. Tanpa kolom margin, biaya operasi, harga, atau promosi.",
    ),
    decisions: [
      t("Margin is SUM(profit)/SUM(GMV), written on screen. The unweighted average many BI tools default to gives −1.98 points instead.", "Margin dihitung SUM(laba)/SUM(GMV) dan ditulis di layar. Rata-rata tak tertimbang yang jadi bawaan banyak alat BI memberi −1,98 poin."),
      t("The rise is broken into a mix effect and a rate effect, rather than showing each category's ending margin alone.", "Kenaikan diurai menjadi efek bauran dan efek margin, tidak hanya menampilkan margin akhir tiap kategori."),
      t("The comparison quarter can be changed on the Overview page; its default is the 24-month window behind the incentive proposal. A separate curve covers every window length, because a 12-month window gives −0.25 points.", "Kuartal pembanding bisa diganti di halaman Overview; bawaannya jendela 24 bulan yang dipakai usulan insentif. Kurva terpisah memuat setiap panjang jendela, karena jendela 12 bulan memberi −0,25 poin."),
    ],
    findings: [
      t("All seven category margins fell, by −1.13 to −3.00 points.", "Margin ketujuh kategori turun, antara −1,13 dan −3,00 poin."),
      t("In the +4.84-point rise, the mix effect (+7.02) is the only positive part; the rate effect (−1.84) and interaction (−0.34) reduce it. The rate effect is negative in every window of 4 to 24 months.", "Dalam kenaikan +4,84 poin, efek bauran (+7,02) adalah satu-satunya bagian yang positif; efek margin (−1,84) dan interaksi (−0,34) menguranginya. Efek margin negatif di setiap jendela 4 sampai 24 bulan."),
      t("Combined margin peaked in November 2025 and the mix effect over the last six months is almost zero, so the contribution of the mix shift has flattened.", "Margin gabungan memuncak pada November 2025 dan efek bauran enam bulan terakhir hampir nol, jadi sumbangan pergeseran bauran sudah mendatar."),
    ],
    recommendation: t(
      "Separate the two decisions attached to one figure. Postpone the incentive one meeting to check that its KPI matches what the pricing team controls, and evaluate the service fee's effect per category before setting its size.",
      "Pisahkan dua keputusan yang menempel pada satu angka. Tunda insentif satu rapat untuk memeriksa apakah KPI-nya sesuai dengan yang dikendalikan tim pricing, dan evaluasi dampak biaya layanan per kategori sebelum besarannya ditetapkan.",
    ),
    limits: t(
      "The breakdown is arithmetic on the data: it shows where the rise comes from, not why the mix shifted or whether the margin decline was deliberate. There is no claim about net profit.",
      "Penguraian ini aritmetika atas data: ia menunjukkan dari mana kenaikan berasal, bukan kenapa bauran bergeser atau apakah penurunan margin disengaja. Tidak ada klaim tentang laba bersih.",
    ),
    files: [
      { label: t("CASE 18 folder", "Folder CASE 18"), href: "https://drive.google.com/drive/folders/1D1KzbcM_rOj1ptBoQqHtrWSUsoYL9Y6z", note: folderNote("Power BI dashboard, design decisions, validation notes, and incentive memo", "dashboard Power BI, catatan keputusan desain, catatan validasi, dan memo penundaan insentif") },
    ],
    fullCase: "margin-kategori",
  },
  {
    slug: "case-19",
    code: "CASE 19",
    name: t("Benchmarking 24 Branches", "Acuan Penilaian 24 Cabang"),
    industry: t("Distribution", "Distribusi"),
    field: field.reporting,
    tools: ["Power BI"],
    category: "data",
    title: t("The target-achievement winner ranks 17th of 24 in added revenue", "Juara pencapaian target berada di peringkat 17 dari 24 dalam tambahan pendapatan"),
    sentence: t("Rereading 24 branches from the same zero before a Rp 6 billion bonus and a Rp 12 billion budget", "Membaca ulang 24 cabang dari nol yang sama sebelum bonus Rp 6 miliar dan anggaran Rp 12 miliar"),
    tags: [tag.powerbi, tag.viz, tag.kpi],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("acuan-cabang", "gambar-5.png"), label: t("Figure 5: the 24-branch table on the same zero", "Gambar 5: tabel 24 cabang pada nol yang sama") },
    summary: t(
      "An auto parts distributor rated 24 branches by percent of target to split a Rp 6 billion bonus and a Rp 12 billion marketing budget. Each bar was measured from the branch's own target, and the largest target is 46 times the smallest. I re-presented the same branches on references with the same zero for all.",
      "Sebuah distributor suku cadang menilai 24 cabang dari persen pencapaian target untuk membagi Rp 6 miliar bonus dan Rp 12 miliar anggaran pemasaran. Tiap batang diukur dari target cabangnya sendiri, dan target terbesar 46 kali target terkecil. Saya menyajikan ulang cabang yang sama pada acuan yang nolnya sama untuk semua.",
    ),
    data: t(
      "Monthly revenue and units for 24 branches over 36 months (864 rows), plus a reference file with targets, prior-year revenue, and regional market benchmarks.",
      "Pendapatan dan unit bulanan 24 cabang selama 36 bulan (864 baris), ditambah berkas acuan berisi target, pendapatan tahun sebelumnya, dan tolok ukur pasar per wilayah.",
    ),
    decisions: [
      t("The main panel is framed in added rupiah against last year, the only reference where all 24 bars start from the same zero.", "Panel utama dibingkai dengan tambahan rupiah terhadap tahun lalu, satu-satunya acuan yang ke-24 batangnya mulai dari nol yang sama."),
      t("Agreement is shown as a 24 x 5 matrix cut at each reference's median, instead of five bar charts in five different orders.", "Kesepakatan ditampilkan sebagai matriks 24 x 5 dengan batas median tiap acuan, bukan lima grafik batang dengan lima urutan berbeda."),
      t("All panels share one row order and have no reference picker or region filter, so no setting silently changes the winner.", "Semua panel memakai satu urutan baris tanpa pemilih acuan atau filter wilayah, supaya tidak ada setelan yang diam-diam mengganti juara."),
    ],
    findings: [
      t("Ten of 24 branches sit on the same side of the median on all five references; the differences sit in the other 14.", "Sepuluh dari 24 cabang berada di sisi median yang sama pada kelima acuan; perbedaan antaracuan terpusat pada 14 cabang lainnya."),
      t("21 of 24 targets are last year × 1.15, so the two lists only differ because of three hand-set targets.", "21 dari 24 target adalah tahun lalu × 1,15, jadi kedua daftar hanya berbeda karena tiga target yang disetel tangan."),
      t("Tasikmalaya leads on target but ranks 17th in added rupiah, while four of the six biggest contributors read as missing their targets.", "Tasikmalaya memimpin pencapaian target tetapi peringkat 17 dalam tambahan rupiah, sementara empat dari enam penambah terbesar terbaca meleset dari target."),
    ],
    recommendation: t(
      "Assess the bonus by target achievement with the target method written on the panel, after validating the three hand-set targets and agreeing one payout formula. Use the revenue index against FY24 with added rupiah to flag branches for the marketing budget, not annual growth, and size the budget after checking cause, market potential and margin.",
      "Nilai bonus menurut pencapaian target dengan cara penyusunan target tertulis di panelnya, sesudah tiga target yang disetel tangan divalidasi dan satu formula pembayaran disepakati. Pakai indeks pendapatan terhadap FY24 bersama tambahan rupiah untuk memilah cabang bagi anggaran pemasaran, bukan pertumbuhan tahunan, dan tetapkan besarnya sesudah sebab, potensi pasar, dan margin diperiksa.",
    ),
    limits: t(
      "The data holds no costs, so there's no claim about which branch is most profitable. Targets are a planning decision; this work shows their effect, not whether they are fair.",
      "Data tidak memuat biaya, jadi tidak ada klaim tentang cabang yang paling menguntungkan. Target adalah keputusan perencanaan; pekerjaan ini menunjukkan akibatnya, bukan kewajarannya.",
    ),
    files: [
      { label: t("CASE 19 folder", "Folder CASE 19"), href: "https://drive.google.com/drive/folders/1E1jwTAQzrSVMTtqfoxx9UFmrMG0B3HCD", note: folderNote("Power BI dashboard, reference rationale, and recommendation memo", "dashboard Power BI, dokumen alasan acuan, dan memo rekomendasi") },
    ],
    fullCase: "acuan-cabang",
  },
  {
    slug: "case-20",
    code: "CASE 20",
    name: t("Two-System Marketing Channel Attribution", "Atribusi Kanal Pemasaran Dua Sistem"),
    industry: t("Software (B2B)", "Perangkat lunak (B2B)"),
    field: field.marketing,
    tools: ["Power BI"],
    category: "data",
    title: t("The number two channel by volume is at the bottom in deal value per session", "Kanal nomor dua dalam volume berada di dasar dalam nilai deal per sesi"),
    sentence: t("Re-presenting six acquisition channels for an Rp 14.4 billion budget meeting", "Menyajikan ulang enam kanal akuisisi untuk rapat anggaran Rp 14,4 miliar"),
    tags: [tag.powerbi, tag.viz, tag.marketing],
    info: [t("Power BI", "Power BI"), ...windataNov],
    figure: { src: img("dua-sistem", "gambar-3.png"), label: t("Figure 3: deal value per session by channel, two ways", "Gambar 3: nilai deal per sesi per kanal, dua cara hitung") },
    summary: t(
      "A software company was about to reallocate its marketing budget, and the meeting opened with a dual-axis chart showing traffic and deal value rising together. Over 24 months, organic sessions rose 2.4× while deal value rose 1.3×, and the ad channel with the second-most visits produced the lowest deal value per visit. I re-presented the same figures with a frame that separates the three recording systems.",
      "Sebuah perusahaan perangkat lunak hendak membagi ulang anggaran pemasarannya, dan rapatnya dibuka dengan grafik bersumbu ganda yang memperlihatkan trafik dan nilai deal naik bersama. Selama 24 bulan, sesi organik naik 2,4× sementara nilai deal naik 1,3×, dan kanal iklan dengan kunjungan terbanyak kedua menghasilkan nilai deal per kunjungan terendah. Saya menyajikan ulang angka yang sama dengan bingkai yang memisahkan tiga sistem pencatatnya.",
    ),
    data: t(
      "One table of 24 months × 6 channels (1,034,769 sessions, 907 deals worth Rp 12,173 million, Rp 1,188 million of ad spend) and its three raw exports from analytics, the ad platform, and the CRM.",
      "Satu tabel 24 bulan × 6 kanal (1.034.769 sesi, 907 deal senilai Rp 12.173 juta, belanja iklan Rp 1.188 juta) dan tiga ekspor mentahnya dari analytics, platform iklan, dan CRM.",
    ),
    decisions: [
      t("Traffic and deal value are two stacked panels, each from zero. The dual-axis chart was rejected because right-axis limits of Rp 500, 900, and 1,400 million give 2, 7, and 0 crossings from the same figures.", "Trafik dan nilai deal dibuat dua panel bertumpuk, masing-masing dari nol. Grafik dua sumbu ditolak karena batas kanan Rp 500, 900, dan 1.400 juta memberi 2, 7, dan 0 persilangan dari angka yang sama."),
      t("Untraceable deal value is a named, hatched slice, so a filtered stack can't look whole while Rp 2,794 million goes missing.", "Nilai deal tak terlacak ditampilkan sebagai potongan bernama dan diarsir, supaya tumpukan tersaring tidak tampak utuh sementara Rp 2.794 juta hilang."),
      t("Cost per acquisition shows two ratios with the denominator in the label, because swapping it reverses the order of the two paid channels.", "Biaya per akuisisi menampilkan dua rasio dengan penyebut di label, karena menukar penyebut membalik urutan dua kanal berbayar."),
    ],
    findings: [
      t("Social Ads ranks 2nd in sessions but produces Rp 5,868 per session; Partner Referral produces Rp 28,339, 4.8× higher, on any calculation. This compares deal value per visit; it doesn't measure cost or profit.", "Iklan Media Sosial peringkat 2 dalam sesi tetapi menghasilkan Rp 5.868 per sesi; Rujukan Mitra Rp 28.339, 4,8× lebih tinggi, pada cara hitung mana pun. Ini perbandingan nilai deal per kunjungan; ia tidak mengukur biaya atau laba."),
      t("The April 2025 campaign reads lower by signing month and higher by first-visit month: 52 deals against 38 and 39 in the months beside it.", "Kampanye April 2025 terbaca turun menurut bulan tanda tangan dan naik menurut bulan kunjungan pertama: 52 deal dibanding 38 dan 39 di bulan sebelahnya."),
      t("202 of 907 deals (Rp 2,794 million, 23.0% of value) have no source in the CRM.", "202 dari 907 deal (Rp 2.794 juta, 23,0% nilai) tidak punya sumber di CRM."),
    ],
    recommendation: t(
      "First stage: cut Social Ads spend gradually (Rp 237.5 million a year, 8.2% of the 20% cut) and reassess after one quarter against measures agreed beforehand with Finance, a window with room above the 75-day median lag. Paid ad spend is only Rp 542 million a year against a Rp 2,880 million cut, so the second stage waits for people costs and margins per channel.",
      "Tahap pertama: potong belanja Iklan Media Sosial secara bertahap (Rp 237,5 juta setahun, 8,2% dari pemotongan 20%) dan nilai ulang sesudah satu kuartal dengan ukuran yang disepakati lebih dulu bersama Keuangan, jendela dengan ruang di atas median jeda 75 hari. Belanja iklan berbayar hanya Rp 542 juta setahun dibanding pemotongan Rp 2.880 juta, jadi tahap kedua menunggu biaya orang dan margin per kanal.",
    ),
    limits: t(
      "There is no cause-and-effect claim: the April cohort is one event without a controlled comparison. Deal value per session is an aggregate ratio over the same period, not ROI and not a promise for extra spend, and the attribution model is taken as given.",
      "Tidak ada klaim sebab-akibat: kohort April adalah satu peristiwa tanpa pembanding terkendali. Nilai deal per sesi adalah rasio agregat pada periode yang sama, tidak sama dengan ROI dan tidak menjanjikan hasil belanja tambahan, dan model penelusuran diterima apa adanya.",
    ),
    files: [
      { label: t("CASE 20 folder", "Folder CASE 20"), href: "https://drive.google.com/drive/folders/18u1VnHJBnp1iKX6jpdPlNmPTnFRk7z-E", note: folderNote("Power BI dashboard, conclusion sentences, form rationale, and recommendation memo", "dashboard Power BI, kalimat kesimpulan, dokumen alasan bentuk, dan memo rekomendasi") },
    ],
    fullCase: "dua-sistem",
  },
  {
    slug: "case-23",
    code: "CASE 23",
    name: t("Two Lists, One Budget", "Dua Daftar, Satu Anggaran"),
    industry: t("Pharmacy retail", "Ritel apotek"),
    field: field.sales,
    tools: ["Spreadsheet"],
    category: "data",
    title: t("Two priority lists, both correct", "Dua daftar prioritas yang sama-sama benar"),
    sentence: t("Choosing which pharmacy stores to renovate within a Rp 26 billion budget", "Memilih gerai apotek yang direnovasi dengan anggaran Rp 26 miliar"),
    tags: [tag.spreadsheet, tag.budget, tag.stats],
    info: [t("Google Sheets, Python (charts)", "Google Sheets, Python (grafik)"), t("Solo", "Dikerjakan sendiri"), ...windataNov],
    figure: { src: img("dua-daftar", "komposisi-format.png"), srcEn: img("dua-daftar", "format-mix.png"), label: t("Store format mix of the candidates and the three priority lists", "Komposisi format gerai calon dan ketiga daftar prioritas") },
    summary: t(
      "Two directors of a 240-store pharmacy chain brought two priority lists of 45 stores each from the same 191 candidates, yet only 13 names matched, and the Rp 26 billion budget couldn't cover them all. I set the goal first, higher sales per m², read 49 past renovations, and recommended 24 stores as conditional priorities.",
      "Dua direktur jaringan apotek dengan 240 gerai membawa dua daftar 45 gerai prioritas renovasi dari 191 calon yang sama, tetapi hanya 13 nama yang sama, dan anggaran Rp 26 miliar tidak cukup untuk semuanya. Saya menetapkan tujuan lebih dulu, yaitu penjualan per m² naik, membaca 49 renovasi terdahulu, lalu merekomendasikan 24 gerai sebagai prioritas bersyarat.",
    ),
    data: t(
      "240 store descriptions, 5,760 rows of monthly sales over 24 months, and 49 past renovations with cause, cost, and sales before and after. The cause isn't recorded for the 191 candidates.",
      "Keterangan 240 gerai, 5.760 baris penjualan bulanan selama 24 bulan, dan 49 renovasi terdahulu dengan sebab, biaya, serta penjualan sebelum dan sesudah. Sebab tertinggal tidak tercatat untuk 191 calon.",
    ),
    decisions: [
      t("The goal was set before the list. A weighted combined score was rejected because the choice of criteria only moves into the weights.", "Tujuan ditetapkan sebelum daftarnya. Skor gabungan berbobot ditolak karena pilihan kriteria hanya pindah ke bobotnya."),
      t("The list length of 45 wasn't read as the number of stores to renovate; the whole list needs Rp 42.34 billion.", "Panjang daftar 45 tidak dibaca sebagai jumlah gerai yang direnovasi; seluruh daftar butuh Rp 42,34 miliar."),
      t("Costs were estimated from floor area (Rp 5.13 million per m² plus Rp 168 million) and tested leave-one-out, with a 10.4% average error.", "Biaya ditaksir dari luas (Rp 5,13 juta per m² ditambah Rp 168 juta) dan diuji leave-one-out, dengan rata-rata meleset 10,4%."),
    ],
    findings: [
      t("Sales per m² ranks the format: kiosks produce Rp 100.7 million per m² and large stores Rp 42.2 million, so the lowest-per-m² list has no kiosks at all.", "Penjualan per m² memeringkat format: kios Rp 100,7 juta per m² dan gerai besar Rp 42,2 juta, sehingga daftar per m² terendah tidak memuat satu kios pun."),
      t("After renovation, sales rose 19.4% on average where the problem was inside the store and 2.7% where it was outside. This compares before and after, so it isn't proof of cause.", "Setelah renovasi, penjualan naik rata-rata 19,4% bila masalahnya di dalam gerai dan 2,7% bila di luar. Ini perbandingan sebelum dan sesudah, belum bukti sebab-akibat."),
      t("The same budget fits 24 stores in priority order (an estimated Rp 25.13 billion) or 32 cheapest first, which would skip 9 of the top 24 priorities.", "Anggaran yang sama memuat 24 gerai menurut urutan prioritas (taksiran Rp 25,13 miliar) atau 32 gerai termurah dulu, yang melewati 9 dari 24 prioritas teratas."),
    ],
    recommendation: t(
      "Approve the 24 stores with the lowest sales per m² conditionally: record each store's cause before work starts, postpone stores whose cause is outside the store, and keep the deepest-decline list as a watch list.",
      "Setujui 24 gerai dengan penjualan per m² terendah secara bersyarat: sebab tertinggal tiap gerai dicatat sebelum dikerjakan, gerai bersebab di luar gerai ditunda, dan daftar penurunan terdalam jadi daftar pantauan.",
    ),
    limits: t(
      "Only 6 of the 49 past renovations were large stores, while 19 of the 24 recommended ones are. The potential Rp 2.14 to 15.22 billion a year is sales, not profit; there is no margin or operating cost data.",
      "Hanya 6 dari 49 renovasi terdahulu adalah gerai besar, padahal 19 dari 24 gerai rekomendasi gerai besar. Potensi Rp 2,14 sampai 15,22 miliar setahun adalah penjualan, belum laba; tidak ada data margin atau biaya operasional.",
    ),
    files: [
      { label: t("CASE 23 folder", "Folder CASE 23"), href: "https://drive.google.com/drive/folders/1j7WpuGa-3436R8fLsFYNi-se_eIvBZdB", note: folderNote("workbook, memo, evidence appendix, and deck", "workbook, memo, lampiran bukti, dan deck") },
    ],
    fullCase: "dua-daftar",
  },

  {
    slug: "case-24",
    code: "CASE 24",
    name: t("Moving Together", "Bergerak Bersama"),
    industry: t("Garment manufacturing", "Manufaktur garmen"),
    field: field.manufacturing,
    tools: ["Python"],
    category: "data",
    title: t("Three things rose together, one gets tested first", "Tiga hal naik bersamaan, satu yang diuji lebih dulu"),
    sentence: t("Choosing one first step to bring down sewing defects before a buyer audit", "Memilih satu langkah pertama untuk menurunkan cacat jahit sebelum audit pembeli"),
    tags: [tag.python, tag.stats, tag.experiment],
    info: [t("Python (Google Colab)", "Python (Google Colab)"), t("Solo", "Dikerjakan sendiri"), ...windataDec],
    figure: { src: img("bergerak-bersama", "gambar-1.png"), srcEn: img("bergerak-bersama", "figure-1.png"), label: t("Figure 1: new-sewer share and defect-rate gap, 14 lines against 22 others", "Gambar 1: porsi penjahit baru dan selisih laju cacat, 14 lini terhadap 22 lini lain") },
    summary: t(
      "An export garment factory's defect rate rose from 2.22% to 4.24%, past the 3.5% threshold in the buyer's contract, six months before an audit. The share of new sewers, second-supplier fabric, and overtime all rose at almost the same time. I separated the three and proposed mentoring new sewers on 14 lines as the first program to test.",
      "Laju cacat sebuah pabrik garmen ekspor naik dari 2,22% ke 4,24%, melewati ambang 3,5% di kontrak pembeli, enam bulan sebelum audit. Porsi penjahit baru, kain pemasok kedua, dan jam lembur naik hampir bersamaan. Saya memisahkan ketiganya dan mengusulkan pendampingan penjahit baru di 14 lini sebagai program pertama yang diuji.",
    ),
    data: t(
      "13,500 rows of daily production from 36 lines over 18 months, 13.8 million pieces inspected. There are no training results, costs, or working hours per person.",
      "13.500 baris produksi harian dari 36 lini selama 18 bulan, 13,8 juta potong diperiksa. Tidak ada hasil pelatihan, biaya, atau jam kerja per orang.",
    ),
    decisions: [
      t("The last three months' rate was recalculated with one factor at a time returned to its makeup in the first eight months, so each factor reads on its own.", "Laju tiga bulan terakhir dihitung ulang dengan satu faktor dikembalikan ke susunan delapan bulan pertama, supaya tiap faktor terbaca sendiri."),
      t("A correlation ranking wasn't used to choose, because all three sit at 0.83 to 0.96 and correlate with each other.", "Peringkat korelasi tidak dipakai untuk memilih, karena ketiganya 0,83 sampai 0,96 dan saling berkorelasi."),
    ],
    findings: [
      t("Before their new sewers increased, the 14 lines were almost the same as the others (+0.11 points). The gap widened to +4.02 points as the share rose, then narrowed as it fell.", "Sebelum penjahit barunya bertambah, 14 lini hampir sama dengan lini lain (+0,11 poin). Selisihnya melebar sampai +4,02 poin ketika porsinya naik, lalu mengecil ketika porsinya turun."),
      t("Second-supplier fabric has a defect rate +1.94 points higher, but only +0.20 points at the same style and new-sewer share.", "Kain pemasok kedua bercacat +1,94 poin lebih tinggi, tetapi hanya +0,20 poin pada gaya dan porsi penjahit baru yang sama."),
      t("Overtime rises after defects rise: today's defects correlate with tomorrow's overtime at 0.42, the reverse at −0.03.", "Lembur naik setelah cacat naik: korelasi cacat hari ini dengan lembur besok 0,42, arah sebaliknya −0,03."),
    ],
    recommendation: t(
      "Mentor new sewers on the 14 lines that produce 58% of defects, in two waves assigned by a paired lottery. The first wave counts as working if its defects fall at least 0.6 points more than the lines still waiting. Changing the fabric supplier and cutting overtime are postponed.",
      "Dampingi penjahit baru di 14 lini yang menghasilkan 58% cacat, dalam dua gelombang yang dibagi lewat undian berpasangan. Gelombang pertama dianggap berhasil bila cacatnya turun paling sedikit 0,6 poin lebih banyak daripada lini yang menunggu. Ganti pemasok kain dan potong lembur ditunda.",
    ),
    limits: t(
      "The data holds no training results, so the benefit of mentoring isn't proven. The 3.32% rate is a scenario, the 3.5% threshold is only reached if about 81% of the gap closes, and 19% of the rise is still unexplained.",
      "Data tidak memuat hasil pelatihan, jadi manfaat pendampingan belum terbukti. Laju 3,32% adalah skenario, ambang 3,5% baru tercapai bila sekitar 81% selisihnya tertutup, dan 19% kenaikan belum terjelaskan.",
    ),
    files: [
      { label: t("CASE 24 folder", "Folder CASE 24"), href: "https://drive.google.com/drive/folders/1vprQzBHBSCgaUqxsUAppYqTbS75RAet5", note: folderNote("Colab notebook, memo, evidence appendix, notes, portfolio, and deck", "notebook Colab, memo, lampiran bukti, catatan, portofolio, dan deck") },
    ],
    fullCase: "bergerak-bersama",
  },
  {
    slug: "case-25",
    code: "CASE 25",
    name: t("The Claimed Program", "Program yang Diklaim"),
    industry: t("Vehicle financing", "Pembiayaan kendaraan"),
    field: field.finance,
    tools: ["Python"],
    category: "data",
    title: t("Participants' arrears fell 52%, how much of it is thanks to the program?", "Tunggakan peserta turun 52%, berapa yang berkat program?"),
    sentence: t("Assessing a collections program's claim before it expands to seven more branches", "Menilai klaim program penagihan sebelum diperluas ke tujuh cabang lain"),
    tags: [tag.python, tag.stats, tag.experiment, tag.finance],
    info: [t("Python (Google Colab)", "Python (Google Colab)"), t("Solo", "Dikerjakan sendiri"), ...windataDec],
    figure: { src: img("program-yang-diklaim", "gambar-1.png"), srcEn: img("program-yang-diklaim", "figure-1.png"), label: t("Figure 1: average days in arrears, 298 participants and 573 comparison contracts", "Gambar 1: tunggakan rata-rata, 298 peserta dan 573 kontrak pembanding") },
    summary: t(
      "The program team at a vehicle financing company reported a 52.0% drop in participants' arrears and proposed expanding to seven more branches. The figure is right, but contracts outside the program improved too: the gap between all participants and the comparison group is only 5.2 percentage points and can't yet be called the program's impact.",
      "Tim program sebuah perusahaan pembiayaan kendaraan melaporkan tunggakan peserta turun 52,0% dan mengusulkan perluasan ke tujuh cabang lain. Angka itu benar, tetapi kontrak yang tidak ikut program juga membaik: selisih seluruh peserta terhadap pembanding hanya 5,2 poin persentase dan belum bisa disebut dampak program.",
    ),
    data: t(
      "6,000 contracts in 12 branches, 75,322 rows of monthly arrears over 24 months, and 298 participants with their costs. There is no rupiah collected and no reason why borrowers fell behind.",
      "6.000 kontrak di 12 cabang, 75.322 baris tunggakan bulanan selama 24 bulan, dan 298 peserta beserta biayanya. Tidak ada rupiah yang tertagih atau alasan debitur menunggak.",
    ),
    decisions: [
      t("All 298 participants were counted, including the 117 who dropped out, because judging on finishers only removes them from the count.", "Seluruh 298 peserta dihitung, termasuk 117 yang berhenti, karena menilai dari yang selesai saja menghapus mereka dari hitungan."),
      t("The comparison is 573 contracts that met the same conditions but didn't join, after both sets of branches were checked to be similar before the program.", "Pembandingnya 573 kontrak yang memenuhi syarat yang sama tetapi tidak ikut, setelah kedua kumpulan cabang diperiksa mirip sebelum program."),
      t("Days in arrears weren't converted into rupiah, because no data links the two.", "Hari tunggakan tidak diubah menjadi rupiah, karena tidak ada data yang menghubungkan keduanya."),
    ],
    findings: [
      t("From month 12 to 24, arrears fell 47.1% for the 298 participants and 41.9% for the 573 comparison contracts: a gap of 5.2 percentage points, or 2.2 days per contract.", "Dari bulan 12 ke 24, tunggakan 298 peserta turun 47,1% dan 573 kontrak pembanding turun 41,9%: selisih 5,2 poin persentase, atau 2,2 hari per kontrak."),
      t("Against branches without the program only, the gap is 2.6 points; comparing every eligible contract by its branch, joined or not, gives −2.1 points.", "Dibanding cabang tanpa program saja selisihnya 2,6 poin; bila semua kontrak yang memenuhi syarat dibandingkan menurut cabangnya, ikut atau tidak, selisihnya −2,1 poin."),
      t("Entrants in months 14 and 15 could have paid at most 11 and 10 installments, yet 54.0% and 61.4% of them are marked finished.", "Peserta yang masuk bulan 14 dan 15 paling banyak bisa membayar 11 dan 10 angsuran, tetapi 54,0% dan 61,4% di antaranya ditandai selesai."),
    ],
    recommendation: t(
      "Postpone the expansion and continue the program in the five branches with a cost and receipts report every three months. Record the rupiah and date of each installment received, then offer the program in seven branches by lottery. The cost is only covered if net additional receipts reach Rp 642,625 per participant.",
      "Tunda perluasan dan teruskan program di lima cabang dengan laporan biaya dan penerimaan tiap tiga bulan. Catat rupiah dan tanggal tiap angsuran diterima, lalu tawarkan program di tujuh cabang lewat undian. Biaya baru tertutup bila tambahan penerimaan bersih mencapai Rp 642.625 per peserta.",
    ),
    limits: t(
      "The comparison wasn't drawn by lottery, and the program branches were chosen because their collections teams were the largest. The estimate range includes zero, so the recommendation changes if a test shows the cost is covered.",
      "Pembanding tidak diundi, dan cabang program dipilih karena tim penagihannya paling besar. Rentang perkiraannya memuat nol, jadi rekomendasi berubah bila uji menunjukkan biayanya tertutup.",
    ),
    files: [
      { label: t("CASE 25 folder", "Folder CASE 25"), href: "https://drive.google.com/drive/folders/1Rj3VIAkizfhBzIcX8QDMlqMulIbiWXCX", note: folderNote("Colab notebook, memo, evidence appendix, notes, portfolio, and deck", "notebook Colab, memo, lampiran bukti, catatan, portofolio, dan deck") },
    ],
    fullCase: "program-yang-diklaim",
  },

  /* ---------------- Q-Commerce & DataCo ---------------- */
  {
    slug: "q-commerce",
    fullCase: "q-commerce",
    code: "Q-Commerce",
    name: t("Analyzing and Planning Stock for Q-Commerce", "Analisis dan Perencanaan Stok Q-Commerce"),
    industry: t("Quick commerce", "Quick commerce"),
    field: field.supplyChain,
    tools: ["Python", "Canva"],
    category: "data",
    title: t("SARIMA scored as most accurate, but missed by 14% to 80% when tested on a full month", "SARIMA tercatat paling akurat, tapi meleset 14% sampai 80% saat diuji satu bulan penuh"),
    sentence: t("Weekly demand forecast for August 2022 across five hubs, with stock targets for fresh products", "Forecast permintaan mingguan Agustus 2022 untuk lima hub dan target stok produk segar"),
    tags: [tag.python, tag.forecasting, tag.inventory],
    info: [t("Python, Google Colab, Canva", "Python, Google Colab, Canva"), t("Solo (RevoU group Team 6)", "Dikerjakan sendiri (kelompok RevoU Team 6)"), t("February to May 2025, redone October 2026", "Februari sampai Mei 2025, dikerjakan ulang Oktober 2026"), t("Forecasting, Inventory", "Forecasting, Inventory")],
    figure: { src: img("q-commerce", "grafik-forecast-en.png"), label: t("Weekly Shipped Qty and the August forecast (Figure 4 in the full case study)", "Grafik Shipped Qty mingguan dan forecast Agustus, Gambar 4 di studi kasus lengkap") },
    summary: t(
      "The operations team for five Q-Commerce hubs needed weekly demand figures for August 2022 to prepare stock. The first version picked SARIMA with a 5.04% MAPE and concluded demand would peak in week three. On re-checking, that \"August\" turned out to be shifted by one month, and the correct test picked seasonal naive. The August forecast is 394,242 units, 40% of it in the last week.",
      "Tim operasional lima hub Q-Commerce butuh angka permintaan mingguan Agustus 2022 untuk menyiapkan stok. Versi pertama memilih SARIMA dengan MAPE 5,04% dan menyimpulkan puncak di minggu ketiga. Setelah diperiksa ulang, angka \"Agustus\" itu ternyata bergeser satu bulan, dan uji yang benar memilih seasonal naive. Forecast Agustus 394.242 unit, 40% di antaranya di minggu terakhir.",
    ),
    data: t(
      "1,400 shipment rows, exactly 7 months × 10 categories × 4 weeks × 5 hubs, January to July 2022. No missing values or duplicates. Every month always splits into W1 to W4 at 15%, 20%, 25%, and 40%.",
      "1.400 baris pengiriman, tepat 7 bulan x 10 kategori x 4 minggu x 5 hub, Januari sampai Juli 2022. Tidak ada missing value atau duplikat. Setiap bulan selalu terbagi ke W1 sampai W4 dengan porsi 15%, 20%, 25%, dan 40%.",
    ),
    decisions: [
      t("The model was retrained through July W4 before forecasting August. The old model stopped at 1 July, so its four forecast steps landed on July W2 to August W1.", "Model dilatih ulang sampai Juli W4 sebelum meramal Agustus. Model lama berhenti di 1 Juli, jadi empat langkah ramalannya jatuh di Juli W2 sampai Agustus W1."),
      t("The three-week test was replaced by a full-month backtest (June and July) at total level, per hub, and across 50 hub × category series.", "Uji tiga minggu diganti backtest satu bulan penuh (Juni dan Juli) di level total, per hub, dan 50 deret hub x kategori."),
      t("Stock targets are detailed for Fruit & Vegetables and Dairy, which hold 47.2% of volume and spoil fastest. The other eight categories are forecast per hub only.", "Target stok dirinci untuk Sayur & Buah dan Susu, yang memegang 47,2% volume dan paling cepat rusak. Delapan kategori lain cukup diramal per hub."),
    ],
    findings: [
      t("Seasonal naive is most accurate at hub × category level (MAPE 9.2%). SARIMA missed by 80.1% in June and 14.0% in July because it extended the February–April surge.", "Seasonal naive paling akurat di level hub x kategori (MAPE 9,2%). SARIMA meleset 80,1% di Juni dan 14,0% di Juli karena memperpanjang lonjakan Februari sampai April."),
      t("Volume rose to the Ramadan peak in April, fell 20.8% in May, then rose only 8.4% and 2.8% in June and July.", "Volume naik sampai puncak Ramadan di April, turun 20,8% di Mei, lalu hanya naik 8,4% dan 2,8% di Juni dan Juli."),
      t("Dairy rose two months in a row, so its buffer is 12.6% of forecast, thicker than Fruit & Vegetables (8.4%).", "Susu naik dua bulan berturut-turut, jadi buffernya 12,6% dari forecast, lebih tebal dari Sayur & Buah (8,4%)."),
    ],
    recommendation: t(
      "The W4 order covers 10 days, 22 to 31 August. Fruit & Vegetables ship two to three times a week against the stock target. Once August W1 is done, divide the W1 figure by 0.15 to estimate the month's total and correct the W2–W4 orders.",
      "Pesanan W4 menutup 10 hari, 22 sampai 31 Agustus. Sayur & Buah dikirim dua sampai tiga kali per minggu sesuai target stok. Setelah W1 Agustus selesai, angka W1 dibagi 0,15 untuk memperkirakan total bulan dan mengoreksi pesanan W2 sampai W4.",
    ),
    limits: t(
      "Only seven months of history with two test months. The data holds shipped goods only, with no closing stock, spoilage, or lead time, so safety stock assumes a one-week lead time.",
      "Histori hanya tujuh bulan dengan dua bulan uji. Data berisi barang terkirim saja, tanpa stok akhir, barang rusak, atau lead time, jadi safety stock memakai asumsi lead time satu minggu.",
    ),
    files: [
      {
        label: t("Stock Planning Q-Commerce folder", "Folder Stock Planning Q-Commerce"),
        href: "https://drive.google.com/drive/folders/1jk8wOdxjqNUFT7m-CwR94zbNxKYuf3Tq",
        note: folderNote("Colab notebook, decision memo, and forecast results", "notebook Colab, memo keputusan, dan hasil forecast"),
      },
      { label: t("Presentation slides (PDF)", "Slide presentasi (PDF)"), href: "/files/q-commerce-slides.pdf" },
    ],
  },
  {
    slug: "dataco",
    fullCase: "dataco",
    code: "DataCo",
    name: t("Late Delivery Analysis", "Analisis Keterlambatan Pengiriman"),
    industry: t("Sporting goods e-commerce", "E-commerce perlengkapan olahraga"),
    field: field.supplyChain,
    tools: ["Python"],
    category: "data",
    title: t("First Class promises 1 day, and 100% of its orders arrive on day 2", "First Class dijanjikan 1 hari dan 100% pesanannya tiba di hari ke-2"),
    sentence: t(
      "Re-cleaning a final-project dataset and finding why 57% of e-commerce retail orders arrive late",
      "Cleaning ulang dataset final project dan mencari penyebab 57% pesanan ritel e-commerce terlambat",
    ),
    tags: [tag.python, tag.cleaning, tag.stats, tag.supplyChain],
    info: [t("Python (pandas, SciPy), Google Colab", "Python (pandas, SciPy), Google Colab"), t("Solo", "Dikerjakan sendiri"), t("February to May 2025, redone October 2026", "Februari sampai Mei 2025, dikerjakan ulang Oktober 2026"), t("Data Cleaning, Supply Chain", "Data Cleaning, Supply Chain")],
    figure: { src: img("dataco", "grafik-mode-en.png"), label: t("Actual shipping days by mode vs the promise (Figure 1 in the full case study)", "Sebaran hari kirim aktual per mode dan janjinya, Gambar 1 di studi kasus lengkap") },
    summary: t(
      "I reopened my RevoU final-project dataset without a brief. The first version concluded that the 54.83% late rate came from region, product, and stockouts. After cleaning, the real late rate is 57.3% per order and is almost entirely decided by shipping mode. Region and product have no effect, and the data doesn't record stockouts.",
      "Dataset final project RevoU saya dibuka ulang tanpa brief. Versi pertama menyimpulkan keterlambatan 54,83% berasal dari region, produk, dan stok habis. Setelah cleaning, keterlambatan sebenarnya 57,3% per pesanan dan hampir seluruhnya ditentukan mode kirim. Region dan produk tidak berpengaruh, dan data tidak mencatat stok habis.",
    ),
    data: t(
      "180,519 items from 65,752 orders at a sporting-goods e-commerce retailer, 2015 to 2018. A 14-step cleaning process was logged with its impact, including separating 7,754 canceled items recorded as on time and rolling items up into 62,897 orders.",
      "180.519 item dari 65.752 pesanan ritel e-commerce perlengkapan olahraga, 2015 sampai 2018. Cleaning 14 langkah dicatat beserta dampaknya, termasuk memisahkan 7.754 item batal yang tercatat tepat waktu dan merangkum item menjadi 62.897 pesanan.",
    ),
    decisions: [
      t("Lateness is counted per order. Per item, region looks significant (p < 0.001) because one order holds 2.75 items with the same status on average. Per order, p = 0.10.", "Keterlambatan dihitung per pesanan. Per item, region tampak signifikan (p < 0,001) karena satu pesanan berisi rata-rata 2,75 item berstatus sama. Per pesanan, p = 0,10."),
      t("Effect size is measured with Cramér's V, because a non-significant p doesn't prove the effect is zero.", "Besar efek diukur dengan Cramér's V, karena p yang tidak signifikan belum membuktikan efeknya nol."),
    ],
    findings: [
      t("First Class always arrives on day 2. Second Class is as slow as Standard (2 to 6 days) but is promised 2 days, so 80% are late.", "First Class selalu tiba di hari ke-2. Second Class sama lambatnya dengan Standard (2 sampai 6 hari) tetapi dijanjikan 2 hari, sehingga 80% terlambat."),
      t("Same Day ships exactly 12 hours after the order, so orders placed from 12:00 onward are always recorded as late.", "Same Day dikirim tepat 12 jam setelah order, jadi order dari pukul 12.00 ke atas selalu tercatat terlambat."),
      t("Cramér's V is 0.48 for shipping mode and 0.02 for region. Late express-service orders are worth a third of sales.", "Cramér's V mode kirim 0,48, region 0,02. Pesanan layanan cepat yang terlambat bernilai sepertiga penjualan."),
    ],
    recommendation: t(
      "Test a 2-day First Class promise while watching the First Class order share, give Same Day a 12:00 cut-off, then speed up Second Class or align its promise with Standard. Lateness drops to between 39.4% and 23.8%.",
      "Uji janji First Class 2 hari sambil memantau porsi order First Class, beri Same Day cut-off pukul 12.00, lalu percepat Second Class atau samakan janjinya dengan Standard. Keterlambatan turun ke 39,4% sampai 23,8%.",
    ),
    limits: t(
      "The data is almost certainly simulated: shipping days spread exactly 20% per day and every fraud case uses transfer. Without shipping costs and carriers, the cost of each scenario can't be calculated.",
      "Data hampir pasti hasil simulasi: hari kirim tersebar tepat 20% per hari dan semua fraud memakai transfer. Tanpa ongkos kirim dan carrier, biaya tiap skenario tidak bisa dihitung.",
    ),
    files: [
      {
        label: t("Retail E-Commerce folder", "Folder Retail E-Commerce"),
        href: "https://drive.google.com/drive/folders/1duVt4871pYcAj2Dt2-O6mPjqh1F3nz2h",
        note: folderNote("Colab notebook, decision memo, cleaning log, and clean data", "notebook Colab, memo keputusan, log cleaning, dan data bersih"),
      },
    ],
  },

  /* ---------------- Business & System Analyst ---------------- */
  {
    slug: "asset-management-system",
    code: "Thesis",
    name: t("Asset Management Information System", "Sistem Informasi Manajemen Aset"),
    industry: t("Higher education", "Pendidikan tinggi"),
    field: field.asset,
    tools: ["Laravel"],
    category: "bsa",
    title: t(
      "Asset proposals moved from Excel files on OneDrive into one web system, accepted at 88.35% in UAT",
      "Usulan aset pindah dari file Excel di OneDrive ke satu sistem web, diterima 88,35% pada UAT",
    ),
    sentence: t(
      "Thesis (2024): a web system for Telkom University's Faculty of Industrial Engineering, from asset investment proposals to asset monitoring",
      "Skripsi (2024): sistem web untuk Fakultas Rekayasa Industri Telkom University, dari usulan investasi aset sampai pemantauan aset",
    ),
    tags: [tag.systems, t("RAD", "RAD"), t("UML / ERD", "UML / ERD"), t("UAT", "UAT")],
    info: [
      t("Laravel, RAD, UML, ERD, UAT", "Laravel, RAD, UML, ERD, UAT"),
      t("Thesis, 2024", "Skripsi, 2024"),
      t("Solo, with two advisors", "Dikerjakan sendiri, dengan dua pembimbing"),
      t("Telkom University", "Telkom University"),
    ],
    figure: {
      src: "/images/projects/asset-management-login.png",
      label: t("Login page of the system. Other screens and the diagrams are not published.", "Halaman login sistem. Layar lain dan diagramnya tidak dipublikasikan."),
    },
    summary: t(
      "Each unit in the Faculty of Industrial Engineering (FRI) planned its asset investments in an Excel file on OneDrive. Proposals changed after the deadline, data sat in separate files, and the Vice Dean for Finance and Resources could not see asset status in real time. I gathered requirements from the people who run the process, designed a web system with access rights per role using Rapid Application Development, and revised it over two iterations of user feedback. It scored 88.35% in user acceptance testing, and every black-box test scenario passed.",
      "Setiap unit di Fakultas Rekayasa Industri (FRI) menyusun rencana investasi aset dalam file Excel di OneDrive. Usulan berubah di luar jadwal, data tersebar di banyak file, dan Wakil Dekan Bidang Keuangan dan Sumber Daya tidak bisa memantau kondisi aset secara real-time. Saya menggali kebutuhan dari pihak yang menjalankan prosesnya, merancang sistem web dengan hak akses per peran memakai Rapid Application Development, lalu merevisinya dalam dua iterasi umpan balik pengguna. Sistem mendapat skor 88,35% pada user acceptance testing, dan semua skenario black-box testing lolos.",
    ),
    data: t(
      "Structured interviews with the Vice Dean for Finance and Resources (Wakil Dekan 2) and the Head of Finance and Resources Affairs. Official asset records as secondary data, for example the LAA office: 14 asset types, 37 units, each with a specification and an asset code.",
      "Wawancara terstruktur dengan Wakil Dekan Bidang Keuangan dan Sumber Daya (Wakil Dekan 2) dan Kepala Urusan Keuangan dan Sumber Daya. Catatan aset resmi sebagai data sekunder, misalnya kantor LAA: 14 jenis aset, 37 unit, masing-masing dengan spesifikasi dan kode aset.",
    ),
    decisions: [
      t(
        "Rapid Application Development instead of one fixed plan: users tried working versions early, and their feedback changed the access rules and added a feature before release.",
        "Rapid Application Development, bukan satu rencana kaku: pengguna mencoba versi yang sudah jalan sejak awal, dan umpan balik mereka mengubah aturan akses serta menambah fitur sebelum rilis.",
      ),
      t(
        "Access rights per role. The Vice Dean sees every menu, including approval, asset categories, and user management. Finance and Resources handles asset realization and asset data. Unit and study program heads submit proposals and follow their realization.",
        "Hak akses per peran. Wakil Dekan melihat semua menu, termasuk persetujuan, kategori aset, dan manajemen pengguna. Keuangan dan Sumber Daya mengelola realisasi aset dan data aset. Kepala urusan dan kepala program studi mengajukan usulan dan memantau realisasinya.",
      ),
      t(
        "The proposed process follows the faculty's real flow: units submit, the Vice Dean reviews and approves, central logistics checks the budget, negotiates with vendors, and buys, then Finance and Resources inspects each asset before it is distributed and recorded.",
        "Proses usulan mengikuti alur nyata fakultas: unit mengajukan, Wakil Dekan mengkaji dan menyetujui, logistik pusat mengecek anggaran, bernegosiasi dengan vendor, dan membeli, lalu Keuangan dan Sumber Daya memeriksa setiap aset sebelum didistribusikan dan dicatat.",
      ),
      t(
        "Modeled before coding: an ERD for the data, use case, activity, and sequence diagrams for each role, and a mockup of every page.",
        "Dimodelkan sebelum coding: ERD untuk data, diagram use case, activity, dan sequence untuk setiap peran, serta mockup setiap halaman.",
      ),
      t("Web-based, so every role opens it in a browser without installing anything.", "Berbasis web, jadi setiap peran cukup membukanya di browser tanpa instalasi."),
    ],
    findings: [
      t("Eight modules in one web system, replacing the separate Excel files.", "Delapan modul dalam satu sistem web, menggantikan file Excel yang terpisah-pisah."),
      t("88.35% in user acceptance testing across five ISO 9126 aspects, in the “Very good” band.", "88,35% pada user acceptance testing di lima aspek ISO 9126, masuk kategori “Sangat Baik”."),
      t("All black-box scenarios passed, from the login page to report download.", "Semua skenario black-box testing lolos, dari halaman login sampai unduh laporan."),
      t(
        "The system calculates investment costs and keeps asset data in one place, the two advantages over the manual process that the thesis names.",
        "Sistem menghitung biaya investasi dan menyimpan data aset di satu tempat, dua kelebihan dibanding proses manual yang disebut di skripsi.",
      ),
    ],
    recommendation: t("The thesis names the gaps. My order for the next release, with the reason for each:", "Skripsi menyebut celahnya. Urutan saya untuk rilis berikutnya, beserta alasannya:"),
    limits: t(
      "UAT had 3 respondents, so 88.35% shows that these users accepted the system, not how the whole faculty would rate it. Time and errors were not measured before and after, so the efficiency gain is what users reported, not a measured figure. The scope runs from investment proposal to asset monitoring; maintenance and disposal are outside it. The system was built and tested for one faculty.",
      "UAT diisi 3 responden, jadi 88,35% menunjukkan pengguna ini menerima sistemnya, bukan penilaian seluruh fakultas. Waktu dan kesalahan tidak diukur sebelum dan sesudah, jadi efisiensi yang naik adalah yang dirasakan pengguna, bukan angka terukur. Cakupannya dari usulan investasi sampai pemantauan aset; pemeliharaan dan penghapusan aset di luar cakupan. Sistem dibangun dan diuji untuk satu fakultas.",
    ),
    files: [],
    bsa: {
      asIs: t(
        "Every unit filled in its asset investment proposal in an Excel template on Microsoft OneDrive by a set deadline. Proposals were often changed after the deadline, so the data stopped being accurate and was hard for the Vice Dean to follow. With no integrated system, asset condition could not be tracked in real time, data was spread across files, and older records were hard to find. Manual work also left room for mistakes, such as forgetting to save data or losing information.",
        "Setiap unit mengisi rencana usulan investasi aset di template Excel pada Microsoft OneDrive sesuai tenggat. Usulan sering berubah di luar jadwal, sehingga data tidak lagi akurat dan sulit dipantau Wakil Dekan. Tanpa sistem terintegrasi, kondisi aset tidak bisa dilacak secara real-time, data tersebar di banyak file, dan data lama sulit dicari. Pekerjaan manual juga rawan salah, misalnya lupa menyimpan data atau kehilangan informasi.",
      ),
      rootCauses: [
        t("No integrated system", "Tidak tersedia sistem yang terintegrasi"),
        t("Records kept by hand", "Pencatatan masih manual"),
        t("Data not centralized", "Data tidak terpusat"),
        t("Inaccurate data", "Data tidak akurat"),
        t("Asset status not visible in real time", "Data tidak teridentifikasi secara real-time"),
        t("Files saved in places people forget", "Lupa posisi penyimpanan data"),
      ],
      stakeholders: [
        {
          label: t("Vice Dean for Finance and Resources – problem owner", "Wakil Dekan Bidang Keuangan dan Sumber Daya – problem owner"),
          text: t(
            "Different access rights per user, password change, a view of all asset data, approval of investment proposals, management of asset categories and users, and downloadable reports on planned and realized investments.",
            "Hak akses berbeda per pengguna, ganti password, tampilan seluruh data aset, persetujuan usulan investasi, pengelolaan kategori aset dan pengguna, serta laporan rencana dan realisasi investasi yang bisa diunduh.",
          ),
        },
        {
          label: t("Finance and Resources – user", "Keuangan dan Sumber Daya – user"),
          text: t("Record asset realization and add assets, see approved proposals, and get accurate reports.", "Mencatat realisasi aset dan menambah aset, melihat usulan yang sudah disetujui, dan mendapat laporan yang akurat."),
        },
        {
          label: t("Unit heads and study program heads – user", "Kepala urusan dan kepala program studi – user"),
          text: t("Submit and manage investment proposals, report on them, and follow their realization.", "Mengajukan dan mengelola usulan investasi, melaporkannya, dan memantau realisasinya."),
        },
        {
          label: t("Faculty of Industrial Engineering – problem customer", "Fakultas Rekayasa Industri – problem customer"),
          text: t("Gets asset planning and monitoring that is structured and up to date.", "Mendapat perencanaan dan pemantauan aset yang terstruktur dan selalu terbaru."),
        },
      ],
      iterations: [
        {
          label: t(
            "Iteration 1: Finance and Resources could not see the initial proposals, but they review proposals in the meeting before the Vice Dean approves.",
            "Iterasi 1: Keuangan dan Sumber Daya tidak bisa melihat usulan awal, padahal mereka mengkaji usulan di rapat sebelum Wakil Dekan menyetujui.",
          ),
          text: t("Finance and Resources can now view and edit proposals after the meeting.", "Keuangan dan Sumber Daya kini bisa melihat dan mengedit usulan setelah rapat."),
        },
        {
          label: t(
            "Iteration 2: Finance and Resources could only view, add, and edit realizations, and needed the evidence behind past ones.",
            "Iterasi 2: Keuangan dan Sumber Daya hanya bisa melihat, menambah, dan mengedit realisasi, dan butuh bukti dari realisasi sebelumnya.",
          ),
          text: t("Added a realization history with photo evidence and the handover document (BAST).", "Ditambahkan riwayat realisasi aset dengan bukti foto dan dokumen BAST."),
        },
        {
          label: t("Other review notes", "Catatan review lainnya"),
          text: t(
            "Added report downloads, reworked the dashboard, and improved access to asset category and user management.",
            "Ditambahkan unduh laporan, tampilan dashboard diubah, dan akses ke manajemen kategori aset serta pengguna diperbaiki.",
          ),
        },
      ],
      modules: [
        t("Login with access rights per role, and password reset", "Login dengan hak akses per peran, dan reset password"),
        t("Dashboard with a summary and the main navigation", "Dashboard berisi ringkasan dan navigasi utama"),
        t("Asset investment proposals: submit, edit, approve", "Rencana usulan investasi aset: ajukan, edit, setujui"),
        t("Asset realization, with its history, photos, and BAST", "Realisasi aset, beserta riwayat, foto, dan BAST"),
        t("Asset data", "Data aset"),
        t("Reports: initial proposals, approved proposals, asset realization, and asset data, all downloadable", "Laporan: usulan awal, usulan disetujui, realisasi aset, dan data aset, semuanya bisa diunduh"),
        t("Asset categories", "Kategori aset"),
        t("User management", "Manajemen pengguna"),
      ],
      testing: t(
        "Black-box testing on every function, from the login page, authentication, and password reset to user management and report download: every scenario gave the expected result. User acceptance testing with a 4-point Likert questionnaire on five ISO 9126 aspects, answered by 3 users: the Vice Dean, the Head of Finance and Resources Affairs, and a finance staff member.",
        "Black-box testing untuk setiap fungsi, dari halaman login, autentikasi, dan reset password sampai manajemen pengguna dan unduh laporan: semua skenario memberi hasil yang diharapkan. User acceptance testing dengan kuesioner skala Likert 4 poin pada lima aspek ISO 9126, diisi 3 pengguna: Wakil Dekan, Kepala Urusan Keuangan dan Sumber Daya, dan staf keuangan.",
      ),
      acceptance: [
        { label: t("Functionality", "Functionality"), text: t("87.5%", "87,5%") },
        { label: t("Reliability", "Reliability"), text: t("87.5%", "87,5%") },
        { label: t("Usability", "Usability"), text: t("91.75%", "91,75%") },
        { label: t("Efficiency", "Efficiency"), text: t("91.75%", "91,75%") },
        { label: t("Portability", "Portability"), text: t("83.25%", "83,25%") },
        { label: t("**Average**", "**Rata-rata**"), text: t("**88.35%**", "**88,35%**") },
      ],
      roadmap: [
        {
          label: t("Asset repair history", "Riwayat perbaikan aset"),
          text: t(
            "The system follows an asset from proposal to realization and stops there. Repair records show which assets keep failing, and that is what the next investment proposal should be based on.",
            "Sistem mengikuti aset dari usulan sampai realisasi, lalu berhenti. Catatan perbaikan menunjukkan aset mana yang terus rusak, dan itulah dasar usulan investasi berikutnya.",
          ),
        },
        {
          label: t("Barcode label on every asset", "Label barcode di setiap aset"),
          text: t(
            "Asset codes already exist (PC01, PR01, and so on). Printing them as barcodes lets staff check rooms and labs by scanning instead of typing codes by hand.",
            "Kode aset sudah ada (PC01, PR01, dan seterusnya). Mencetaknya sebagai barcode membuat staf bisa mengecek ruangan dan lab dengan memindai, bukan mengetik kode satu per satu.",
          ),
        },
        {
          label: t("Testing on more browsers and devices", "Uji di lebih banyak browser dan perangkat"),
          text: t("Portability had the lowest UAT score (83.25%).", "Portability punya skor UAT terendah (83,25%)."),
        },
        {
          label: t("A cleaner, more intuitive interface", "Antarmuka yang lebih rapi dan intuitif"),
          text: t(
            "Asked for in the thesis, but usability already scored 91.75%, so it comes after the two data gaps above.",
            "Disarankan di skripsi, tetapi usability sudah 91,75%, jadi dikerjakan setelah dua celah data di atas.",
          ),
        },
      ],
    },
  },
];

/** Built-in projects, then the ones added from /admin (data/projects.json). */
export const projects: Project[] = [...builtInProjects, ...(addedProjects as Project[])];
export const builtInProjectSlugs = builtInProjects.map((p) => p.slug);

export const dataProjects = projects.filter((p) => p.category === "data");
export const bsaProjects = projects.filter((p) => p.category === "bsa");
export const featuredProjects = projects.filter((p) => p.featured);

/** What a project card needs. Client components get only this, so the rest of the content (Drive links
    included) stays out of the page payload. */
export type ProjectCardData = Pick<Project, "slug" | "code" | "name" | "industry" | "field" | "tools" | "featured" | "title" | "tags" | "figure">;
export const toCardData = ({ slug, code, name, industry, field, tools, featured, title, tags, figure }: Project): ProjectCardData =>
  ({ slug, code, name, industry, field, tools, featured, title, tags, figure: { src: figure.src, srcEn: figure.srcEn, label: figure.label } });

/** The chart for a language: the English version on English pages when there is one. */
export function figureSrc(p: Pick<Project, "figure">, lang: Lang) {
  return (lang === "en" && p.figure.srcEn) || p.figure.src;
}

/** "Industry, Field" for lists and cards; the field is left out when it is the same word as the industry. */
export function projectContext(p: Pick<Project, "industry" | "field">, lang: Lang) {
  const parts = [p.industry, p.field && p.field.en !== p.industry?.en ? p.field : undefined];
  return parts.filter((x): x is L => !!x).map((x) => x[lang]);
}

/** Display label: the project name when it has one, otherwise its code. */
export function projectLabel(p: Pick<Project, "name" | "code">, lang: Lang) {
  return p.name?.[lang] ?? p.code;
}

/** Google Drive folders (each case's working files) are hidden on the site for now. The links stay in the
    content, so setting this to true shows them again: the project's supporting files and the mentions in the
    full case studies. */
export const SHOW_DRIVE_FOLDERS = false;

const DRIVE_FOLDER = String.raw`https:\/\/drive\.google\.com\/drive\/folders\/[\w-]+`;
const isDriveFolder = (href?: string) => !!href && new RegExp(`^${DRIVE_FOLDER}`).test(href);

/** The supporting files a visitor sees: everything except Drive folders while they are hidden. */
export const publicFiles = (p: Project) => (SHOW_DRIVE_FOLDERS ? p.files : p.files.filter((f) => !isDriveFolder(f.href)));

/** Takes the Drive folder mentions out of a full case study while they are hidden, keeping the sentences
    whole: the "files: [folder]" part of the byline, "All are in the same [folder]." sentences, sentences that
    end in a bare folder URL, and "in the [folder]" phrases. */
export function hideDriveFolders(markdown: string) {
  if (SHOW_DRIVE_FOLDERS) return markdown;
  const rules: [string, string][] = [
    [String.raw`\s*,\s*(?:notebook,[^:\n]*|[^,:\n]*):\s*\[[^\]]*\]\(${DRIVE_FOLDER}\)`, ""],
    [String.raw`\s*(?:Semua ada di|All are in the same) \[[^\]]*\]\(${DRIVE_FOLDER}\)[^.\n]*\.`, ""],
    [String.raw`[ \t]*[^.\n]*?(?::|\bdi|\bat)\s+${DRIVE_FOLDER}\.?`, ""],
    [String.raw`\s(?:di|in the|in)\s\[[^\]]*\]\(${DRIVE_FOLDER}\)`, ""],
    [String.raw`\[[^\]]*\]\(${DRIVE_FOLDER}\)`, ""],
    [DRIVE_FOLDER, ""],
  ];
  return rules.reduce((text, [pattern, to]) => text.replace(new RegExp(pattern, "g"), to), markdown);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
