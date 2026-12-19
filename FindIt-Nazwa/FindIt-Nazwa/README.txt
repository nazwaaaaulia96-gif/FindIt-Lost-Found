 # FindIt — Lost & Found Campus
Proyek UAS Pemrograman Web 1 — Nomor Absensi 16  
Tema: Website Barang Hilang dan Ditemukan (Lost and Found)

## Deskripsi
FindIt adalah website simulasi untuk membantu mahasiswa atau warga kampus membagikan informasi barang hilang dan barang yang ditemukan. Pengguna dapat melihat daftar laporan, mencari barang, mengirim laporan, melihat detail, dan menghapus laporan yang tersimpan pada browser.

## Tujuan
- Mempermudah pelaporan barang hilang dan ditemukan.
- Menyediakan daftar informasi barang yang mudah dicari.
- Membantu komunikasi awal antara pelapor dan orang yang mencari barang.

## Fitur Utama
- Beranda dan navigasi website.
- Daftar barang hilang dan barang ditemukan.
- Form laporan dengan validasi nama, email, nomor WhatsApp, dan kolom wajib.
- Pencarian laporan dan filter kategori.
- Detail laporan dan tautan email pelapor.
- Tambah dan hapus laporan.
- Penyimpanan laporan menggunakan `localStorage`.
- Pengambilan data contoh dari `barang.json` menggunakan AJAX jQuery.
- Desain responsif untuk komputer dan smartphone.

## Teknologi
- HTML5 semantik
- CSS3 dan media queries
- JavaScript (variabel, fungsi, percabangan, array, perulangan, DOM, event handling)
- jQuery 3.7.1
- AJAX `$.get()` dan file JSON
- `localStorage`

## Struktur Folder
text
FindIt-Lost-and-Found/
├── index.html
├── barang-hilang.html
├── barang-ditemukan.html
├── laporan.html
├── detail.html
├── style.css
├── script.js
├── barang.json
├── images/
└── README.md
```

## Cara Menjalankan
1. Download atau clone repository ini.
2. Buka folder proyek di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server.
4. Jangan membuka file dengan klik ganda (`file://`) karena fitur AJAX perlu dijalankan melalui server lokal.
5. Pastikan koneksi internet tersedia untuk memuat Google Fonts dan jQuery CDN.

## Catatan Penggunaan
- Data contoh berasal dari `barang.json` dan dimuat menggunakan AJAX tanpa reload halaman.
- Laporan baru disimpan di `localStorage` browser yang sedang digunakan. Data tidak otomatis tersinkron ke perangkat atau browser lain.
- Tombol hapus menghapus laporan dari penyimpanan lokal browser setelah pengguna mengonfirmasi.
- Kontak pada proyek ini merupakan data simulasi. Jangan gunakan untuk menghubungi orang sungguhan.

## Identitas Mahasiswa
- Nama: Nazwa Aulia Azzahra
- NIM: 241091700462
- Nomor absensi: 16
- Mata kuliah: Pemrograman Web 1

## Tautan
- Website publik: [Tambahkan URL GitHub Pages setelah dipublikasikan]
- Video tutorial: [Tambahkan tautan video setelah diunggah]

## Dokumentasi Screenshot
Tambahkan screenshot beranda, halaman daftar barang, formulir laporan, dan tampilan mobile ke folder `assets/images/`, lalu tampilkan di bagian ini.