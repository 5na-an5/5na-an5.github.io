<?php
require_once __DIR__ . '/db.php';
$keyword = isset($_GET['q']) && is_string($_GET['q']) ? trim($_GET['q']) : '';
$categoryValue = $_GET['category'] ?? '';
$category = is_string($categoryValue) && preg_match('/\A([1-9]|1[0-5])\z/', $categoryValue)
    ? (int) $categoryValue
    : null;
$weatherValue = $_GET['weather'] ?? '';
$weather = is_string($weatherValue) && preg_match('/\A[1-4]\z/', $weatherValue)
    ? (int) $weatherValue
    : null;
$seasonValue = $_GET['season'] ?? '';
$seasonOptions = [
    'spring' => ['label' => 'SPRING / 春 3-5月', 'months' => [3, 4, 5], 'abbreviations' => ['Mar', 'Apr', 'May']],
    'summer' => ['label' => 'SUMMER / 夏 6-8月', 'months' => [6, 7, 8], 'abbreviations' => ['Jun', 'Jul', 'Aug']],
    'autumn' => ['label' => 'AUTUMN / 秋 9-11月', 'months' => [9, 10, 11], 'abbreviations' => ['Sep', 'Oct', 'Nov']],
    'winter' => ['label' => 'WINTER / 冬 12-2月', 'months' => [12, 1, 2], 'abbreviations' => ['Dec', 'Jan', 'Feb']],
];
$season = is_string($seasonValue) && isset($seasonOptions[$seasonValue]) ? $seasonValue : null;
$sortValue = $_GET['sort'] ?? 'asc';
$sort = is_string($sortValue) && in_array($sortValue, ['asc', 'desc'], true) ? $sortValue : 'asc';
$hasFilters = $keyword !== '' || $category !== null || $weather !== null || $season !== null;
$showClear = $hasFilters || $sort !== 'asc';
$filtersExpanded = $category !== null || $weather !== null || $season !== null;

$looks = [];
$loadError = null;
$brandSuggestions = [];
$monthSuggestions = [];

try {
    $dbh = getDbConnection();
    $conditions = [];
    $parameters = [];
    $brandRows = $dbh->query("SELECT brands FROM recipes WHERE brands <> ''")->fetchAll(PDO::FETCH_COLUMN);
    foreach ($brandRows as $brandRow) {
        $brandSuggestions = array_merge($brandSuggestions, preg_split('/[,，、]/u', (string) $brandRow) ?: []);
    }
    $brandSuggestions = array_values(array_unique(array_filter(array_map('trim', $brandSuggestions), static function ($brand) {
        return $brand !== '';
    })));
    $monthSuggestions = $dbh->query("SELECT DISTINCT DATE_FORMAT(wear_date, '%Y-%m') AS wear_month FROM recipes WHERE wear_date IS NOT NULL ORDER BY wear_month DESC")
        ->fetchAll(PDO::FETCH_COLUMN);

    if ($category !== null) {
        $conditions[] = 'recipes.category = ?';
        $parameters[] = [$category, PDO::PARAM_INT];
    }
    if ($weather !== null) {
        $conditions[] = 'recipes.difficulty = ?';
        $parameters[] = [$weather, PDO::PARAM_INT];
    }
    if ($keyword !== '') {
        $conditions[] = "(recipes.recipe_name LIKE ? OR recipes.brands LIKE ? OR recipes.howto LIKE ? OR DATE_FORMAT(recipes.wear_date, '%Y-%m-%d') LIKE ?)";
        $likeKeyword = '%' . addcslashes($keyword, '\\%_') . '%';
        $parameters[] = [$likeKeyword, PDO::PARAM_STR];
        $parameters[] = [$likeKeyword, PDO::PARAM_STR];
        $parameters[] = [$likeKeyword, PDO::PARAM_STR];
        $parameters[] = [$likeKeyword, PDO::PARAM_STR];
    }
    if ($season !== null) {
        $seasonMonths = $seasonOptions[$season]['months'];
        $seasonAbbreviations = $seasonOptions[$season]['abbreviations'];
        $monthPlaceholders = implode(', ', array_fill(0, count($seasonMonths), '?'));
        $titleMonthConditions = implode(' OR ', array_fill(0, count($seasonAbbreviations), 'recipes.recipe_name LIKE ?'));
        $conditions[] = '(MONTH(recipes.wear_date) IN (' . $monthPlaceholders . ') OR (recipes.wear_date IS NULL AND (' . $titleMonthConditions . ')))';
        foreach ($seasonMonths as $month) {
            $parameters[] = [$month, PDO::PARAM_INT];
        }
        foreach ($seasonAbbreviations as $abbreviation) {
            $parameters[] = ['%' . $abbreviation . '%', PDO::PARAM_STR];
        }
    }

    $sql = 'SELECT recipes.*, (SELECT COUNT(*) FROM recipes r2 WHERE r2.id <= recipes.id) AS look_number FROM recipes';
    if ($conditions) {
        $sql .= ' WHERE ' . implode(' AND ', $conditions);
    }
    $sql .= ' ORDER BY recipes.id ' . strtoupper($sort);

    $stmt = $dbh->prepare($sql);
    foreach ($parameters as $index => $parameter) {
        $stmt->bindValue($index + 1, $parameter[0], $parameter[1]);
    }
    $stmt->execute();
    $looks = $stmt->fetchAll(PDO::FETCH_ASSOC);
    $dbh = null;
} catch (PDOException $e) {
    error_log($e->getMessage());
    $loadError = 'コーディネートを読み込めませんでした。時間をおいて再度お試しください。';
}

