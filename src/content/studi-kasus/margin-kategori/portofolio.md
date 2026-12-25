**Margin gabungan naik 4,84 poin sementara margin ketujuh kategorinya turun: merancang halaman Overview yang memuat keduanya**

Sebuah marketplace hendak mencairkan insentif Rp 34 miliar dan menaikkan biaya layanan penjual atas dasar margin kotor gabungan yang naik dari 15,58% ke 20,43%. Angka itu dihitung dengan benar. Dipecah per kategori, margin ketujuh kategori penyusunnya turun. Saya menyusun dashboard yang menampilkan kedua fakta itu di satu halaman Overview dan menguraikan dari mana kenaikannya datang.

Mochamad Fajri Ilham Nurdin, November 2026, direvisi Desember 2026. Tanggal rapat di memo, 6 Juli 2026, mengikuti skenario kasus. Datanya sintetis; nama perusahaan rekaan. Berkas data, skrip hitung, dashboard, memo, dan catatan validasi: folder proyek di Google Drive.

## Konteks

**Perusahaan.** TokoRame berjualan di tujuh kategori. Dalam 24 bulan (Juli 2024 sampai Juni 2026) GMV bulanannya naik dari Rp 102,8 miliar ke Rp 230,9 miliar, +124,7%, dan ketujuh kategori tumbuh dalam rupiah. Kecepatannya sangat tidak sama: Kecantikan +796,7%, Kesehatan +673,8%, Elektronik +16,4%.

**Keputusan yang dipertaruhkan.** Dua usulan bersandar pada kenaikan margin gabungan: insentif Rp 34 miliar untuk tim pricing, dan kenaikan biaya layanan penjual di ketujuh kategori. Direktur Keuangan meminta pecahan per kategori sebelum keduanya berjalan.

**Kenapa sulit.** Datanya bersih dan tidak ada angka yang salah. Margin gabungan memang naik +4,84 poin, dan margin ketujuh kategori memang turun, antara −1,13 dan −3,00 poin. Arah angka gabungan berlawanan dengan arah semua bagiannya, dan tidak ada satu bentuk grafik baku yang membawa keduanya: kartu angka besar membuang bagian-bagiannya, batang bertumpuk absolut tidak memuat margin, batang bertumpuk 100% membuat Elektronik tampak runtuh, dan garis terindeks membuang ukuran.

**Gambar 1. Angka yang dilihat direksi**

![gambar 1](images/gambar-1.png)

*Margin kotor gabungan per bulan, Juli 2024 sampai Juni 2026, panel pertama halaman Overview di dashboard Power BI. Perhatikan garis yang naik sampai akhir 2025 lalu mendatar.*

**Data dan batasnya.** 168 baris, tujuh kategori × 24 bulan, berisi GMV dan laba kotor. Tidak ada kolom margin, jadi cara menurunkannya adalah keputusan. Tidak ada biaya operasi, harga, promosi, data pesaing, atau catatan kebijakan, jadi pekerjaan ini bisa menunjukkan dari mana kenaikan datang dan tidak bisa menjelaskan kenapa bauran bergeser. **Peran saya:** definisi metrik, pemilihan bentuk, penguraian, pemeriksaan, dan memo satu halaman.

## Kerangka dan pendekatan

Lima keputusan penyajian bisa membalik tanda kesimpulan tanpa satu angka pun diubah. Masing-masing punya setelan bawaan yang terasa netral, jadi masing-masing saya putuskan dan tulis di layar.

| Keputusan | Yang dipilih | Alternatif yang ditolak | Alasan |
|---|---|---|---|
| Definisi margin | SUM(laba)/SUM(GMV), ditulis di layar | AVG(laba/GMV), bawaan banyak alat BI: −1,98 poin | Pertanyaan direksi menyangkut setiap rupiah; hanya margin tertimbang yang bisa dikalikan menjadi laba kotor |
| Tinggi dan bobot | Batang perubahan margin di Overview, lalu pangsa dan GMV berpasangan di Categories | Sebar bergelembung di rancangan awal: perubahan margin dan margin akhir, luas sebagai GMV | Luas gelembung susah dibandingkan, dan label Elektronik bertumpuk dengan Gawai & Aksesori; batang memberi angka yang bisa dibaca langsung |
| Jendela | 24 bulan, ditulis di judul, dengan kurva seluruh panjang jendela | 12 bulan terakhir sebagai filter bawaan: −0,25 poin | Tanda berbalik di 13 bulan; jendela yang tersembunyi di filter menyembunyikan bahwa ada pilihan |
| Pengelompokan | Tujuh kategori | Dua super-kategori: Gaya Hidup +1,96, Teknologi −1,42 | Menggabungkan berarti menimbang ulang; Gaya Hidup naik padahal keempat anggotanya turun, dan keputusan diambil per kategori |
| Sumbu small multiples | Satu skala untuk ketujuh panel, dalam poin dari titik tengah tiap kategori | Satu sumbu margin 6% sampai 37%, atau sumbu otomatis | Kemiringan yang sama berarti perubahan yang sama. Sumbu 6% sampai 37% meratakan penurunan; sumbu otomatis membuat −1,13 dan −3,00 poin tampak sama curam |

