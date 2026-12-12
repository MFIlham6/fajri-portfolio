**Segmentasi Pelanggan Marketplace: Anggaran Retensi Dibagi Rata ke 5.000 Orang, Padahal 8% Memegang 28,7% Nilai**

Studi kasus segmentasi pelanggan di marketplace ritel daring dengan lima kategori produk. Alat: SQL di ClickHouse. Lingkup: 5.000 pelanggan dan 48.130 transaksi bersih dari 50.980 baris mentah. Waktu pengerjaan: 24 jam.

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, direvisi Desember 2026. Kueri lengkap dan berkas pemeriksaan: https://drive.google.com/drive/folders/1nfn1i2-QGgt1n8RW9PLb0VgzEM8JM8xP. Surel: mfajriilhamn@gmail.com.

Catatan data: angka di bawah dihitung dari dataset yang dirancang meniru pola transaksi marketplace. Ini bukan data perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.

## Ringkasan

Anggaran retensi Rp 150 juta per kuartal sebaiknya tidak dibagi rata. Segmentasi RFM atas 48.130 transaksi menunjukkan 400 Champions (8,0% dari 5.000 pelanggan) memegang 28,7% nilai transaksi. 900 pelanggan At Risk, yang dulu rajin tetapi sudah lebih dari satu kuartal tidak bertransaksi, memegang 24,7%. Rekomendasinya memusatkan anggaran pada apresiasi untuk Champions dan uji win-back dengan kelompok pembanding acak untuk At Risk. Dua pola data membatasi kesimpulan ini: status Champions bertumpu pada lonjakan Maret 2026, dan At Risk terbentuk saat transaksi Januari dan Februari 2026 turun tajam. Seluruh angka per 2026-03-31.

## Kenapa laporan ini ada

Tim CRM perlu memutuskan pembagian anggaran retensi Rp 150 juta untuk kuartal berjalan, dan pemegang anggaran perlu menjelaskan pembagian itu kepada CMO. Pertanyaan yang paling mungkin muncul: kenapa sebagian pelanggan tidak mendapat anggaran sama sekali. Pembagian rata seperti kuartal lalu memberi Rp 30.000 per pelanggan.

Kuartal sebelumnya promosi dikirim ke semua orang. Laporan campaign mencatat open rate 12% dan redemption voucher 3%. Angka itu konteks dari pemangku kepentingan. Angka itu tidak diverifikasi dari data dan tidak menjadi dasar argumen.

Bila dibagi rata, Lost menerima 52% anggaran (Rp 78 juta) padahal memegang 16,4% nilai, sementara Champions dan At Risk, yang bersama memegang 53,4% nilai, hanya menerima 26%.

## Yang dikerjakan

Tiga keputusan ditetapkan tertulis sebelum kueri analisis pertama, masing-masing dengan satu pilihan yang ditolak.

- Definisi transaksi: baris unik, bernilai positif, sampai tanggal acuan. Dari 50.980 baris mentah, 2.850 (5,6%) dibuang dalam empat tahap, dengan angka tiap tahap tercatat. Ditolak: memakai seluruh baris apa adanya. Duplikat menggelembungkan frekuensi. SUM juga melewati nilai kosong secara diam-diam, sehingga dua ukuran memakai dua definisi berbeda.
- Tanggal acuan: 2026-03-31, tanggal terakhir data bersih, dikunci sebagai literal. Ditolak: mengikuti tanggal sistem. Hasilnya berubah tiap hari dan tidak bisa direproduksi.
- Garis antar-segmen: ditetapkan setelah membaca sebaran populasi, lalu diuji kepekaannya. Ditolak: skoring kuintil per ukuran. Skoring itu lebih adaptif, tetapi pada data ini menemukan bentuk yang sama dan jauh lebih sulit dijelaskan kepada pemegang anggaran.

| Tahap pembersihan | Aturan | Dibuang | Sisa baris |
|---|---|---|---|
| Data mentah | Tabel transaksi, 5 kolom |  | 50.980 |
| Duplikat persis | Kelima kolom identik | 2.400 | 48.580 |
| Nilai kosong | TotalValue kosong (penyebab tidak tercatat) | 350 | 48.230 |
| Nilai tak positif | TotalValue nol atau negatif | 50 | 48.180 |
| Tanggal di luar periode | Setelah 2026-03-31 | 50 | 48.130 |

