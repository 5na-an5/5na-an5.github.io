<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('不正なアクセスです。');
}

$error = require __DIR__ . '/error_chk.php';
$tmpImageName = '';
$upload = $_FILES['recipe_image'] ?? null;

if ($upload !== null && $upload['error'] !== UPLOAD_ERR_NO_FILE) {
    if ($upload['error'] !== UPLOAD_ERR_OK) {
        $error['recipe_image'] = '写真をアップロードできませんでした。もう一度お試しください。';
    } elseif ($upload['size'] > 5 * 1024 * 1024) {
        $error['recipe_image'] = '写真は5MB以下の画像を選択してください。';
    } else {
        $imageInfo = getimagesize($upload['tmp_name']);
        $mimeTypes = [
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/webp' => 'webp',
            'image/gif' => 'gif',
        ];
        $mimeType = is_array($imageInfo) ? ($imageInfo['mime'] ?? '') : '';
        if ($imageInfo === false || !isset($mimeTypes[$mimeType])) {
            $error['recipe_image'] = 'JPEG、PNG、WebP、GIF形式の写真を選択してください。';
        } else {
            $tmpImageName = 'tmp_' . date('YmdHis') . '_' . bin2hex(random_bytes(8)) . '.' . $mimeTypes[$mimeType];
            $tmpDirectory = __DIR__ . '/uploads/tmp/';
            if (!is_dir($tmpDirectory) && !mkdir($tmpDirectory, 0755, true) && !is_dir($tmpDirectory)) {
                $error['recipe_image'] = '写真の保存先を準備できませんでした。';
            } elseif (!move_uploaded_file($upload['tmp_name'], $tmpDirectory . $tmpImageName)) {
                $error['recipe_image'] = '写真を保存できませんでした。もう一度お試しください。';
            }
        }
    }
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
$categories = [1 => 'STREETWEAR', 2 => 'SMART CASUAL', 3 => 'VINTAGE', 4 => 'KOREAN', 5 => 'CASUAL', 6 => 'MINIMAL', 7 => 'TRAD', 8 => 'OUTDOOR', 9 => 'FEMININE', 10 => 'SPORTY', 11 => 'MODE', 12 => 'GIRLY', 13 => 'OLD MONEY', 14 => 'PREPPY', 15 => 'TECHWEAR'];
$weatherOptions = [1 => 'SUNNY', 2 => 'CLOUDY', 3 => 'RAINY', 4 => 'SNOWY'];
$category = (int) ($_POST['category'] ?? 0);
$weather = (int) ($_POST['difficulty'] ?? 0);
$budget = (string) ($_POST['budget'] ?? '');
$brands = trim((string) ($_POST['brands'] ?? ''));
$brandTags = preg_split('/[,，、]/u', $brands) ?: [];
$brandTags = array_values(array_filter(array_map('trim', $brandTags), static function ($brand) {
    return $brand !== '';
}));
$brands = implode(',', $brandTags);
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
$mainColor = (string) ($_POST['main_color'] ?? '');
$subColor = (string) ($_POST['sub_color'] ?? '');

if ($error) {
    if ($tmpImageName !== '' && is_file(__DIR__ . '/uploads/tmp/' . $tmpImageName)) {
        if (!unlink(__DIR__ . '/uploads/tmp/' . $tmpImageName)) {
            error_log('Unable to remove a temporary coordinate image after validation failed.');
        }
    }
    http_response_code(422);
}
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>Review Entry | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="mx-auto flex-1 max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div class="mb-9">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">A final look</p>
            <h1 class="font-serif text-4xl tracking-tight sm:text-5xl">Review Entry<span class="brand-period">.</span></h1>
            <p class="mt-3 text-sm leading-6 text-stone-500">登録内容を確認して、アーカイブへ保存</p>
        </div>

        <?php if ($error): ?>
            <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800" role="alert">
                <p class="font-semibold">入力内容を確認してください。</p>
                <ul class="mt-2 list-inside list-disc space-y-1">
                    <?php foreach ($error as $message): ?>
                        <li><?= $escape($message) ?></li>
                    <?php endforeach; ?>
                </ul>
                <a href="input.php" class="mt-4 inline-flex font-semibold uppercase tracking-[0.16em] underline underline-offset-4">BACK TO FORM</a>
            </div>
        <?php else: ?>
            <section class="space-y-5 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
                <?php if ($tmpImageName !== '' && is_file(__DIR__ . '/uploads/tmp/' . $tmpImageName)): ?>
                    <img src="uploads/tmp/<?= rawurlencode($tmpImageName) ?>" alt="Look photo" class="max-h-[28rem] w-full rounded-2xl object-cover">
                <?php else: ?>
                    <div class="grid min-h-48 place-items-center rounded-2xl bg-stone-100 font-serif text-stone-400">No image</div>
                <?php endif; ?>
                <div>
                    <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">TITLE</p>
                    <p class="mt-1 font-serif text-2xl"><?= $escape($recipeName) ?></p>
                    <p class="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">DATE</p>
                    <p class="mt-1 text-sm"><?= $escape($wearDate) ?></p>
                </div>
                <div class="flex flex-wrap gap-2">
                    <span class="rounded-full bg-stone-900 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"><?= $escape($categories[$category] ?? 'NOT SELECTED') ?></span>
                    <span class="rounded-full bg-stone-100 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-600"><?= $escape($weatherOptions[$weather] ?? 'NOT SELECTED') ?></span>
                </div>
                <dl class="grid gap-4 border-t border-stone-100 pt-5 sm:grid-cols-2">
                    <div>
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">BUDGET</dt>
                        <dd class="mt-1 text-sm"><?= $budget === '' ? 'NOT SET' : $escape(number_format((int) $budget) . ' JPY') ?></dd>
                    </div>
                    <div>
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">BRANDS &amp; TAGS</dt>
                        <dd class="mt-2 flex flex-wrap gap-2">
                            <?php if ($brandTags): ?>
                                <?php foreach ($brandTags as $brand): ?>
                                    <span class="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600"><?= $escape($brand) ?></span>
                                <?php endforeach; ?>
                            <?php else: ?>
                                <span class="text-sm">NOT SET</span>
                            <?php endif; ?>
                        </dd>
                    </div>
                    <div class="sm:col-span-2">
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">COLOR PALETTE</dt>
                        <dd class="mt-2 flex flex-wrap items-center gap-3 gap-y-2 text-sm">
                            <?php foreach (['PRIMARY' => $mainColor, 'ACCENT' => $subColor] as $colorLabel => $color): ?>
                                <?php if ($color !== ''): ?>
                                    <span class="h-6 w-6 rounded-full border border-stone-300" style="background-color: <?= $escape($color) ?>"></span>
                                    <span><?= $escape(strtoupper($color)) ?> <span class="text-[10px] uppercase tracking-[0.16em]"><?= $escape($colorLabel) ?></span></span>
                                <?php else: ?>
                                    <span class="text-xs text-stone-400">COLOR NOT SET <span class="uppercase tracking-[0.16em]"><?= $escape($colorLabel) ?></span></span>
                                <?php endif; ?>
                            <?php endforeach; ?>
                        </dd>
                    </div>
                    <div class="sm:col-span-2">
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">STYLING NOTES</dt>
                        <dd class="mt-1 whitespace-pre-wrap text-sm leading-6"><?= $escape(trim($_POST['howto'] ?? '') ?: 'NOT SET') ?></dd>
                    </div>
                </dl>

                <form action="add.php" method="post" class="flex flex-col-reverse gap-3 border-t border-stone-100 pt-5 sm:flex-row sm:justify-end">
                    <input type="hidden" name="recipe_name" value="<?= $escape($recipeName) ?>">
                    <input type="hidden" name="wear_date" value="<?= $escape($wearDate) ?>">
                    <input type="hidden" name="category" value="<?= $escape($category) ?>">
                    <input type="hidden" name="difficulty" value="<?= $escape($weather) ?>">
                    <input type="hidden" name="budget" value="<?= $escape($budget === '' ? '0' : $budget) ?>">
                    <input type="hidden" name="brands" value="<?= $escape($brands) ?>">
                    <input type="hidden" name="main_color" value="<?= $escape($mainColor) ?>">
                    <input type="hidden" name="sub_color" value="<?= $escape($subColor) ?>">
                    <input type="hidden" name="howto" value="<?= $escape(trim($_POST['howto'] ?? '')) ?>">
                    <input type="hidden" name="tmp_image_name" value="<?= $escape($tmpImageName) ?>">
                    <a href="input.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">CANCEL</a>
                    <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-8 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">SAVE LOOK <span class="ml-2" aria-hidden="true">→</span></button>
                </form>
            </section>
        <?php endif; ?>
    </main>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
