**Keunggulan ROAS Facebook Datang dari Nilai per Konversi, Bukan dari Biaya Iklan yang Lebih Murah**

Analisis efisiensi belanja iklan, agensi pemasaran digital, tiga platform, Spreadsheet, lingkup 970 kampanye bersih dari 1.012 baris mentah, waktu pengerjaan: 24 jam

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, direvisi Desember 2026, mfajriilhamn@gmail.com

*Catatan data: angka-angka di bawah dihitung dari dataset yang dirancang meniru pola belanja iklan digital. Ini bukan data sebuah perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Konteks

Sebuah agensi pemasaran digital mengelola kampanye e-commerce di tiga platform iklan: Facebook, Instagram, dan TikTok. Manajer pemasaran klien memegang anggaran Rp 200 juta untuk kampanye Lebaran, dan harus memutuskan pembagiannya dalam satu minggu, karena penyiapan kampanye butuh dua minggu sebelum peluncuran. ROAS (pendapatan dibagi belanja iklan) bukan ukuran keuntungan, karena margin produk dan biaya di luar iklan tidak tercatat. Batas ini berlaku untuk seluruh angka di bawah.

## Pertanyaan

*"Dari data setahun terakhir, channel mana yang paling efisien? Saya mau taruh anggaran terbesar di situ."*

## Pendekatan

Aturan pembersihan ditetapkan berurutan sebelum menghitung apa pun, dan pemeriksaan yang hasilnya nol tetap dicatat. Pertanyaan yang diajukan, yaitu efisiensi per platform, dijawab lebih dulu. Setelah itu diuji satu pengelompokan yang tersedia di data tetapi tidak disebut dalam permintaan, yaitu jenis kampanye. Keduanya lalu disilangkan untuk memastikan tidak ada temuan yang dihitung dua kali. Kepadatan data per bulan diperiksa sebelum tren apa pun digambar. Lima kampanye bertanggal sesudah posisi data 1 April 2026 dikeluarkan dari populasi, karena analisis per tanggal itu hanya boleh memakai data yang sudah ada.

Ada lima pendekatan yang ditolak. Pertama, efisiensi sebagai rata-rata per kampanye. Cara ini terlihat adil, tetapi memberi bobot sama pada kampanye kecil dan besar, padahal keputusannya tentang ke mana rupiah berikutnya pergi. Kedua, membagi anggaran sebanding lurus dengan efisiensi, yang mengasumsikan efisiensi tetap pada tingkat belanja berapa pun. Ketiga, menghaluskan grafik tren untuk meredam lonjakan, karena lonjakannya berasal dari lima baris bertanggal keliru, dan penghalusan hanya menyebarkan kekeliruan itu ke bulan tetangga. Keempat, mengukur ketajaman pengelompokan dengan rasio tertinggi dibanding terendah, karena rasio dari lima kelompok hampir selalu lebih lebar daripada dari tiga kelompok; yang dipakai adalah bagian variasi ROAS yang dijelaskan (eta kuadrat pada log ROAS per kampanye). Kelima, mencari satu pembagian anggaran optimal, karena data tidak memuat kurva respons belanja; yang dipakai adalah skenario konservatif yang lolos tiga syarat tertulis.

## Temuan