Segmentasi memakai RFM (Recency, Frequency, Monetary) dengan empat segmen berbasis ambang. Seluruh hasil keluar dari satu kueri yang tercatat.

Garis antar-segmen ditarik setelah membaca sebaran R, F, dan M seluruh pelanggan (per 2026-03-31, 5.000 pelanggan).

| Ukuran | Min | Q1 | Median | Q3 | Maks |
|---|---|---|---|---|---|
| Recency (hari) | 0 | 17 | 61 | 126 | 440 |
| Frequency (transaksi) | 2 | 4 | 7 | 14 | 25 |
| Monetary (Rp) | 44.457 | 650.077 | 1.357.960 | 3.121.369 | 10.878.758 |

Empat segmen memakai ambang berikut. Cabang dibaca dari atas ke bawah, dan urutan itu bagian dari definisi.

| Segmen | Syarat | Alasan |
|---|---|---|
| Champions | R <= 30, F >= 15, dan M > Rp 5.000.000 | Tiga syarat sekaligus, sengaja sempit. M berdiri jauh di atas Q3. |
| Loyal | R <= 90 dan F >= 8 | 90 hari adalah satu kuartal. F >= 8 tepat di atas median (7). |
| At Risk | R > 90 dan F >= 5 | Frekuensinya membuktikan pernah rutin, tetapi sudah lebih dari satu kuartal menghilang. |
| Lost | Sisanya | Masih aktif tetapi berfrekuensi sedang (R <= 90, F 5 sampai 7), atau lama diam dengan F 2 sampai 4. |

## Data

Sumber data hanya satu tabel transaksi. Tabel itu berisi 50.980 baris dan lima kolom: nomor transaksi, pelanggan, tanggal, nilai, dan kategori. Data bersih mencakup Januari 2025 sampai Maret 2026. Data mentah memuat 50 baris bertanggal sampai Desember 2026. Baris itu dikeluarkan. Tiga puluh baris bernilai negatif (total Rp 8,86 juta) juga dikeluarkan. Tidak satu pun berpasangan dengan transaksi asli, jadi belum bisa dipastikan sebagai refund; memasukkannya mengubah total nilai 0,08%. Karena itu Rp 11,10 miliar disebut nilai transaksi setelah pembersihan, bukan pendapatan bersih.

Tiga hal tidak ada di tabel: hasil campaign, biaya kanal, dan alasan pelanggan berhenti. Karena itu laporan ini tidak memuat angka ROI atau proyeksi pemulihan.

## Gambar dan temuan

Nilai terkonsentrasi di Champions, dan At Risk hampir menyamainya. 400 Champions (8,0% dari 5.000) memegang 28,7% nilai transaksi, 3,6 kali porsi seimbangnya. Mereka bermedian 22 transaksi dan Rp 8,06 juta per orang. At Risk (900 pelanggan, 18,0%) menyusul dengan 24,7% nilai. Angka Champions bertumpu pada satu bulan: di Maret 2026 mereka membuat 2.597 transaksi (6,5 per orang), padahal 14 bulan sebelumnya 381 sampai 498 per bulan. Tanpa Maret, hanya 285 dari 400 yang lolos ambang Rp 5 juta, dan pangsa nilainya 22,8%.

| Segmen (per 2026-03-31) | Pelanggan | Pangsa | Median R (hari) | Median F | Median M (Rp) | Total nilai (Rp) | Pangsa nilai |
|---|---|---|---|---|---|---|---|
| Champions | 400 | 8,00% | 3 | 22 | 8.056.861 | 3.183.642.059 | 28,68% |
| Loyal | 1.100 | 22,00% | 19 | 16 | 3.026.085 | 3.353.539.214 | 30,21% |
| At Risk | 900 | 18,00% | 112 | 11 | 3.005.368 | 2.741.303.048 | 24,69% |
| Lost | 2.600 | 52,00% | 90,5 | 4,5 | 669.350 | 1.822.238.246 | 16,42% |
| Jumlah | 5.000 | 100% |  |  |  | 11.100.722.566 | 100,00% |