$escape = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};

$categories = [
    1 => 'STREETWEAR',
    2 => 'SMART CASUAL',
    3 => 'VINTAGE',
    4 => 'KOREAN',
    5 => 'CASUAL',
    6 => 'MINIMAL',
    7 => 'TRAD',
    8 => 'OUTDOOR',
    9 => 'FEMININE',
    10 => 'SPORTY',
    11 => 'MODE',
    12 => 'GIRLY',
    13 => 'OLD MONEY',
    14 => 'PREPPY',
    15 => 'TECHWEAR',
];
$weatherOptions = [
    1 => 'SUNNY',
    2 => 'CLOUDY',
    3 => 'RAINY',
    4 => 'SNOWY',
];
$searchSuggestions = array_values(array_unique(array_merge(
    $brandSuggestions,
    $monthSuggestions,
    ['Spring', 'Summer', 'Autumn', 'Winter']
)));
?>
<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>Lookbook | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="mx-auto flex-1 max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <section class="mb-5 flex flex-col justify-between gap-6 border-b border-stone-200 pb-4 sm:mb-10 sm:flex-row sm:items-end sm:pb-8">
            <div>
                <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Personal style archive</p>
                <h1 class="font-serif text-3xl tracking-tight sm:text-5xl lg:text-6xl">The Archive<span class="brand-period">.</span></h1>
                <p class="mt-4 max-w-xl text-sm leading-6 text-stone-500">あなただけのファッションアーカイブ</p>
            </div>
            <p class="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
                <?= count($looks) ?> <?= count($looks) === 1 ? 'LOOK' : 'LOOKS' ?>
            </p>
        </section>

        <form method="get" action="list.php" class="mb-10 grid gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm shadow-stone-900/[0.03] sm:p-6 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))_auto] lg:items-end">
            <div class="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 lg:contents">
                <div class="lg:col-span-1">
                    <label for="filter-q" class="sr-only lg:not-sr-only lg:mb-2 lg:block lg:text-[10px] lg:font-semibold lg:uppercase lg:tracking-[0.2em] lg:text-stone-600">KEYWORD</label>
                    <input id="filter-q" type="text" name="q" value="<?= $escape($keyword) ?>" list="search-suggestions" placeholder="🔍 キーワード検索..."
                        class="min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    <datalist id="search-suggestions">
                        <?php foreach ($searchSuggestions as $suggestion): ?>
                            <option value="<?= $escape($suggestion) ?>">
                        <?php endforeach; ?>
                    </datalist>
                </div>
                <button id="filter-toggle" type="button" aria-controls="filter-panel" aria-expanded="<?= $filtersExpanded ? 'true' : 'false' ?>"
                    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-stone-300 px-4 text-xs font-semibold tracking-[0.12em] text-stone-700 transition hover:bg-stone-100 lg:hidden">
                    <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path d="M3 5h14M5.5 10h9M8 15h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    FILTER
                </button>
            </div>
            <div id="filter-panel" aria-hidden="<?= $filtersExpanded ? 'false' : 'true' ?>" <?= $filtersExpanded ? '' : 'inert' ?>
                class="grid gap-4 overflow-hidden opacity-0 transition-[max-height,opacity] duration-300 ease-in-out sm:grid-cols-2 lg:contents lg:overflow-visible lg:opacity-100"
                style="max-height: <?= $filtersExpanded ? '1000px' : '0' ?>; opacity: <?= $filtersExpanded ? '1' : '0' ?>;">
            <div>
                <label for="filter-category" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-600">STYLE CATEGORY</label>
                <select id="filter-category" name="category" class="min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    <option value="" <?= $category === null ? 'selected' : '' ?>>ALL STYLES</option>
                    <?php foreach ($categories as $value => $label): ?>
                        <option value="<?= $value ?>" <?= $category === $value ? 'selected' : '' ?>><?= $escape($label) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div>
                <label for="filter-weather" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-600">WEATHER</label>
                <select id="filter-weather" name="weather" class="min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    <option value="" <?= $weather === null ? 'selected' : '' ?>>ALL WEATHER</option>
                    <?php foreach ($weatherOptions as $value => $label): ?>
                        <option value="<?= $value ?>" <?= $weather === $value ? 'selected' : '' ?>><?= $escape($label) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div>
                <label for="filter-season" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-600">SEASON</label>
                <select id="filter-season" name="season" class="min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    <option value="" <?= $season === null ? 'selected' : '' ?>>ALL SEASONS</option>
                    <?php foreach ($seasonOptions as $value => $option): ?>
                        <option value="<?= $escape($value) ?>" <?= $season === $value ? 'selected' : '' ?>><?= $escape($option['label']) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div>
                <label for="filter-sort" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-600">SORT ORDER</label>
                <select id="filter-sort" name="sort" class="min-h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 text-sm outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    <option value="asc" <?= $sort === 'asc' ? 'selected' : '' ?>>#01 → 最新（登録順）</option>
                    <option value="desc" <?= $sort === 'desc' ? 'selected' : '' ?>>最新 → #01（新着順）</option>
                </select>
            </div>
            <div class="flex flex-wrap items-center gap-3 lg:justify-end">
                <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-6 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">FILTER</button>
                <?php if ($showClear): ?>
                    <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-5 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">CLEAR FILTERS</a>
                <?php endif; ?>
            </div>
            </div>
        </form>

        <?php if ($loadError !== null): ?>
            <p class="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800" role="alert">
                <?= $escape($loadError) ?>
            </p>
        <?php elseif (empty($looks) && $hasFilters): ?>
            <section class="rounded-3xl border border-dashed border-stone-300 px-6 py-16 text-center">
                <p class="font-serif text-2xl">No looks match your filters.</p>
                <a href="list.php" class="mt-7 inline-flex rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">VIEW ALL LOOKS</a>
            </section>
        <?php elseif (empty($looks)): ?>
            <section class="rounded-3xl border border-dashed border-stone-300 px-6 py-16 text-center">
                <p class="font-serif text-2xl">Your archive awaits.</p>
                <p class="mt-3 text-sm text-stone-500">自分のファッションスタイルやお気に入りアイテムを登録して、アーカイブを始めよう</p>
                <a href="input.php" class="mt-7 inline-flex rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">＋ NEW LOOK</a>
            </section>
        <?php else: ?>
            <div class="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
                <?php foreach ($looks as $look): ?>
                    <?php
                    $id = (int) ($look['id'] ?? 0);
                    $lookNumber = (int) ($look['look_number'] ?? 0);
                    $title = $look['recipe_name'] ?? 'Untitled look';
                    $category = $categories[(int) ($look['category'] ?? 0)] ?? 'STYLE NOT SET';
                    $weather = $weatherOptions[(int) ($look['difficulty'] ?? 0)] ?? 'WEATHER NOT SET';
                    $mainColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['main_color'] ?? '')) ? $look['main_color'] : '';
                    $subColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) ($look['sub_color'] ?? '')) ? $look['sub_color'] : '';
                    $brandTags = preg_split('/[,，、]/u', (string) ($look['brands'] ?? '')) ?: [];
                    $brandTags = array_slice(array_values(array_filter(array_map('trim', $brandTags), static function ($brand) {
                        return $brand !== '';
                    })), 0, 3);
                    $imageName = isset($look['image_name']) ? basename((string) $look['image_name']) : '';
                    $imagePath = __DIR__ . '/uploads/' . $imageName;
                    $hasImage = $imageName !== '' && is_file($imagePath);
                    ?>
                    <article class="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm shadow-stone-900/[0.03]">
                        <a href="detail.php?id=<?= $id ?>" class="group relative block aspect-[3/4] w-full overflow-hidden bg-stone-200" aria-label="View <?= $escape($title) ?> detail">
                            <?php if ($hasImage): ?>
                                <img
                                    src="uploads/<?= $escape(rawurlencode($imageName)) ?>"
                                    alt="<?= $escape($title) ?> look photo"
                                    loading="lazy"
                                    class="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                                >
                            <?php else: ?>
                                <div class="grid h-full w-full place-items-center bg-gradient-to-br from-stone-200 via-stone-100 to-stone-300 px-4 text-center">
                                    <span class="font-serif text-lg text-stone-500">No image</span>
                                </div>
                            <?php endif; ?>
                            <span class="absolute inset-0 flex items-center justify-center bg-stone-950/0 text-xs font-semibold tracking-[0.2em] text-white opacity-0 transition duration-300 group-hover:bg-stone-950/35 group-hover:opacity-100">
                                VIEW LOOK
                            </span>
                        </a>

                        <div class="p-3 sm:p-5">
                            <div class="flex items-start justify-between gap-3">
                                <h2 class="line-clamp-1 font-serif text-sm leading-snug sm:text-xl"><?= $escape($title) ?></h2>
                                <span class="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-stone-500"><?= $escape(sprintf('#%02d', $lookNumber)) ?></span>
                            </div>

                            <div class="mt-3 flex flex-wrap gap-2">
                                <span class="rounded-full bg-stone-900 px-2.5 py-1 text-[10px] font-medium text-white"><?= $escape($category) ?></span>
                                <span class="hidden rounded-full bg-stone-100 px-2.5 py-1 text-[10px] text-stone-600 sm:inline-flex"><?= $escape($weather) ?></span>
                            </div>

                            <div class="mt-4 hidden items-center justify-between border-t border-stone-100 pt-4 sm:flex">
                                <div class="flex items-center gap-2" aria-label="Primary color <?= $escape($mainColor ?: 'COLOR NOT SET') ?>, accent color <?= $escape($subColor ?: 'COLOR NOT SET') ?>">
                                    <?php if ($mainColor !== ''): ?>
                                        <span class="h-4 w-4 rounded-full border border-stone-300" style="background-color: <?= $escape($mainColor) ?>" aria-label="PRIMARY <?= $escape($mainColor) ?>"></span>
                                    <?php endif; ?>
                                    <?php if ($subColor !== ''): ?>
                                        <span class="h-4 w-4 rounded-full border border-stone-300" style="background-color: <?= $escape($subColor) ?>" aria-label="ACCENT <?= $escape($subColor) ?>"></span>
                                    <?php endif; ?>
                                    <?php if ($mainColor !== '' || $subColor !== ''): ?>
                                        <span class="ml-1 text-[10px] text-stone-400"><?= $escape($mainColor !== '' ? strtoupper($mainColor) : 'COLOR NOT SET') ?> / <?= $escape($subColor !== '' ? strtoupper($subColor) : 'COLOR NOT SET') ?></span>
                                    <?php else: ?>
                                        <span class="text-[10px] text-stone-400">COLOR NOT SET</span>
                                    <?php endif; ?>
                                </div>
                                <span class="text-[10px] text-stone-400"><?= $escape(number_format((int) ($look['budget'] ?? 0))) ?> JPY</span>
                            </div>

                            <div class="mt-3 hidden sm:block">
                                <?php if ($brandTags): ?>
                                    <div class="flex flex-wrap gap-1.5">
                                        <?php foreach ($brandTags as $brand): ?>
                                            <a href="list.php?q=<?= $escape(urlencode($brand)) ?>" class="inline-flex rounded-full border border-stone-200 px-2.5 py-1 text-[10px] text-stone-500 transition hover:border-stone-400 hover:text-stone-900"><?= $escape($brand) ?></a>
                                        <?php endforeach; ?>
                                    </div>
                                <?php else: ?>
                                    <span class="inline-flex rounded-full border border-stone-200 px-2.5 py-1 text-[10px] text-stone-500">NO BRAND TAGS</span>
                                <?php endif; ?>
                            </div>

                            <div class="mt-4 space-y-2 border-t border-stone-100 pt-3">
                                <a href="detail.php?id=<?= $id ?>" class="btn-detail inline-flex min-h-10 w-full items-center justify-center rounded-full bg-stone-100 px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-700 transition">VIEW DETAIL <span class="ml-1" aria-hidden="true">↗</span></a>
                                <div class="grid grid-cols-2 gap-2">
                                    <a href="edit.php?id=<?= $id ?>" class="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-stone-200 px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-stone-600 transition hover:bg-stone-100 hover:text-stone-950">
                                        <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                            <path d="m12.9 3.8 3.3 3.3M4 16l3.2-.7L16 6.5a1.5 1.5 0 0 0-2.1-2.1l-9 8.8L4 16Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span class="sr-only sm:not-sr-only">EDIT <span class="ml-1 text-[9px] normal-case tracking-normal text-stone-400">編集</span></span>
                                    </a>
                                    <form action="delete.php" method="post" onsubmit="return confirm('このコーディネートを削除しますか？');">
                                        <input type="hidden" name="id" value="<?= $id ?>">
                                        <button type="submit" class="group inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-stone-200 px-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-stone-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500">
                                            <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                                <path d="M4.5 6.5h11m-10 0 .7 9h8.6l.7-9M8 6.5V4.5h4v2M8.5 9v4.5m3-4.5v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                            <span class="sr-only sm:not-sr-only">DELETE <span class="ml-1 text-[9px] normal-case tracking-normal text-stone-400 group-hover:text-red-600">削除</span></span>
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </main>

    <script>
        const filterToggle = document.getElementById('filter-toggle');
        const filterPanel = document.getElementById('filter-panel');
        const desktopFilters = window.matchMedia('(min-width: 1024px)');
        let filtersExpanded = filterToggle.getAttribute('aria-expanded') === 'true';

        filterPanel.addEventListener('transitionend', (event) => {
            if (event.propertyName === 'max-height' && filtersExpanded && !desktopFilters.matches) {
                filterPanel.style.maxHeight = 'none';
            }
        });

        const updateFilterPanel = (animateClose = false) => {
            if (desktopFilters.matches) {
                filterPanel.style.maxHeight = '';
                filterPanel.style.opacity = '';
                filterPanel.setAttribute('aria-hidden', 'false');
                filterPanel.inert = false;
                return;
            }

            filterToggle.setAttribute('aria-expanded', String(filtersExpanded));
            filterPanel.setAttribute('aria-hidden', String(!filtersExpanded));
            filterPanel.inert = !filtersExpanded;

            if (filtersExpanded) {
                filterPanel.style.maxHeight = `${filterPanel.scrollHeight}px`;
                filterPanel.style.opacity = '1';
            } else if (animateClose && filterPanel.style.maxHeight === 'none') {
                filterPanel.style.maxHeight = `${filterPanel.scrollHeight}px`;
                requestAnimationFrame(() => {
                    if (!filtersExpanded && !desktopFilters.matches) {
                        filterPanel.style.maxHeight = '0px';
                        filterPanel.style.opacity = '0';
                    }
                });
            } else {
                filterPanel.style.maxHeight = '0px';
                filterPanel.style.opacity = '0';
            }
        };

        filterToggle.addEventListener('click', () => {
            filtersExpanded = !filtersExpanded;
            if (filtersExpanded && !desktopFilters.matches) {
                filterPanel.style.maxHeight = '0px';
                requestAnimationFrame(updateFilterPanel);
            } else {
                updateFilterPanel(true);
            }
        });
        desktopFilters.addEventListener('change', updateFilterPanel);
        updateFilterPanel();
    </script>
    <?php include __DIR__ . '/footer.php'; ?>
</body>
</html>
