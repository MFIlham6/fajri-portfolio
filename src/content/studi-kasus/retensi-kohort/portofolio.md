Studi Kasus: Analisis Retensi Pelanggan Berlangganan

**Retensi Kohort Baru Tampak Runtuh 50 Poin, dan Sebagian Besar Penurunan Itu Artefak Jendela Pengamatan**

Analisis kohort dan retensi, perusahaan perangkat lunak berlangganan, Spreadsheet, lingkup lebih dari sepuluh ribu pengguna, 15 kohort bulanan, waktu pengerjaan: 24 jam

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, mfajriilhamn@gmail.com

*Catatan data: angka-angka di bawah dihitung dari dataset yang dirancang meniru pola langganan perangkat lunak. Ini bukan data sebuah perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Konteks

Sebuah perusahaan perangkat lunak berlangganan untuk usaha kecil-menengah, berumur dua tahun dengan empat paket dari gratis sampai korporat, sedang menyiapkan penggalangan dana putaran pertama. Pendirinya membutuhkan matriks retensi per kohort pendaftaran untuk materi presentasi. Angka yang runtuh saat ditanya balik akan merusak kepercayaan pada seluruh materi, dan presentasinya dijadwalkan minggu berikutnya. Data hanya memuat tanggal aktif terakhir, bukan riwayat aktivitas. Karena itu "bertahan" berarti jarak dari tanggal daftar ke tanggal aktif terakhir, dan definisi ini cenderung melebihkan.

## Pertanyaan

"Bikin matriks retensi per kohort. Investor mau lihat apakah kohort baru bertahan lebih baik daripada kohort lama."

## Pendekatan

Aturan pembersihan ditulis berurutan sebelum menghitung, termasuk pemeriksaan yang hasilnya nol. Kapan data diambil disimpulkan dari sebaran tanggal aktivitas, karena berkasnya tidak mencatatnya. Matriks disusun apa adanya lebih dulu supaya bentuk cacatnya terlihat, lalu sel di luar jendela pengamatan tiap kohort dikosongkan. Setiap perbedaan antar-kohort diuji dengan memperketat syarat pembandingnya, sisa selisihnya diuji pada bulan kalender yang sama, dan seluruh perhitungan diulang untuk pelanggan berbayar dan dengan satuan pendapatan.

Tiga pendekatan ditolak. Yang pertama, membaca satu kolom matriks dari kohort tertua ke termuda. Cara ini paling alami, tetapi urutannya mengikuti lamanya tiap kohort diamati, bukan kualitasnya. Yang kedua, menganggap sel terakhir yang terukur di tiap baris sudah final. Pengguna yang masih aktif bisa saja belum sempat tercatat aktif lagi menjelang tanggal potong. Yang ketiga, memakai jumlah pengguna sebagai satu-satunya ukuran. Pengguna gratis dan pelanggan terbesar memberi dampak yang sangat berbeda pada kelangsungan bisnis.

## Temuan

