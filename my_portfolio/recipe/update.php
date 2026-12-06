<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('不正なアクセスです。');
}
$idValue = $_GET['id'] ?? '';
if (!is_string($idValue) || !preg_match('/\A[1-9][0-9]*\z/', $idValue) || filter_var($idValue, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) === false) {
    http_response_code(400);
    exit('IDを正しく入力してください。');
}
$id = (int) $idValue;

$error = require __DIR__ . '/error_chk.php';
if ($error) {
    http_response_code(422);
    exit('入力内容に不備があります。編集画面からやり直してください。');
}

$recipeName = trim((string) ($_POST['recipe_name'] ?? ''));
$wearDateInput = $_POST['wear_date'] ?? '';
$wearDateParts = [];
$hasValidWearDate = is_string($wearDateInput)
    && preg_match('/\A([0-9]{4})-([0-9]{2})-([0-9]{2})\z/', $wearDateInput, $wearDateParts)
    && checkdate((int) $wearDateParts[2], (int) $wearDateParts[3], (int) $wearDateParts[1]);
$category = (int) $_POST['category'];
$weather = (int) $_POST['difficulty'];
$budget = (int) ($_POST['budget'] ?? 0);
$brands = trim((string) ($_POST['brands'] ?? ''));
$mainColor = (string) ($_POST['main_color'] ?? '');
$subColor = (string) ($_POST['sub_color'] ?? '');
$memo = trim((string) $_POST['howto']);
$imageName = null;
$oldImageName = '';
$newImageUploaded = false;
$imageCleanupWarning = false;

try {
    $dbh = getDbConnection();
    $lookup = $dbh->prepare('SELECT recipe_name, wear_date, image_name FROM recipes WHERE id = ?');
    $lookup->bindValue(1, $id, PDO::PARAM_INT);
    $lookup->execute();
    $current = $lookup->fetch(PDO::FETCH_ASSOC);
    if (!$current) {
        http_response_code(404);
        exit('コーディネートが見つかりません。');
    }

    if ($recipeName === '') {
        $recipeName = $hasValidWearDate
            ? date('M j, Y', strtotime($wearDateInput)) . ' Look'
            : (string) ($current['recipe_name'] ?? '');
    }
    if ($hasValidWearDate) {
        $wearDate = $wearDateInput;
    } elseif ($wearDateInput === '') {
        $wearDate = null;
    } else {
        $wearDate = $current['wear_date'] ?? null;
    }
    $imageName = $current['image_name'] ?? null;
    $oldImageName = isset($current['image_name']) ? basename((string) $current['image_name']) : '';
    $upload = $_FILES['recipe_image'] ?? null;
    if ($upload !== null && $upload['error'] !== UPLOAD_ERR_NO_FILE) {
        if ($upload['error'] !== UPLOAD_ERR_OK) {
            http_response_code(422);
            exit('写真をアップロードできませんでした。もう一度お試しください。');
        }
        if ($upload['size'] > 5 * 1024 * 1024) {
            http_response_code(422);
            exit('写真は5MB以下の画像を選択してください。');
        }
        $imageInfo = getimagesize($upload['tmp_name']);
        $mimeTypes = [
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/webp' => 'webp',
            'image/gif' => 'gif',
        ];
        $mimeType = is_array($imageInfo) ? ($imageInfo['mime'] ?? '') : '';
        if ($imageInfo === false || !isset($mimeTypes[$mimeType])) {
            http_response_code(422);
            exit('JPEG、PNG、WebP、GIF形式の写真を選択してください。');
        }

        $imageName = date('YmdHis') . '_' . bin2hex(random_bytes(8)) . '.' . $mimeTypes[$mimeType];
        $targetDirectory = __DIR__ . '/uploads/';
        if (!is_dir($targetDirectory) && !mkdir($targetDirectory, 0755, true) && !is_dir($targetDirectory)) {
            http_response_code(500);
            exit('写真の保存先を準備できませんでした。');
        }
        if (!move_uploaded_file($upload['tmp_name'], $targetDirectory . $imageName)) {
            http_response_code(500);
            exit('写真を保存できませんでした。');
        }
        $newImageUploaded = true;
    }

    $sql = 'UPDATE recipes SET recipe_name = ?, wear_date = ?, category = ?, difficulty = ?, budget = ?, howto = ?, image_name = ?, brands = ?, main_color = ?, sub_color = ? WHERE id = ?';
    $stmt = $dbh->prepare($sql);
    $stmt->bindValue(1, $recipeName, PDO::PARAM_STR);
    $stmt->bindValue(2, $wearDate, $wearDate === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    $stmt->bindValue(3, $category, PDO::PARAM_INT);
    $stmt->bindValue(4, $weather, PDO::PARAM_INT);
    $stmt->bindValue(5, $budget, PDO::PARAM_INT);
    $stmt->bindValue(6, $memo, PDO::PARAM_STR);
    $stmt->bindValue(7, $imageName, $imageName === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    $stmt->bindValue(8, $brands, PDO::PARAM_STR);
    $stmt->bindValue(9, $mainColor, PDO::PARAM_STR);
    $stmt->bindValue(10, $subColor, PDO::PARAM_STR);
    $stmt->bindValue(11, $id, PDO::PARAM_INT);
    $stmt->execute();

    if ($newImageUploaded && $oldImageName !== '' && $oldImageName !== $imageName) {
        $oldImagePath = __DIR__ . '/uploads/' . $oldImageName;
        if (is_file($oldImagePath) && !unlink($oldImagePath)) {
            error_log('Unable to remove the replaced coordinate image.');
            $imageCleanupWarning = true;
        }
    }

    $dbh = null;
} catch (PDOException $e) {
    if ($newImageUploaded && $imageName !== null) {
        $newImagePath = __DIR__ . '/uploads/' . basename($imageName);
        if (is_file($newImagePath) && !unlink($newImagePath)) {
            error_log('Unable to remove a newly uploaded coordinate image after the database update failed.');
        }
    }
    error_log($e->getMessage());
    http_response_code(500);
    exit('コーディネートを更新できませんでした。時間をおいて再度お試しください。');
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
    <title>Look Updated | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>
    <main class="mx-auto flex-1 max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Archive entry updated</p>
        <h1 class="mt-4 font-serif text-4xl">Look Updated<span class="brand-period">.</span></h1>
        <p class="mt-4 text-sm text-stone-500">「<?= $escape($recipeName) ?>」をアーカイブに更新しました</p>
        <?php if ($imageCleanupWarning): ?>
            <p class="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">古い写真ファイルを削除できませんでした。管理者にお問い合わせください。</p>
        <?php endif; ?>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">BACK TO ARCHIVE</a>
            <a href="edit.php?id=<?= $id ?>" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">EDIT</a>
        </div>
    </main>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
