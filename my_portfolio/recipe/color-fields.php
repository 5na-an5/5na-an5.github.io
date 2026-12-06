<?php
$colorPresets = [
    'Black / ブラック' => '#1A1A1A',
    'White / ホワイト' => '#FFFFFF',
    'Gray / グレー' => '#808080',
    'Beige / ベージュ' => '#D6C7B2',
    'Brown / ブラウン' => '#6F4E37',
    'Navy / ネイビー' => '#1E3A8A',
    'Denim / デニム' => '#3B5998',
    'Khaki / カーキ' => '#556B2F',
    'Bordeaux / ボルドー' => '#7F1D1D',
    'Pink / ピンク' => '#D88C9A',
    'Gold / ゴールド' => '#D4AF37',
    'Silver / シルバー' => '#C0C0C0',
];
$escapeColorField = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
?>
<?php foreach ($colorFields as $name => [$label, $color]): ?>
    <?php $pickerColor = preg_match('/\A#[0-9a-fA-F]{6}\z/', (string) $color) ? strtoupper($color) : '#FFFFFF'; ?>
    <fieldset data-color-field class="min-w-0">
        <legend class="mb-2 block text-sm font-semibold"><?= $escapeColorField($label) ?></legend>
        <div class="flex items-center gap-3">
            <label for="<?= $escapeColorField($name) ?>-picker" class="sr-only"><?= $escapeColorField($label) ?> color picker</label>
            <input id="<?= $escapeColorField($name) ?>-picker" data-color-picker type="color" value="<?= $escapeColorField($pickerColor) ?>"
                class="h-12 w-14 shrink-0 cursor-pointer rounded-xl border border-stone-200 bg-white p-1">
            <div class="min-w-0 flex-1">
                <label for="<?= $escapeColorField($name) ?>" class="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500">HEX CODE / COLOR NAME</label>
                <input id="<?= $escapeColorField($name) ?>" data-color-code name="<?= $escapeColorField($name) ?>" type="text" value="<?= $escapeColorField(strtoupper($color)) ?>"
                    maxlength="24" pattern="#[0-9A-Fa-f]{6}" autocomplete="off" autocapitalize="characters" spellcheck="false"
                    class="min-h-12 w-full rounded-xl border border-stone-200 bg-white px-3 font-mono text-sm uppercase outline-none transition focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
            </div>
        </div>
        <button type="button" data-color-clear aria-pressed="<?= $color === '' ? 'true' : 'false' ?>"
            class="mt-3 inline-flex min-h-9 items-center rounded-full border border-stone-200 px-3 text-xs font-medium text-stone-600 transition hover:border-stone-500 hover:bg-stone-50 hover:text-stone-900">
            指定しない（クリア）
        </button>
        <div class="mt-4 flex flex-wrap gap-2" role="group" aria-label="<?= $escapeColorField($label) ?> presets">
            <?php foreach ($colorPresets as $presetLabel => $presetColor): ?>
                <button type="button" data-color-preset="<?= $escapeColorField($presetColor) ?>"
                    aria-label="Select <?= $escapeColorField($presetLabel) ?> (<?= $escapeColorField($presetColor) ?>)"
                    class="inline-flex min-h-9 items-center gap-2 rounded-full border border-stone-200 bg-white px-3 text-xs font-medium text-stone-600 transition hover:border-stone-500 hover:bg-stone-50 hover:text-stone-900">
                    <span class="color-preset-swatch" style="--preset-color: <?= $escapeColorField($presetColor) ?>" aria-hidden="true"></span>
                    <span><?= $escapeColorField($presetLabel) ?></span>
                </button>
            <?php endforeach; ?>
        </div>
    </fieldset>
<?php endforeach; ?>