**Gambar 1. Champions memegang porsi nilai besar, dan At Risk hampir menyamainya**

![gambar 1](images/gambar-1.png)

Apa yang tergambar: pangsa pelanggan (abu) dan pangsa nilai transaksi (merah) tiap segmen, dalam persen. Ujung batang merah memuat total nilai segmen (Rp miliar) dan kelipatan pangsa nilai terhadap pangsa pelanggan.

Rentang data: 48.130 transaksi bersih dari 5.000 pelanggan, 2025-01-01 sampai 2026-03-31, per 2026-03-31.

Yang terlihat: batang merah Champions 3,6 kali batang abunya. Batang merah Lost sepertiga batang abunya. Batang merah At Risk 4,0 poin persentase di bawah Champions.

At Risk memegang nilai hampir sebesar Champions. 900 pelanggan (18,0%) bermedian 11 transaksi, tanda mereka pernah rutin. Kini mereka bermedian 112 hari tanpa transaksi. Nilai historis kelompok ini Rp 2,74 miliar (24,7% dari total). Berapa yang bisa dipulihkan tidak diketahui dari data transaksi. Lost (2.600 orang, 52,0%) terdiri dari dua kelompok sama besar. 1.300 orang masih berbelanja dalam 90 hari terakhir (median 33 hari) tetapi hanya 5 sampai 7 kali dalam 15 bulan. 1.300 orang lainnya diam lebih dari 90 hari (median 170 hari) dengan 2 sampai 4 transaksi. Median gabungan Lost (90,5 hari, 4,5 transaksi) jatuh di celah keduanya dan tidak menggambarkan satu pelanggan pun.

**Gambar 2. At Risk dulu rajin dan kini menjauh, sedangkan Lost terbelah menjadi dua kelompok**

![gambar 2](images/gambar-2.png)

Apa yang tergambar: median hari sejak transaksi terakhir (mendatar) dan median jumlah transaksi (tegak) tiap kelompok, dengan Lost dipecah menjadi Lost aktif dan Lost diam. Luas bulatan kira-kira sebanding dengan jumlah pelanggan. Garis putus-putus tegak menandai 90 hari.

Rentang data: 5.000 pelanggan, per 2026-03-31.

Yang terlihat: bulatan At Risk berada di kanan garis 90 hari, pada tinggi 11 transaksi. Lost aktif berada di kiri garis (33 hari, 6 transaksi), Lost diam jauh di kanan (170 hari, 3 transaksi).

Konsentrasi nilai nyata, tetapi lebih sedang daripada asumsi umum. 20% pelanggan teratas memegang 49,2% nilai, bukan 80%. Konsentrasi ini sifat sebaran data, bukan artefak garis segmen. Nilai per pelanggan membentang dari Rp 44.457 sampai Rp 10.878.758, dengan median Rp 1.357.960.

**Gambar 3. Nilai terkonsentrasi, tetapi tidak mengikuti aturan 80/20**

![gambar 3](images/gambar-3.png)

Apa yang tergambar: persentase nilai transaksi kumulatif (tegak) yang dipegang pelanggan teratas (mendatar). Garis putus-putus menunjukkan pembagian merata.

Rentang data: 5.000 pelanggan dan Rp 11,10 miliar nilai transaksi setelah pembersihan, per 2026-03-31.

Yang terlihat: kurva merah berada di 28,7% pada 8% pelanggan teratas dan 49,2% pada 20%. Pada 20% pelanggan teratas, kurva berada di bawah 80%.

