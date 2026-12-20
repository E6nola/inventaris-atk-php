# Inventaris ATK (PHP & MySQL)

Aplikasi pengelolaan inventaris perlengkapan dan alat tulis kantor (ATK) berbasis **PHP & MySQLi Prepared Statements** untuk pemantauan stok, pencatatan mutasi barang masuk dan keluar, serta kalkulasi valuasi aset gudang, dilengkapi **Live Interactive Demo** di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/inventaris-atk-php/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Ringkasan Valuasi & Kesehatan Stok**: Total nilai aset berjalan (`Rp`), SKU aktif, total unit stok, peringatan reorder, dan pita proporsional kesehatan stok (`Tersedia`, `Menipis`, `Habis`).
- **Katalog Foto & Buku Stok Interaktif**: Pergantian mode tampilan antara galeri foto produk aktual (`Gambar/`) dan tabel buku stok dengan penyesuaian mutasi cepat (`+` / `-`).
- **Kolom Editor & Pengadaan Cepat**: Form tambah/edit SKU dengan pratinjau foto langsung (aset katalog maupun unggah berkas lokal), antrean restock prioritas (`+5 Unit`), validasi form terstruktur, dan penyimpanan lokal (`localStorage`).
- **Grafik Valuasi Kategori & Ekspor**: Grafik batang horizontal SVG per kategori lengkap dengan ringkasan tabel, log mutasi stok real-time, ekspor CSV, dan tampilan cetak laporan.

## Arsitektur PHP + MySQL

Seluruh kode sumber PHP dan direktori foto produk tetap dipertahankan utuh:
- `index.php`: Dashboard utama inventaris dan statistik stok
- `koneksi.php`: Koneksi database `PWL_ATK`
- `login.php`, `proses_login.php`, `logout.php`: Autentikasi session admin/staf
- `tambah.php`, `edit.php`, `hapus.php`, `proses_upload.php`: CRUD produk dan unggah foto dengan kompresi gambar
- `style.css`: Stylesheet aplikasi PHP
- `Gambar/`: Koleksi foto produk ATK

## Panduan Instalasi PHP Lokal

1. Salin folder repositori ke direktori server web lokal (`htdocs/inventaris-atk-php`).
2. Buat database `PWL_ATK` di phpMyAdmin dan siapkan tabel `produk`.
3. Sesuaikan konfigurasi koneksi di `koneksi.php` bila diperlukan.
4. Akses melalui browser di:
   ```text
   http://localhost/inventaris-atk-php/
   ```

## Identitas Akademik

Muhammad Sultan Hafidz Herawan · S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · Universitas Dian Nuswantoro (UDINUS)
