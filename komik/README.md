# Misi Atlas Kehidupan

Komik sains interaktif berbahasa Indonesia untuk pembaca usia sekitar 11–14 tahun. Nara dan Bimo mengisi atlas kosong dengan menguji petunjuk di kebun, arsip, dan akuarium. Tidak perlu belajar taksonomi sebelumnya.

## Cara membaca

1. Buka [index.html](./index.html) di Chrome, Firefox, Safari, atau Edge. Tidak perlu memasang paket atau menjalankan server.
2. Pilih **Mulai petualangan**, lalu **Panel berikutnya**. Jika ada kotak **Coba di panel ini**, gunakan petunjuk cerita untuk memilih jawaban.
3. Buka **Rangkuman & kuis**. Setelah dua soal benar, episode mendapat cap selesai. Jika ada yang keliru, baca pembahasannya dan coba lagi.
4. Gunakan **Gerak ringan** untuk mematikan efek animasi. Aplikasi juga mengikuti preferensi pengurangan gerak pada perangkat.

Progres disimpan di browser yang sama jika penyimpanan lokal tersedia. Tidak ada akun, layanan analitik, atau pengiriman jawaban. Semua panel, gambar, dan kuis tersedia tanpa internet setelah folder diunduh. Tautan ke PDF rujukan tetap memerlukan internet.

## Rute belajar

| Episode | Misi belajar | Durasi | Halaman PDF |
|---|---|---:|---:|
| 1. Benih yang Diam | Mengamati ciri makhluk hidup, termasuk pertumbuhan dan respons | 5 menit | 20 |
| 2. Label yang Menipu | Mengurutkan tingkat klasifikasi dan membaca nama ilmiah | 6 menit | 3–12 |
| 3. Jalur Bercabang | Mengikuti dua pilihan berlawanan pada setiap langkah kunci dikotomi | 6 menit | 13–15 |
| 4. Tiga Dunia Sel | Membedakan tiga domain berdasarkan ciri sel | 6 menit | 16–19 |
| 5. Pohon Keluarga Raksasa | Membaca simpul, klad, dan leluhur bersama | 7 menit | 21–33 |
| 6. Mirip Belum Tentu Saudara | Membedakan kemiripan bentuk dari bukti kekerabatan | 7 menit | 34–39 |

Rujukan: [PDF IGCSE Biology, Chapter 1](https://app.baktimulya400.sch.id/uploads/topics/cmuur7j4x04sk2vkocgy7ddnx/1791778283651-8kp1r2.pdf). Materi dijelaskan kembali dengan contoh dan ilustrasi yang dibuat untuk komik ini, bukan salinan slide. Urutannya dimulai dari mengamati kehidupan, lalu bergerak ke klasifikasi dan kekerabatan. Contoh seperti kunci mini daun dibuat khusus untuk latihan, bukan sebagai panduan identifikasi semua tumbuhan.

## Tokoh dan panel

- **Nara:** pengamat yang gemar menguji dugaan; berkulit cokelat, rambut gelap pendek, rompi lapangan, dan syal kuning. Ia mengajak pembaca memeriksa bukti.
- **Bimo:** teman berkacamata bulat yang berani menebak dan mau mengubah pikirannya. Ia mengucapkan pertanyaan yang mungkin sedang dipikirkan pembaca.
- Ilustrasi memakai gaya cetak manga dengan garis tinta, bayangan bertitik, dan warna lapangan. Atlas ajaib dan perjalanan kedua tokoh adalah fiksi; penjelasan dan pembahasan kuis adalah materi belajar.

Setiap episode punya empat panel: **misteri → konsep → contoh → penemuan**. Naskah lengkap, tujuan, deskripsi visual, latihan, dan pembahasan ada di [episodes.js](./assets/js/episodes.js). Ilustrasi SVG lokal ada di [assets/images](./assets/images/); efek pergantian panel dan tampilannya diatur di [styles.css](./assets/css/styles.css).

## GitHub Pages

Alamat publik yang dituju untuk komik ini: [edhotp.github.io/komik/](https://edhotp.github.io/komik/). Komik diletakkan di subfolder agar halaman utama yang sudah ada tidak berubah.

Untuk menerbitkan salinan sendiri, tambahkan [index.html](./index.html) dan folder [assets](./assets/) ke repositori GitHub dengan struktur folder yang sama. Buka **Settings → Pages**, pilih **Deploy from a branch**, pilih `main` dan `/(root)`, lalu **Save**. Alamat proyek biasanya berbentuk `https://USERNAME.github.io/REPOSITORY/`.