1. Hampir 40% pengguna tercatat aktif terakhir di bulan yang sama. Bulan itu adalah bulan data diambil, bukan gelombang berhenti. Jumlahnya dua kali lipat bulan sebelumnya, dan tidak ada satu pun aktivitas sesudahnya.
2. Matriks apa adanya memuat 47% sel yang tidak pernah diukur, tetapi tertulis sebagai nol. Nol-nol itu membentuk tangga yang rapi sempurna, keteraturan yang tidak mungkin lahir dari perilaku pelanggan.
3. Sebagian besar penurunan retensi bulan ketiga sebesar 50,2 poin antar-kohort adalah artefak. Rentangnya menyusut jadi 17,0, lalu 5,2, lalu 0,8 poin saat pembandingnya dibatasi ke kohort yang jendelanya setara, dan pola yang sama muncul di bulan pertama dan bulan keenam. Sisa selisihnya datang dari bulan kalender. Di antara enam kohort yang sebanding, kohort Mei dan Juni 2025 bertahan 87,7% di bulan ketiga dan kohort Januari sampai April 92,1% (angka gabungan, tertimbang jumlah pengguna; z = 4,5). Pada bulan kalender yang sama, kedua kelompok kehilangan pengguna dengan laju yang hampir sama: 5,7% lawan 5,9% sebulan (odds ratio Mantel-Haenszel 0,98, rentang 95% 0,88 sampai 1,11, p = 0,79). Itu berarti tidak ada bukti beda, belum berarti terbukti sama. Model yang hanya memakai bulan kalender memprediksi bulan ketiga 91,8% dan 87,9%, hampir tepat angka aktualnya. Kohort paruh kedua 2025 juga belum berbeda pada bulan yang sama (odds ratio 1,08, p = 0,15).
4. Laju kepergian bulanan semua kohort naik mengikuti kalender, dari 3,2% di Maret ke 10,3% di November 2025, dan pelanggan berbayar dari 0,5% ke 6,5%. Kenaikan ini bisa nyata, bisa juga artefak tanggal aktif terakhir: laju dikali sisa bulan sampai tanggal potong bertahan 0,29 sampai 0,45 selama tiga belas bulan. Pola ini menimbulkan dugaan efek pencatatan, tetapi belum membuktikannya. Data yang ada tidak bisa memilih di antara keduanya, jadi status langganan diminta sebelum presentasi.
5. Kohort tertua mempertahankan 52,2% pengguna di bulan kedua belas, 69,8% pelanggan berbayar, dan 76,0% pendapatannya. Pengguna gratis adalah 39,8% kohort itu, tetapi 62,0% dari yang pergi. Angka bulan kedua belas masih sementara karena baru berjarak dua bulan dari tanggal potong; di bulan kesembilan angkanya 71,1%, 86,5%, dan 90,8%. MRR di data adalah harga daftar paket, dan 58 akun Enterprise memegang 42,8% MRR kohort itu, jadi rentang 95% retensi pendapatan bulan kedua belas masih 70,6% sampai 81,3% (metode delta; bootstrap yang mengambil ulang akun utuh memberi 70,4% sampai 81,0%).

**Gambar 1. Matriks retensi apa adanya, 15 kohort × 15 kolom umur.**

![gambar 1](images/gambar-1.png)

*Perhatikan tepi tangganya: tiap baris ke bawah kehilangan tepat satu bulan pengamatan. Sel abu-abu adalah waktu yang belum berjalan, bukan retensi nol persen.*

**Gambar 2. Rentang retensi bulan ketiga antar-kohort pada empat tingkat syarat.**

![gambar 2](images/gambar-2.png)

*Tiap batang adalah selisih kohort tertinggi dan terendah. Perhatikan seberapa jauh rentangnya menyusut di tiap tingkat yang lebih ketat, dan sisa 5,2 poin pada syarat enam bulan yang dipakai di jawaban.*

**Gambar 3. Retensi pengguna dan retensi pendapatan kohort Januari 2025.**

![gambar 3](images/gambar-3.png)

*Yang berbeda hanya penyebutnya, yaitu jumlah orang atau jumlah rupiah. Perhatikan selisihnya melebar dari bulan ketiga ke bulan kedua belas, seiring makin banyak pengguna gratis yang pergi.*

**Gambar 4. Laju kepergian bulanan gabungan semua kohort, menurut bulan terakhir aktif.**

![gambar 4](images/gambar-4.png)

*Tiga batang terakhir dekat tepi pengamatan dan bercampur dengan pengguna yang belum sempat tercatat aktif lagi, jadi tiga sel terakhir di setiap baris matriks belum boleh dibaca sebagai retensi final. Sel yang lebih jauh dari tepi pun bisa naik kalau status langganan menunjukkan pengguna yang masih berlangganan.*

## Jawaban

