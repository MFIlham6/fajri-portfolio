**Dua daftar cabang yang sama-sama benar, satu berkas: menyusun layar yang menyatakan acuannya**

Sebuah distributor suku cadang hendak membagi Rp 6 miliar bonus kepala cabang dan Rp 12 miliar anggaran pemasaran dari peringkat kinerja 24 cabang. Dua peringkat beredar di rapat, keduanya dihitung dengan benar, dan juaranya berbeda. Saya menyusun satu layar yang menyebut acuan setiap panel, memisahkan cabang yang jawabannya sama pada acuan mana pun, dan menunjukkan dari mana perbedaan kedua daftar itu berasal.

Mochamad Fajri Ilham Nurdin, November 2026. Datanya sintetis; nama perusahaan rekaan. Berkas data, skrip hitung, dashboard, dokumen alasan acuan, dan memo: folder proyek di Google Drive.

## Konteks

**Perusahaan.** RodaNusa mendistribusikan suku cadang lewat 24 cabang di empat wilayah. Tahun buku Juli 2025 sampai Juni 2026 ditutup dengan pendapatan Rp 782,0 miliar, naik 12,9% dari Rp 692,5 miliar, dan 98,2% dari target jaringan Rp 796,2 miliar. Ukuran cabang sangat tidak sama: Surabaya membukukan Rp 98.048,5 juta, Kupang Rp 2.260,6 juta.

**Keputusan yang dipertaruhkan.** Bonus kepala cabang Rp 6 miliar dan anggaran pemasaran tahun depan Rp 12 miliar, keduanya diputuskan dari grafik yang ditayangkan di rapat penutupan tahun. Rapat itu berhenti di menit kedua belas: Direktur Penjualan menayangkan peringkat pertumbuhan tahunan dengan Madiun di puncak (+33,4%), Direktur Perencanaan menayangkan peringkat pencapaian target dengan Tasikmalaya di puncak (116,2%).

**Kenapa sulit.** Tidak ada angka yang salah. Kedua grafik memakai bentuk yang sama, batang mendatar terurut dalam persen, sehingga terbaca sebagai dua pendapat tentang satu hal. Keduanya mengukur tiap cabang dari titik nol milik cabang itu sendiri, dan tidak ada judul yang menyebutnya.

**Gambar 1. Dua daftar yang dibawa ke rapat**

![gambar 1](images/gambar-1.png)

*Panel Two lists di halaman Compare: empat teratas menurut pertumbuhan (kiri) dan menurut persen target (kanan). Perhatikan nama yang hanya muncul di satu daftar.*

**Data dan batasnya.** Tiga berkas: pendapatan dan unit terjual bulanan 24 cabang selama 36 bulan (864 baris), kota dan wilayah tiap cabang, serta berkas acuan berisi target tahun berjalan, pendapatan tahun lalu, pendapatan dua tahun lalu, dan tolok ukur pertumbuhan pasar per wilayah. Jumlah 12 bulan di berkas bulanan sama dengan berkas acuan di 72 dari 72 nilai. Tidak ada biaya operasi, harga, data pesaing, atau catatan pergantian kepala cabang. Definisi yang dipakai: pencapaian target = aktual ÷ target × 100 (Tasikmalaya 116,2%); selisih terhadap target = pencapaian − 100 (+16,2%), yang digambar sebagai jarak dari target; indeks FY24 = pendapatan tahun buku ini ÷ pendapatan FY24 × 100; tambahan rupiah = pendapatan tahun ini − tahun lalu. **Peran saya:** memilih acuan tiap panel, bentuk, urutan, dan tanda; pemeriksaan; dokumen alasan acuan; memo satu halaman.

## Kerangka dan pendekatan

Kelima acuan sudah tersedia sebagai kolom. Yang perlu diputuskan adalah acuan mana menjadi bingkai sebuah panel, mana yang menumpang sebagai tanda, dan mana yang tidak digambar karena mengulang panel lain. Sebelum memilih bentuk, saya menjawab satu pertanyaan untuk setiap acuan: apakah 24 batangnya diukur dari titik nol yang sama. Hanya tambahan rupiah yang menjawab ya.

| Keputusan | Yang dipilih | Alternatif yang ditolak | Alasan |
|---|---|---|---|
| Bingkai panel utama | Tambahan rupiah terhadap tahun lalu | Pencapaian target sendirian | Target terbesar 46 kali terkecil; tanpa pendamping rupiah, empat dari enam penambah terbesar tergambar gagal |
| Kesepakatan | Matriks 24 x 5, batas median tiap acuan | Lima grafik batang setara | Lima urutan berbeda tidak bisa ditelusuri lintas panel; matriks membuang besaran untuk mendapat pola per baris |
| Bentuk deviasi target | Panjang = persen, label = rupiah | Batang aktual dan target bersanding | Selisih Rp 4.719,9 juta Surabaya dan Rp 25,1 juta Kupang sama-sama tampak celah tipis |
| Urutan baris | Satu urutan untuk keempat panel: kelompok, lalu tambahan rupiah | Urutan per panel menurut nilainya | Satu urutan membuat satu baris per cabang terbaca lintas panel |
| Kontrol | Tidak ada | Pemilih acuan, filter wilayah | Enam kombinasi acuan dan satuan menempatkan tiga nama berbeda di puncak; filter mengubah median diam-diam |