Ukuran segmen bergantung pada tanggal acuan, tetapi arah rekomendasi tidak. Analisis tiga bulan lebih awal (data dan acuan 2025-12-31) menghasilkan Champions 83, Loyal 2.222, At Risk 226, dan Lost 2.469, dari 5.000 pelanggan. Dari 2.222 Loyal itu, 857 menjadi At Risk pada 2026-03-31. Jumlah itu 95% dari 900 At Risk saat ini. Dugaan saya sebelum menjalankan, bahwa Loyal menyusut, ternyata salah. Saya menghitung efek frekuensi dari riwayat lebih pendek dan melupakan efek recency. Perbandingan ini memakai riwayat 12 bulan untuk acuan Desember dan 15 bulan untuk acuan Maret. Dengan jendela 12 bulan yang sama untuk keduanya, segmen Maret menjadi 377 Champions, 1.117 Loyal, 892 At Risk, dan 2.614 Lost (termasuk 28 pelanggan tanpa transaksi di jendela itu), dan perpindahan Loyal ke At Risk menjadi 850. Ke-857 pelanggan itu tidak memiliki transaksi sepanjang Januari sampai Maret 2026, jadi mereka keluar dari Loyal karena Recency melewati 90 hari. Panjang jendela hanya menentukan apakah mereka masuk At Risk atau Lost: dengan jendela 12 bulan, 850 tetap At Risk dan 7 masuk Lost karena transaksinya di jendela itu kurang dari lima. Angka segmen utama tetap 400, 1.100, 900, dan 2.600; jendela 12 bulan yang sama dipakai khusus untuk menguji perpindahan pelanggan antara dua tanggal acuan.

| Jumlah pelanggan (dari 5.000) | Champions | Loyal | At Risk | Lost |
|---|---|---|---|---|
| Acuan 2025-12-31 | 83 | 2.222 | 226 | 2.469 |
| Acuan 2026-03-31 | 400 | 1.100 | 900 | 2.600 |

| Segmen 2025-12-31 (baris) ke segmen 2026-03-31 (kolom) | Champions | Loyal | At Risk | Lost | Jumlah |
|---|---|---|---|---|---|
| Champions | 83 | 0 | 0 | 0 | 83 |
| Loyal | 305 | 1.060 | 857 | 0 | 2.222 |
| At Risk | 11 | 40 | 43 | 132 | 226 |
| Lost | 1 | 0 | 0 | 2.468 | 2.469 |
| Jumlah | 400 | 1.100 | 900 | 2.600 | 5.000 |

| Pelanggan aktif per kuartal (data bersih) | 2025 Q1 | 2025 Q2 | 2025 Q3 | 2025 Q4 | 2026 Q1 |
|---|---|---|---|---|---|
| Pelanggan aktif | 3.953 | 3.935 | 4.013 | 3.954 | 2.789 |
| Total nilai (Rp miliar) | 2,19 | 2,21 | 2,28 | 2,24 | 2,18 |

**Gambar 4. Ukuran segmen bergantung pada tanggal acuan (variasi 2025-12-31)**

![gambar 4](images/gambar-4.png)

Apa yang tergambar: jumlah pelanggan tiap segmen dengan pipeline dan aturan identik pada dua tanggal acuan, 2025-12-31 (abu) dan 2026-03-31 (merah).

Rentang data: 5.000 pelanggan di kedua tanggal. Transaksi bersih sampai masing-masing tanggal.

Yang terlihat: batang abu Champions (83) dan At Risk (226) jauh lebih pendek daripada batang merahnya (400 dan 900). Loyal satu-satunya segmen yang menyusut (2.222 menjadi 1.100).

## Apa yang berubah pada keputusannya

Pertanyaan rapat bergeser. Sebelumnya: berapa besar voucher untuk semua orang. Sekarang: kelompok mana yang menerima anggaran terpusat, dan atas dasar apa. Anggaran yang sama kini membiayai dua program.

Program pertama: apresiasi non-diskon untuk 400 Champions. Mereka bermedian 3 hari sejak transaksi terakhir, jadi aktif tanpa dibayar. Usulan awal porsinya 40% anggaran, Rp 150.000 per orang, lima kali hasil bagi rata.

Program kedua: uji win-back terukur untuk 900 pelanggan At Risk. Pelanggan dibagi acak: 720 menerima pesan win-back yang sama, dan 180 (20%) tidak menerima pesan win-back sebagai pembanding. Usulan awal porsinya 40% anggaran. Hasil uji menentukan skala kuartal berikutnya.

