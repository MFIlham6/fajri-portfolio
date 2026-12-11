**Ambang Pemesanan Hanya Menyisakan Cadangan Dua Hari, Padahal Daftarnya Disusun Seminggu Sekali**

Analisis persediaan, jaringan distribusi tiga gudang, Spreadsheet, lingkup 361 SKU bersih dari 401 baris mentah, waktu pengerjaan: 24 jam

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, direvisi Desember 2026, mfajriilhamn@gmail.com

*Catatan data: angka di bawah dihitung dari dataset simulasi yang meniru pola persediaan jaringan distribusi. Ini bukan data perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Ringkasan

Sebuah jaringan distribusi menyusun pesanan mingguan dari daftar yang dihasilkan sistem persediaan. Setelah tiga produk kosong di rak hampir seminggu tanpa pernah muncul di daftar, ambang pemesanan dihitung ulang dari bahannya. Rumus sistem ternyata hanya menyisakan cadangan dua hari penjualan di atas waktu tunggu, padahal daftar diperiksa seminggu sekali, sehingga barang yang lolos dari satu daftar bisa habis sebelum daftar berikutnya. Kasus ketiga produk itu tidak bisa diperiksa karena tidak teridentifikasi di berkas. Pekerjaan ini menghasilkan tindakan untuk dua penerima: 84 barang yang harus ditangani minggu itu dalam tiga kelompok, termasuk 15 barang berstok minus dan satu barang berharga kosong yang sempat terbuang saat pembersihan, dan satu rumus yang perlu diganti di sistem.

## Kenapa laporan ini ada

Daftar pesanan mingguan menentukan barang apa yang dipesan, dan kekosongan di rak berarti penjualan yang tidak terlayani sekaligus keluhan dari toko. Kepala gudang meminta daftar barang yang stoknya menipis sebelum rapat pengadaan, dengan anggapan cukup menyaring kolom ambang yang sudah tersedia. Yang membuat kejadian sebelumnya membingungkan: ketiga produk yang kosong tidak pernah muncul di daftar dengan peringatan apa pun.

## Data

Ekspor sistem persediaan per satu tanggal: sekitar empat ratus baris, lima belas kolom, tiga gudang, lima kategori produk. Tersisa 361 baris setelah empat puluh baris dibuang karena duplikat, stok negatif, harga kosong atau nol, dan waktu tunggu kosong. Aturan itu dibuat untuk menghitung nilai persediaan, jadi untuk keputusan pesan ulang 32 barang yang dibuang dinilai ulang. Tidak ada biaya penyimpanan, riwayat kehabisan stok, pesanan dalam perjalanan, catatan keandalan pemasok, maupun riwayat perubahan sistem, dan penjualan harian sudah berupa rata-rata sehingga sebarannya tidak diketahui.

## Yang dikerjakan

Kolom data dipisahkan lebih dulu menjadi nilai pengamatan dan hasil perhitungan sistem. Kolom hasil perhitungan, seperti ReorderPoint, dihitung ulang dari bahannya di kolom bantu, sementara nilai aslinya dipertahankan agar keduanya bisa dibandingkan. Setelah terlihat bahwa seluruh baris menyimpang ke arah yang sama, hubungan antar-kolom ditelusuri untuk menemukan rumus yang dipakai sistem. Dampaknya dihitung dalam jumlah barang dan dipisah menurut seberapa mendesak, lalu setiap aturan ambang diuji terhadap jeda tujuh hari antar-daftar. Beberapa pendekatan sengaja tidak dipakai: menganggap data benar karena tiga aturan konsistensi antar-kolom lolos, karena konsistensi hanya membuktikan semua angka lahir dari satu aturan; melaporkan rata-rata rasio 1,376 sebagai pengali sistem, karena tidak satu barang pun memakai angka itu; dan memakai peringkat gudang sebagai penjelasan, karena rumusnya sama di ketiga gudang. Barang berstok minus juga tidak dibuang dari keputusan pengadaan, karena saldo minus tidak mewakili stok fisik yang ada; penyebabnya belum diketahui, jadi saldonya perlu dicek fisik dan direkonsiliasi. Mengganti "+ 2" dengan "× 2" saja ikut ditolak, karena dengan daftar mingguan 32 barang berwaktu tunggu pendek masih berisiko habis.

**Gambar 1. Tidak satu pun barang punya ambang yang sesuai rumus pembanding.**

![gambar 1](images/gambar-1.png)

*Sebaran selisih antara ambang menurut rumus pembanding dan ambang yang tercatat di sistem, untuk 361 SKU bersih. Perhatikan bahwa seluruh batang berada di kelompok "short by", dan kelompok "equal or above" bernilai nol. Kedua rumus hanya sama pada waktu tunggu 2 hari, dan data tidak punya waktu tunggu 2 hari.*

**Gambar 2. Kekurangannya membesar justru saat waktu tunggu memanjang.**

![gambar 2](images/gambar-2.png)

*Seberapa jauh ambang tercatat berada di bawah rumus pembanding, dalam persen dari rumus pembanding, untuk tiap waktu tunggu, 361 SKU bersih. Perhatikan bahwa batangnya naik dari 16,7% pada 3 hari sampai 40,0% pada 10 hari.*

**Gambar 3. Dua kelompok barang yang butuh tindakan berbeda.**

![gambar 3](images/gambar-3.png)

*Jumlah SKU yang masuk daftar pesanan menurut dua aturan, ditambah kelompok kritis yang dihitung terpisah, dari 361 SKU bersih. Perhatikan batang abu-abu gelap paling bawah: kelompok kritis dihitung dengan aturan lain dan bukan bagian dari selisih 75.*

## Temuan

