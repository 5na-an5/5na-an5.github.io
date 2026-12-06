<?php
require_once __DIR__ . '/db.php';

$idValue = $_GET['id'] ?? '';
if (!is_string($idValue) || !preg_match('/\A[1-9][0-9]*\z/', $idValue) || filter_var($idValue, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) === false) {
    http_response_code(400);
    exit('IDを正しく入力してください。');
}
$id = (int) $idValue;

try {
    $dbh = getDbConnection();
    $stmt = $dbh->prepare('SELECT * FROM recipes WHERE id = ?');
    $stmt->bindValue(1, $id, PDO::PARAM_INT);
    $stmt->execute();
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    $dbh = null;
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('コーディネートを読み込めませんでした。時間をおいて再度お試しください。');
}

if (!$result) {
    http_response_code(404);
    exit('コーディネートが見つかりません。');
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
$imageName = isset($result['image_name']) ? basename((string) $result['image_name']) : '';
$imagePath = __DIR__ . '/uploads/' . $imageName;
$hasImage = $imageName !== '' && is_file($imagePath);
$mainColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($result['main_color'] ?? '')) ? $result['main_color'] : '';
$subColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($result['sub_color'] ?? '')) ? $result['sub_color'] : '';
$wearDate = '';
$savedWearDate = $result['wear_date'] ?? '';
if (is_string($savedWearDate)
    && preg_match('/\A([0-9]{4})-([0-9]{2})-([0-9]{2})\z/', $savedWearDate, $savedWearDateParts)
    && checkdate((int) $savedWearDateParts[2], (int) $savedWearDateParts[3], (int) $savedWearDateParts[1])) {
    $wearDate = $savedWearDate;
}
$recipeName = (string) ($result['recipe_name'] ?? '');
if ($wearDate === '' && preg_match('/\A([A-Z][a-z]{2} [0-9]{1,2}, [0-9]{4}) Look\z/', $recipeName, $wearDateMatch)) {
    $parsedWearDate = DateTimeImmutable::createFromFormat('!M j, Y', $wearDateMatch[1]);
    $dateErrors = DateTimeImmutable::getLastErrors();
    if ($parsedWearDate !== false
        && ($dateErrors === false || ($dateErrors['warning_count'] === 0 && $dateErrors['error_count'] === 0))
        && $parsedWearDate->format('M j, Y') === $wearDateMatch[1]) {
        $wearDate = $parsedWearDate->format('Y-m-d');
    }
}
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>Edit Entry | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="mx-auto flex-1 max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div class="mb-9">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Personal style archive</p>
            <h1 class="font-serif text-4xl tracking-tight sm:text-5xl">Edit Entry<span class="brand-period">.</span></h1>
            <p class="mt-3 text-sm leading-6 text-stone-500">登録済みのスタイル・アイテム情報の編集</p>
        </div>

        <form method="post" action="update.php?id=<?= $escape($result['id']) ?>" enctype="multipart/form-data" class="space-y-6">
            <input type="hidden" name="existing_image_name" value="<?= $escape($imageName) ?>">

            <section class="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
                <div class="mb-6 flex items-center gap-3">
                    <span class="grid h-8 w-8 place-items-center rounded-full bg-stone-100 font-serif text-sm">01</span>
                    <h2 class="font-serif text-xl uppercase tracking-[0.12em]">Look Details</h2>
                </div>

                <div class="space-y-6">
                    <div>
                        <label for="recipe_image" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">Look / Item Photo <span class="text-stone-400">(Optional)</span></label>
                        <label for="recipe_image" class="group flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-center transition hover:border-stone-500 hover:bg-stone-100">
                            <?php if ($hasImage): ?>
                                <img id="image-preview" src="uploads/<?= rawurlencode($imageName) ?>" class="h-64 w-full object-cover" alt="Current look photo">
                            <?php else: ?>
                                <img id="image-preview" class="hidden h-64 w-full object-cover" alt="Selected look photo preview">
                            <?php endif; ?>
                            <span id="image-placeholder" class="<?= $hasImage ? 'hidden' : '' ?> px-5 py-8">
                                <span class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-white text-xl text-stone-500 shadow-sm" aria-hidden="true">＋</span>
                                <span class="block text-sm font-medium"><?= $hasImage ? 'CHANGE PHOTO' : 'CHOOSE PHOTO' ?></span>
                                <span class="mt-1 block text-xs text-stone-400">全身コーデや、その日のお気に入りアイテムの写真をアップロード</span>
                            </span>
                        </label>
                        <input id="recipe_image" name="recipe_image" type="file" accept="image/*" class="sr-only">
                        <p class="mt-2 text-xs text-stone-400">新しい写真を選ばない場合、現在の写真をそのまま使用します。</p>
                    </div>

                    <div>
                        <label for="recipe_name" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">TITLE <span class="text-stone-400">(Optional)</span></label>
                        <input id="recipe_name" name="recipe_name" type="text" maxlength="45" value="<?= $escape($result['recipe_name'] ?? '') ?>" placeholder="空欄の場合は日付がタイトルになります（例：週末のカフェスタイル / お気に入りの新作バッグ）"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    </div>

                    <div>
                        <label for="wear_date" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">DATE</label>
                        <input id="wear_date" name="wear_date" type="date" value="<?= $escape($wearDate) ?>"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    </div>

                    <div>
                        <label for="category" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">STYLE CATEGORY</label>
                        <select id="category" name="category" required class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                            <?php foreach ([1 => 'STREETWEAR', 2 => 'SMART CASUAL', 3 => 'VINTAGE', 4 => 'KOREAN', 5 => 'CASUAL', 6 => 'MINIMAL', 7 => 'TRAD', 8 => 'OUTDOOR', 9 => 'FEMININE', 10 => 'SPORTY', 11 => 'MODE', 12 => 'GIRLY', 13 => 'OLD MONEY', 14 => 'PREPPY', 15 => 'TECHWEAR'] as $value => $label): ?>
                                <option value="<?= $value ?>" <?= (int) ($result['category'] ?? 0) === $value ? 'selected' : '' ?>><?= $escape($label) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
            </section>

            <section class="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
                <div class="mb-6 flex items-center gap-3">
                    <span class="grid h-8 w-8 place-items-center rounded-full bg-stone-100 font-serif text-sm">02</span>
                    <h2 class="font-serif text-xl uppercase tracking-[0.12em]">Style &amp; Weather</h2>
                </div>

                <fieldset>
                    <legend class="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em]">WEATHER</legend>
                    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <?php foreach ([1 => ['SUNNY', '☀'], 2 => ['CLOUDY', '☁'], 3 => ['RAINY', '☂'], 4 => ['SNOWY', '❄']] as $value => [$label, $icon]): ?>
                            <label class="cursor-pointer">
                                <input class="peer sr-only" type="radio" name="difficulty" value="<?= $value ?>" required <?= (int) ($result['difficulty'] ?? 0) === $value ? 'checked' : '' ?>>
                                <span class="flex min-h-20 flex-col items-center justify-center gap-1 rounded-2xl border border-stone-200 bg-white text-stone-600 transition hover:border-stone-400 peer-checked:border-stone-900 peer-checked:bg-stone-900 peer-checked:text-white peer-checked:ring-2 peer-checked:ring-offset-2 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-stone-700">
                                    <span class="text-xl" aria-hidden="true"><?= $icon ?></span>
                                    <span class="text-xs font-medium"><?= $label ?></span>
                                </span>
                            </label>
                        <?php endforeach; ?>
                    </div>
                </fieldset>

                <div class="mt-6">
                    <label for="budget" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">BUDGET</label>
                    <div class="relative">
                        <input id="budget" name="budget" type="number" min="0" max="8388607" step="1" inputmode="numeric" value="<?= $escape($result['budget'] ?? '') ?>"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 pr-12 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                        <span class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-stone-500">JPY</span>
                    </div>
                </div>

                <div class="mt-6">
                    <?php
                    $initialBrands = (string) ($result['brands'] ?? '');
                    include __DIR__ . '/brand-tags-field.php';
                    ?>
                </div>
            </section>

            <section class="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
                <div class="mb-6 flex items-center gap-3">
                    <span class="grid h-8 w-8 place-items-center rounded-full bg-stone-100 font-serif text-sm">03</span>
                    <h2 class="font-serif text-xl uppercase tracking-[0.12em]">Palette &amp; Notes</h2>
                </div>

                <div class="grid gap-5 sm:grid-cols-2">
                    <?php
                    $colorFields = [
                        'main_color' => ['PRIMARY COLOR', $mainColor],
                        'sub_color' => ['ACCENT COLOR', $subColor],
                    ];
                    include __DIR__ . '/color-fields.php';
                    ?>
                </div>

                <div class="mt-6">
                    <label for="howto" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">STYLING NOTES</label>
                    <textarea id="howto" name="howto" rows="5" maxlength="320" placeholder="今日のコーデのこだわりや、着心地などをメモ..."
                        class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base leading-7 outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200"><?= $escape($result['howto'] ?? '') ?></textarea>
                </div>
            </section>

            <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">CANCEL</a>
                <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-8 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">SAVE LOOK <span class="ml-2" aria-hidden="true">→</span></button>
            </div>
        </form>
    </main>

    <script>
        const imageInput = document.getElementById('recipe_image');
        const imagePreview = document.getElementById('image-preview');
        const imagePlaceholder = document.getElementById('image-placeholder');
        imageInput.addEventListener('change', () => {
            const file = imageInput.files && imageInput.files[0];
            if (!file) return;
            imagePreview.src = URL.createObjectURL(file);
            imagePreview.classList.remove('hidden');
            imagePlaceholder.classList.add('hidden');
        });

    </script>
    <script src="js/color-inputs.js"></script>
    <script src="js/brand-tags.js"></script>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