**Pemeriksaan yang mengubah desain.** Pertama, urutan daftar pertumbuhan dan daftar pencapaian target saya bandingkan sebelum memasang keduanya. Untuk 21 cabang yang targetnya pendapatan tahun lalu × 1,15, keduanya identik (korelasi 1,000), jadi panel pertumbuhan dibatalkan dan diganti grafik dua daftar di atas. Kedua, selisih tolok ukur pasar berkorelasi 0,930 dengan pertumbuhan, jadi ia hanya tinggal sebagai kolom matriks. Ketiga, korelasi 0,015 antara pertumbuhan dan indeks pendapatan terhadap FY24, angka yang biasa dipakai sebagai alasan memberi indeks panel sendiri, ternyata dibentuk tiga titik (Pearson; tanpa ketiganya 0,882). Korelasi saya pakai sebagai pemeriksaan, bukan penentu panel: yang menentukan adalah pertanyaan keputusan yang dijawab tiap acuan. Keempat, sorotan merah di panel rupiah hilang saat dicetak abu-abu, dan batang lain saya buat lebih terang.

**Gambar 2. Nol dari setiap batang persen target**

![gambar 2](images/gambar-2.png)

**Gambar 3. Dua uji sebar sebelum memasang panel kedua**

![gambar 3](images/gambar-3.png)

*Lihat dua batang hitam di ujung kiri dan kanan grafik target; di grafik sebar kanan, tiga titik bernama yang berada jauh dari pita titik lainnya.*

## Temuan dan rekomendasi

1. **Sepuluh dari 24 cabang sepakat pada kelima acuan.** Bandung, Medan, Bekasi, Palembang, dan Bogor di atas median jaringan pada kelimanya; Banjarmasin, Cirebon, Samarinda, Jember, dan Manado di bawah median pada kelimanya. Posisi kesepuluhnya terhadap median konsisten, dan perbedaan antaracuan terpusat pada 14 cabang lainnya. Median adalah posisi relatif dalam jaringan, bukan standar keberhasilan, jadi kesepuluh cabang ini tetap dinilai untuk bonus dan anggaran.
2. **Kedua daftar berbeda karena tiga target yang disetel tangan.** 21 dari 24 target sama dengan pendapatan tahun lalu × 1,15, sehingga kedua daftar identik dari baris 5 sampai 24. Tasikmalaya (×1,020), Madiun (×1,280), dan Kupang (×1,240) yang membuat puncaknya berbeda. Dengan ×1,15, Tasikmalaya berada di 103,1% dan Madiun memimpin kedua daftar.
3. **Juara pencapaian target berada di peringkat 17 dari 24 dalam tambahan pendapatan.** Tasikmalaya menambah Rp 1.113,1 juta, peringkat 17 dari 24. Bandung, Surabaya, Palembang, dan Bogor terbaca meleset dari target padahal termasuk enam penambah terbesar; bersama mereka menambah Rp 30.433,9 juta, 34,0% dari pertumbuhan jaringan.
4. **Indeks pendapatan terhadap FY24 dan pertumbuhan berbeda di tiga cabang saja, dan justru di sana keputusannya.** Korelasi Pearson-nya 0,015 pada 24 cabang dan 0,882 tanpa Cirebon, Madiun, dan Kupang (korelasi peringkat Spearman 0,455 dan 0,842), jadi hubungannya peka terhadap tiga cabang itu, bukan tidak ada. Pendapatan ketiganya turun tahun lalu (−6,9%, −21,9%, −30,5%). Madiun tumbuh +33,4% dan berindeks 104,3; Kupang +25,4% dan 87,2. Cirebon tumbuh +0,6%, berindeks 93,7, semester keduanya −0,6%, dan unit terjualnya −5,5%.

**Gambar 4. Peringkat yang dipakai rapat: % target**

![gambar 4](images/gambar-4.png)

*Persen pencapaian target, urutan yang dibawa ke rapat. Perhatikan batang merah Tasikmalaya.*

**Gambar 5. Cabang yang sama, nol yang sama: tabel 24 cabang di dashboard**

![gambar 5](images/gambar-5.png)

*Halaman Compare, urutan baris tetap. Kolom pertama: tambahan rupiah terhadap tahun lalu; kolom kedua: jarak dari target sendiri, merah berarti di bawah target. Perhatikan baris Tasikmalaya (ungu) di kedua kolom, dan empat cabang di bawah 0 pada kolom kedua yang berada di enam teratas pada kolom pertama.*

