(() => {
    const separators = /[,，、]/u;

    document.querySelectorAll('[data-brand-tags]').forEach((field) => {
        const valueInput = field.querySelector('[data-brand-tags-value]');
        const entry = field.querySelector('[data-brand-tags-entry]');
        const list = field.querySelector('[data-brand-tags-list]');
        const addButton = field.querySelector('[data-brand-tags-add]');
        let tags = [];

        const parseTags = (value) => value.split(separators).map((tag) => tag.trim()).filter(Boolean);

        const renderTags = () => {
            valueInput.value = tags.join(',');
            list.replaceChildren();

            tags.forEach((tag, index) => {
                const chip = document.createElement('span');
                chip.className = 'inline-flex min-h-8 items-center gap-2 rounded-full border border-stone-200 bg-stone-100 px-3 text-xs font-medium text-stone-700';
                chip.setAttribute('role', 'listitem');

                const label = document.createElement('span');
                label.textContent = tag;

                const removeButton = document.createElement('button');
                removeButton.type = 'button';
                removeButton.className = 'inline-flex h-5 w-5 items-center justify-center rounded-full text-sm leading-none text-stone-500 transition hover:bg-stone-200 hover:text-stone-900';
                removeButton.textContent = '×';
                removeButton.setAttribute('aria-label', `${tag} タグを削除`);
                removeButton.addEventListener('click', () => {
                    tags.splice(index, 1);
                    renderTags();
                });

                chip.append(label, removeButton);
                list.append(chip);
            });
        };

        const addTags = (values) => {
            values.forEach((value) => {
                const tag = value.trim();
                if (tag && !tags.includes(tag)) {
                    tags.push(tag);
                }
            });
            renderTags();
        };

        const addPendingTags = () => {
            addTags(parseTags(entry.value));
            entry.value = '';
        };

        tags = parseTags(valueInput.value);
        renderTags();

        entry.addEventListener('input', () => {
            if (!separators.test(entry.value)) {
                return;
            }

            addTags(entry.value.split(separators));
            entry.value = '';
        });

        entry.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229) {
                return;
            }
            event.preventDefault();
            addPendingTags();
        });

        addButton.addEventListener('click', () => {
            addPendingTags();
            entry.focus();
        });

        field.closest('form').addEventListener('submit', addPendingTags);
    });
})();