1. Dalam setahun terakhir sesuai permintaan (April 2025 sampai Maret 2026), selisih efisiensi antar-platform 2,3 kali: Rp 3,60 di Facebook lawan Rp 1,55 di Instagram per rupiah belanja. Kedua platform itu menerima porsi belanja hampir sama (31,8% dan 32,1%). TikTok justru menyerap porsi terbesar (36,1%). Pada 15 bulan data urutannya sama: 3,67, 2,57, 1,54.
2. Dipecah, selisih itu hampir seluruhnya datang dari nilai per konversi. Biaya per konversi Facebook sama dengan TikTok (Rp 32.102 lawan Rp 32.093) dan Instagram hanya 13% lebih mahal, tetapi pendapatan per konversinya Rp 117.864, Rp 82.613, dan Rp 55.937. Pola ini berulang di dalam tiap jenis kampanye. Data tidak menyebut apakah penyebabnya produk yang berbeda per platform atau cara pendapatan dicatat.
3. Dikelompokkan menurut jenis kampanye, selisihnya 4,0 kali: Retargeting Rp 4,51, Brand Awareness Rp 1,12. Jenis kampanye menjelaskan 44% variasi ROAS antar-kampanye, platform hanya 17%; setahun terakhir saja 45% dan 18% (ukuran variasi dalam data, bukan bukti sebab), dan pengelompokan ini berasal dari kolom yang tidak disebut dalam permintaan.
4. Disilangkan, keunggulan Facebook bertahan di empat dari lima jenis kampanye, sehingga bukan akibat komposisi jenis kampanye. Satu pengecualian dilaporkan: pada jenis Traffic, TikTok unggul tipis (1,84 lawan 1,66). Di Instagram, dua jenis kampanye mengembalikan kurang dari Rp 1 per rupiah.
5. Di Ramadan 2026, periode yang paling mirip kampanye Lebaran, TikTok dan Instagram hampir sama (2,44 lawan 2,26; peluang TikTok di atas Instagram 65% menurut bootstrap per kampanye, gambaran data historis, bukan ramalan), sedangkan Facebook tetap di atas (3,72). Instagram juga sedang membaik: kuartal pertama 2026 ber-ROAS 1,88, tertinggi dalam lima kuartal.
6. Lima kampanye bertanggal Mei sampai November 2026, sesudah posisi data 1 April 2026, padahal hasilnya sudah tercatat. Kelimanya dikeluarkan dari 970 kampanye analisis dan dikirim ke tim pencatat; dengan atau tanpa kelimanya ROAS per platform bergeser paling banyak 0,02. Kalau ikut digambar, tren tampak berlanjut sampai November dengan satu bulan ber-ROAS 12,00. Karena itu tren dibatasi ke Januari 2025 sampai Maret 2026.

**Gambar 1. Facebook dan Instagram menerima porsi belanja yang sama.**

![gambar 1](images/gambar-1.png)

*Porsi belanja dan porsi pendapatan ketiga platform, dari 970 kampanye bersih (15 bulan). Bandingkan batang abu-abu dan batang biru dalam satu baris: Facebook dan Instagram mendapat 31,4% dan 31,5% belanja, tetapi porsi pendapatannya 44,4% dan 18,8%.*

**Gambar 2. Facebook unggul di empat dari lima jenis kampanye; pengecualiannya ditandai.**

![gambar 2](images/gambar-2.png)

*Efisiensi lima belas gabungan jenis kampanye dan platform, beserta jumlah kampanyenya. Baca mendatar: dalam satu baris jenisnya sama, jadi perbedaan yang tersisa murni datang dari platform. Perhatikan baris Traffic, satu-satunya baris tempat batang biru Facebook bukan yang terpanjang.*

**Gambar 3. Data padat 15 bulan, lalu lima kampanye bertanggal sesudah posisi data.**

![gambar 3](images/gambar-3.png)

*Jumlah kampanye tercatat per bulan, Januari 2025 sampai November 2026. Lihat batang oranye di kanan Maret 2026: lima kampanye, satu per bulan, semuanya bertanggal sesudah posisi data 1 April 2026.*

## Rekomendasi

Geser porsi anggaran ke Facebook dan kurangi Instagram tanpa menghentikannya: Facebook Rp 80 juta, TikTok Rp 70 juta, Instagram Rp 50 juta. Ini skenario konservatif, bukan hasil optimasi, karena data tidak memuat kurva respons belanja. Pembagian ini lolos tiga syarat: geseran paling banyak 10 poin dari porsi setahun terakhir, karena ROAS historis adalah rata-rata, bukan hasil rupiah tambahan, sehingga perubahan dijaga cukup kecil untuk dikoreksi; tiap platform tetap di dalam belanja bulanan yang pernah dijalani kalau kampanye berjalan sebulan, karena di luar rentang itu tidak ada data (Facebook tepat di batas atasnya, Rp 80,6 juta); dan Instagram dipotong lebih dalam daripada TikTok, karena ROAS-nya lebih rendah. Syarat ketiga baru ditulis saat review, sesudah 80 : 70 : 50 ada, jadi tabel skenario di workbook menguji apakah usulan itu bertahan. Dari sisa 60%, Instagram 22% sampai 28% memenuhi ketiganya, dan 25% adalah titik tengahnya; 40 : 40 : 20 dan 40 : 30 : 30 gagal. TikTok dan Instagram dipantau sejak minggu pertama karena di Ramadan 2026 keduanya hampir sama. Di dalam tiap platform, dahulukan Conversion, juga Retargeting selama audiensnya cukup besar; jeda Engagement di Instagram sampai dinilai dengan KPI engagement-nya, karena kampanye Engagement tidak bertujuan transaksi langsung; dan pindahkan Brand Awareness Instagram ke TikTok bila tujuannya jangkauan (CPM 8% lebih murah). Tim pencatat diminta menjelaskan asal kolom Revenue dan produk yang diiklankan per platform, memeriksa lima belas kampanye yang berpendapatan tanpa biaya, dan mengecek tanggal lima kampanye yang tercatat sesudah 1 April 2026.

