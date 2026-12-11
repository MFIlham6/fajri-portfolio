Studi Kasus: Waktu Tunggu Layanan Kesehatan

**Peringkat Cabang Bisa Muncul karena Kebetulan, dan Satu Unit Lebih Cepat yang Perlu Divalidasi**

Analisis waktu tunggu pasien, jaringan klinik delapan cabang, Spreadsheet, lingkup 744 kunjungan bersih dari 782 baris mentah, waktu pengerjaan: 24 jam

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, direvisi Desember 2026, mfajriilhamn@gmail.com

*Catatan data: angka-angka di bawah dihitung dari dataset yang dirancang meniru pola kunjungan klinik. Ini bukan data sebuah perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Konteks

Sebuah jaringan klinik dengan delapan cabang menerima keluhan berulang mengenai waktu tunggu pasien. Manajemen ingin tahu di mana persoalannya sebelum memutuskan menambah dokter. Ada dua risiko. Pertama, tenaga yang ditempatkan di cabang yang salah menjadi biaya berjalan yang tidak menyelesaikan keluhan. Kedua, analisis waktu tunggu hampir selalu berujung pada pertanyaan tentang tenaga medis tertentu, dan kesimpulan yang keliru di sana menempel pada seseorang. Data tidak mencatat jam kunjungan maupun jumlah dokter bertugas per sesi, padahal keduanya penjelasan paling wajar untuk antrean panjang.

## Pertanyaan

"Cabang mana yang waktu tunggunya paling lama? Kami mau prioritaskan penambahan dokter di situ."

## Pendekatan

Aturan pembersihan ditulis berurutan sebelum menghitung, termasuk pemeriksaan yang hasilnya nol dan pemeriksaan tumpang tindih antar-aturan. Sebaran data diukur lebih dulu untuk mengetahui berapa pengamatan yang dibutuhkan sebelum sebuah rata-rata layak dibandingkan. Setiap rata-rata ditulis bersama jumlah pengamatannya. Perbedaan antar-kelompok diuji dengan mengacak ulang label kelompok sambil mempertahankan ukurannya. Jumlah pengacakan berbeda menurut uji: 2.000 untuk cabang, departemen, dan tenaga medis, lalu 5.000 dan 20.000 untuk uji 37 unit, karena peluang yang diukur di sana jauh lebih kecil. Uji yang sama dijalankan pada setiap pengelompokan, termasuk yang hasilnya mendukung temuan. Kelompok yang menonjol sesudah data dibuka diuji terhadap semua kelompok sejenis sekaligus, lalu penjelasan lain dikendalikan satu per satu.

Empat pendekatan ditolak. Yang pertama, menyusun peringkat kelompok dan melaporkan yang teratas. Cara ini paling langsung menjawab pertanyaan, tetapi peringkat selalu bisa disusun, bahkan ketika semua kelompok setara. Yang kedua, menerima pengelompokan yang memisahkan paling tajam sebagai temuan. Kelompok yang lebih banyak berarti tiap kelompok lebih kecil, dan kelompok kecil lebih sering menghasilkan nilai ekstrem. Yang ketiga, menghitung hubungan antar-ukuran pada seluruh data. Kelompok kecil ikut menarik hubungan itu, sehingga kaitan semu terdengar seperti hasil pemeriksaan. Yang keempat, menyampaikan kesimpulan yang menyebut individu. Data memungkinkannya, tetapi penyebab perbedaannya tidak diketahui. Kekeliruan tentang anggaran bisa dikoreksi, sedangkan kekeliruan tentang seseorang belum tentu bisa.

## Temuan

1. Peringkat cabang bisa muncul karena kebetulan. Selisih cabang tertinggi dan terendah 4,0 menit, dan 31,8% dari 2.000 pengacakan label menghasilkan selisih sebesar itu atau lebih. Departemen menunjukkan pola yang sama (2,6 menit, 33,4%). Porsi pasien yang menunggu lebih dari 30 menit juga tidak berbeda (29,9% sampai 45,3% per cabang, chi-kuadrat p = 0,20).
2. Selisih antar-tenaga medis (16,8 menit, 0,7% pengacakan) datang dari satu unit, poli Umum Bekasi: 38 kunjungan, rata-rata 17,3 menit lawan 25,1 menit di unit lain. Karena unit ini terlihat sesudah data dibuka, ujinya mencakup ke-37 unit cabang dan departemen sekaligus: 0,13% dari 20.000 pengacakan menghasilkan unit mana pun yang menyimpang sejauh itu (0,1% pada 5.000). Durasi konsultasinya 13,3 menit, mirip poli Umum cabang lain, dan selisihnya tetap 7,3 menit sesudah durasi itu diperhitungkan.
3. Tanpa unit itu, perbedaan antar-tenaga medis tidak lagi bisa dibedakan dari kebetulan: rentangnya 12,9 menit dan 21,9% pengacakan mencapainya. Per orang, tidak ada yang menonjol sendirian setelah 39 tenaga diperhitungkan (8,2%). Unit itu hanya dilayani dua tenaga medis dengan hasil hampir sama (16,8 dan 17,7 menit), jadi efek unit dan efek orang belum bisa dipisahkan.
4. Volume yang tercatat belum cukup untuk menilai antrean, dan penjelasan lain belum terbukti. Log mencatat 1,6 kunjungan sehari untuk delapan cabang; 611 dari 676 hari-cabang hanya berisi satu kunjungan, dan waktu tunggu tidak naik di hari yang lebih ramai. Hari dalam pekan (p = 0,97), tren bulanan (−0,06 menit per bulan, p = 0,65), dan durasi konsultasi per kunjungan (+0,08) belum memberi bukti hubungan. Waktu tunggu mendekati distribusi seragam antara 5 dan 45 menit; karena datanya rekaan, pola ini bisa berasal dari cara data dibuat.

