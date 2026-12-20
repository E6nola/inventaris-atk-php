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

$search = isset($_GET['search']) ? htmlspecialchars(trim($_GET['search'])) : '';

if ($search) {
    $stmt = $conn->prepare("SELECT * FROM produk WHERE nama_produk LIKE ? OR kategori LIKE ? ORDER BY id DESC");
    $like = "%$search%";
    $stmt->bind_param("ss", $like, $like);
} else {
    $stmt = $conn->prepare("SELECT * FROM produk ORDER BY id DESC");
}
$stmt->execute();
$result = $stmt->get_result();

$total_produk = $conn->query("SELECT COUNT(*) as total FROM produk")->fetch_assoc()['total'];
$total_stok = $conn->query("SELECT SUM(stok) as total FROM produk")->fetch_assoc()['total'] ?? 0;
$total_nilai = $conn->query("SELECT SUM(stok * harga) as total FROM produk")->fetch_assoc()['total'] ?? 0;
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventaris ATK: Dashboard Gudang</title>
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
            <div class="header-user">
                <span class="user-badge">Operator: <?= htmlspecialchars($_SESSION['username']) ?></span>
                <a href="tambah.php" class="btn btn-primary">Tambah Barang</a>
                <a href="logout.php" class="btn btn-danger">Keluar</a>
            </div>
        </div>
    </header>

    <main class="container">
        <?php if(isset($_SESSION['success'])): ?>
            <div class="alert alert-success" role="status"><?= htmlspecialchars($_SESSION['success']) ?></div>
            <?php unset($_SESSION['success']); ?>
        <?php endif; ?>

        <?php if(isset($_SESSION['error'])): ?>
            <div class="alert alert-danger" role="alert"><?= htmlspecialchars($_SESSION['error']) ?></div>
            <?php unset($_SESSION['error']); ?>
        <?php endif; ?>

        <section class="hero-section" aria-labelledby="dashboardHeading">
            <h1 id="dashboardHeading" class="page-title">Inventaris ATK</h1>

            <div class="monumental-row">
                <div>
                    <span class="monumental-label">Total Nilai Persediaan</span>
                    <div class="monumental-value sn-tabular">Rp <?= number_format($total_nilai, 0, ',', '.') ?></div>
                </div>
                <div class="vertical-tag sn-vertical-rl">PWL MYSQLI</div>
            </div>

            <div class="stats-strip">
                <div class="stat-open">
                    <div class="stat-open-val sn-tabular"><?= number_format($total_produk) ?></div>
                    <div class="stat-open-label">Total Produk Terdaftar</div>
                </div>
                <div class="stat-open">
                    <div class="stat-open-val sn-tabular"><?= number_format($total_stok) ?></div>
                    <div class="stat-open-label">Akumulasi Unit Stok</div>
                </div>
                <div class="stat-open">
                    <div class="stat-open-val sn-tabular">Rp <?= number_format($total_nilai, 0, ',', '.') ?></div>
                    <div class="stat-open-label">Valuasi Gudang</div>
                </div>
            </div>
        </section>

        <section aria-label="Daftar Produk Inventaris">
            <div class="search-bar">
                <form method="GET" class="search-form">
                    <div class="search-field-group">
                        <label for="searchInput" class="field-label">Cari Nama Produk atau Kategori</label>
                        <input type="text" id="searchInput" name="search" class="underline-input" placeholder="Ketik kata kunci produk ATK..." value="<?= $search ?>">
                    </div>
                    <button type="submit" class="btn btn-primary">Cari Data</button>
                    <?php if($search): ?>
                        <a href="index.php" class="btn btn-secondary">Reset</a>
                    <?php endif; ?>
                </form>
            </div>

            <div class="table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th scope="col">No</th>
                            <th scope="col">Foto</th>
                            <th scope="col">Nama Produk</th>
                            <th scope="col">Kategori</th>
                            <th scope="col" class="col-num">Stok</th>
                            <th scope="col" class="col-num">Harga</th>
                            <th scope="col" class="col-num">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                    <?php if($result->num_rows > 0): ?>
                        <?php $no = 1; while($row = $result->fetch_assoc()): ?>
                            <tr>
                                <td class="sn-tabular"><?= str_pad((string)$no++, 2, '0', STR_PAD_LEFT) ?></td>
                                <td>
                                    <div class="thumb-mat">
                                        <?php if($row['gambar'] && file_exists("Gambar/" . $row['gambar'])): ?>
                                            <img src="Gambar/<?= rawurlencode($row['gambar']) ?>" alt="<?= htmlspecialchars($row['nama_produk']) ?>" class="gambar-preview" width="48" height="48">
                                        <?php else: ?>
                                            <span class="field-label">N/A</span>
                                        <?php endif; ?>
                                    </div>
                                </td>
                                <td><strong><?= htmlspecialchars($row['nama_produk']) ?></strong></td>
                                <td><?= htmlspecialchars($row['kategori']) ?></td>
                                <td class="col-num sn-tabular"><?= number_format($row['stok']) ?></td>
                                <td class="col-num sn-tabular">Rp <?= number_format($row['harga'], 0, ',', '.') ?></td>
                                <td class="col-num">
                                    <div class="action-btns">
                                        <a href="edit.php?id=<?= $row['id'] ?>" class="btn btn-warning">Edit</a>
                                        <button type="button" class="btn btn-danger" onclick="confirmDelete(<?= $row['id'] ?>, <?= htmlspecialchars(json_encode($row['nama_produk']), ENT_QUOTES, 'UTF-8') ?>)">Hapus</button>
                                    </div>
                                </td>
                            </tr>
                        <?php endwhile; ?>
                    <?php else: ?>
                        <tr>
                            <td colspan="7" class="empty-state">Tidak ada data produk ATK yang ditemukan.</td>
                        </tr>
                    <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>
    </main>

    <footer class="site-footer">
        <div class="footer-inner">
            <span>Muhammad Sultan Hafidz Herawan · S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · UDINUS</span>
            <span>Inventaris ATK · PHP &amp; MySQLi Prepared Statements</span>
        </div>
    </footer>

    <div id="deleteModal" class="modal" role="dialog" aria-modal="true" aria-labelledby="deleteModalHeading">
        <div class="modal-content">
            <h2 id="deleteModalHeading" class="form-shell-title" style="font-size:1.375rem;margin-bottom:12px;">Hapus Produk ATK</h2>
            <p style="margin:0;">Apakah Anda yakin ingin menghapus <strong id="deleteNama"></strong> dari inventaris?</p>
            <div class="modal-buttons">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Batal</button>
                <a href="#" id="deleteLink" class="btn btn-danger-solid">Hapus Permanen</a>
            </div>
        </div>
    </div>

    <script>
        function confirmDelete(id, nama) {
            document.getElementById('deleteNama').innerText = nama;
            document.getElementById('deleteLink').href = 'hapus.php?id=' + id;
            document.getElementById('deleteModal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('deleteModal').style.display = 'none';
        }

        window.onclick = function(event) {
            var modal = document.getElementById('deleteModal');
            if (event.target === modal) {
                closeModal();
            }
        };

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') closeModal();
        });
    </script>
</body>
</html>
<?php $stmt->close(); $conn->close(); ?>
