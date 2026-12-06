<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('不正なアクセスです。');
}

$error = require __DIR__ . '/error_chk.php';
if ($error) {
    http_response_code(422);
    exit('登録内容に不備があります。入力画面からやり直してください。');
}

$recipeName = trim((string) ($_POST['recipe_name'] ?? ''));
$wearDateInput = $_POST['wear_date'] ?? '';
$wearDate = date('Y-m-d');
if (is_string($wearDateInput) && preg_match('/\A([0-9]{4})-([0-9]{2})-([0-9]{2})\z/', $wearDateInput, $wearDateParts)
    && checkdate((int) $wearDateParts[2], (int) $wearDateParts[3], (int) $wearDateParts[1])) {
    $wearDate = $wearDateInput;
}
if ($recipeName === '') {
    $recipeName = date('M j, Y', strtotime($wearDate)) . ' Look';
}
$category = (int) $_POST['category'];
$weather = (int) $_POST['difficulty'];
$budget = (int) ($_POST['budget'] ?? 0);
$brands = trim((string) ($_POST['brands'] ?? ''));
$mainColor = (string) ($_POST['main_color'] ?? '');
$subColor = (string) ($_POST['sub_color'] ?? '');
$memo = trim((string) $_POST['howto']);
$imageName = null;
$tmpImageName = basename((string) ($_POST['tmp_image_name'] ?? ''));

if ($tmpImageName !== '') {
    if (!preg_match('/\Atmp_[0-9]{14}_[a-f0-9]{16}\.(jpg|png|webp|gif)\z/', $tmpImageName)) {
        http_response_code(400);
        exit('写真情報が正しくありません。');
    }
    $tmpPath = __DIR__ . '/uploads/tmp/' . $tmpImageName;
    if (!is_file($tmpPath)) {
        http_response_code(400);
        exit('アップロードした写真が見つかりません。最初から登録し直してください。');
    }
    $imageName = substr($tmpImageName, 4);
    $targetDirectory = __DIR__ . '/uploads/';
    if (!is_dir($targetDirectory) && !mkdir($targetDirectory, 0755, true) && !is_dir($targetDirectory)) {
        http_response_code(500);
        exit('写真の保存先を準備できませんでした。');
    }
    if (!rename($tmpPath, $targetDirectory . $imageName)) {
        http_response_code(500);
        exit('写真を保存できませんでした。');
    }
}

try {
    $dbh = getDbConnection();
    $sql = 'INSERT INTO recipes (recipe_name, wear_date, category, difficulty, budget, howto, image_name, brands, main_color, sub_color) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    $stmt = $dbh->prepare($sql);
    $stmt->bindValue(1, $recipeName, PDO::PARAM_STR);
    $stmt->bindValue(2, $wearDate, PDO::PARAM_STR);
    $stmt->bindValue(3, $category, PDO::PARAM_INT);
    $stmt->bindValue(4, $weather, PDO::PARAM_INT);
    $stmt->bindValue(5, $budget, PDO::PARAM_INT);
    $stmt->bindValue(6, $memo, PDO::PARAM_STR);
    $stmt->bindValue(7, $imageName, $imageName === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    $stmt->bindValue(8, $brands, PDO::PARAM_STR);
    $stmt->bindValue(9, $mainColor, PDO::PARAM_STR);
    $stmt->bindValue(10, $subColor, PDO::PARAM_STR);
    $stmt->execute();
    $dbh = null;
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('コーディネートを登録できませんでした。時間をおいて再度お試しください。');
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
    <title>Look Saved | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>
    <main class="mx-auto flex-1 max-w-2xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Added to the archive</p>
        <h1 class="mt-4 font-serif text-4xl">Look Saved<span class="brand-period">.</span></h1>
        <p class="mt-4 text-sm text-stone-500">「<?= $escape($recipeName) ?>」をアーカイブに保存しました</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">BACK TO ARCHIVE</a>
            <a href="input.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">＋ NEW LOOK</a>
        </div>
    </main>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
