<?php
session_start();

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header("Location: login.php");
    exit;
}

if (isset($_SESSION['login_time']) && (time() - $_SESSION['login_time'] > 86400)) {
    session_unset();
    session_destroy();
    header("Location: login.php?expired=1");
    exit;
}

include 'koneksi.php';

$id = filter_var($_GET['id'], FILTER_VALIDATE_INT);
if (!$id) {
    header("Location: index.php");
    exit;
}

$stmt = $conn->prepare("SELECT * FROM produk WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$produk = $result->fetch_assoc();

if (!$produk) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Barang: Inventaris ATK</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="masthead">
        <div class="masthead-inner">
            <a href="index.php" class="brand-wordmark" aria-label="Stok ATK, beranda inventaris">
                ST<span class="sn-solar-dot" aria-hidden="true"></span><span class="sr-only">O</span>K ATK
            </a>
            <a href="index.php" class="btn btn-secondary">Kembali ke Buku Stok</a>
        </div>
    </header>

    <main class="container">
        <div class="form-shell">
            <div class="form-shell-body">
                <div class="form-shell-head">
                    <h1 class="form-shell-title">Edit Barang</h1>
                </div>

                <?php if(isset($_SESSION['error'])): ?>
                    <div class="alert alert-danger" role="alert"><?= htmlspecialchars($_SESSION['error']) ?></div>
                    <?php unset($_SESSION['error']); ?>
                <?php endif; ?>

                <form action="proses_upload.php" method="POST" enctype="multipart/form-data" id="formEdit">
                    <input type="hidden" name="id" value="<?= $produk['id'] ?>">
                    <input type="hidden" name="gambar_lama" value="<?= htmlspecialchars($produk['gambar']) ?>">

                    <div class="form-group">
                        <label for="nama_produk" class="field-label">Nama Produk</label>
                        <input type="text" id="nama_produk" name="nama_produk" class="underline-input" required value="<?= htmlspecialchars($produk['nama_produk']) ?>">
                    </div>

                    <div class="form-group">
                        <label for="kategori" class="field-label">Kategori</label>
                        <select id="kategori" name="kategori" class="underline-input" required>
                            <option value="">Pilih Kategori</option>
                            <option value="Alat Tulis" <?= $produk['kategori'] == 'Alat Tulis' ? 'selected' : '' ?>>Alat Tulis</option>
                            <option value="Kertas" <?= $produk['kategori'] == 'Kertas' ? 'selected' : '' ?>>Kertas</option>
                            <option value="Alat Kantor" <?= $produk['kategori'] == 'Alat Kantor' ? 'selected' : '' ?>>Alat Kantor</option>
                            <option value="Elektronik" <?= $produk['kategori'] == 'Elektronik' ? 'selected' : '' ?>>Elektronik</option>
                            <option value="Lainnya" <?= $produk['kategori'] == 'Lainnya' ? 'selected' : '' ?>>Lainnya</option>
                        </select>
                    </div>

                    <div class="form-row-2">
                        <div class="form-group">
                            <label for="stok" class="field-label">Stok</label>
                            <input type="number" id="stok" name="stok" class="underline-input sn-tabular" required min="0" value="<?= $produk['stok'] ?>">
                        </div>

                        <div class="form-group">
                            <label for="harga" class="field-label">Harga (Rp)</label>
                            <input type="number" id="harga" name="harga" class="underline-input sn-tabular" required min="0" value="<?= $produk['harga'] ?>">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="gambarInput" class="field-label">Foto Produk</label>

                        <?php if($produk['gambar'] && file_exists("Gambar/" . $produk['gambar'])): ?>
                            <div class="gambar-lama" id="gambarLama">
                                <span class="field-label" style="display:block;margin-bottom:8px;">Foto Tersimpan Saat Ini</span>
                                <img src="Gambar/<?= rawurlencode($produk['gambar']) ?>" alt="<?= htmlspecialchars($produk['nama_produk']) ?>">
                            </div>
                        <?php endif; ?>

                        <div class="upload-area" id="uploadArea" tabindex="0" role="button" aria-label="Pilih atau tarik gambar baru untuk mengganti">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true">
                                <line x1="12" y1="17" x2="12" y2="4"/>
                                <polyline points="6,10 12,4 18,10"/>
                                <line x1="4" y1="20" x2="20" y2="20"/>
                            </svg>
                            <div class="upload-text">Klik atau tarik gambar baru untuk mengganti foto</div>
                            <input type="file" name="gambar" id="gambarInput" accept="image/jpeg,image/png,image/jpg" style="display: none;">
                        </div>

                        <div class="image-preview" id="imagePreview">
                            <img id="previewImg" src="#" alt="Pratinjau foto baru">
                            <div style="margin-top:12px;">
                                <button type="button" class="btn btn-secondary" onclick="resetPreview()">Batalkan Penggantian</button>
                            </div>
                        </div>
                        <span class="form-hint">Biarkan kosong apabila tidak ingin mengganti foto produk.</span>
                    </div>
                </form>
            </div>

            <div class="triband-noir-bar">
                <span class="triband-noir-label">Estimasi Nilai Stok</span>
                <span class="triband-noir-value sn-tabular" id="estimasiNilai">Rp <?= number_format($produk['stok'] * $produk['harga'], 0, ',', '.') ?></span>
            </div>

            <button type="submit" form="formEdit" name="edit" class="triband-submit">Perbarui Data Produk</button>
        </div>
    </main>

    <script>
        const uploadArea = document.getElementById('uploadArea');
        const gambarInput = document.getElementById('gambarInput');
        const imagePreview = document.getElementById('imagePreview');
        const previewImg = document.getElementById('previewImg');
        const gambarLama = document.getElementById('gambarLama');
        const stokInput = document.getElementById('stok');
        const hargaInput = document.getElementById('harga');
        const estimasiEl = document.getElementById('estimasiNilai');

        function updateEstimate() {
            const total = (Number(stokInput.value) || 0) * (Number(hargaInput.value) || 0);
            estimasiEl.textContent = 'Rp ' + Math.round(total).toLocaleString('id-ID');
        }
        stokInput.addEventListener('input', updateEstimate);
        hargaInput.addEventListener('input', updateEstimate);

        uploadArea.addEventListener('click', () => gambarInput.click());
        uploadArea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                gambarInput.click();
            }
        });

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            const file = e.dataTransfer.files[0];
            if (file && file.type.match('image.*')) {
                gambarInput.files = e.dataTransfer.files;
                previewImage(file);
            }
        });

        gambarInput.addEventListener('change', () => {
            if (gambarInput.files && gambarInput.files[0]) {
                previewImage(gambarInput.files[0]);
            }
        });

        function previewImage(file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                imagePreview.classList.add('active');
                uploadArea.style.display = 'none';
                if (gambarLama) {
                    gambarLama.style.display = 'none';
                }
            };
            reader.readAsDataURL(file);
        }

        function resetPreview() {
            imagePreview.classList.remove('active');
            uploadArea.style.display = 'block';
            if (gambarLama) {
                gambarLama.style.display = 'block';
            }
            gambarInput.value = '';
        }
    </script>
</body>
</html>
<?php $stmt->close(); $conn->close(); ?>