Loyal (1.100 orang) dijaga minimal dengan 15% anggaran. Cadangan pengukuran 5%. 2.600 pelanggan Lost tidak mendapat anggaran kampanye; separuhnya yang masih aktif dipantau di segmentasi berikutnya karena paling dekat naik ke Loyal. Porsi ini usulan awal, bukan hasil hitungan data. Champions dan At Risk mendapat porsi sama karena data belum menunjukkan mana yang lebih menguntungkan; hasil uji win-back yang menggeser porsi kuartal berikutnya. Segmentasi dijalankan ulang tiap kuartal dengan pipeline identik.

| Segmen (per 2026-03-31) | Pelanggan | Peran dalam anggaran | Porsi usulan | Per kepala |
|---|---|---|---|---|
| Champions | 400 (8,0%) | Apresiasi non-diskon: akses awal produk, layanan prioritas | Rp 60 jt (40%) | Rp 150.000 |
| At Risk | 900 (18,0%) | Uji win-back. 180 orang (20%) tidak menerima pesan win-back sebagai pembanding | Rp 60 jt (40%) | Rp 83.333 per penerima (720) |
| Loyal | 1.100 (22,0%) | Dijaga dengan usaha minimal (komunikasi rutin) | Rp 22,5 jt (15%) | Rp 20.455 |
| Lost | 2.600 (52,0%) | Tidak mendapat anggaran kampanye | Rp 0 | Rp 0 |
| Cadangan |  | Pengukuran hasil uji | Rp 7,5 jt (5%) |  |

Yang akan saya ukur sesudahnya. Rekomendasi ini belum punya hasil, jadi saya menyatakan cara mengetahuinya. Tiga ukuran ditetapkan sekarang, sebelum program berjalan.

- Pertama, selisih persentase pelanggan yang kembali bertransaksi dalam 90 hari setelah kiriman pertama, antara 720 penerima dan 180 pembanding. Yang dibaca adalah selisihnya, bukan jumlah yang kembali: saat promosi dikirim ke semua pelanggan, 183 dari 226 At Risk per 2025-12-31 (81%) kembali bertransaksi di kuartal berikutnya. Angka ini hasil historis dengan promosi, bukan tingkat kembali tanpa kampanye. Dengan asumsi perencanaan tingkat kembali sekitar 81%, pembagian 720 dan 180, uji dua sisi 5%, dan daya 80%, rancangan ini baru cukup untuk mendeteksi selisih sekitar 8 sampai 9 poin persentase; efek yang lebih kecil berisiko tidak terdeteksi.
- Kedua, berapa dari 400 Champions masih Champions saat segmentasi diulang di akhir kuartal berikutnya. Ukuran ini sekaligus menguji apakah lonjakan Maret 2026 berulang.
- Ketiga, selisih nilai transaksi per pelanggan antara penerima dan pembanding, lalu biaya per pelanggan tambahan yang kembali. Angka ini baru ada setelah ukuran pertama terbaca.

Ketiganya dibaca pada tanggal yang ditetapkan bersama programnya, bukan dipilih setelah angka terlihat.

## Batas dan telusur

- Seluruh angka menggambarkan perilaku sampai 2026-03-31. Rekomendasi mengasumsikan kuartal berikutnya menyerupai kuartal lalu, padahal kuartal terakhir sendiri tidak menyerupai kuartal sebelumnya. Sepanjang 2025 transaksi berkisar 3.011 sampai 3.459 per bulan; Januari dan Februari 2026 hanya 2.235 dan 2.009, lalu Maret melonjak ke 4.404. Total nilai kuartal terlihat datar karena Maret menutup dua bulan sebelumnya. At Risk terbentuk di jendela ini (226 per 2025-12-31, 456 per 2026-02-28, 900 per 2026-03-31). Penyebabnya tidak diketahui; pertanyaan pertama untuk tim data adalah apakah pencatatan Januari dan Februari 2026 lengkap.
- Rp 2,74 miliar adalah nilai historis, bukan proyeksi pemulihan. Status 400 Champions juga bertumpu pada Maret 2026; tanpa bulan itu hanya 285 yang lolos ambang Rp 5 juta.
- Garis antar-segmen adalah keputusan analisis. Menggeser ambang Frequency Loyal dari 8 ke 6 memindahkan 824 pelanggan. Menggeser ambang Recency Champions dari 30 ke 45 hari memindahkan nol pelanggan.