## Batas

Data hanya membandingkan pendapatan dengan belanja iklan; margin produk tidak tercatat, sehingga ini bukan ukuran keuntungan. Per kampanye belum terlihat hubungan monotonik yang kuat antara belanja dan ROAS (korelasi peringkat −0,03 sampai 0,08), tetapi itu tidak membuktikan ROAS bertahan saat belanja naik; per bulan pun belum ditemukan hubungan monotonik yang signifikan pada ketiga platform. Arah TikTok (−0,49) dan Facebook (−0,27) negatif, tetapi dengan 15 titik bulanan hubungan ini diperlakukan sebagai sinyal pemantauan, bukan dasar untuk memprediksi dampak penambahan anggaran. Di atas Rp 80,6 juta per bulan untuk Facebook tidak ada data, dan data tidak memuat ukuran engagement. Asal kolom Revenue dan produk per platform tidak diketahui, jadi keunggulan nilai per konversi Facebook belum tentu terbawa ke kampanye Lebaran. Tidak ada data atribusi atau ukuran audiens, jadi pendapatan satu kampanye bisa saja dibantu kampanye lain, dan kolam Retargeting bisa menyusut kalau Brand Awareness dikurangi. Angka ini perlu dicek ulang dengan data sampai sebulan sebelum peluncuran.

## Telusur

| Kesimpulan | Kekokohan | Yang akan membatalkannya |
|---|---|---|
| ROAS Facebook lebih tinggi daripada Instagram | Kokoh | Data baru yang membalik urutan di Conversion atau Retargeting, dua jenis dengan pendapatan terbesar. Sejauh ini urutan sama di 64 dari 64 kombinasi pembersihan, di setahun terakhir saja, dan di Ramadan 2025 dan 2026; Facebook di atas Instagram di kelima jenis |
| Keunggulan Facebook terbawa ke kampanye Lebaran | Rapuh | Selisihnya datang dari pendapatan per konversi (Rp 117.864 lawan Rp 82.613 dan Rp 55.937), sedangkan biaya per konversi Facebook sama dengan TikTok. Kalau penyebabnya produk yang lebih mahal atau jendela atribusi yang lebih panjang, keunggulan itu hilang saat katalog kampanye sama |
| Jenis kampanye memisahkan lebih tajam daripada platform | Kokoh | Jenis menjelaskan 44% variasi ROAS antar-kampanye, platform 17% (setahun terakhir 45% dan 18%). Di 64 kombinasi pembersihan, rasio jenis (3,67 sampai 4,02×) selalu di atas rasio platform (2,30 sampai 2,44×) |
| TikTok lebih baik untuk Traffic | Rapuh | Selisih 1,84 lawan 1,66 dari 67 dan 42 kampanye; bisa berbalik dengan sedikit data tambahan |
| Menggeser anggaran akan menaikkan hasil | Tidak didukung data | Hubungan belanja bulanan dan ROAS belum signifikan, dengan arah negatif di TikTok dan Facebook; kalau kampanye berjalan sebulan, Rp 80 juta untuk Facebook sudah setara belanja bulanan tertingginya (Rp 80,6 juta), dan asal selisih nilai per konversi belum diketahui |

Artefak yang tersedia: workbook delapan lembar analisis plus satu dasbor, termasuk lembar uji keputusan (pemecahan ROAS, Ramadan dan kuartal, CPM, rentang belanja bulanan, korelasi bulanan, dan skenario pembagian), dengan seluruh rumus terbuka, catatan pembersihan yang juga mencatat tiga pemeriksaan bernilai nol, tabel silang lima belas sel beserta jumlah kampanye tiap sel, tabel kepadatan per bulan, dan hasil tujuh pemeriksaan validasi.
