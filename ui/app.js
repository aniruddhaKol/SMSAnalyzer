'use strict';
// All custom dropdowns dismiss on outside taps, including taps on another dropdown.
document.addEventListener(
    'click',
    (e) => {
        for (const menu of document.querySelectorAll('.duration[open]'))
            if (!menu.contains(e.target)) menu.open = false;
    },
    true,
);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') for (const menu of document.querySelectorAll('.duration[open]')) menu.open = false;
});
// Aniruddha DuttaChowdhury · ADChowdhury · app.adc.smsanalyzer
const APP_VERSION = '0.2.24';
const paths = {
    billDue: 'M4 2h10l5 5v8M14 2v6h5M4 2v20h10M8 11h6M8 15h5M8 19h3M17 16h5v6h-5zM18 16v-1a1.5 1.5 0 0 1 3 0v1',
    otpMessages: 'M3 4h15v12H9l-4 4v-4H3V4M7 9h.01M11 9h.01M15 9h.01M18 7h3v12h-3l-3 3v-3h-3',
    spamShield: 'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6l-9-4M12 7v6M12 17h.01',
    plus: 'M12 4v16M4 12h16',
    save: 'M4 3h13l4 4v14H3V3h1M7 3v6h10V3M7 21v-8h10v8',
    preview: 'M3 2h10l5 5v4M13 2v6h5M3 2v20h10M7 11h6M7 15h3M7 19h4M21 21l-4-4M19 14a5 5 0 1 0-10 0 5 5 0 0 0 10 0',
    messageSquareText: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10M7 7h10M7 11h7',
    teach: 'M3 4h6a4 4 0 0 1 3 1 4 4 0 0 1 3-1h6v15h-6a4 4 0 0 0-3 1 4 4 0 0 0-3-1H3V4m9 1v15M6 8h3m-3 4h3m6-4h3m-3 4h3',
    edit: 'M4 16l-1 5 5-1L20 8l-4-4L4 16M14 6l4 4M4 16l4 4',
    help: 'M9 8a3 3 0 1 1 4 2.83L12 12v2M12 17h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20',
    home: 'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',
    message: 'M4 3h16v14H9l-5 4V3m4 5h8m-8 4h6',
    settings: 'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1 1-3m3 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
    back: 'm15 4-8 8 8 8',
    chart: 'M4 20V10m8 10V4m8 16v-7M2 21h20',
    category: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    shield: 'm12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4m-4 10 3 3 5-6',
    users: 'M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21v-3a6 6 0 0 1 12 0v3m2-17a4 4 0 0 1 0 8m1 3a5 5 0 0 1 5 5v1',
    refresh: 'M20 9a8 8 0 1 0 0 7m0-13v6h-6',
    trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
    mail: 'M3 5h18v14H3zM3 5l9 8 9-8',
    phone: 'M6 3h4l1 5-3 2a14 14 0 0 0 6 6l2-3 5 1v4c0 4-9 2-14-3S2 3 6 3',
    connect: 'M5 10v11m0-17v1m5 16V10m0 5c0-6 9-6 9 0v6',
    check: 'm5 12 4 4L19 6',
    info: 'M12 8h.01M12 11v6m0-15a10 10 0 1 0 0 20 10 10 0 0 0 0-20',
    lock: 'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4m-4 4v3',
    search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12 6 6',
    externalLink: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
};
paths.calculator = 'M5 2h14v20H5zM8 5h8v4H8zM8 12h1m3 0h1m3 0h.1M8 16h1m3 0h1m3 0h.1M8 19h1m3 0h1m3 0h.1';
paths.chevronDown = 'm6 9 6 6 6-6';
paths.bell = 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0';
const linkedInArt =
    '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/>';
const calendarArt = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>';
const settingsArt =
    '<polygon points="18.929,9.130 19.336,10.441 21.781,9.921 21.781,14.079 19.336,13.559 18.929,14.870 18.290,16.085 20.387,17.446 17.446,20.387 16.085,18.290 14.870,18.929 13.559,19.336 14.079,21.781 9.921,21.781 10.441,19.336 9.130,18.929 7.915,18.290 6.554,20.387 3.613,17.446 5.710,16.085 5.071,14.870 4.664,13.559 2.219,14.079 2.219,9.921 4.664,10.441 5.071,9.130 5.710,7.915 3.613,6.554 6.554,3.613 7.915,5.710 9.130,5.071 10.441,4.664 9.921,2.219 14.079,2.219 13.559,4.664 14.870,5.071 16.085,5.710 17.446,3.613 20.387,6.554 18.290,7.915"/><circle cx="12" cy="12" r="3.2"/>';