**Pemeriksaan yang mengubah desain.** Uji pertama tiap versi adalah aritmetika: efek bauran +7,02, efek margin −1,84, dan interaksi −0,34 harus menjumlah ke +4,84. Dengan w sebagai pangsa GMV dan m sebagai margin kategori, efek bauran = jumlah (w akhir − w awal) × m awal, efek margin = jumlah w awal × (m akhir − m awal), dan interaksi = jumlah (w akhir − w awal) × (m akhir − m awal). Uji itu menghasilkan temuan, yaitu tanda interaksi yang negatif, dan karena itu panel penguraian menampilkan ketiga suku. Uji kedua mengulang penguraian untuk setiap panjang jendela. Hasilnya: di setiap jendela 4 sampai 24 bulan ketujuh kategori turun dan efek margin negatif, sedangkan efek bauran menyusut dari +7,02 ke sekitar nol. Jendela 3 bulan membandingkan satu periode dengan dirinya sendiri, jadi nilainya nol dan tidak ikut diuji. Jendela 4 dan 5 bulan masih berbagi bulan; dua periodenya baru terpisah penuh mulai 6 bulan. Banyak jendela berbagi bulan, jadi kurva ini dibaca sebagai uji kepekaan dan tidak dipakai untuk klaim signifikansi statistik. Rata-rata tiga bulan dipakai sebagai pembanding tetap untuk meredam gejolak bulanan dan karena angka usulan insentif dihitung begitu; panjangnya tidak dipilih dari hasil. Uji ketiga membagi efek bauran per kategori; tanda Elektronik berbalik (−1,94 atau +1,24 poin) menurut patokan. Cara Shapley, yang membagi rata suku interaksi, memberi hasil serupa (−1,78 atau +1,90 poin), jadi rincian itu tidak dipasang.

**Gambar 2. Kurva jendela: perubahan total dan kedua efeknya untuk setiap panjang jendela**

![gambar 2](images/gambar-2.png)

*Perubahan margin menurut jarak dua periode yang dibandingkan, 3 sampai 24 bulan. Perhatikan garis efek margin (Rate effect, merah) yang di bawah nol mulai jendela 4 bulan, dan garis perubahan total yang baru melewati nol pada jarak 13 bulan.*

**Gambar 3. Pangsa penjualan disandingkan dengan GMV rupiah**

![gambar 3](images/gambar-3.png)

*Halaman Categories: pangsa nilai penjualan per kategori (kiri) dan GMV per bulan dalam Rp miliar (kanan), Juli sampai September 2024 dibanding April sampai Juni 2026. Perhatikan Elektronik: pangsanya turun dari 42,4% ke 22,0% sementara rupiahnya naik.*

## Temuan dan rekomendasi

1. **Margin ketujuh kategori turun.** Tiga bulan terakhir dibanding tiga bulan pertama: Kecantikan −3,00, Kesehatan −2,39, Fesyen −2,12, Rumah Tangga −1,99, Elektronik −1,63, Gawai & Aksesori −1,62, Otomotif −1,13 poin. Selisih dihitung dari nilai sebelum dibulatkan, jadi bisa berbeda 0,01 poin dari selisih angka yang tampil (20,43 dikurangi 15,58 adalah 4,85, nilai penuhnya 4,84). Angka ini tidak menilai kinerja siapa pun: margin bisa diturunkan dengan sengaja untuk mengejar volume.
2. **Margin gabungan naik seiring pergeseran bauran.** Kenaikan +4,84 poin terdiri dari +7,02 poin efek bauran (mix effect), −1,84 poin efek margin (rate effect), dan −0,34 poin interaksi. Efek bauran adalah satu-satunya bagian yang positif dan lebih besar daripada kenaikan bersihnya; dua bagian lain menguranginya. Besar tiap bagian mengikuti cara penguraian: cara Shapley, yang membagi rata interaksi, memberi bauran +6,85 dan margin −2,01 poin, dengan arah yang sama. Penguraian ini menunjukkan sumber aritmetika kenaikan, dan tidak membuktikan siapa yang menggeser bauran. Interaksinya negatif karena bobot mengalir ke kategori yang marginnya turun paling dalam: Kecantikan tumbuh paling cepat dan marginnya turun paling dalam.
3. **Sumbangan pergeseran bauran sudah mendatar.** Margin gabungan memuncak pada November 2025 (21,17%) dan mendatar sesudahnya, pangsa Kecantikan berhenti di sekitar 26%, dan efek bauran dalam 6 bulan terakhir hampir nol. Efek margin tetap negatif di setiap jendela 4 sampai 24 bulan. Data ini tidak bisa memastikan apakah bauran akan bergeser lagi.
4. **Pangsa yang turun tidak berarti kategori menyusut.** Pangsa Elektronik turun dari 42,4% ke 22,0%, sementara GMV bulanannya naik 16,4% dan ia masih terbesar kedua. Usulan biaya layanan berlaku untuk ketujuh kategori, termasuk kategori besar yang masih tumbuh ini.

