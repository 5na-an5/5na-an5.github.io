<script src="https://cdn.tailwindcss.com"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
<script>
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: {
                    sans: ['DM Sans', 'sans-serif'],
                    serif: ['Playfair Display', 'serif']
                }
            }
        }
    };
</script>

<header class="sticky top-0 z-30 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8 sm:py-5">
        <a href="index.php" class="group inline-flex items-center gap-2 sm:gap-3" aria-label="clog home">
            <!-- 仮ロゴSVG（後で差し替え予定） -->
            <svg class="h-6 w-6 text-stone-900 sm:h-8 sm:w-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M16 9V7.75a2.25 2.25 0 1 0-2.25-2.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                <path d="M16 9 4.7 16.9a1.7 1.7 0 0 0 .98 3.1h20.64a1.7 1.7 0 0 0 .98-3.1L16 9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
            <span>
                <span class="block font-serif text-xl tracking-[0.12em] text-stone-900">clog</span>
                <span class="hidden text-[9px] font-semibold tracking-[0.12em] text-stone-500 sm:block">Daily cloth &amp; style blog</span>
            </span>
        </a>
        <nav class="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-stone-600 sm:gap-8 sm:text-xs sm:tracking-[0.12em]" aria-label="Main navigation">
            <div class="theme-options gap-0.5 p-1" role="group" aria-label="Color themes">
                <button type="button" class="theme-option" data-theme-option="chocolat" aria-label="Chocolat theme" title="Chocolat">
                    <span class="theme-dot theme-dot-chocolat"></span>
                </button>
                <button type="button" class="theme-option" data-theme-option="sage" aria-label="Sage theme" title="Sage">
                    <span class="theme-dot theme-dot-sage"></span>
                </button>
                <button type="button" class="theme-option" data-theme-option="noir" aria-label="Noir theme" title="Noir">
                    <span class="theme-dot theme-dot-noir"></span>
                </button>
                <button type="button" class="theme-option" data-theme-option="bordeaux" aria-label="Bordeaux &amp; Navy" title="Bordeaux &amp; Navy">
                    <span class="theme-dot theme-dot-bordeaux"></span>
                </button>
            </div>
            <a href="list.php" class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition hover:text-stone-950 sm:h-auto sm:w-auto sm:rounded-none sm:border-0 sm:p-0" aria-label="LOOKBOOK" title="LOOKBOOK">
                <svg class="h-4 w-4 sm:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 7c-1.8-1.5-4.4-2.2-8-2.2v12.4c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.8c-3.6 0-6.2.7-8 2.2Z"/>
                    <path d="M12 7v12.4"/>
                    <path d="M7.5 8.5v5M16.5 8.5v5"/>
                </svg>
                <span class="hidden sm:inline">LOOKBOOK</span>
            </a>
            <a href="input.php" class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-[11px] text-stone-50 transition hover:bg-stone-700 sm:h-auto sm:w-auto sm:px-5 sm:py-2.5 sm:text-xs" aria-label="NEW LOOK">
                <span class="sm:hidden" aria-hidden="true">＋</span>
                <span class="hidden sm:inline">＋ NEW LOOK</span>
            </a>
        </nav>
    </div>
</header>

<script>
    (() => {
        const themeColors = {
            chocolat: '#FDFBF7',
            sage: '#F5F2EB',
            noir: '#141414',
            bordeaux: '#F4F3F6'
        };
        const buttons = document.querySelectorAll('[data-theme-option]');
        const updateThemeControls = () => {
            const activeTheme = document.documentElement.dataset.theme || 'chocolat';
            buttons.forEach((button) => {
                button.setAttribute('aria-pressed', String(button.dataset.themeOption === activeTheme));
            });
        };

        buttons.forEach((button) => {
            button.addEventListener('click', () => {
                const theme = button.dataset.themeOption;
                if (!Object.prototype.hasOwnProperty.call(themeColors, theme)) return;
                document.documentElement.dataset.theme = theme;
                const themeColor = document.querySelector('meta[name="theme-color"]');
                if (themeColor) themeColor.content = themeColors[theme];
                try {
                    localStorage.setItem('clog-theme', theme);
                } catch (error) {
                    console.warn('Unable to save the selected color theme.', error);
                }
                updateThemeControls();
            });
        });

        updateThemeControls();
    })();
</script>
