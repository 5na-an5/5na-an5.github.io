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
    $stmt = $dbh->prepare('SELECT recipes.*, (SELECT COUNT(*) FROM recipes r2 WHERE r2.id <= recipes.id) AS look_number FROM recipes WHERE recipes.id = ?');
    $stmt->bindValue(1, $id, PDO::PARAM_INT);
    $stmt->execute();
    $look = $stmt->fetch(PDO::FETCH_ASSOC);
    $dbh = null;
} catch (PDOException $e) {
    error_log($e->getMessage());
    http_response_code(500);
    exit('コーディネートを読み込めませんでした。時間をおいて再度お試しください。');
}

if (!$look) {
    http_response_code(404);
    exit('コーディネートが見つかりません。');
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
$categories = [1 => 'STREETWEAR', 2 => 'SMART CASUAL', 3 => 'VINTAGE', 4 => 'KOREAN', 5 => 'CASUAL', 6 => 'MINIMAL', 7 => 'TRAD', 8 => 'OUTDOOR', 9 => 'FEMININE', 10 => 'SPORTY', 11 => 'MODE', 12 => 'GIRLY', 13 => 'OLD MONEY', 14 => 'PREPPY', 15 => 'TECHWEAR'];
$weatherOptions = [1 => 'SUNNY', 2 => 'CLOUDY', 3 => 'RAINY', 4 => 'SNOWY'];
$imageName = isset($look['image_name']) ? basename((string) $look['image_name']) : '';
$hasImage = $imageName !== '' && is_file(__DIR__ . '/uploads/' . $imageName);
$mainColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['main_color'] ?? '')) ? $look['main_color'] : '';
$subColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['sub_color'] ?? '')) ? $look['sub_color'] : '';
$brands = preg_split('/[,，、]/u', (string) ($look['brands'] ?? '')) ?: [];
$brands = array_values(array_filter(array_map('trim', $brands), static function ($brand) {
    return $brand !== '';
}));
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title><?= $escape($look['recipe_name']) ?> | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="mx-auto flex-1 max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <a href="list.php" class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-900">← BACK TO ARCHIVE</a>
        <article class="mt-6 grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm shadow-stone-900/[0.03] md:grid-cols-2">
            <div class="min-h-72 bg-stone-100 md:min-h-[42rem]">
                <?php if ($hasImage): ?>
                    <img src="uploads/<?= $escape(rawurlencode($imageName)) ?>" alt="<?= $escape($look['recipe_name']) ?> look photo" class="h-full max-h-[46rem] min-h-72 w-full object-cover">
                <?php else: ?>
                    <div class="grid h-full min-h-72 place-items-center font-serif text-stone-400">No image</div>
                <?php endif; ?>
            </div>
            <div class="p-6 sm:p-9">
                <p class="text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">LOOK <?= $escape(sprintf('#%02d', (int) $look['look_number'])) ?></p>
                <h1 class="mt-3 font-serif text-3xl leading-tight sm:text-4xl"><?= $escape($look['recipe_name']) ?></h1>
                <div class="mt-5 flex flex-wrap gap-2">
                    <span class="rounded-full bg-stone-900 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"><?= $escape($categories[(int) $look['category']] ?? 'STYLE NOT SET') ?></span>
                    <span class="rounded-full bg-stone-100 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-600"><?= $escape($weatherOptions[(int) $look['difficulty']] ?? 'WEATHER NOT SET') ?></span>
                </div>

                <dl class="mt-8 space-y-6 border-t border-stone-100 pt-6">
                    <div>
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">BUDGET</dt>
                        <dd class="mt-1 font-serif text-2xl"><?= $escape(number_format((int) ($look['budget'] ?? 0))) ?><span class="ml-1 text-sm text-stone-500">JPY</span></dd>
                    </div>
                    <div>
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">BRANDS &amp; TAGS</dt>
                        <dd class="mt-2 flex flex-wrap gap-2">
                            <?php if ($brands): ?>
                                <?php foreach ($brands as $brand): ?>
                                    <span class="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-600"><?= $escape($brand) ?></span>
                                <?php endforeach; ?>
                            <?php else: ?>
                                <span class="text-sm text-stone-400">NO BRAND TAGS</span>
                            <?php endif; ?>
                        </dd>
                    </div>
                </dl>

                <section aria-labelledby="color-palette-heading" class="mt-7 rounded-2xl bg-stone-50 p-5 sm:p-6">
                    <h2 id="color-palette-heading" class="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-500">Color Palette</h2>
                    <div class="mt-5 grid grid-cols-1 gap-4 min-[380px]:grid-cols-2">
                        <?php foreach (['PRIMARY COLOR' => $mainColor, 'ACCENT COLOR' => $subColor] as $label => $color): ?>
                            <div class="rounded-xl border border-stone-200/80 bg-white p-4">
                                <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400"><?= $escape($label) ?></p>
                                <?php if ($color !== ''): ?>
                                    <div class="mt-3 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                                        <span class="h-10 w-10 shrink-0 rounded-full border border-stone-200 ring-4 ring-stone-50 sm:h-12 sm:w-12" style="background-color: <?= $escape($color) ?>" aria-label="<?= $escape($label) ?> <?= $escape(strtoupper($color)) ?>"></span>
                                        <span class="font-mono text-sm font-semibold tracking-wide text-stone-800"><?= $escape(strtoupper($color)) ?></span>
                                    </div>
                                <?php else: ?>
                                    <p class="mt-3 text-sm text-stone-400">COLOR NOT SET</p>
                                <?php endif; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </section>

                <dl class="mt-7">
                    <div>
                        <dt class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400">STYLING NOTES</dt>
                        <dd class="mt-2 whitespace-pre-wrap text-sm leading-7"><?= $escape(trim((string) ($look['howto'] ?? '')) ?: 'No styling notes.') ?></dd>
                    </div>
                </dl>

                <div class="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
                    <a href="edit.php?id=<?= $escape($look['id']) ?>" class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-stone-700 sm:w-auto sm:px-7">
                        <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <path d="m12.9 3.8 3.3 3.3M4 16l3.2-.7L16 6.5a1.5 1.5 0 0 0-2.1-2.1l-9 8.8L4 16Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span>EDIT <span class="ml-1 text-[10px] normal-case tracking-normal text-white/70">編集</span></span>
                    </a>
                    <form action="delete.php" method="post" class="w-full sm:ml-auto sm:w-auto" onsubmit="return confirm('このコーディネートを削除しますか？');">
                        <input type="hidden" name="id" value="<?= $escape($look['id']) ?>">
                        <button type="submit" class="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-stone-300 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 sm:w-auto sm:px-7">
                            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                <path d="M4.5 6.5h11m-10 0 .7 9h8.6l.7-9M8 6.5V4.5h4v2M8.5 9v4.5m3-4.5v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>DELETE <span class="ml-1 text-[10px] normal-case tracking-normal text-stone-400 group-hover:text-red-600">削除</span></span>
                        </button>
                    </form>
                </div>
            </div>
        </article>
    </main>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