**Gambar 4. Perubahan margin tiap kategori**

![gambar 4](images/gambar-4.png)

*Perubahan margin tiap kategori dalam poin, Juli sampai September 2024 dibanding April sampai Juni 2026. Perhatikan bahwa ketujuh batang berada di sisi negatif.*

**Gambar 5. Penguraian +4,84 poin**

![gambar 5](images/gambar-5.png)

*Efek bauran (Mix) +7,02, efek margin (Rate) −1,84, dan interaksi −0,34 poin. Sumbunya mulai dari 10%, jadi baca selisihnya. Perhatikan batang Mix yang lebih tinggi daripada kenaikan totalnya.*

**Rekomendasi.** Pisahkan dua keputusan yang menempel pada satu angka. Insentif ditunda satu rapat untuk memeriksa KPI yang dipakai aturannya. Insentif bisa dibayar atas dasar bauran kalau dua syarat terpenuhi: aturannya memang mengukur bauran, dan bauran itu tanggung jawab tim pricing. Besaran biaya layanan belum ditetapkan sampai dampaknya dievaluasi per kategori: margin kontribusi setelah biaya variabel, respons penjual, persaingan, dan volume transaksi. Sebelum insentif dicairkan, bagian tim pricing perlu dipisahkan dari perubahan permintaan, jumlah penjual, dan kampanye yang berada di luar kendalinya. Sebagai perbandingan tandingan: seandainya margin tiap kategori bertahan dan hanya bauran yang bergeser, margin gabungan hari ini sekitar 22,60%, dan laba kotornya sekitar Rp 5.030 juta sebulan (sekitar Rp 60,4 miliar setahun) di atas yang tercatat. Angka itu selisih terhadap skenario tandingan. Ia tidak meramalkan laba yang bisa diraih, karena mempertahankan margin awal mungkin menuntut harga lebih tinggi dan volume lebih kecil.

**Batas.** Data hanya memuat GMV dan laba kotor. Untuk menjelaskan kenapa margin kategori menipis dibutuhkan harga, promosi, dan target margin per kategori, yang tidak ada di berkas ini. Penurunan itu bisa saja disengaja; kalau begitu, kenaikan gabungan tetap tidak berasal dari kinerja kategori. Tidak ada klaim tentang laba bersih karena biaya operasi tidak tersedia.

## Lapisan bukti

**Gambar 6. Halaman Overview pada dashboard Power BI**

![gambar 6](images/gambar-6.png)

**Urutan baca.** Papan nama di kiri memuat kesimpulan halaman dan navigasi. Dua stoples di bawahnya masing-masing berisi 100 bola, satu bola untuk 1% penjualan: bola Kecantikan (biru tua) bertambah dari 7 menjadi 26. Empat kartu putih menjawab berurutan: apakah margin gabungan naik, apakah ada kategori yang membaik, dari mana kenaikannya, dan seberapa jauh jaraknya dari skenario tandingan. Label harga di bawah memisahkan yang diputuskan sekarang, yang menunggu, dan yang bisa mengubah usulan. Halaman Categories menunjukkan tidak ada kategori yang menjadi pengecualian, dan halaman Window & Checks menguji panjang jendela dan cara merata-ratakan.

| Pemeriksaan | Hasil | Yang teramati dan diperbaiki |
|---|---|---|
| 20 angka acuan dihitung ulang | Lulus | 20 dari 20 sama |
| Penguraian menutup | Lulus | +7,02 −1,84 −0,34 = +4,84, juga terlihat di gambar air terjun |
| Label angka GMV (rancangan awal) | Gagal, diperbaiki | Rata-rata tiga bulan (102,8) sempat ditempel di batang Juli 2024 yang nilainya 96,1 |
| Render abu-abu (rancangan awal) | Gagal, diperbaiki | Elektronik dan Gawai & Aksesori menjadi dua abu-abu yang hampir sama di grafik pangsa |
| Pembagian efek bauran per kategori | Gagal, dibatalkan | Tanda Elektronik berbalik menurut patokan |
| Gelembung sebanding luas (rancangan awal) | Lulus | Jari-jari 5,17 banding 1, akar rasio GMV 5,16. Versi Power BI memakai batang |

**Serah terima.** Tiga hal tidak boleh diubah tanpa mengubah judul panelnya: jendela (24 bulan ke 12 bulan mengubah +4,84 menjadi −0,25 poin), pengelompokan (tujuh kategori ke dua super-kategori membalik tanda Gaya Hidup), dan definisi margin (AVG memberi −1,98 poin). Setiap kuartal, periksa apakah puncak November 2025 masih puncak dan ulangi penguraian pada jendela yang sama panjang.

Mengurai kenaikan margin gabungan +4,84 poin menjadi efek bauran +7,02, efek margin −1,84, dan interaksi −0,34 poin, menguji bahwa margin ketujuh kategori tetap turun di setiap jendela 4 sampai 24 bulan, lalu mengusulkan keputusan insentif Rp 34 miliar dipisahkan dari kenaikan biaya layanan dan ditunda satu rapat.
