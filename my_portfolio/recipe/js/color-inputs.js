(() => {
    const colorNames = {
        black: '#1A1A1A', 'ブラック': '#1A1A1A', '黒': '#1A1A1A',
        white: '#FFFFFF', 'ホワイト': '#FFFFFF', '白': '#FFFFFF',
        gray: '#808080', grey: '#808080', 'グレー': '#808080', '灰': '#808080', '灰色': '#808080',
        beige: '#D6C7B2', 'ベージュ': '#D6C7B2',
        brown: '#6F4E37', 'ブラウン': '#6F4E37', '茶': '#6F4E37', '茶色': '#6F4E37',
        navy: '#1E3A8A', 'ネイビー': '#1E3A8A', '紺': '#1E3A8A', '紺色': '#1E3A8A',
        blue: '#2563EB', 'ブルー': '#2563EB', '青': '#2563EB', '青色': '#2563EB',
        denim: '#3B5998', 'デニム': '#3B5998',
        khaki: '#556B2F', 'カーキ': '#556B2F',
        green: '#228B22', 'グリーン': '#228B22', '緑': '#228B22', '緑色': '#228B22',
        olive: '#556B2F', 'オリーブ': '#556B2F',
        bordeaux: '#7F1D1D', burgundy: '#7F1D1D', 'ボルドー': '#7F1D1D', 'ワインレッド': '#7F1D1D',
        red: '#DC2626', 'レッド': '#DC2626', '赤': '#DC2626', '赤色': '#DC2626',
        pink: '#D88C9A', 'ピンク': '#D88C9A',
        yellow: '#EAB308', 'イエロー': '#EAB308', '黄': '#EAB308', '黄色': '#EAB308',
        orange: '#EA580C', 'オレンジ': '#EA580C',
        purple: '#7E22CE', 'パープル': '#7E22CE', '紫': '#7E22CE', '紫色': '#7E22CE',
        lavender: '#B57EDC', 'ラベンダー': '#B57EDC',
        gold: '#D4AF37', 'ゴールド': '#D4AF37', '金': '#D4AF37', '金色': '#D4AF37',
        silver: '#C0C0C0', 'シルバー': '#C0C0C0', '銀': '#C0C0C0', '銀色': '#C0C0C0',
        ivory: '#FFFFF0', 'アイボリー': '#FFFFF0',
        camel: '#C19A6B', 'キャメル': '#C19A6B'
    };

    const normalizeColor = (value) => {
        let color = value.trim();
        const colorName = color.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(colorNames, colorName)) {
            return colorNames[colorName];
        }
        if (/^[0-9a-f]{6}$/i.test(color)) {
            color = `#${color}`;
        }
        return /^#[0-9a-f]{6}$/i.test(color) ? color.toUpperCase() : null;
    };

    document.querySelectorAll('[data-color-field]').forEach((field) => {
        const picker = field.querySelector('[data-color-picker]');
        const code = field.querySelector('[data-color-code]');
        const presets = field.querySelectorAll('[data-color-preset]');
        const clearButton = field.querySelector('[data-color-clear]');

        const clearColor = () => {
            picker.value = '#FFFFFF';
            code.value = '';
            code.setCustomValidity('');
            clearButton.setAttribute('aria-pressed', 'true');
            presets.forEach((preset) => preset.setAttribute('aria-pressed', 'false'));
        };
        const syncColor = (color) => {
            picker.value = color;
            code.value = color;
            code.setCustomValidity('');
            clearButton.setAttribute('aria-pressed', 'false');
            presets.forEach((preset) => {
                preset.setAttribute('aria-pressed', String(preset.dataset.colorPreset === color));
            });
        };

        picker.addEventListener('input', () => syncColor(picker.value.toUpperCase()));
        code.addEventListener('input', () => {
            const color = normalizeColor(code.value);
            if (color) {
                syncColor(color);
            } else if (code.value.trim() === '') {
                clearColor();
            } else {
                code.setCustomValidity('カラーコードは # を含む6桁の16進数、または色名で入力してください。');
            }
        });
        clearButton.addEventListener('click', clearColor);
        presets.forEach((preset) => {
            preset.addEventListener('click', () => syncColor(preset.dataset.colorPreset));
        });

        const initialColor = normalizeColor(code.value);
        if (initialColor) {
            syncColor(initialColor);
        } else {
            clearColor();
        }
    });
})();
