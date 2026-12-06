<?php
require_once __DIR__ . '/db.php';

$latestLooks = [];
$loadError = null;

try {
    $dbh = getDbConnection();
    $stmt = $dbh->query('SELECT recipes.*, (SELECT COUNT(*) FROM recipes r2 WHERE r2.id <= recipes.id) AS look_number FROM recipes ORDER BY recipes.id DESC LIMIT 4');
    $latestLooks = $stmt->fetchAll();
    $dbh = null;
} catch (PDOException $e) {
    error_log($e->getMessage());
    $loadError = '最新のコーディネートを読み込めませんでした。時間をおいて再度お試しください。';
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
$categories = [1 => 'STREETWEAR', 2 => 'SMART CASUAL', 3 => 'VINTAGE', 4 => 'KOREAN', 5 => 'CASUAL', 6 => 'MINIMAL', 7 => 'TRAD', 8 => 'OUTDOOR', 9 => 'FEMININE', 10 => 'SPORTY', 11 => 'MODE', 12 => 'GIRLY', 13 => 'OLD MONEY', 14 => 'PREPPY', 15 => 'TECHWEAR'];
$weatherOptions = [1 => 'SUNNY', 2 => 'CLOUDY', 3 => 'RAINY', 4 => 'SNOWY'];
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>clog | Daily cloth &amp; style blog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="flex-1">
        <section class="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12">
            <div class="brand-hero relative isolate overflow-hidden rounded-[2rem] bg-stone-900 px-5 py-10 text-stone-50 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
                <div class="absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"></div>
                <div class="absolute right-8 top-10 -z-10 h-40 w-40 rounded-full border border-white/10 sm:right-24 sm:top-16 sm:h-56 sm:w-56"></div>
                <div class="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                    <div class="max-w-2xl">
                        <p class="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-stone-400">Daily cloth &amp; style blog</p>
                        <h1 class="font-serif text-4xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">The<br>Archive<span class="brand-period">.</span></h1>
                        <p class="mt-6 max-w-lg text-sm leading-7 text-stone-300 sm:text-base">
                            日々のスタイルや、お気に入りのアイテムを記録できるあなただけのファッションアーカイブ
                        </p>
                        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-50 px-6 text-sm font-semibold text-stone-900 transition hover:bg-white">
                                VIEW THE ARCHIVE <span class="ml-3" aria-hidden="true">↗</span>
                            </a>
                            <a href="input.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-semibold text-stone-50 transition hover:bg-white/10">
                                ＋ NEW LOOK
                            </a>
                        </div>
                    </div>
                    <div class="hidden justify-self-end text-right lg:block">
                        <p class="font-serif text-6xl leading-none text-white/10 xl:text-8xl">clog</p>
                        <p class="mt-3 text-[10px] font-medium uppercase tracking-[0.3em] text-stone-400">Daily cloth &amp; style blog</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
            <div class="mb-7 flex items-end justify-between gap-4 border-b border-stone-200 pb-5">
                <div>
                    <p class="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-400">From the archive</p>
                    <h2 class="font-serif text-3xl tracking-tight sm:text-4xl">Recently Added<span class="brand-period">.</span></h2>
                </div>
                <a href="list.php" class="shrink-0 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-950">View all <span aria-hidden="true">↗</span></a>
            </div>

            <?php if ($loadError !== null): ?>
                <p class="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800" role="alert"><?= $escape($loadError) ?></p>
            <?php elseif (empty($latestLooks)): ?>
                <div class="rounded-3xl border border-dashed border-stone-300 px-6 py-14 text-center">
                    <p class="font-serif text-2xl">Your story starts here.</p>
                    <p class="mt-3 text-sm text-stone-500">自分のファッションスタイルやお気に入りアイテムを登録して、アーカイブを始めよう</p>
                    <a href="input.php" class="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-900 px-6 text-xs font-semibold tracking-wider text-white transition hover:bg-stone-700">＋ NEW LOOK</a>
                </div>
            <?php else: ?>
                <div class="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
                    <?php foreach ($latestLooks as $look): ?>
                        <?php
                        $id = (int) ($look['id'] ?? 0);
                        $lookNumber = (int) ($look['look_number'] ?? 0);
                        $title = $look['recipe_name'] ?? 'Untitled look';
                        $category = $categories[(int) ($look['category'] ?? 0)] ?? 'STYLE NOT SET';
                        $weather = $weatherOptions[(int) ($look['difficulty'] ?? 0)] ?? 'WEATHER NOT SET';
                        $mainColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['main_color'] ?? '')) ? $look['main_color'] : '';
                        $subColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['sub_color'] ?? '')) ? $look['sub_color'] : '';
                        $imageName = isset($look['image_name']) ? basename((string) $look['image_name']) : '';
                        $hasImage = $imageName !== '' && is_file(__DIR__ . '/uploads/' . $imageName);
                        ?>
                        <article class="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03]">
                            <a href="detail.php?id=<?= $id ?>" class="group relative block aspect-[3/4] w-full overflow-hidden bg-stone-200" aria-label="View <?= $escape($title) ?> detail">
                                <?php if ($hasImage): ?>
                                    <img src="uploads/<?= $escape(rawurlencode($imageName)) ?>" alt="<?= $escape($title) ?> look photo" loading="lazy"
                                        class="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105">
                                <?php else: ?>
                                    <div class="grid h-full w-full place-items-center bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300 px-4 text-center">
                                        <span class="font-serif text-lg text-stone-500">No image</span>
                                    </div>
                                <?php endif; ?>
                                <span class="absolute inset-0 flex items-center justify-center bg-stone-950/0 text-xs font-semibold tracking-[0.2em] text-white opacity-0 transition duration-300 group-hover:bg-stone-950/35 group-hover:opacity-100">VIEW LOOK</span>
                            </a>
                            <div class="p-4 sm:p-5">
                                <div class="flex items-start justify-between gap-3">
                                    <h3 class="font-serif text-lg leading-snug"><?= $escape($title) ?></h3>
                                    <span class="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-stone-500"><?= $escape(sprintf('#%02d', $lookNumber)) ?></span>
                                </div>
                                <div class="mt-3 flex flex-wrap gap-2">
                                    <span class="rounded-full bg-stone-900 px-2.5 py-1 text-[10px] font-medium text-white"><?= $escape($category) ?></span>
                                    <span class="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] text-stone-600"><?= $escape($weather) ?></span>
                                </div>
                                <div class="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                                    <div class="flex items-center gap-2" aria-label="Primary color <?= $escape($mainColor ?: 'COLOR NOT SET') ?>, accent color <?= $escape($subColor ?: 'COLOR NOT SET') ?>">
                                        <?php if ($mainColor !== ''): ?>
                                            <span class="h-4 w-4 rounded-full border border-stone-300" style="background-color: <?= $escape($mainColor) ?>" aria-label="PRIMARY <?= $escape($mainColor) ?>"></span>
                                        <?php endif; ?>
                                        <?php if ($subColor !== ''): ?>
                                            <span class="h-4 w-4 rounded-full border border-stone-300" style="background-color: <?= $escape($subColor) ?>" aria-label="ACCENT <?= $escape($subColor) ?>"></span>
                                        <?php endif; ?>
                                        <?php if ($mainColor === '' && $subColor === ''): ?>
                                            <span class="text-[10px] text-stone-400">COLOR NOT SET</span>
                                        <?php endif; ?>
                                    </div>
                                    <?php if ($mainColor !== ''): ?>
                                        <span class="font-mono text-[10px] tracking-wide text-stone-500"><?= $escape(strtoupper($mainColor)) ?></span>
                                    <?php endif; ?>
                                </div>
                                <a href="detail.php?id=<?= $id ?>" class="mt-4 inline-flex text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 transition hover:text-stone-950">VIEW DETAIL <span class="ml-1" aria-hidden="true">↗</span></a>
                            </div>
                        </article>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </section>
    </main>

    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