const ic = (n) =>
    ['plus', 'back', 'edit', 'trash', 'close', 'save', 'preview'].includes(n)
        ? '<img class="ic action-icon themed-action-art" src="assets/' +
          (n === 'plus' ? 'add' : n) +
          '-wood.png" alt="" aria-hidden="true">'
        : `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n === 'linkedIn' ? linkedInArt : n === 'settings' ? settingsArt : n === 'calendar' ? calendarArt : '<path d="' + (paths[n] || paths.info) + '"/>'}</svg>`;
const esc = (v) =>
    String(v ?? '').replace(
        /[&<>"']/g,
        (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
const native = typeof Android !== 'undefined';
let prefs = { theme: 'sunset', range: 30, started: false };
try {
    Object.assign(
        prefs,
        JSON.parse(native ? Android.getPreferences() : localStorage.getItem('smsanalyzer.settings') || '{}'),
    );
} catch (e) {}
payeeScope = prefs.payeeScope === 'selected' ? 'selected' : 'all';
let lastSmsAccess = native && Android.hasPermission();
let lastNotificationAccess = notificationAccessAllowed();
if (!THEMES.some(([id]) => id === prefs.theme)) prefs.theme = 'sunset';
if (!prefs.durationVersion) {
    prefs.range = prefs.range === 90 ? -3 : prefs.range === 30 ? -1 : prefs.range;
    prefs.durationVersion = 1;
}
let screen = prefs.started && (!native || Android.hasPermission()) ? 'home' : 'welcome',
    messages = [],
    rawMessages = [],
    analysisCleared = false,
    demo = false,
    loading = false,
    refreshReason = 'startup',
    query = '',
    category = 'All',
    senderFilter = '',
    limit = 50;
let settingsOrigin = { screen: 'home', scrollTop: 0 };
const colors = ['#568363', '#d29342', '#66899c', '#9274a2', '#aaa395'];
const save = () => {
    const s = JSON.stringify(prefs);
    try {
        native ? Android.savePreferences(s) : localStorage.setItem('smsanalyzer.settings', s);
    } catch (e) {}
};
function cutoffDate() {
    return analysisWindow().start;
}
function filtered() {
    const window = analysisWindow();
    return messages.filter((m) => m.date >= window.start && m.date <= window.end);
}
function count(data) {
    return categories.map((c) => data.filter((m) => m.category === c).length);
}
function flowMoney(value, flow = 'neutral') {
    return '<span class="money-amount flow-' + flow + '">' + money(value) + '</span>';
}
const displayNumberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
function displayNumber(value) {
    return displayNumberFormat.format(value).replace(/\.\d$/, (fraction) => fraction + '0');
}
function money(value) {
    return '₹' + displayNumber(value);
}
function smsDateTime(value) {
    return (
        date(value) +
        ' · ' +
        new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
    );
}
function date(v) {
    return new Date(v).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function toast(t) {
    const e = document.querySelector('#toast');
    e.textContent = t;
    e.style.display = 'block';
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => (e.style.display = 'none'), 3500);
}
function modal(html) {
    const content = document.createElement('div');
    content.innerHTML = html;
    const heading = content.querySelector('h2');
    document.querySelector('#dialog-title').textContent = heading ? heading.textContent : 'SMSAnalyzer';
    if (heading) heading.remove();
    decorateRulePatternDialog(content);
    document.querySelector('#dialog-content').innerHTML = content.innerHTML;
    enhanceCurrency(document.querySelector('#dialog-content'));
    actionIcons(document.querySelector('#dialog-content'));
    const dialog = document.querySelector('#dialog');
    dialog.classList.toggle('help-dialog', !!dialog.querySelector('.help-doc'));
    const appStyle = getComputedStyle(document.querySelector('#app'));
    for (const name of ['--chrome', '--texture', '--control-border', '--control-overlay'])
        dialog.style.setProperty(name, appStyle.getPropertyValue(name));
    dialog.classList.toggle('account-confirm-dialog', !!dialog.querySelector('.account-remove-confirm'));
    dialog.classList.toggle('category-remove-dialog', !!dialog.querySelector('.category-remove-confirm'));
    dialog.setAttribute('role', dialog.querySelector('.account-remove-confirm') ? 'alertdialog' : 'dialog');
    if (dialog.querySelector('.account-remove-confirm'))
        dialog.setAttribute('aria-describedby', 'account-remove-message');
    else dialog.removeAttribute('aria-describedby');
    dialog.classList.toggle('budget-dialog', Boolean(dialog.querySelector('#budget-value')));
    dialog.classList.toggle('payee-preview-dialog', Boolean(dialog.querySelector('.payee-preview-layout')));
    syncDialogViewport();
    dialog.showModal();
}
function confirmAction(title, body, action, label = 'Confirm') {
    modal(
        `<h2>${esc(title)}</h2><p>${esc(body)}</p><div class="dialog-actions single-action"><button class="danger" data-action="${action}">${esc(label)}</button></div>`,
    );
}
function emptyListImage() {
    return '<div class="empty-list-art"><img src="assets/empty-messages.png" alt="No messages here. Messages in this category will appear here when they arrive."></div>';
}
const empty = (title, text) =>
    `<div class="empty">${emptyListImage()}${!demo && !messages.length ? '<div class="action-row"><button class="primary" data-action="access">Allow SMS access</button></div>' : ''}</div>`;
const durations = [
    [7, 'Last 7 Days'],
    [30, 'Last 30 Days'],
    [-1, '1 Month'],
    [-3, '3 Months'],
    [-6, '6 Months'],
    [-12, 'Calendar Year'],
    [-13, 'Fiscal Year'],
    [0, 'All Time'],
];
function ranges() {
    const selected = durations.find(([n]) => n === prefs.range) || durations[2];
    return `<details class="duration"><summary>${ic('calendar')}<span><small>Duration</small><strong>${selected[1]}</strong></span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85"><path d="m6 9 6 6 6-6"/></svg></summary><div class="duration-menu">${durations.map(([n, t]) => `<button data-range="${n}" aria-pressed="${prefs.range === n}" class="${prefs.range === n ? 'selected' : ''}"><span>${t}</span>${prefs.range === n ? '✓' : ''}</button>`).join('')}</div></details>`;
}
function ring(data) {
    const counts = count(data),
        total = data.length;
    let angle = 0;
    const stops = counts.map((n, i) => {
        const start = angle;
        angle += total ? (n / total) * 360 : 0;
        return `${colors[i]} ${start}deg ${angle}deg`;
    });
    return `<div class="ring-layout"><div class="ring" style="background:${total ? 'conic-gradient(' + stops.join(',') + ')' : '#ded7cd'}"><div class="ring-center"><strong>${total}</strong><small>Messages</small></div></div><div class="legend">${categories.map((c, i) => `<div><span class="dot" style="background:${colors[i]}"></span><span>${esc(c === 'OTP / Verification' ? 'OTP' : c)}</span><b>${total ? Math.round((counts[i] / total) * 100) : 0}%</b></div>`).join('')}</div></div>`;
}
function home() {
    return overviewScreen();
}
function categoryPage() {
    return categoryScreens();
}
function insights() {
    return trendsScreen();
}
function smsAccessRow() {
    const allowed = native && Android.hasPermission();
    return (
        '<div class="row sms-access-action">' +
        ic('lock') +
        '<span>SMS access</span><strong>' +
        (allowed ? 'Allowed' : 'Not enabled') +
        '</strong><button class="icon bevel access-edit" data-action="manage" aria-label="Edit SMS access">' +
        ic('edit') +
        '</button></div>'
    );
}
function notificationAccessAllowed() {
    return native && typeof Android.hasNotificationAccess === 'function' && Android.hasNotificationAccess();
}
function notificationAccessRow() {
    return (
        '<div class="row sms-access-action">' +
        ic('bell') +
        '<span>Notification access</span><strong>' +
        (notificationAccessAllowed() ? 'Allowed' : 'Not enabled') +
        '</strong><button class="icon bevel access-edit" data-action="notificationAccess" aria-label="Edit notification access">' +
        ic('edit') +
        '</button></div>'
    );
}
// Small bell on a transaction known only from a notification (no matching SMS).
function notificationMark(m) {
    if (m.channel !== 'notification') {
        return '';
    }
    return '<span class="via-notification" title="From a notification" aria-label="From a notification">' + ic('bell') + '</span>';
}
// Privacy Policy and License agreement card, shared by Welcome, Settings and Help.
function legalBlock() {
    return `<section class="card settings-legal"><img class="legal-art" src="assets/privacy-doc.png" alt=""><p>By using this app, you agree to our <a href="https://aniruddhakol.github.io/common/smsanalyzer/privacy.html">Privacy Policy${ic('externalLink')}</a> and <a href="https://aniruddhakol.github.io/common/smsanalyzer/license.html">License${ic('externalLink')}</a>.</p></section>`;
}
function settings() {
    return `<section class="card summary settings-summary"><img src="assets/smsanalyzer-icon.png" alt="SMSAnalyzer icon"><div><h2>SMSAnalyzer</h2><small>v${APP_VERSION}</small></div><span class="author-stamp-slot" aria-hidden="true"><img class="author-stamp" src="assets/author-stamp.png" alt=""></span><button class="icon bevel settings-help" data-action="about" aria-label="About & Help"><img class="help-art" src="assets/help-wood.png" alt=""></button></section><section class="card settings-options">${smsAccessRow()}${notificationAccessRow()}<div class="row">${ic('calendar')}<span>Default time range</span>${compactOptions('default-range', 'Default time range', durations, prefs.range, 'data-range')}</div><div class="row settings-budget">${ic('calculator')}<span>Monthly budget</span><strong>${prefs.budget ? money(Number(prefs.budget)) : 'Not set'}</strong><button class="icon bevel budget-edit" data-action="budget" aria-label="Edit monthly budget">${ic('edit')}</button></div><button class="secondary training-entry" data-go="training"><span class="training-art" aria-hidden="true"><img src="assets/train-smsanalyzer-v0141.png" alt=""></span><span>Train SMSAnalyzer</span></button><aside class="transfer-disclaimer training-entry-note"><img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt=""><div>Review uncertain SMS, recipients and categories. Saved rules update similar messages on this phone.</div></aside></section><section class="card"><h2 class="label">THEME</h2><div class="themes">${THEMES.map(([id, name, preview]) => `<button class="theme-choice ${prefs.theme === id ? 'selected' : ''}" data-theme="${id}" aria-pressed="${prefs.theme === id}"><span class="theme-preview" style="background-image:url('assets/${preview}')"></span>${name}${prefs.theme === id ? '<span class="theme-check" aria-hidden="true">' + ic('check') + '</span>' : ''}</button>`).join('')}</div></section>${legalBlock()}<p class="settings-powered"><a class="powered-by" href="https://www.quadrafort.com"><span class="bolt" aria-hidden="true">⚡</span>Powered by <img class="q-letter" src="assets/quadrafort-q.png" alt=""><strong>quadrafort</strong></a></p>`;
}
function welcome() {
    const blocked = native && typeof Android.smsBlocked === 'function' && Android.smsBlocked();
    return `<div class="onboarding welcome"><img class="hero" src="assets/smsanalyzer-icon.png" alt="SMSAnalyzer icon"><h2>SMSAnalyzer</h2><aside class="welcome-intro"><p>Intelligently categorizes SMS messages, tracks expenses, provides spending insights, monitoring budgets, analysing spending patterns, and helps declutter your inbox—all in one place.</p><p class="welcome-privacy">${ic('lock')}<span>SMSAnalyzer reads your SMS inbox only on this phone. Nothing is uploaded.</span></p></aside><div class="action-row"><button class="primary" data-action="${blocked ? 'manage' : 'access'}">${blocked ? 'Open settings' : 'Allow SMS access'}</button></div>${legalBlock()}<a class="welcome-powered" href="https://www.quadrafort.com"><span aria-hidden="true">⚡</span>Powered by <img src="assets/quadrafort-q.png" alt=""><strong>quadrafort</strong></a></div>`;
}
function senders() {
    const data = filtered(),
        ss = [...new Set(data.map((m) => m.sender))]
            .map((s) => ({ s, n: data.filter((m) => m.sender === s).length }))
            .sort((a, b) => b.n - a.n);
    return (
        ranges() +
        `<section class="card">${ss.map(({ s, n }) => `<div class="row sender-summary"><span>${esc(s)}</span><strong>${n}</strong></div>`).join('') || emptyListImage()}</section>`
    );
}
function clearedAnalysisScreen() {
    return (
        pageToolbar('Analysis cleared') +
        '<section class="card notice"><h2>Analysis cleared</h2><p>Your inbox records are retained: ' +
        rawMessages.length +
        ' SMS. Only calculated totals, category tags and charts were cleared. SMS on your phone is unchanged.</p><p>Pull down on Home to rebuild the analysis.</p></section>'
    );
}
let summaryArtObserver = null;
function fitSummaryArt() {
    const box = document.querySelector('.spending-summary'),
        art = box?.querySelector('.summary-art'),
        note = box?.querySelector('.previous-disclaimer');
    if (!art) return;
    const border = parseFloat(getComputedStyle(box).borderTopWidth) || 0,
        height = note
            ? Math.max(1, note.getBoundingClientRect().top - box.getBoundingClientRect().top - border - 12)
            : 65,
        width = Math.max(1, box.clientWidth - 24);
    art.style.height = height + 'px';
    art.style.width = width + 'px';
    art.setAttribute('viewBox', `0 0 ${width} ${height}`);
    art.innerHTML = `<image href="assets/summary-graph-reference.png" width="${width}" height="${height}" preserveAspectRatio="none"/>`;
}

function bindSummaryArt() {
    summaryArtObserver?.disconnect();
    fitSummaryArt();
    const box = document.querySelector('.spending-summary');
    if (box && typeof ResizeObserver !== 'undefined') {
        summaryArtObserver = new ResizeObserver(fitSummaryArt);
        summaryArtObserver.observe(box);
    }
    document.fonts?.ready.then(fitSummaryArt);
}
function render() {
    const app = document.querySelector('#app');
    app.dataset.theme = prefs.theme;
    app.dataset.screen = screen;
    const onboarding = screen === 'welcome',
        inner = ['settings', 'senders', 'training', 'categoryMessages'].includes(screen);
    const title = {
        home: 'SMSAnalyzer',
        messages: 'Messages',
        categories: 'Categories',
        insights: 'Financials',
        settings: 'Settings',
        training: learningHeader(),
        categoryMessages: categorySmsTitle(),
        senders: 'Top Senders',
        welcome: 'SMSAnalyzer',
    }[screen];
    app.innerHTML = `<header>${inner ? `<button class="icon" data-action="back" aria-label="Back">${ic('back')}</button>` : '<img src="assets/smsanalyzer-icon.png" alt="">'}<h1>${screen === 'categoryMessages' ? categorySmsHeadingIcon() : ''}${title}</h1>${!onboarding && !inner ? `<button class="icon" data-go="settings" aria-label="Settings"><img class="settings-gear-art" src="assets/settings-gear-wood.png" alt="" aria-hidden="true"></button>` : ''}</header><main class="${screen === 'settings' ? 'settings' : ''}">${analysisCleared && ['home', 'categories', 'insights'].includes(screen) ? clearedAnalysisScreen() : { home, categories: categoryPage, insights, training: trainingPage, categoryMessages: categorySmsPage, settings, welcome, senders }[screen]()}</main>${
        !onboarding && !inner
            ? `<nav aria-label="Main navigation">${[
                  ['home', 'Home'],
                  ['categories', 'Categories'],
                  ['insights', 'Financials'],
              ]
                  .map(
                      ([s, t]) =>
                          `<button data-go="${s}" class="${s === screen ? 'active' : ''}" ${s === screen ? 'aria-current="page"' : ''}>${s === 'insights' ? '<span class="ic nav-financials-icon" aria-hidden="true"></span>' : ic({ home: 'home', messages: 'message', categories: 'category', training: 'teach' }[s])}${t}</button>`,
                  )
                  .join('')}</nav>`
            : ''
    }`;
    enhanceCurrency(document.querySelector('#app'));
    actionIcons(app);
    bindPullRefresh();
    bindAmountSizing();
    bindOverviewAlignment();
    bindSummaryArt();
}
function renderAtCurrentScroll(control) {
    const main = document.querySelector('main'),
        top = main.scrollTop;
    const focusSelector =
        control && document.activeElement === control
            ? ['trend', 'theme']
                  .filter((key) => control.dataset[key])
                  .map((key) => '[data-' + key + '="' + CSS.escape(control.dataset[key]) + '"]')[0]
            : null;
    render();
    document.querySelector('main').scrollTop = top;
    if (focusSelector) document.querySelector(focusSelector)?.focus({ preventScroll: true });
}
function go(s, scrollTop = 0) {
    if (s === 'home' && scrollTop === 0) resetHomeLists();
    if (s === 'training' && screen !== 'training') {
        learning.context = null;
        learning.reviewReturn = null;
        learning.step = 'home';
        learning.skipped.clear();
    }
    if (s === 'settings' && !['settings', 'training'].includes(screen))
        settingsOrigin = { screen, scrollTop: document.querySelector('main')?.scrollTop || 0 };
    screen = s;
    render();
    document.querySelector('main').scrollTop = scrollTop;
    window.scrollTo(0, 0);
}
window.goBack = () => {
    if (trainingBusy || refreshOverlayActive) return true;
    if (document.querySelector('.category-picker-overlay')) {
        closeCategoryPicker();
        return true;
    }
    if (document.querySelector('#dialog').open) {
        closeTrainingDialog();
        return true;
    }
    const menu = document.querySelector('.duration[open]');
    if (menu) {
        menu.open = false;
        return true;
    }
    if (screen === 'training') {
        return learningBack();
    }
    if (screen === 'categoryMessages') {
        go(categorySmsState.origin || (categorySmsState.kind ? 'home' : 'categories'), categorySmsState.parentScroll);
        return true;
    }
    if (screen === 'settings') {
        go(
            ['home', 'categories', 'insights'].includes(settingsOrigin.screen) ? settingsOrigin.screen : 'home',
            settingsOrigin.scrollTop,
        );
        return true;
    }
    if (screen === 'home' || screen === 'welcome') return false;
    go('home');
    return true;
};
let archiveMeta = {};
let analysisCacheTimer = null;
function queueAnalysisCache() {
    if (!native || !archiveMeta.archiveRevision || typeof Android.saveAnalysisCache !== 'function') return;
    clearTimeout(analysisCacheTimer);
    const revision = archiveMeta.archiveRevision;
    requestAnimationFrame(() => {
        analysisCacheTimer = setTimeout(() => {
            if (archiveMeta.archiveRevision === revision)
                Android.saveAnalysisCache(
                    revision,
                    JSON.stringify({
                        raw: rawMessages,
                        analysed: messages,
                        catalogueRevision: String(remoteCatalogue.last_updated || 0),
                    }),
                );
        }, 0);
    });
}
async function receiveNativeMessages(data, meta, cachedAnalysis) {
    const processingStarted = performance.now();
    archiveMeta = meta || {};
    if (meta?.catalogueRevision && String(remoteCatalogue.last_updated || 0) !== meta.catalogueRevision) {
        applyRemoteCatalogue(JSON.parse(Android.getCatalogue()));
    }
    const pulled = refreshReason === 'pull';
    refreshReason = null;
    const scrollTop = pulled ? 0 : document.querySelector('main')?.scrollTop || 0;
    if (pulled) resetHomeLists();
    lastSmsAccess = native && Android.hasPermission();
    const unchanged = archiveMeta.added === 0 && rawMessages.length === data.length && !analysisCleared && !demo;
    let staleAnalysis = false;
    if (!unchanged) {
        rawMessages = data.map((m) => ({ ...m }));
        analysisCleared = false;
        if (archiveMeta.cacheHit && Array.isArray(cachedAnalysis)) {
            messages = cachedAnalysis;
        } else if (archiveMeta.stale && Array.isArray(cachedAnalysis)) {
            messages = cachedAnalysis;
            staleAnalysis = true;
        } else {
            messages = await analyseFullInbox();
        }
    }
    archiveMeta.processingMs = Math.round(performance.now() - processingStarted);
    demo = false;
    loading = false;
    prefs.started = true;
    save();
    if (screen === 'welcome') screen = 'home';
    render();
    document.querySelector('main').scrollTop = scrollTop;
    if (staleAnalysis) setTimeout(refreshStaleAnalysis, 0);
    else if (!unchanged && !archiveMeta.cacheHit) queueAnalysisCache();
}
// A catalogue that arrived during loading is applied first, so one full analysis covers both changes.
function applyPendingCatalogue() {
    if (typeof pendingCatalogue === 'undefined' || !pendingCatalogue) return;
    const catalogue = pendingCatalogue;
    pendingCatalogue = null;
    try {
        applyRemoteCatalogue(catalogue);
    } catch (error) {
        /* Bundled catalogue remains available. */
    }
}
async function analyseFullInbox() {
    applyPendingCatalogue();
    const parsed = await analyseInWorker(training, { baselineOnly: true });
    try {
        discoverAndSaveAccounts(rawMessages, parsed);
    } catch (e) {
        /* Keep imported SMS usable if ownership settings cannot be saved. */
    }
    hydrateTrainingSeeds();
    return analyseInWorker(training);
}
// The saved analysis is already on screen; bring in new SMS, rules or catalogue rows without blocking Home.
async function refreshStaleAnalysis() {
    const source = rawMessages;
    try {
        applyPendingCatalogue();
        const parsed = await analyseInWorker(training, { baselineOnly: true });
        if (rawMessages !== source) return;
        try {
            discoverAndSaveAccounts(rawMessages, parsed);
        } catch (e) {
            /* Keep imported SMS usable if ownership settings cannot be saved. */
        }
        hydrateTrainingSeeds();
        const config = training,
            analysed = await analyseInWorker(config);
        if (rawMessages !== source || training !== config || analysisCleared) return;
        messages = analysed;
        if (!document.querySelector('#dialog')?.open) renderAtCurrentScroll(null);
        queueAnalysisCache();
    } catch (error) {
        /* Saved results stay visible; the next load retries. */
    }
}
window.nativeMessages = async (data, meta, cachedAnalysis) => {
    try {
        if (!refreshOverlayActive) {
            beginInboxOverlay('Loading SMS…');
            if (!meta?.cacheHit) await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }
        await receiveNativeMessages(data, meta, cachedAnalysis);
    } catch (error) {
        window.nativeError('Could not load SMS. Your archive was kept. Please try again.');
    } finally {
        finishRefreshOverlay();
        if (typeof maybeShowHelpCards === 'function') maybeShowHelpCards();
    }
};
window.nativeInboxUnchanged = async (meta) => {
    archiveMeta = { ...archiveMeta, ...meta };
    const pulled = refreshReason === 'pull';
    refreshReason = null;
    try {
        if (pulled) resetHomeLists();
        if (analysisCleared) {
            messages = await analyseInWorker(training);
            analysisCleared = false;
            renderAtCurrentScroll(null);
            queueAnalysisCache();
        } else if (pulled) {
            render();
            document.querySelector('main').scrollTop = 0;
        }
    } finally {
        loading = false;
        finishRefreshOverlay();
    }
};
window.nativeError = (s) => {
    finishRefreshOverlay();
    const reason = refreshReason;
    refreshReason = null;
    loading = false;
    render();
    if (reason !== 'startup') toast(s);
};
window.checkAccess = () => {
    if (!native) return;
    const allowed = Android.hasPermission(),
        changed = allowed !== lastSmsAccess,
        top = document.querySelector('main')?.scrollTop || 0;
    lastSmsAccess = allowed;
    const notifications = notificationAccessAllowed();
    if (notifications !== lastNotificationAccess && allowed && !changed) {
        lastNotificationAccess = notifications;
        render();
        document.querySelector('main').scrollTop = top;
        return;
    }
    lastNotificationAccess = notifications;
    if (!allowed) {
        if (screen !== 'welcome') {
            const dialog = document.querySelector('#dialog');
            if (dialog?.open) dialog.close();
            screen = 'welcome';
            render();
        }
        return;
    }
    if (changed) {
        render();
        document.querySelector('main').scrollTop = top;
        if (allowed && !loading) {
            refreshReason = 'permission';
            loading = true;
            render();
            beginInboxOverlay('Loading SMS…');
            requestAnimationFrame(() => requestAnimationFrame(() => Android.refresh()));
        }
    }
};
function access() {
    if (native) {
        if (loading || refreshOverlayActive) return;
        refreshReason = 'permission';
        loading = true;
        render();
        beginInboxOverlay('Loading SMS…');
        requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                try {
                    Android.requestSms();
                } catch (error) {
                    window.nativeError('Could not load SMS. Please try again.');
                }
            }),
        );
    } else toast('SMS access is available in the Android APK. Install the Android APK to read your inbox.');
}
document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.go) {
        if (b.dataset.go === 'messages') {
            senderFilter = '';
            category = 'All';
        }
        go(b.dataset.go);
    }
    if (b.dataset.range !== undefined) {
        prefs.range = Number(b.dataset.range);
        merchantLimit = 4;
        save();
        render();
    }
    if (b.dataset.theme) {
        prefs.theme = b.dataset.theme;
        save();
        renderAtCurrentScroll(b);
    }
    switch (b.dataset.action) {
        case 'access':
            access();
            break;
        case 'back':
            window.goBack();
            break;
        case 'more':
            limit += 50;
            render();
            break;
        case 'clearSender':
            senderFilter = '';
            render();
            break;
        case 'manage':
            native ? Android.appSettings() : toast('Manage permission from Android app settings.');
            break;
        case 'notificationAccess':
            native && typeof Android.notificationAccess === 'function'
                ? Android.notificationAccess()
                : toast('Notification access is available in the Android APK.');
            break;
        case 'privacy':
            modal(privacyContent());
            break;
        case 'about':
            modal(aboutContent());
            break;
    }
});
document.addEventListener('change', (e) => {
    if (e.target.id === 'category') {
        category = e.target.value;
        render();
    }
    if (e.target.id === 'default-range') {
        prefs.range = Number(e.target.value);
        save();
    }
});
document.addEventListener('input', (e) => {
    if (e.target.id === 'search') {
        query = e.target.value;
        const start = e.target.selectionStart;
        render();
        const el = document.querySelector('#search');
        el.focus();
        el.setSelectionRange(start, start);
    }
});