**Rekomendasi.** Pencapaian target menjadi dasar penilaian bonus, dengan cara target disusun tertulis di panelnya. Sebelum nominal Rp 6 miliar dibagikan, manajemen memvalidasi dasar tiga target yang disetel tangan (siapa yang menetapkan, kapan disetujui, alasannya), memutuskan terbuka apakah ketiganya dibayar menurut target tertulis atau dasar ×1,15, dan menyepakati satu formula pembayaran (ambang, batas atas, kenaikan per poin) yang berlaku sama untuk semua cabang; kedua cara membuat ketiganya melampaui target, yang berubah urutannya. Untuk anggaran pemasaran, indeks pendapatan terhadap FY24 (FY24 = 100) memilah cabang yang belum kembali ke posisi historisnya (Cirebon dan Kupang), dan tambahan rupiah membaca kontribusi nominalnya; besarnya anggaran baru ditetapkan sesudah sebab penurunan, potensi pasar, margin, dan efektivitas pemasaran diperiksa, karena tidak semua penurunan bisa diatasi pemasaran. Pertumbuhan tahunan tidak dipakai untuk anggaran karena menyesatkan tepat pada cabang yang tahun lalu turun. Surabaya (meleset Rp 4.719,9 juta dari target terbesar, indeks 119,5) dan Cirebon (indeks 93,7 dan masih turun) memerlukan dua jenis perhatian yang berbeda.

**Batas.** Data tidak menjelaskan sebab dan tidak memuat biaya, jadi tidak ada klaim tentang cabang yang paling menguntungkan; tambahan rupiah adalah pendapatan, bukan laba. Target adalah keputusan perencanaan; pekerjaan ini menunjukkan akibat pengalinya pada gambar dan tidak menilai kewajarannya. Pendapatan jaringan naik 12,9% sementara unit terjual naik 5,5%, dan data tidak memisahkan harga dari pergeseran jenis barang.

## Lapisan bukti

**Gambar 6. Halaman Overview pada dashboard Power BI**

![gambar 6](images/gambar-6.png)

**Susunan dashboard.** Dashboard Power BI terdiri atas tiga halaman. Overview memuat dua angka jaringan (10 dari 24 cabang sepakat, pencapaian target 98,2%), tiga hal yang perlu dicek sebelum memutuskan, dan matriks 24 x 5. Compare memuat median tiap acuan, tabel 24 cabang (tambahan rupiah dan jarak dari target), serta dua daftar rapat. Branch merinci satu cabang. Di matriks, biru berarti di atas median dan kuning di bawah; merah menandai enam terbawah tiap acuan, lapisan prioritas yang menumpang pada kelompok di bawah median, sehingga sel merah selalu juga di bawah median. Dokumen alasan acuan ditulis untuk layar tunggal versi pertama (1600 x 900, tujuh elemen: judul, lima panel, kotak keputusan) dengan dua keadaan warna; versi Power BI memecahnya menjadi tiga halaman tanpa mengganti acuannya.

**Cara angka dihitung.** Tiga CSV dibaca scripts/hitung.js (Node.js): 864 baris bulanan dijumlah per tahun buku dan dicocokkan dengan acuan.csv (72 dari 72), lalu kelima acuan, median, kelompok, korelasi, dan peringkat ditulis ke data/hasil.json. Model Power BI dibangun dari CSV yang sama (tabel Monthly, Branch, dan Calendar dengan tahun buku Juli sampai Juni). Median memakai MEDIANX atas seluruh 24 cabang, sehingga memilih satu cabang tidak menggesernya, dan skrip pembangun mencetak ulang angka kunci (Rp 782.011,4 juta, 98,2%, median kelima acuan, 10 dari 24) untuk dicocokkan dengan hasil.json sebelum halaman disusun.

| Pemeriksaan | Hasil | Yang teramati dan diperbaiki |
|---|---|---|
| Angka acuan dihitung ulang dari data bulanan | Lulus | 72 dari 72 nilai sama; seluruh angka materi kasus yang dikutip cocok |
| Acuan dan satuan di judul tiap panel | Lulus | Panel 3 dan 4 memuat peringatan nol per cabang |
| Korelasi panel berdampingan | Lulus, dengan catatan | 0,015 peka terhadap tiga cabang; dicatat di dokumen alasan acuan |
| Render abu-abu | Gagal, diperbaiki | Sorotan Tasikmalaya di panel 2 sama gelap dengan batang lain |
| Uji "sebut acuannya" pada pembaca baru | Belum | Menunggu pembaca yang tidak ikut membangun |

**Serah terima.** Dua hal tidak boleh diubah tanpa mengubah judul panelnya: urutan baris bersama (kalau tiap panel diurutkan sendiri, keempat panel kembali menjadi empat daftar), dan batas median jaringan (filter wilayah mengubahnya). Setiap tahun buku, periksa lagi berapa target yang memakai pengali baku; kalau semua target memakai rumus yang sama, daftar pertumbuhan dan daftar target akan identik seluruhnya.

Menyusun ulang 24 cabang pada acuan yang nolnya sama, menunjukkan bahwa posisi 10 cabang konsisten pada kelima acuan dan bahwa dua daftar yang memacetkan rapat hanya berbeda karena tiga target yang disetel tangan, lalu memasangkan acuan penilaian untuk bonus Rp 6 miliar dan alat pilah untuk anggaran Rp 12 miliar, masing-masing dengan syarat sebelum dipakai.