1. Tiga aturan konsistensi antar-kolom dipatuhi tanpa satu pun pelanggaran, sehingga seluruh pemeriksaan rutin melaporkan data yang bersih.
2. Dihitung ulang dengan rumus pembanding (permintaan selama waktu tunggu ditambah stok pengaman dari kolom sistem sendiri), ambang pemesanan lebih rendah pada 361 dari 361 barang, rata-rata kurang 24,9 unit. Angka 361 dari 361 mengikuti hubungan matematis kedua rumus, karena semua waktu tunggu di data lebih dari 2 hari; temuan utamanya adalah rumus yang dipakai sistem.
3. Rumus yang dipakai sistem bisa dilacak dan berlaku di seluruh baris: ambang = penjualan harian × (waktu tunggu + 2), sementara rumus pembanding setara dengan penjualan harian × (waktu tunggu × 2). Celah ambangnya naik dari 16,7% pada waktu tunggu 3 hari menjadi 40,0% pada 10 hari. Porsi barang yang terlewat ikut naik: 26,2% pada waktu tunggu 7 hari ke atas, 15,1% pada 5 hari ke bawah, tanpa kelompok 6 hari (p = 0,02).
4. Cadangan dua hari itu lebih pendek dari jeda tujuh hari antar-daftar. Dalam simulasi dengan penjualan harian tetap, 69 dari 75 barang yang belum masuk daftar akan habis sebelum pesanan minggu berikutnya tiba. Mengganti "+ 2" dengan "× 2" saja masih menyisakan 32 barang berwaktu tunggu 3 sampai 6 hari; aturan penjualan harian × maks(2 × waktu tunggu, waktu tunggu + 7) menutup semuanya dalam simulasi yang sama dan menambah 37 barang di atas 193 (total 230). Bagian + 7 menutup jeda daftar; bagian × 2 hanya berlaku untuk waktu tunggu di atas 7 hari dan menambah 5 barang dibanding + 7 saja. Tambahan nilai nominal di titik ambang Rp 954,7 juta, yang bukan kebutuhan kas.
5. Akibatnya daftar pesanan berisi 118 barang, sedangkan rumus pembanding menghasilkan 193, sehingga 75 barang (20,8%) belum muncul di daftar. Terpisah dari itu, 68 barang (18,8%) stoknya sudah di bawah kebutuhan selama waktu tunggu, dan irisan kedua kelompok nol. Nilai barang yang tidak tertutup stok pada 68 barang itu selama masa tunggu paling banyak Rp 66,7 juta; angka ini batas atas, bukan kerugian. Ditambah 15 barang berstok minus (total −274 unit), yang saldonya perlu dicek fisik dan direkonsiliasi sebelum pengadaan, dan satu barang berharga kosong yang stoknya sudah kritis; keduanya sempat terbuang saat pembersihan.

## Apa yang berubah pada keputusannya

Sebelum analisis, tim akan memesan dari daftar 118 barang seperti biasa, dan kekosongan berikutnya akan terjadi tanpa peringatan. Sesudahnya, keluarannya menjadi dua pekerjaan dengan penerima berbeda: 68 barang kritis dan satu barang berharga kosong yang butuh percepatan pengiriman atau pemindahan stok, serta 15 barang berstok minus yang dicek fisik dan direkonsiliasi lebih dulu, minggu itu juga, oleh tim pengadaan; dan satu rumus yang diganti di sistem, bertahap mulai dari waktu tunggu 3 sampai 5 hari (Rp 399,2 juta pada 159 barang) dan rumus MaxStock ditinjau bersamaan, oleh pemilik sistem persediaan. Pemisahan per gudang juga mengubah bentuk tindakannya: porsi barang yang terlewat karena rumus mirip di ketiga gudang (18,5% sampai 23,6%, tanpa bukti perbedaan), tetapi porsi barang kritis tertinggi ada di Jakarta (32 dari 68), sehingga tindakan mendesak dimulai dari sana tanpa perlu mengaudit rumus per gudang.

## Batas

Data tidak memuat tarif biaya penyimpanan, sehingga yang bisa dihitung hanya tambahan nilai nominal di titik ambang, yang juga bukan kebutuhan kas; aturan yang diusulkan berdasar rumus pembanding dan siklus mingguan, bukan hasil optimasi biaya. Angka barang yang habis sebelum daftar berikutnya berasal dari simulasi penjualan harian tetap, jadi menunjukkan risiko, belum jaminan. Kolom mana yang keliru, ReorderPoint atau SafetyStock, perlu dipastikan pemilik sistem. Angka Rp 66,7 juta adalah batas atas, karena perilaku pelanggan tidak tercatat. Penjualan harian berupa rata-rata dan waktu tunggu tercatat sebagai angka tetap, sehingga jumlah barang kritis adalah perkiraan, dan kecukupan cadangan untuk permintaan yang tidak stabil tidak bisa dinilai. Tanggal restock terakhir tidak cocok dengan penjualan harian pada 314 dari 355 barang, dan berkas tidak punya kolom pesanan dalam perjalanan. Uji antar-gudang menunjukkan keterkaitan, dan penyebab stok yang rendah di gudang Jakarta tidak ada di data.

## Telusur

Berkas kerja delapan lembar dengan seluruh rumus terbuka, catatan pembersihan yang juga mencatat tiga pemeriksaan konsistensi bernilai nol, kolom ambang asli dan kolom hitungan ulang bersebelahan, dua versi daftar pesanan dengan penanda selisihnya, rumus pengganti yang siap dipasang, tab uji keputusan yang menilai ulang barang yang dibuang dan menguji aturan ambang terhadap siklus mingguan, dan hasil tujuh pemeriksaan validasi.
