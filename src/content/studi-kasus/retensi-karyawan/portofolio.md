**Anggaran Retensi Akan Dibagi ke Dua Departemen, Padahal Selisih Tingkat Resign Ketujuhnya Hanya 7,3 Poin**

Analisis retensi karyawan, perusahaan teknologi menengah, Spreadsheet, 1.980 karyawan bersih dari 2.010 baris mentah, waktu pengerjaan: 24 jam

Mochamad Fajri Ilham Nurdin, dikerjakan Oktober 2026, direvisi Desember 2026, mfajriilhamn@gmail.com

*Catatan data: angka di bawah dihitung dari dataset simulasi yang meniru pola kepegawaian perusahaan teknologi. Ini bukan data perusahaan sungguhan, dan tidak disajikan sebagai pengalaman kerja di perusahaan mana pun.*

## Ringkasan

Anggaran retensi sebuah perusahaan teknologi menengah hanya cukup untuk dua departemen. Data 1.980 karyawan menunjukkan perbedaan tingkat resign antar-departemen belum cukup kuat untuk dijadikan dasar prioritas. Dua karakteristik lain, jam kerja dan kepuasan, membedakan tingkat resign jauh lebih tajam: rentangnya 56,1 dan 69,0 poin, dibanding 7,3 poin antar-departemen. Usulannya adalah program percontohan lintas departemen, dengan 158 karyawan aktif berjam kerja panjang sebagai calon sasaran.

## Kenapa laporan ini ada

Anggaran retensi kuartal berikutnya hanya cukup untuk dua departemen, dan CEO akan memutuskan pembagiannya di rapat tinjauan kuartal. Anggaran tetap harus dialokasikan meskipun dasar pemilihannya belum tentu kuat. Kalau mengikuti peringkat, urutannya bisa terbalik hanya karena 22 orang berbeda status, dan dua departemen menanggung label "bermasalah" tanpa dasar yang kuat.

## Data

Ekspor sistem kepegawaian: 2.010 baris, sepuluh kolom, tujuh departemen, potret per 1 April 2026. Setelah pembersihan tersisa 1.980 karyawan: 352 resign dan 1.628 masih aktif. Tidak ada tanggal resign, alasan resign, maupun data atasan langsung, dan kolom tanggal promosi tidak layak dipakai karena 240 tanggalnya jatuh setelah tanggal acuan.

## Yang dikerjakan

Analisis dimulai dengan menghitung tingkat resign setiap departemen sesuai permintaan awal, lalu menguji perbedaannya dengan chi-square. Karena buktinya belum cukup kuat, analisis dilanjutkan dengan membandingkan lima cara mengelompokkan karyawan: departemen, gaji, performa, jam kerja, dan kepuasan. Dua yang terkuat kemudian disilangkan, dan beban kerja tiap departemen diperiksa untuk memastikan pola itu tidak berasal dari satu departemen saja.

Dua keputusan data ikut memengaruhi hasil. Baris dengan tanggal promosi kosong dipertahankan, karena kosong diasumsikan berarti belum pernah dipromosikan, dan membuangnya akan menghapus 32,0% karyawan. Jam kerja juga diperiksa batas wajarnya: pemeriksaan sel kosong dan nilai negatif meloloskan lima karyawan yang tercatat bekerja 26 sampai 29 jam sehari.

**Gambar 1. Rentang tingkat resign pada lima cara mengelompokkan karyawan.**

![gambar 1](images/gambar-1.png)

*Rentang tingkat resign pada lima cara mengelompokkan 1.980 karyawan bersih. Perhatikan bahwa tiga batang abu-abu jauh lebih pendek daripada dua batang biru.*

**Gambar 2. Tingkat resign per kelompok jam kerja harian.**

![gambar 2](images/gambar-2.png)

*Tingkat resign pada lima kelompok jam kerja per hari, dari 1.980 karyawan bersih. Perhatikan batang pertama yang tingginya nol, dan tinggi batang yang naik di setiap kelompok berikutnya.*

**Gambar 3. Tingkat resign per gabungan jam kerja dan kepuasan.**

![gambar 3](images/gambar-3.png)

*Tingkat resign untuk enam gabungan jam kerja dan kepuasan, dari 1.980 karyawan bersih. Perhatikan bahwa di setiap baris batang oranye (kepuasan di bawah 3,0) lebih panjang daripada batang abu-abu, dan baris jam pendek tidak punya batang oranye karena memang tidak ada karyawannya.*