if (native && prefs.started && Android.hasPermission()) {
    loading = true;
    beginInboxOverlay('Loading SMS…');
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            try {
                initTraining();
                render();
                if (typeof Android.startup === 'function') Android.startup();
                else Android.refresh();
            } catch (error) {
                window.nativeError('Could not load SMS. Please try again.');
            }
        }),
    );
} else {
    initTraining();
    render();
}

function syncDialogViewport() {
    const viewport = window.visualViewport,
        nativeHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--app-height'));
    const height = Math.min(
        window.innerHeight,
        viewport?.height || window.innerHeight,
        Number.isFinite(nativeHeight) ? nativeHeight : Infinity,
    );
    document.documentElement.style.setProperty('--dialog-height', height + 'px');
    document.documentElement.style.setProperty('--dialog-top', (viewport?.offsetTop || 0) + 'px');
    if (document.activeElement?.id === 'budget-value')
        requestAnimationFrame(() =>
            document.querySelector('#budget-value')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
        );
}
window.visualViewport?.addEventListener('resize', syncDialogViewport);
window.visualViewport?.addEventListener('scroll', syncDialogViewport);
window.addEventListener('resize', syncDialogViewport);
let lastDialogAppHeight = '';
new MutationObserver(() => {
    const height = document.documentElement.style.getPropertyValue('--app-height');
    if (height !== lastDialogAppHeight) {
        lastDialogAppHeight = height;
        syncDialogViewport();
    }
}).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

function enhanceCurrency(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
        nodes = [];
    while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.nodeValue.includes('₹') && !node.parentElement.closest('.currency-sign,input,textarea,script,style'))
            nodes.push(node);
    }
    for (const node of nodes) {
        const fragment = document.createDocumentFragment(),
            parts = node.nodeValue.split('₹'),
            svg = node.parentElement.closest('svg');
        parts.forEach((part, i) => {
            if (i) {
                const sign = svg
                    ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
                    : document.createElement('span');
                sign.setAttribute('class', 'currency-sign');
                sign.textContent = '₹';
                fragment.append(sign);
            }
            fragment.append(document.createTextNode(part));
        });
        node.replaceWith(fragment);
    }
}
