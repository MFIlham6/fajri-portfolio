**Usulan 12 Van Senilai Rp 2,1 Miliar Hampir Disetujui, Padahal Tambahan Waktunya Muncul Sebelum Kendaraan Berangkat**

Diagnosis penurunan pengiriman same-day, operator logistik dengan delapan hub, dashboard Power BI, 72.000 order dari 1 Mei sampai 29 Juni 2026

Mochamad Fajri Ilham Nurdin, selesai November 2026, mfajriilhamn@gmail.com

Catatan data: angka di bawah berasal dari dataset simulasi yang meniru pola operasi pengiriman same-day. Ini bukan data perusahaan sungguhan dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.

## Ringkasan

Setelah cut-off same-day digeser dua jam, on-time seluruh order di sebuah operator pengiriman turun dari 94,2% ke 82,6%. Untuk order same-day saja, turunnya dari 91,9% ke 75,9%. Direktur Operasional mengusulkan sewa 12 van senilai Rp 2,1 miliar per tahun. Angka on-time itu benar, tetapi tidak menunjuk ke hub, jam, atau tahap proses mana pun. Setelah dipecah, 78,2% tambahan waktu muncul di antrean dispatch, sedangkan last mile, tahap tempat van bekerja, hanya 3,8%. Usulan van ditunda dua minggu sampai ada hasil uji di Jakarta dan Bandung.

## Kenapa laporan ini ada

Pada 17 Juni 2026, cut-off same-day dimundurkan dari 14:00 ke 16:00 supaya pelanggan punya waktu belanja lebih panjang. Tiga belas hari kemudian, rapat persetujuan modal dibuka dengan satu kartu on-time 82,6%. Dari angka itu, "order terlambat berarti kendaraan kurang" adalah dugaan yang wajar, dan keputusan Rp 2,1 miliar per tahun akan diambil besok pagi dengan atau tanpa analisis. Head of Fulfillment butuh dashboard yang argumennya tertangkap dalam 30 detik, dan detailnya bisa dipertahankan baris demi baris ketika ditanya.

## Data

Tiga berkas dengan tingkat rincian berbeda: 72.000 baris order dengan durasi tiap tahap proses (pick, pack, dispatch, transit, last mile), 480 baris ringkasan hub-hari, dan 1.920 baris ringkasan hub-hari-rentang jam. Ketiganya cocok satu sama lain sampai tingkat sel. Tidak ada order ganda, nilai kosong, atau durasi nol. Sekitar 28% order berlayanan next-day dan tidak pernah terlambat, jadi angka jaringan selalu saya sebut "semua order" dan angka same-day ditulis di sebelahnya.

Antrean dispatch berarti waktu tunggu order sesudah dikemas sampai kendaraan berangkat. Data tidak memisahkan apakah order itu menunggu staf, dok, atau van, dan tidak memuat jumlah staf, kapasitas dok, cuaca, pembatalan, atau utilisasi van per jam.

## Yang saya kerjakan

Saya menulis argumen dashboard dalam satu kalimat sebelum membuka tool, lalu memberi tiap klausanya satu bentuk: grafik kendali untuk membuktikan pergeseran, dua panel hub untuk beban dan proporsi, heatmap hub kali jam order untuk mencari perpotongan, dan selisih menit per tahap untuk letak waktu yang hilang. Setiap angka punya kontrak tertulis (sumber, tingkat rincian, pembilang, penyebut, pembanding) sebelum digambar.

Pendekatan yang ditolak: dua batang sebelum dan sesudah, karena tidak bisa membedakan pergeseran yang bertahan dari beberapa hari buruk; peringkat hub menurut jumlah order terlambat saja, karena menaruh hub terbesar di puncak apa pun keadaannya; skor prioritas gabungan, karena bobotnya keputusan bisnis yang belum disetujui siapa pun; dan komposisi durasi total per tahap, karena transit (sekitar 110 menit) akan terlihat dominan padahal hampir tidak berubah.

## Pemeriksaan yang mengubah hasil

