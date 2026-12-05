**Prioritas Cabang Lebaran Hendak Disusun dari Ekspor Kasir, Padahal Totalnya Membengkak 23,6%**

Analisis penjualan ritel, jaringan sepuluh cabang, Spreadsheet, 4.112 baris bersih 2025 dari 5.145 baris mentah

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, mfajriilhamn@gmail.com

*Catatan data: angka di bawah dihitung dari dataset simulasi yang meniru pola penjualan ritel multi-cabang. Ini bukan data perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Ringkasan

Jaringan ritel sepuluh cabang perlu menentukan cabang mana yang disiapkan lebih dulu untuk periode belanja terbesarnya. Bahannya satu ekspor mentah dari sistem kasir. Kalau berkas itu langsung dijumlahkan, totalnya 23,6% lebih tinggi daripada total 2025 sebelum pembersihan baris, karena ekspor ikut memuat baris di luar 2025. Analisis ini memisahkan masalah periode dari masalah kualitas data, lalu mengecek kesimpulan mana yang tetap berlaku setelah keduanya dibereskan. Hasilnya, hanya dua cabang yang unggul jelas dari penjualan setahun. Keunggulan itu belum cukup untuk menentukan stok dan staf Lebaran, karena urutan cabang di bulan Ramadan berbeda dan jumlah baris tiap cabang hampir sama.

## Kenapa laporan ini ada

Dalam skenario kasus ini, kepala operasional harus memutuskan cabang mana yang mendapat stok dan staf tambahan lebih dulu, serta kapan promo dijalankan. Waktunya satu malam, tanpa tim analis dan tanpa laporan pembanding. Kalau urutannya dibaca dari total mentah, hasilnya ikut memasukkan Rp 4,78 miliar dari baris di luar periode dan menempatkan cabang yang salah di peringkat 3.

## Data

Ekspor sistem kasir: 5.145 baris, sembilan kolom, sepuluh cabang, empat kategori produk. Tanggalnya mencakup sampai 2026, melewati periode yang ditanyakan. Tidak ada kolom biaya, penanda promo, data stok, atau ID transaksi, dan data yang relevan hanya satu tahun.

## Yang dikerjakan

1. Periode dibatasi lebih dulu, baru kualitas data diperiksa. Alasannya: baris di luar periode menambah total 23,6%, sedangkan seluruh baris bermasalah di dalam 2025 hanya 1,09% (keduanya dihitung terhadap total mentah 2025).
2. Anomali dicek dengan membandingkan Qty × Price dengan TotalSales. Kolom TotalSales tidak memuat satu pun nilai minus, padahal tujuh baris punya Qty atau Price minus. Kalau hanya TotalSales yang dicek, ketujuh baris itu lolos.
3. Bulan dibandingkan dengan rata-rata per hari kalender. Total bulanan tidak adil untuk Februari yang hanya 28 hari.
4. Setiap kesimpulan dicek ulang: efek awal bulan dipecah per bulan dan dibandingkan dengan lima jendela tanggal lain, peringkat bulan dicek dengan median dan sebaran harian, lonjakan awal bulan dicek dengan komposisi produk, dan urutan cabang dicek di Maret 2025 (Ramadan). Semua pengecekan ini ada di tab Uji Keputusan.

**Gambar 1. Total membengkak hampir seperempat karena periodenya tidak dibatasi.**

![gambar 1](images/gambar-1.png)

*Langkah dari total ekspor mentah 5.145 baris ke total bersih 2025 (Rp juta). Batang baris di luar 2025 jauh lebih tinggi daripada dua batang baris bermasalah (duplikat dan baris tidak konsisten).*

**Gambar 2. Hanya dua cabang teratas yang terpisah jelas dari cabang lain.**

![gambar 2](images/gambar-2.png)

*Penjualan bersih 2025 per cabang, satu titik per cabang, dari 4.112 baris. Jarak antara titik biru Medan dan titik abu-abu tertinggi, Surabaya Central, jauh lebih lebar daripada jarak antartitik abu-abu.*

**Gambar 3. Februari tampak lemah dari total bulanan, tapi kuat dari rata-rata harian.**

![gambar 3](images/gambar-3.png)

*Selisih tiap bulan 2025 terhadap rata-ratanya, dihitung dari total bulanan dan dari rata-rata per hari kalender, dari 4.112 baris. Februari ada di bawah nol menurut total (batang abu-abu), tapi di atas nol menurut rata-rata harian (batang biru). Sebelas dari dua belas bulan berganti peringkat, tapi selain Februari, pergeserannya hanya satu atau dua posisi. Peringkat lengkap ada di tabel bawah tab Dashboard. Variasi penjualan harian cukup besar, jadi peringkat bulan dibaca sebagai indikasi.*

**Gambar 4. Tanggal 1 sampai 5 dan 21 sampai 25 sama-sama di atas rata-rata harian.**

![gambar 4](images/gambar-4.png)

*Selisih rata-rata harian tiap jendela tanggal terhadap rata-rata harian seluruh 2025, dari 4.112 baris. Batang biru tanggal 1 sampai 5 dan 21 sampai 25 hampir sama panjang. Pada tingkat signifikansi 5%, selisih tanggal 1 sampai 5 terhadap sisa bulan belum terbukti signifikan (uji t Welch, t = 1,61, p = 0,11). Pecahan per bulan, termasuk lonjakan Februari dan November, ada di tabel data tab Dashboard.*

## Temuan

