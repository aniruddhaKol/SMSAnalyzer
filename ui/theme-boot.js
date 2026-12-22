// Runs before every other script so the first paint already uses the saved theme.
// Without it, #app shows the stylesheet's fallback background until app.js renders.

// Theme id, label and chooser preview image. Sunset is the default for new installs.
const THEMES = [
    ['sunset', 'Sunset', 'theme-sunset.webp'],
    ['wood', 'Wood', 'taskvilla-wood.png'],
    ['bookshelves', 'BookShelves', 'taskvilla-bookshelves.png'],
    ['brick', 'Brick', 'taskvilla-brick.png'],
    ['stone', 'Stone', 'taskvilla-stone.png'],
];

(function applySavedTheme() {
    let theme = 'sunset';

    try {
        const saved =
            typeof Android !== 'undefined' ? Android.getPreferences() : localStorage.getItem('smsanalyzer.settings');
        const savedTheme = JSON.parse(saved || '{}').theme;

        if (THEMES.some(([id]) => id === savedTheme)) {
            theme = savedTheme;
        }
    } catch (e) {
        // Unreadable preferences: keep the default theme.
    }

    document.querySelector('#app').dataset.theme = theme;
})();