Merata-ratakan on-time per hub-hari menghasilkan 84,44%, 1,88 poin di atas rasio jumlah 82,56%, jadi semua rate dihitung ulang sebagai jumlah dibagi jumlah. Draf memo saya sempat menyebut manfaat van paling banyak 3,8%. Kalimat itu saya turunkan, karena antrean dispatch bisa saja menunggu van kosong.

Batas grafik kendali juga saya uji. Varians harian on-time sekitar 3 kali lebih besar dari yang diandaikan rumus. Dua batas bawah yang mengikuti sebaran itu, 91,5% (Laney P') dan 90,7% (simpangan baku teramati), memberi hasil yang sama: ketiga belas hari berada di bawahnya, karena hari terbaiknya 85,2%.

Kriteria berhasil uji saya ganti. Draf pertama meminta on-time kelompok uji kembali ke 92,2%, angka milik seluruh jaringan, dan menerima kelebihan menit dispatch yang turun 50%. Simulasi pada order kelompok uji menunjukkan dua syarat itu bertentangan: turun separuh hanya membawa on-time ke sekitar 57%, dan dispatch yang pulih penuh pun hanya ke sekitar 90%, karena tahap lain ikut melambat. Ukuran utamanya sekarang selisih antara hari dengan dan hari tanpa tambahan staf.

**Gambar 1. Ketiga belas hari sesudah 17 Juni berada di bawah rentang kewajaran baseline**

![gambar 1](images/gambar-1.png)

*On-time harian semua order, 1 Mei sampai 29 Juni 2026. Garis putus-putus adalah rentang wajar sebelum 17 Juni dan tidak sama dengan target SLA. Perhatikan garis biru sesudah 17 Juni, yang seluruhnya di bawah batas bawah.*

**Gambar 2. Jakarta membawa beban terbesar, Bandung punya late rate tertinggi**

![gambar 2](images/gambar-2.png)

*Kiri: jumlah order terlambat per hub sesudah 17 Juni. Kanan: late rate per hub, dengan urutan hub yang sama. Perhatikan Jakarta di grafik kiri dan Bandung di grafik kanan.*

**Gambar 3. Keterlambatan menumpuk pada order pukul 15:00 sampai 17:59 di dua hub**

![gambar 3](images/gambar-3.png)

*Persen semua order yang terlambat sesudah 17 Juni per hub dan rentang jam order, minimal 169 order per sel. Makin terang makin tinggi. Perhatikan kolom 15:00 sampai 17:59 di baris Jakarta dan Bandung.*

**Gambar 4. Antrean dispatch membawa 78,2% tambahan menit, last mile 3,8%**

![gambar 4](images/gambar-4.png)

*Tambahan menit per order di atas waktu standar, sesudah dikurangi keadaan sebelum 17 Juni, menurut tahap proses. Perhatikan batang Dispatch dibanding Last mile.*

**Gambar 5. Rata-rata utilisasi van di bawah 70% di semua hub**

![gambar 5](images/gambar-5.png)

*Rata-rata harian per hub sesudah 17 Juni. Grafik ini memeriksa usulan van dan tidak menunjukkan puncak per jam atau per rute. Perhatikan jarak batang tertinggi ke 100%, yang berarti semua van terpakai.*

## Temuan

1. On-time semua order turun 11,6 poin, dari 94,2% ke 82,6% (12.880 dari 15.600 order). Ketiga belas hari sesudah perubahan berada di bawah batas bawah 92,2%.
2. Jakarta membawa 945 order terlambat (24,2% dari 3.900), Bandung punya late rate tertinggi 26,8% (523 dari 1.950). Dihitung terhadap kebiasaan masing-masing sebelum 17 Juni, dua hub ini membawa 64,1% tambahan keterlambatan jaringan.
3. Di dua hub itu, order pukul 15:00 sampai 17:59 terlambat 59,9% (Bandung, 397 dari 663) dan 49,5% (Jakarta, 656 dari 1.326), sedangkan order pagi kedua hub 7,0% sampai 8,5%. Digabung, 1.053 dari 1.989 order sore itu terlambat (52,9%). Semua yang terlambat adalah order same-day, jadi dari 1.429 order same-day saja late rate-nya 73,7%, atau on-time 26,3%.
4. Tambahan waktu 5,93 menit per order, dan 4,63 menit di antaranya (78,2%) muncul di antrean dispatch. Dihitung dari durasi mentah tanpa waktu standar, dispatch tetap terbesar dengan 63,8%. Last mile menyumbang 0,23 menit (3,8%), dan utilisasi van rata-rata 65,1%, per hub 58,9% sampai 69,9%.
5. Porsi order pukul 15:00 sampai 17:59 tetap 34% di kedua periode. Yang berubah adalah lama order same-day di jam itu menunggu di dispatch, rata-rata 31,0 menit sebelum 17 Juni dan 54,1 menit sesudahnya.

## Apa yang berubah pada keputusannya

Sebelum analisis, rapat akan memutuskan berapa van yang perlu ditambah. Sesudahnya, pertanyaannya menjadi di tahap mana waktu bertambah dan apakah kapasitas tahap itu yang kurang. Rekomendasinya: tunda kontrak 12 van selama dua minggu dan uji tambahan staf dispatch pukul 15:00 sampai 18:00 di Jakarta dan Bandung. Dari 14 hari uji, undian menentukan 7 hari yang mendapat tambahan staf, dengan setiap nama hari muncul sekali di tiap kelompok. Unit pembandingnya hari, jadi uji ini punya 14 pengamatan berapa pun jumlah ordernya. Jumlah van, dok, dan cut-off tetap.

On-time order same-day pukul 15:00 sampai 17:59 di dua hub itu 93,0% sebelum 17 Juni dan 26,3% sesudahnya (376 dari 1.429 order), sementara waktu dispatch naik dari 31 ke 72 menit. Tambahan staf disebut membantu kalau on-time pada harinya minimal 9 poin di atas hari tanpa tambahan dan waktu dispatch lebih pendek. Disebut pulih kalau on-time juga mencapai 87%, yaitu perkiraan pulih penuh 90% dikurangi rentang acak 7 hari. Angka itu dipilih sesudah melihat data historis dan dikunci sebelum uji mulai. Kalau selisihnya di bawah 9 poin, uji belum menyimpulkan apa pun tentang staf maupun van. Karena itu jumlah order menunggu, staf bertugas, dan van tersedia dicatat per jam selama uji. Hasilnya dilaporkan per hari, dengan selisih on-time dalam poin dan selisih waktu dispatch dalam menit, dan diperlakukan sebagai bukti awal dari dua minggu di dua hub.

**Gambar 6. Halaman Overview pada dashboard Power BI**

![gambar 6](images/gambar-6.png)

Dashboard punya tiga halaman: Overview, Hubs, dan Hours & Stages. Halaman Overview memuat seluruh argumen dari pergeseran sampai keputusan. Perhatikan panel Decision di baris bawah, yang menyebut tindakan dan ukuran berhasilnya.

## Batas

Analisis ini observasional. Perubahan cut-off bertepatan dengan penurunan dan belum terbukti sebagai satu-satunya sebab, karena jumlah staf, kapasitas dok, dan komposisi order belum dipisahkan. Utilisasi 65,1% adalah rata-rata harian dan bisa menyembunyikan puncak per rute atau per jam. Pembatalan tidak tercatat dan harus mulai dicatat pada hari pertama uji. Rp 2,1 miliar adalah nilai kontrak yang ditunda, belum penghematan.

## Telusur

Skrip hitung yang membaca ketiga berkas mentah dan menghasilkan semua angka di atas; catatan keputusan desain dengan satu baris per elemen, kontrak metrik, dan bentuk yang ditolak; catatan validasi dengan lima audit, termasuk delapan pemeriksaan yang gagal lalu diperbaiki dan diuji ulang; memo keputusan satu halaman; dan dashboard Power BI. Semua ada di folder proyek.