1. Yogyakarta (Rp 2.456,3 juta) dan Medan (Rp 2.392,3 juta) unggul Rp 321,9 juta dari peringkat 3. Lima cabang berikutnya hanya terpaut Rp 119,4 juta, lebih sempit dari celah di atasnya dan dari celah Rp 155,6 juta ke peringkat 8. Peringkat 8 dan 9 berselisih Rp 18,6 juta, lalu Makassar Rp 188,6 juta di bawahnya.
2. Keunggulan Yogyakarta dan Medan datang dari rata-rata nilai penjualan per baris (Rp 5,7 dan 5,6 juta, cabang lain Rp 4,3 sampai 5,0 juta). Jumlah barisnya mirip cabang lain (369 sampai 430), tapi tanpa ID invoice, baris belum tentu sama dengan transaksi atau beban kerja. Karena itu peringkat rupiah dan kesiapan operasional dipisah.
3. Di Maret 2025 (Ramadan, Idulfitri 31 Maret), Semarang teratas dengan Rp 261,3 juta, disusul Yogyakarta dan Medan, sementara Surabaya Central turun ke peringkat 7. Tiap cabang hanya punya 29 sampai 40 baris di bulan itu.
4. Dari 5.145 baris, 1.000 berada di luar periode, senilai Rp 4.776.925.000: 995 baris Januari sampai Maret 2026 dan 5 baris bertanggal tersebar.
5. Tujuh baris 2025 punya Qty atau Price minus, tapi TotalSales tetap positif, senilai Rp 144.287.500. Lima Qty minus, polanya mirip retur; dua Price minus, mirip salah tanda. Anomali ini tidak terlihat kalau hanya kolom TotalSales yang diperiksa.
6. Pembersihan hanya mengubah total 1,09%, tapi cukup untuk menukar dua pasang peringkat cabang yang berselisih Rp 31,4 juta dan Rp 18,6 juta.
7. Februari ada di peringkat 9 menurut total bulanan, tapi di peringkat 2 menurut rata-rata harian. Menurut median harian, Februari di peringkat 5, karena rata-ratanya terangkat oleh beberapa hari dengan penjualan tinggi. Februari tetap tidak tepat disebut bulan sepi. Januari teratas menurut ketiga ukuran, tapi variasi penjualan harian cukup besar, jadi perbedaan rata-rata antarbulan diperlakukan sebagai indikasi, bukan bukti bahwa bulan tersebut konsisten lebih tinggi.
8. Tanggal 1 sampai 5 rata-rata 13,7% lebih tinggi dari sisa bulan, tapi tanggal 21 sampai 25 hampir sama kuatnya (+10,2% dari rata-rata semua hari, tanggal 1 sampai 5 +11,2%). Lonjakan awal bulan hampir seluruhnya berasal dari Februari dan November, dan rata-rata nilai penjualan per barisnya hampir dua kali lipat (Rp 8,5 dan 8,1 juta, sisa bulan sekitar Rp 4,5 juta). Qty per baris hampir sama, sedangkan porsi baris Electronics naik dari sekitar 22% ke 35 sampai 37%. Sepanjang 2025, satu baris Electronics bernilai rata-rata Rp 15,9 juta dan kategori lain Rp 1,4 juta, jadi pergeseran porsi ini sudah cukup untuk menaikkan rata-rata per baris. Di awal Februari dan November, baris Electronics sendiri juga bernilai lebih tinggi (Rp 19,9 sampai 21,7 juta, sisa bulan Rp 15,4 sampai 16,1 juta). Tanpa dua bulan itu, awal bulan 2,5% lebih rendah. Pada tingkat signifikansi 5%, selisih awal bulan terhadap sisa bulan (uji t Welch, t = 1,61, p = 0,11) dan akhir pekan terhadap hari kerja (+4,0%, t = 0,56, p = 0,58) belum terbukti signifikan. Ini belum berarti efeknya tidak ada, tapi datanya belum cukup untuk menetapkan jadwal promo.

## Apa yang berubah pada keputusannya

Kalau dibaca dari total mentah, sepuluh cabang akan diurutkan sebagai sepuluh tingkat prioritas, Surabaya East ada di peringkat 3, dan Februari terlihat seperti bulan sepi. Setelah data dibersihkan, hanya dua cabang teratas yang cukup jauh untuk jadi prioritas awal evaluasi Lebaran. Lima cabang di tengah (peringkat 3 sampai 7) hanya terpaut Rp 119,4 juta, jadi diperlakukan sebagai satu kelompok prioritas. Alokasi stok dan staf belum bisa diturunkan dari angka ini, karena urutan Ramadan berbeda dan jumlah baris tiap cabang hampir sama. Untuk promo, tanggal 1 sampai 5 dan 21 sampai 25 perlu diuji bersamaan sebelum salah satunya dijadikan aturan.

## Batas

Tidak ada data biaya, jadi tidak ada kesimpulan soal profitabilitas. Tidak ada penanda promo, jadi penyebab lonjakan Februari dan November tidak bisa dipastikan. Tanpa ID invoice atau pelanggan, jumlah pembeli tidak terlihat, jadi dugaan gajian belum bisa diterima atau ditolak. Urutan cabang di Maret 2025 hanya berdasar 29 sampai 40 baris per cabang. Tidak ada data stok atau ID transaksi, jadi kebutuhan stok dan staf belum bisa dihitung. Satu tahun data belum cukup untuk menyatakan pola musiman. Baris tidak konsisten dikeluarkan sebagai asumsi pembersihan. Kalau ternyata retur sah, nilainya harus dicatat minus, dan Surabaya East turun dari peringkat 4 ke peringkat 7. Dua cabang teratas tidak berubah.

## Telusur

Workbook tujuh tab dengan seluruh rumus terbuka, termasuk Cleaning Log yang mencatat dampak rupiah tiap langkah pembersihan, tab Dashboard, dan tab Uji Keputusan untuk pengecekan tambahan. Catatan keputusan memuat asumsi dan data yang dikeluarkan.
