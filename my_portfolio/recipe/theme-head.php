<script>
    (() => {
        const themeColors = {
            chocolat: '#FDFBF7',
            sage: '#F5F2EB',
            noir: '#141414',
            bordeaux: '#F4F3F6'
        };
        let theme = 'chocolat';
        try {
            const savedTheme = localStorage.getItem('clog-theme');
            if (savedTheme === 'midnight') {
                theme = 'bordeaux';
                localStorage.setItem('clog-theme', theme);
            } else if (Object.prototype.hasOwnProperty.call(themeColors, savedTheme)) {
                theme = savedTheme;
            }
        } catch (error) {
            console.warn('Unable to load the saved color theme.', error);
        }
        document.documentElement.dataset.theme = theme;
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) themeColor.content = themeColors[theme];
    })();
</script>
<link rel="stylesheet" href="css/theme.css?v=<?= filemtime(__DIR__ . '/css/theme.css') ?>">