## Temuan

1. Tingkat resign ketujuh departemen berkisar 14,2% sampai 21,5%, dan uji chi-square tidak menemukan bukti yang cukup bahwa tingkatnya berbeda (p = 0,30). Bila 22 dari 62 karyawan HR yang resign ternyata bertahan, HR pindah dari peringkat teratas ke terbawah.
2. Rentang tingkat resign menurut jam kerja mencapai 56,1 poin persen, dan menurut kepuasan 69,0 poin. Dari 263 karyawan berjam kerja di bawah delapan jam, tidak seorang pun resign.
3. Kedua faktor terkuat bergerak bersama, tetapi tidak saling menggantikan: pada karyawan berjam kerja 11 jam ke atas, kepuasan di bawah 3,0 berkaitan dengan tingkat resign historis 48,1 poin lebih tinggi (68,1% dibanding 20,0%).
4. Performa dan gaji hampir tidak membedakan tingkat resign, jadi keduanya kurang berguna untuk memilih sasaran. Karyawan dengan skor performa di atas 4,0 resign 17,2%, dekat dengan tingkat keseluruhan 17,8%. Kelompok gaji terendah dan tertinggi resign 19,0% dan 18,0%.

## Keputusan yang diusulkan

Permintaan awalnya membagi anggaran ke dua departemen berdasarkan peringkat. Usulan analisis ini memilih menurut jam kerja. Kelompok 11 jam ke atas berisi 18,2% karyawan, menyumbang 57,4% dari seluruh resign, dan ada di setiap departemen (16,1% sampai 20,7% karyawannya).

Dari 360 orang di kelompok itu, 202 sudah resign. Calon sasarannya adalah 158 orang yang masih aktif, lebih sedikit daripada 472 karyawan aktif di HR dan Marketing yang akan dijangkau kalau anggaran mengikuti peringkat. Biaya program per orang tidak ada di data, jadi kecukupan anggaran masih perlu dihitung.

Sebelum peserta dipilih, jam kerja dan kepuasan karyawan aktif diukur ulang pada periode yang sama, dan isian jam kerja diberi batas. Angka 158 dan 86 berasal dari data per 1 April 2026, jadi bisa berubah setelah pengukuran itu. Program lalu dimulai sebagai percontohan tiga bulan pada 86 karyawan aktif berjam kerja 11 jam per hari ke atas dengan kepuasan di bawah 3,0, dibagi secara acak menjadi 43 peserta dan 43 pembanding dengan departemen sebagai strata. Peserta mendapat pengaturan ulang beban kerja: pembagian tugasnya ditinjau, sumber jam berlebih dicari, dan pekerjaan dibagi ulang bila memungkinkan. Kedua kelompok menjalani pengukuran awal yang sama, termasuk wawancara alasan bertahan, tanpa tindak lanjut khusus. Ukuran utamanya perubahan jam kerja dan kepuasan, resign menjadi pendamping, dan beban kerja tim menjadi pengaman supaya pekerjaan tidak hanya berpindah ke rekan tim. Batas 11 jam menjadi indikator pantauan, belum target jam kerja. Desain ini usulan analis; hasilnya menentukan apakah program diperluas ke karyawan aktif yang memenuhi kriteria pengukuran terbaru.

## Batas

Seluruh data adalah potret satu waktu tanpa urutan kejadian, sehingga tidak ada kesimpulan sebab-akibat yang sah, hanya kaitan. Faktor ketiga yang tidak tercatat bisa menjelaskan angka yang sama. Tingkat resign di sini adalah angka tercatat, dan tidak meramalkan karyawan aktif yang mana akan keluar. Berkas juga tidak menyebut kapan jam kerja dan kepuasan karyawan yang sudah resign dicatat, sehingga keduanya belum tentu menggambarkan kondisi sebelum mereka keluar. Tidak ada wawancara keluar, data atasan langsung, maupun pembeda jabatan, dan kolom tanggal promosi tidak dapat dipakai.

## Telusur

Workbook sepuluh tab (sembilan tab analisis dan satu Dashboard) dengan seluruh rumus terbuka, catatan pembersihan yang juga mencatat keputusan mempertahankan data, tabel pembanding lima pengelompokan, dan catatan keputusan yang memuat asumsi serta dampak tiap keputusan pembersihan.
