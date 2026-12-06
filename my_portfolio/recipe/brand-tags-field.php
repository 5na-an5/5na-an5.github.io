<?php
$initialBrands = (string) ($initialBrands ?? '');
$escapeBrandTagValue = static function ($value) {
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
};
?>
<div data-brand-tags>
    <label for="brand-tag-entry" class="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em]">BRANDS &amp; TAGS</label>
    <input id="brands" name="brands" type="hidden" data-brand-tags-value value="<?= $escapeBrandTagValue($initialBrands) ?>">
    <div data-brand-tags-list class="mb-3 flex min-h-8 flex-wrap gap-2" role="list" aria-label="Brand tags"></div>
    <div class="flex flex-col gap-2 sm:flex-row">
        <input id="brand-tag-entry" data-brand-tags-entry type="text" maxlength="255" placeholder="ブランド名を入力してEnter（例：UNIQLO）"
            class="min-h-12 min-w-0 flex-1 rounded-xl border border-stone-200 bg-white px-4 text-base outline-none transition placeholder:text-stone-400 focus:border-stone-500 focus:ring-2 focus:ring-stone-200">
        <button type="button" data-brand-tags-add class="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-stone-900 px-5 text-xs font-semibold tracking-[0.12em] text-white transition hover:bg-stone-700">＋ 追加</button>
    </div>
    <p class="mt-2 text-xs text-stone-400">Enter または「＋ 追加」でタグを追加できます。</p>
</div>
