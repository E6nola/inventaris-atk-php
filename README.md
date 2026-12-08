# Inventaris ATK (PHP & MySQL)

Dashboard inventaris perlengkapan dan alat tulis kantor (ATK) berbasis **PHP & MySQLi Prepared Statements** untuk pengelolaan stok, pencatatan barang masuk/keluar, dan kalkulasi nilai aset persediaan, lengkap dengan **Live Interactive Demo** di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/inventaris-atk-php/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Ringkasan KPI & Valuasi Aset**: Total SKU, total unit stok, peringatan stok rendah (*Low-Stock Alerts*), dan total valuasi aset (`Rp`).
- **Grafik SVG Valuasi per Kategori**: Grafik batang horizontal real-time yang terhubung langsung dengan perubahan stok dan harga.
- **Mutasi Stok Cepat (`+` / `-`) & Ledger Log**: Penyesuaian stok masuk/keluar langsung pada tabel dengan pencatatan riwayat mutasi otomatis.
- **Filter Pencarian & Reorder + CRUD SKU (`localStorage`)**: Pencarian cepat, filter kategori/stok rendah, manajemen SKU dengan aset gambar `Gambar/`, serta ekspor laporan CSV.

## Arsitektur Asli (PHP + MySQL)

Seluruh kode sumber PHP dan aset gambar tetap dipertahankan utuh:
- `index.php` — Dashboard utama inventaris & statistik
- `koneksi.php` — Koneksi database `PWL_ATK`
- `login.php`, `proses_login.php`, `logout.php` — Autentikasi session admin/staf
- `tambah.php`, `edit.php`, `hapus.php`, `proses_upload.php` — CRUD produk dan upload foto barang
- `style.css` — Stylesheet aplikasi PHP
- `Gambar/` — Koleksi foto produk ATK

## Panduan Instalasi PHP Lokal

1. Salin folder repositori ke direktori server web lokal (`htdocs/inventaris-atk-php`).
2. Buat database `PWL_ATK` di phpMyAdmin dan siapkan tabel `produk` serta `users`.
3. Sesuaikan konfigurasi koneksi di `koneksi.php` bila diperlukan.
4. Akses melalui browser di:
   ```text
   http://localhost/inventaris-atk-php/
   ```
