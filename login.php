<?php
session_start();

if (isset($_COOKIE['remember_username'])) {
    $saved_username = htmlspecialchars($_COOKIE['remember_username']);
} else {
    $saved_username = '';
}

if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Masuk Operator: Inventaris ATK</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="auth-split">
        <section class="auth-solar-panel" aria-label="Identitas Sistem Inventaris">
            <div class="brand-wordmark">ST<span class="sn-solar-dot" style="background-color:#FFFFFF;" aria-hidden="true"></span><span class="sr-only">O</span>K ATK</div>
            <div>
                <h1 class="auth-solar-title">Inventaris ATK</h1>
                <p class="auth-solar-copy">Sistem pencatatan stok, katalog foto produk, dan valuasi aset gudang berbasis PHP dan MySQLi Prepared Statements.</p>
            </div>
            <div class="field-label" style="color:#0A0A0A;">S1 Sistem Informasi · FTC · UDINUS</div>
            <div class="auth-ring-decor" aria-hidden="true"></div>
        </section>

        <section class="auth-form-panel" aria-labelledby="loginHeading">
            <div class="auth-form-wrap">
                <h2 id="loginHeading" class="auth-heading">Masuk Operator</h2>
                <p class="auth-sub">Gunakan kredensial staf gudang untuk mengelola data persediaan.</p>

                <?php if(isset($_SESSION['login_error'])): ?>
                    <div class="alert alert-danger" role="alert">
                        <?= htmlspecialchars($_SESSION['login_error']) ?>
                        <?php unset($_SESSION['login_error']); ?>
                    </div>
                <?php endif; ?>

                <?php if(isset($_GET['expired'])): ?>
                    <div class="alert alert-danger" role="alert">
                        Sesi masuk telah berakhir (batas 24 jam). Silakan masuk kembali.
                    </div>
                <?php endif; ?>

                <form action="proses_login.php" method="POST">
                    <div class="form-group">
                        <label for="username" class="field-label">Username</label>
                        <input type="text" id="username" name="username" class="underline-input" required autocomplete="username" value="<?= $saved_username ?>" placeholder="Masukkan username">
                    </div>

                    <div class="form-group">
                        <label for="password" class="field-label">Password</label>
                        <input type="password" id="password" name="password" class="underline-input" required autocomplete="current-password" placeholder="Masukkan password">
                    </div>

                    <div class="checkbox-group">
                        <input type="checkbox" name="remember" id="remember" <?= $saved_username ? 'checked' : '' ?>>
                        <label for="remember">Ingat username selama 30 hari</label>
                    </div>

                    <button type="submit" name="login" class="triband-submit">Masuk ke Inventaris</button>
                </form>

                <div class="auth-info">
                    Masa berlaku sesi operator adalah 1 hari (24 jam) demi keamanan akses gudang.
                </div>
            </div>
        </section>
    </main>
</body>
</html>
