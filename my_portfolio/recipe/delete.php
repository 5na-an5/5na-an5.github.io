<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('不正なアクセスです。');
}

$idValue = $_POST['id'] ?? '';
if (!is_string($idValue) || !preg_match('/\A[1-9][0-9]*\z/', $idValue) || filter_var($idValue, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) === false) {
    http_response_code(400);
    exit('IDを正しく入力してください。');
}
$id = (int) $idValue;
$recipeName = '';
$imageName = '';
$imageCleanupWarning = false;
$dbh = null;

try {
    $dbh = getDbConnection();
    $dbh->beginTransaction();

    $lookup = $dbh->prepare('SELECT recipe_name, image_name FROM recipes WHERE id = ? FOR UPDATE');
    $lookup->bindValue(1, $id, PDO::PARAM_INT);
    $lookup->execute();
    $record = $lookup->fetch(PDO::FETCH_ASSOC);
    if (!$record) {
        $dbh->rollBack();
        http_response_code(404);
        exit('コーディネートが見つかりません。');
    }

    $recipeName = (string) ($record['recipe_name'] ?? '');
    $imageName = isset($record['image_name']) ? basename((string) $record['image_name']) : '';
    $delete = $dbh->prepare('DELETE FROM recipes WHERE id = ?');
    $delete->bindValue(1, $id, PDO::PARAM_INT);
    $delete->execute();
    if ($delete->rowCount() === 0) {
        $dbh->rollBack();
        http_response_code(404);
        exit('コーディネートが見つかりません。');
    }
    $dbh->commit();
} catch (PDOException $e) {
    if ($dbh instanceof PDO && $dbh->inTransaction()) {
        $dbh->rollBack();
    }
    error_log($e->getMessage());
    http_response_code(500);
    exit('コーディネートを削除できませんでした。時間をおいて再度お試しください。');
}

if ($imageName !== '') {
    $imagePath = __DIR__ . '/uploads/' . $imageName;
    if (is_file($imagePath) && !unlink($imagePath)) {
        error_log('Unable to remove the image for a deleted coordinate.');
        $imageCleanupWarning = true;
    }
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>Look Removed | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>
    <main class="mx-auto flex-1 max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Removed from the archive</p>
        <h1 class="mt-4 font-serif text-4xl">Look Removed<span class="brand-period">.</span></h1>
        <p class="mt-4 text-sm text-stone-500">「<?= $escape($recipeName) ?>」をアーカイブから削除しました。</p>
        <?php if ($imageCleanupWarning): ?>
            <p class="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">写真ファイルを削除できませんでした。管理者にお問い合わせください。</p>
        <?php endif; ?>
        <a href="list.php" class="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">BACK TO ARCHIVE</a>
    </main>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
