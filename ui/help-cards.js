// First-run help cards: shown once after SMS access is granted and the inbox has loaded. Closing at any point counts as skip.
const helpCardTitles = [
    'Target budget',
    'Custom categories',
    'Exclude account',
    'Overview period',
    'Incomplete period',
    'Financial SMS',
    'Trends',
];
let helpCardIndex = 0;

function helpCardsOpen() {
    return !!document.querySelector('.help-cards-overlay');
}

function renderHelpCard() {
    const box = document.querySelector('.help-cards-overlay');
    if (!box) {
        return;
    }
    const last = helpCardTitles.length - 1;
    box.querySelector('.help-card-image').src = 'assets/help-cards/card-' + (helpCardIndex + 1) + '.webp';
    box.querySelector('.help-card-image').alt = helpCardTitles[helpCardIndex];
    box.querySelector('.help-cards-count').textContent = helpCardIndex + 1 + ' / ' + helpCardTitles.length;
    box.querySelector('[data-help-card=prev]').disabled = helpCardIndex === 0;
    box.querySelector('[data-help-card=next]').setAttribute('aria-label', helpCardIndex === last ? 'Finish' : 'Next card');
}

function showHelpCards() {
    if (helpCardsOpen()) {
        return;
    }
    helpCardIndex = 0;
    const box = document.createElement('div');
    box.className = 'help-cards-overlay';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'How SMSAnalyzer works');
    box.innerHTML =
        '<div class="help-cards-panel">' +
        '<div class="help-cards-top">' +
        '<span class="help-cards-hint">Double-tap the app name or logo to see this guide again.</span>' +
        '<button class="dialog-x bevel help-cards-close" data-help-card="close" aria-label="Close help cards">' +
        '<img class="ic action-icon themed-action-art" src="assets/close-wood.png" alt="" aria-hidden="true">' +
        '</button>' +
        '</div>' +
        '<img class="help-card-image" src="" alt="">' +
        '<div class="help-cards-nav">' +
        '<button class="bevel help-cards-step" data-help-card="prev" aria-label="Previous card">' +
        '<img class="ic action-icon themed-action-art" src="assets/back-wood.png" alt="" aria-hidden="true">' +
        '</button>' +
        '<span class="help-cards-count" aria-live="polite"></span>' +
        '<button class="bevel help-cards-step help-cards-next" data-help-card="next" aria-label="Next card">' +
        '<img class="ic action-icon themed-action-art" src="assets/back-wood.png" alt="" aria-hidden="true">' +
        '</button>' +
        '</div>' +
        '</div>';
    document.body.appendChild(box);
    renderHelpCard();
}

function closeHelpCards() {
    document.querySelector('.help-cards-overlay')?.remove();
    if (!prefs.helpCardsSeen) {
        prefs.helpCardsSeen = true;
        save();
    }
}

function maybeShowHelpCards() {
    if (prefs.helpCardsSeen || !native || screen === 'welcome' || !Android.hasPermission()) {
        return;
    }
    showHelpCards();
}

// Moves one card back (-1) or forward (+1); forward on the last card finishes the guide.
function stepHelpCard(direction) {
    const last = helpCardTitles.length - 1;
    if (direction < 0) {
        if (helpCardIndex > 0) {
            helpCardIndex--;
        }
    } else {
        if (helpCardIndex === last) {
            closeHelpCards();
            return;
        }
        helpCardIndex++;
    }
    renderHelpCard();
}

document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-help-card]');
    if (!button) {
        return;
    }
    const action = button.dataset.helpCard;
    if (action === 'close') {
        closeHelpCards();
    } else if (action === 'prev') {
        stepHelpCard(-1);
    } else if (action === 'next') {
        stepHelpCard(1);
    }
});

// Swipe on a card: left = next card, right = previous card. Swiping left past the last card does nothing (Finish
// stays a button), so the guide never closes by accident.
let helpCardsSwipe = null;
document.addEventListener(
    'touchstart',
    (e) => {
        if (!e.target.closest('.help-cards-panel') || e.touches.length !== 1 || e.target.closest('button')) {
            helpCardsSwipe = null;
            return;
        }
        helpCardsSwipe = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    { passive: true },
);
document.addEventListener(
    'touchend',
    (e) => {
        if (!helpCardsSwipe || !helpCardsOpen()) {
            helpCardsSwipe = null;
            return;
        }
        const dx = e.changedTouches[0].clientX - helpCardsSwipe.x;
        const dy = e.changedTouches[0].clientY - helpCardsSwipe.y;
        helpCardsSwipe = null;
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) {
            return;
        }
        if (dx < 0) {
            if (helpCardIndex < helpCardTitles.length - 1) {
                stepHelpCard(1);
            }
        } else {
            stepHelpCard(-1);
        }
    },
    { passive: true },
);
document.addEventListener(
    'touchcancel',
    () => {
        helpCardsSwipe = null;
    },
    { passive: true },
);

const helpCardsBack = window.goBack;
window.goBack = () => {
    if (helpCardsOpen()) {
        closeHelpCards();
        return true;
    }
    return helpCardsBack();
};

// Double-tap the app logo or name in the Home header to reopen the guide.
let helpCardsLastTap = 0;
document.addEventListener('click', (e) => {
    const header = e.target.closest('header');
    if (!header || !header.querySelector('img[src*="smsanalyzer-icon"]')) {
        return;
    }
    if (!e.target.closest('header img[src*="smsanalyzer-icon"],header h1')) {
        return;
    }
    const now = Date.now();
    if (now - helpCardsLastTap < 400) {
        helpCardsLastTap = 0;
        showHelpCards();
    } else {
        helpCardsLastTap = now;
    }
});