**Gambar 1. Rentang nyata dan batas hasil pengacakan, per pengelompokan**

![gambar 1](images/gambar-1.png)

*Batang biru adalah rentang nyata, batang abu-abu batas yang hanya dilampaui 5% pengacakan. Hanya pada tenaga medis batang biru melewati batas, dan selisih itu datang dari satu unit (Gambar 2).*

**Gambar 2. Rata-rata waktu tunggu 37 unit cabang dan departemen menurut jumlah kunjungannya**

![gambar 2](images/gambar-2.png)

*Satu titik mewakili satu unit. Jarak antara dua garis abu-abu makin lebar ketika jumlah kunjungan makin sedikit, karena rata-rata dari sedikit kunjungan lebih mudah bergeser karena kebetulan. Perhatikan titik merah muda: poli Umum Bekasi, satu-satunya unit di luar batas.*

**Gambar 3. Jumlah kunjungan tercatat per cabang per hari, delapan cabang**

![gambar 3](images/gambar-3.png)

*Satu batang menghitung hari-cabang, yaitu satu cabang pada satu tanggal. Dari 676 hari-cabang yang tercatat, 611 hanya memiliki satu kunjungan. Kelengkapan log perlu diverifikasi sebelum data dipakai untuk menilai beban layanan harian.*

## Jawaban

Tidak ada cabang yang berbeda secara berarti, jadi peringkat cabang tidak dipakai untuk menempatkan dokter. Satu unit, poli Umum Bekasi, lebih cepat dari yang lain. Sinyal ini perlu divalidasi sebelum ditiru, karena penyebabnya belum diketahui dan datanya 38 kunjungan dari dua tenaga medis.

## Rekomendasi

Jangan memakai peringkat cabang untuk alokasi tenaga, dan jangan menilai waktu tunggu per individu. Variasi antar-kunjungan (simpangan baku 11,5 menit) membuat rata-rata dari sedikit kunjungan tidak cukup untuk menilai kinerja tenaga medis secara adil. Validasi cara kerja poli Umum Bekasi: jadwal, antrean, pendaftaran, dan cara WaitTime dicatat. Tanyakan ke tim data apakah log memuat semua kunjungan. Kalau lengkap, catat jam kunjungan, jumlah dokter bertugas per sesi, dan cara WaitTime diukur selama tiga bulan; dengan sekitar 50 kunjungan per bulan, sebulan terlalu sedikit. Kalau sampel, tarik data lengkap dari sistem sumber. Telusuri juga sepuluh kunjungan yang konsultasinya berjalan tetapi pendapatannya tercatat nol (sekitar Rp1,6 juta bila memang belum dibayar).

## Batas

Penyebab sinyal poli Umum Bekasi belum diketahui, dan efek unit belum terpisah dari efek dua tenaga medisnya. Data ini rekaan: waktu tunggu mendekati distribusi seragam antara 5 dan 45 menit, jadi hasil operasionalnya perlu dicek ulang dengan data sistem. Hasil yang tidak signifikan berarti bukti belum cukup, bukan bukti bahwa hubungannya tidak ada. Rata-rata 24,7 menit belum bisa dinilai wajar atau tidak tanpa pembanding dari luar. Analisis ini sengaja tidak menyusun peringkat individu. Data memungkinkannya, tetapi penjelasan yang belum bisa diuji, yaitu penjadwalan, berada di kolom yang tidak pernah dikumpulkan.

## Telusur

| Kesimpulan | Kekokohan | Yang akan membatalkannya |
|---|---|---|
| Peringkat cabang tidak layak dipakai | Kokoh | Data baru yang membuat kurang dari 5% pengacakan mencapai selisih antar-cabang; sekarang 31,8% |
| Selisih antar-tenaga medis datang dari poli Umum Bekasi | Kokoh | Lebih dari 5% pengacakan ke 37 unit menghasilkan unit sejauh itu; sekarang 0,13% |
| Tidak ada tenaga medis yang menonjol sendirian | Kokoh | Kurang dari 5% pengacakan ke 39 tenaga mencapai penyimpangan terbesar; sekarang 8,2% |
| Durasi konsultasi tidak menjelaskan selisih poli Umum Bekasi | Sedang | Selisih unit hilang sesudah durasi konsultasi dikendalikan; sekarang tetap 7,3 menit (p = 0,0002) |
| Log memuat semua kunjungan | Belum diketahui | Tim data menyatakan log berupa sampel; sekarang 1,6 kunjungan sehari untuk delapan cabang |
| Penyebab sinyal poli Umum Bekasi | Tidak diketahui | Butuh jam kunjungan dan jumlah tenaga per sesi; keduanya tidak tercatat |

Artefak yang tersedia: workbook tujuh lembar dengan seluruh rumus terbuka. Catatan pembersihannya memuat empat aturan berurutan, tiga pemeriksaan bernilai nol, dan pemeriksaan tumpang tindih. Uji pengacakan berbasis rumus (50 ulangan per pengelompokan, dapat dijalankan ulang) diletakkan di bawah tabel tenaga medis, bersama tabel rentang pada empat ambang. Uji ke 37 unit dan 39 tenaga medis dijalankan dengan skrip (5.000 ulangan, diulang 20.000) dan hasilnya dicatat di tab Uji Keputusan. Semuanya bisa diberikan atas permintaan, dengan nama individu dan lokasi disamarkan.
