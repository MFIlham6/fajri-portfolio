**Dua daftar prioritas yang sama-sama benar**

Analisis keputusan renovasi 240 gerai jaringan apotek di 10 kota, berdasarkan 24 bulan data penjualan

Mochamad Fajri Ilham Nurdin, November 2026. Organisasi dan data rekaan, studi kasus latihan.

## Ringkasan

Sebuah jaringan apotek dengan 240 gerai menjual Rp 643 miliar setahun dan menyetujui Rp 26 miliar untuk renovasi, cukup untuk sebagian kecil dari 191 gerai yang belum direnovasi sejak 2021. Dua daftar prioritas sepanjang 45 gerai, disusun dengan benar dari data yang sama, hanya berbagi 13 nama. Saya menunjukkan bahwa keduanya menjawab pertanyaan yang berbeda, membaca 49 renovasi terdahulu menurut sebab gerai tertinggal, lalu merekomendasikan 24 gerai yang ruangnya paling sedikit menghasilkan sebagai daftar bersyarat beserta pembatalnya.

## Kenapa laporan ini ada

Rapat anggaran berhenti: direktur operasi ritel membawa daftar penjualan per m² terendah, direktur pengembangan (pemegang program renovasi) membawa daftar penurunan dua tahun terdalam. Pertanyaannya "daftar siapa yang dipakai", padahal yang harus diputuskan adalah ukuran yang dikejar tahun ini.

## Data

- Keterangan gerai, 240 baris: format (kios, standar, besar), luas, tahun buka, tahun renovasi terakhir, tipe lokasi.
- Penjualan bulanan, 5.760 baris: satu gerai pada satu bulan, 24 bulan tanpa tanggal kalender.
- Renovasi terdahulu, 49 baris (2023 sampai 2025): sebab tertinggal, biaya, penjualan 12 bulan sebelum dan sesudah.
- Tidak ada: sebab tertinggal dan biaya renovasi untuk gerai yang belum pernah direnovasi.

## Yang dikerjakan

Saya menetapkan tujuan lebih dulu (penjualan per m² naik), menyaring gerai yang baru direnovasi dengan batas tahun yang dinyatakan sebagai pilihan, menyusun daftar gerai tertua sebagai pembanding, memeriksa hasil 49 renovasi menurut sebab, menaksir biaya dari luas, lalu membandingkan dua cara memakai anggaran.

- Ditolak: skor gabungan berbobot, karena pilihan kriteria hanya pindah ke bobot yang tidak bisa dibantah.
- Ditolak: membaca panjang daftar 45 sebagai jumlah gerai; seluruh daftar butuh Rp 42,34 miliar.
- Ditolak: menebak sebab tertinggal gerai calon; kolomnya tidak ada, jadi saya memakai rentang asumsi.

## Temuan

**1. Penjualan per m² memeringkat format.** Kios menghasilkan Rp 100,7 juta per m² dalam 24 bulan dan gerai besar Rp 42,2 juta, sehingga daftar per m² terendah berisi 26 gerai besar, 19 standar, dan tidak satu pun dari 60 kios calon.

**2. Kenaikan setelah renovasi berbeda menurut sebab.** Pada 49 renovasi terdahulu, penjualan naik rata-rata 19,4% bila gerai tertinggal karena tata ruang atau pintu masuk, dan 2,7% bila karena pesaing baru atau wilayah tangkapan yang menyusut; ini belum bukti sebab-akibat.

![gambar 1](images/gambar-1.png)

*Perubahan penjualan 12 bulan sesudah terhadap sebelum renovasi, menurut sebab tertinggal; 49 renovasi 2023 sampai 2025. Biru: sebab di dalam gerai, naik jauh lebih tinggi; abu-abu: sebab di luar gerai.*

**3. Cara memakai anggaran menentukan jumlah gerai.** Dengan anggaran sama, urut peringkat memuat 24 gerai (Rp 25,13 miliar) dan termurah dulu 32 gerai (Rp 25,07 miliar), karena biaya naik mengikuti luas (rata-rata 120 lawan 172 m²).

## Perubahan keputusan yang diusulkan

Sebelum: rapat memilih daftar siapa yang dipakai dan membaca 45 nama sebagai jumlah gerai yang direnovasi. Sesudah: rapat diminta memutuskan ukuran yang dikejar; 24 gerai menjadi akibat cara memakai anggaran dan diusulkan disetujui bersyarat; daftar penurunan terdalam menjadi pantauan.

## Batas

Sebab tertinggal gerai calon tidak tercatat, jadi potensi tambahan penjualan 24 gerai ditulis sebagai rentang Rp 2,14 sampai 15,22 miliar setahun, belum laba. Batas tahun 2021 dan panjang daftar 45 adalah asumsi; memundurkan batas ke 2016 mengganti 15 dari 45 nama. Kriteria ini tidak menjangkau kios sama sekali.

## Telusur

Data dari gerai.csv, penjualan_bulanan.csv, dan renovasi_lalu.csv, 191 gerai calon; rumus tiap angka ada di workbook.