| Ambang digeser (jumlah pelanggan per segmen) | Champions | Loyal | At Risk | Lost | Berpindah |
|---|---|---|---|---|---|
| Resmi | 400 | 1.100 | 900 | 2.600 |  |
| Recency Champions 30 ke 45 hari | 400 | 1.100 | 900 | 2.600 | 0 |
| Frequency Loyal 8 ke 6 transaksi | 400 | 1.924 | 900 | 1.776 | 824 |
| Monetary Champions Rp 5 jt ke Rp 4 jt | 452 | 1.048 | 900 | 2.600 | 52 |
| Frequency At Risk 5 ke 4 transaksi | 400 | 1.100 | 1.289 | 2.211 | 389 |

| Angka | Asalnya |
|---|---|
| 48.130 transaksi bersih | Pipeline empat tahap atas tabel transaksi: 50.980 ke 48.580 ke 48.230 ke 48.180 ke 48.130. Dibuang: duplikat 2.400, nilai kosong 350, tak positif 50, melewati acuan 50. |
| 400 / 1.100 / 900 / 2.600 | Agregasi per pelanggan lalu klasifikasi ambang. Kueri inti ditampilkan utuh di bawah. |
| 28,7% dan 24,7% pangsa nilai | Jumlah nilai transaksi per segmen dibagi total Rp 11,10 miliar. |
| Median 3 / 112 hari; 22 / 11 transaksi | Median per segmen atas kolom Recency dan Frequency per pelanggan. |
| 49,2% pada 20% teratas | Nilai kumulatif pelanggan yang diurutkan dari belanja terbesar. |
| Rp 150.000 dan Rp 30.000 per orang | Aritmetika: Rp 60 juta dibagi 400, dan Rp 150 juta dibagi 5.000. Ini bukan temuan data. |

```sql
WITH deduped AS (
  SELECT DISTINCT TransactionID, CustomerID, TransactionDate, TotalValue, ProductCategory
  FROM transactions                                     -- 50.980 -> 48.580
), bernilai AS (
  SELECT * FROM deduped WHERE TotalValue IS NOT NULL    -- 48.580 -> 48.230
), positif AS (
  SELECT * FROM bernilai WHERE TotalValue > 0            -- 48.230 -> 48.180
), bersih AS (
  SELECT * FROM positif
  WHERE TransactionDate <= toDate('2026-03-31')         -- 48.180 -> 48.130
), profil AS (
  SELECT CustomerID,
         dateDiff('day', max(TransactionDate), toDate('2026-03-31')) AS recency,
         count() AS frequency, sum(TotalValue) AS monetary
  FROM bersih GROUP BY CustomerID                       -- 5.000 pelanggan
)
SELECT
  multiIf(                                              -- urutan cabang disengaja
    recency <= 30 AND frequency >= 15 AND monetary > 5000000, 'Champions',
    recency <= 90 AND frequency >= 8,                        'Loyal',
    recency > 90  AND frequency >= 5,                        'At Risk',
                                                          'Lost') AS segmen,
  count() AS pelanggan, sum(monetary) AS nilai
FROM profil GROUP BY segmen ORDER BY pelanggan DESC
```

Menjalankan ulang. Kueri lengkap, berkas data, dan catatan keputusan tersimpan di https://drive.google.com/drive/folders/1nfn1i2-QGgt1n8RW9PLb0VgzEM8JM8xP. Ada tiga langkah. Muat transactions.csv ke tabel transactions. Jalankan kueri di atas (atau 1-Kueri SQL.sql) apa adanya. Cocokkan angka tiap tahap pembersihan dengan 50.980 ke 48.580 ke 48.230 ke 48.180 ke 48.130, dan keempat segmen dengan 400, 1.100, 900, dan 2.600. Tanggal acuan terkunci sebagai literal di dalam kueri, jadi hasilnya sama kapan pun dijalankan. Angka pola bulanan, Champions per bulan, dan dua kelompok Lost ada di Section 6 berkas kueri dan di 6-Data Grafik. Perbandingan jendela 12 bulan ada di Section 7.
