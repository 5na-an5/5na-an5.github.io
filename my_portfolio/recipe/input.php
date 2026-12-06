<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#FDFBF7">
    <?php include __DIR__ . '/theme-head.php'; ?>
    <title>New Entry | clog</title>
</head>
<body class="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
    <?php include __DIR__ . '/header.php'; ?>

    <main class="mx-auto flex-1 max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <div class="mb-9">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-stone-500">Personal style archive</p>
            <h1 class="font-serif text-4xl tracking-tight sm:text-5xl">New Entry<span class="brand-period">.</span></h1>
            <p class="mt-3 text-sm leading-6 text-stone-500">今日のスタイルや、お気に入りのアイテムを記録しよう</p>
        </div>

        <form action="receive.php" method="post" enctype="multipart/form-data" class="space-y-6">
            <section class="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/[0.03] sm:p-8">
                <div class="mb-6 flex items-center gap-3">
                    <span class="grid h-8 w-8 place-items-center rounded-full bg-stone-100 font-serif text-sm">01</span>
                    <h2 class="font-serif text-xl uppercase tracking-[0.12em]">Look Details</h2>
                </div>

                <div class="space-y-6">
                    <div>
                        <label for="recipe_image" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">Look / Item Photo <span class="text-stone-400">(Optional)</span></label>
                        <label for="recipe_image" class="group flex min-h-52 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-center transition hover:border-stone-500 hover:bg-stone-100">
                            <img id="image-preview" class="hidden h-64 w-full object-cover" alt="Selected look photo preview">
                            <span id="image-placeholder" class="px-5 py-8">
                                <span class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-white text-xl text-stone-500 shadow-sm" aria-hidden="true">＋</span>
                                <span class="block text-sm font-medium">CHOOSE PHOTO</span>
                                <span class="mt-1 block text-xs text-stone-400">全身コーデや、その日のお気に入りアイテムの写真をアップロード</span>
                            </span>
                        </label>
                        <input id="recipe_image" name="recipe_image" type="file" accept="image/*" class="sr-only">
                    </div>

                    <div>
                        <label for="recipe_name" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">TITLE <span class="text-stone-400">(Optional)</span></label>
                        <input id="recipe_name" name="recipe_name" type="text" maxlength="45" placeholder="空欄の場合は日付がタイトルになります（例：週末のカフェスタイル / お気に入りの新作バッグ）"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    </div>

                    <div>
                        <label for="wear_date" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">DATE</label>
                        <input id="wear_date" name="wear_date" type="date" value="<?= date('Y-m-d') ?>"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                    </div>

                    <div>
                        <label for="category" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">STYLE CATEGORY</label>
                        <select id="category" name="category" required
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                            <option value="" selected disabled>SELECT A STYLE</option>
                            <option value="1">STREETWEAR</option>
                            <option value="2">SMART CASUAL</option>
                            <option value="3">VINTAGE</option>
                            <option value="4">KOREAN</option>
                            <option value="5">CASUAL</option>
                            <option value="6">MINIMAL</option>
                            <option value="7">TRAD</option>
                            <option value="8">OUTDOOR</option>
                            <option value="9">FEMININE</option>
                            <option value="10">SPORTY</option>
                            <option value="11">MODE</option>
                            <option value="12">GIRLY</option>
                            <option value="13">OLD MONEY</option>
                            <option value="14">PREPPY</option>
                            <option value="15">TECHWEAR</option>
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
                                <input class="peer sr-only" type="radio" name="difficulty" value="<?= $value ?>" required>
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
                        <input id="budget" name="budget" type="number" min="0" max="8388607" step="1" inputmode="numeric" placeholder="例：15000"
                            class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-4 pr-12 text-base outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
                        <span class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-stone-500">JPY</span>
                    </div>
                </div>

                <div class="mt-6">
                    <?php
                    $initialBrands = '';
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
                        'main_color' => ['PRIMARY COLOR', '#44403C'],
                        'sub_color' => ['ACCENT COLOR', '#D6D3D1'],
                    ];
                    include __DIR__ . '/color-fields.php';
                    ?>
                </div>

                <div class="mt-6">
                    <label for="howto" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">STYLING NOTES</label>
                    <textarea id="howto" name="howto" rows="5" maxlength="320" placeholder="今日のコーデのこだわりや、着心地などをメモ..."
                        class="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base leading-7 outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200"></textarea>
                </div>
            </section>

            <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <a href="list.php" class="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-300 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 transition hover:bg-stone-100">CANCEL</a>
                <button type="submit" class="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-8 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-stone-700">CONFIRM <span class="ml-2" aria-hidden="true">→</span></button>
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