Tidak ditemukan bukti statistik bahwa kohort mana pun bertahan lebih baik atau lebih buruk. Enam kohort yang jendelanya setara bertahan 87% sampai 93% di bulan ketiga. Selisih 4 sampai 5 poin kohort Mei dan Juni 2025 terjelaskan oleh bulan kalender yang dilaluinya: pada bulan yang sama, laju kepergiannya hampir sama dengan kohort Januari sampai April (p = 0,79). Kohort paruh kedua 2025 juga belum berbeda pada bulan yang sama (p = 0,15); yang masih menunggu data baru hanya angka bulan keenam ke atas untuk kohort itu.

## Rekomendasi

Tampilkan retensi bulan ketiga enam kohort setara beserta syarat perbandingannya. Untuk kohort Januari 2025, tampilkan tiga angka berdampingan (pengguna, pelanggan berbayar, pendapatan), dengan angka yang lebih rendah lebih dulu dan bulan kedua belas ditandai sementara. Nyatakan bahwa uji pada bulan kalender yang sama tidak menemukan beda antar-kohort, dan jangan menyatakan retensi membaik. Sebelum presentasi, minta data status langganan untuk memisahkan kenaikan laju kepergian yang nyata dari artefak pencatatan; tanpa data itu, tampilkan tren beserta dua bacaannya. Minta tim pencatat menjelaskan sepuluh baris MRR negatif, enam di antaranya pada paket gratis.

## Batas

"Bertahan" diukur dari tanggal aktif terakhir, bukan status langganan, sehingga cenderung melebihkan. Tidak ada riwayat perpindahan paket, jadi tidak bisa dinyatakan berapa pelanggan gratis yang akhirnya berbayar, dan temuan per paket tidak mendukung keputusan menghentikan paket gratis. Retensi pendapatan di sini tidak bisa melewati 100%, berbeda dari ukuran yang lazim dipakai di industri ini. MRR adalah harga daftar paket saat data diambil, jadi retensi pendapatan tidak menangkap diskon, naik paket, atau turun paket. Data juga tidak bisa memisahkan pengguna yang benar-benar pergi dari yang belum tercatat aktif lagi menjelang tanggal potong. Sepuluh baris MRR negatif dikeluarkan; uji sensitivitas di workbook menunjukkan angka utama sama bila kesepuluhnya dipertahankan.

## Telusur

| Kesimpulan | Kekokohan | Yang akan membatalkannya |
|---|---|---|
| Tanggal potong (disimpulkan) di akhir bulan terakhir | Kokoh | Log ekspor menyebut tanggal lain, atau ekspor ulang memunculkan tanggal aktif sesudah 31 Maret 2026 pada pengguna yang sama |
| Sebagian besar penurunan antar-kohort adalah artefak | Kokoh | Kohort Juli sampai Desember 2025, setelah jendelanya setara pada data September 2026, tetap berselisih puluhan poin dari kohort paruh pertama |
| Retensi pendapatan jauh di atas retensi pengguna | Kokoh | MRR yang tercatat bukan MRR saat pengguna pergi, misalnya pengguna gratis yang pergi ternyata dulunya berbayar |
| Selisih antar-kohort datang dari bulan kalender | Teruji | Data status langganan menunjukkan laju kepergian berbeda antar-kohort pada bulan kalender yang sama |
| Retensi membaik atau memburuk | Tidak didukung | Data status langganan akhir 2025 sampai awal 2026, yang bisa memisahkan efek kalender dari kualitas kohort |

Artefak yang tersedia: workbook 13 lembar dengan seluruh rumus terbuka, dari data mentah, pembersihan, dan matriks sampai validasi, uji pembanding, uji pada bulan kalender yang sama, uji sensitivitas pembersihan, tanggal potong, dan pemeriksaan tepi jendela. Catatan pembersihan mencatat delapan aturan berurutan, empat pemeriksaan bernilai nol, dan dasar penyimpulan tanggal ekstraksi. Matriks tersedia dalam dua versi, sebelum dan sesudah pembatasan jendela, dan 18 pemeriksaan validasi lolos seluruhnya. Semuanya bisa diberikan atas permintaan, dengan angka mutlak disamarkan.
