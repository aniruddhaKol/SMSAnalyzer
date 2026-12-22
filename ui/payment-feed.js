// Aniruddha DuttaChowdhury · ADChowdhury. Home-only view over existing analysis.
let payeeView = 'latest',
    latestPaymentLimit = 4;
// Pull-to-refresh starts every tab fresh: short lists, charts unzoomed, all series/sources shown, no selected points.
function resetHomeLists() {
    merchantLimit = 4;
    latestPaymentLimit = 4;
    dueLimit = 2;
    trendHiddenSeries.clear();
    sourceHiddenKeys.clear();
    trendChartViews.clear();
    balanceSheetExpanded = false;
}
const paymentDateCache = new WeakMap();
function paymentDate(m) {
    if (paymentDateCache.has(m)) return paymentDateCache.get(m);
    let result = { value: m.date, source: 'sms', hasTime: true };
    // Restrict extraction to transaction wording; do not mistake due dates for payments.
    const body = m.body
        .replace(/https?:\/\/\S+/gi, '')
        .replace(
            /\b(?:due(?:\s+(?:on|by|date|is))?|renews?(?:\s+on)?)\s*[:.-]?\s*(?:\d{4}-\d{2}-\d{2}|\d{1,2}[-/ ](?:\d{1,2}|[a-z]{3,9})[-/ ]\d{2,4})/gi,
            '',
        );
    const hit = body.match(
        /\b(?:on|dated?|dt\.?)\s*[:.-]?\s*(\d{4}-\d{2}-\d{2}|\d{1,2}[-/ ](?:\d{1,2}|[a-z]{3,9})[-/ ]\d{2,4})(?:(?:[T, ]+|\s+at\s+)(\d{1,2}:\d{2}(?::\d{2})?)(?:\s*(AM|PM))?(?:\s*(Z|[+-]\d{2}:?\d{2}|IST))?)?/i,
    );
    if (hit) {
        let year, month, day;
        const bits = hit[1].split(/[-/ ]/);
        if (bits[0].length === 4) {
            [year, month, day] = bits.map(Number);
            month--;
        } else {
            day = Number(bits[0]);
            month = /^\d+$/.test(bits[1])
                ? Number(bits[1]) - 1
                : ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(
                      bits[1].slice(0, 3).toLowerCase(),
                  );
            year = Number(bits[2]);
            if (bits[2].length === 2) year += year < 70 ? 2000 : 1900;
        }
        const parts = hit[2] ? hit[2].split(':').map(Number) : [0, 0, 0];
        let [hour, minute, second = 0] = parts;
        const validHour = hit[3] ? hour >= 1 && hour <= 12 : hour >= 0 && hour <= 23;
        if (hit[3]) hour = (hour % 12) + (/pm/i.test(hit[3]) ? 12 : 0);
        const d = new Date(year, month, day, hour, minute, second);
        if (
            year >= 1970 &&
            month >= 0 &&
            month < 12 &&
            d.getFullYear() === year &&
            d.getMonth() === month &&
            d.getDate() === day &&
            validHour &&
            minute < 60 &&
            second < 60
        ) {
            let value = d.getTime();
            if (hit[4]) {
                let offset = 0;
                if (/^IST$/i.test(hit[4])) offset = 330;
                else if (hit[4] !== 'Z' && hit[4] !== 'z') {
                    const z = hit[4].replace(':', '');
                    offset = (Number(z.slice(1, 3)) * 60 + Number(z.slice(3))) * (z[0] === '-' ? -1 : 1);
                }
                value = Date.UTC(year, month, day, hour, minute, second) - offset * 60000;
            }
            result = { value, source: 'transaction', hasTime: !!hit[2] };
        }
    }
    // A payment can't happen after its SMS arrived. Some banks print the week-based year at year end
    // (SMS of 30 Dec 2025 says "On 30/12/26"): step such dates back a year, otherwise use the SMS time.
    const oneDay = 86400000;
    if (result.source === 'transaction' && result.value > m.date + 2 * oneDay) {
        const lastYear = new Date(result.value);
        lastYear.setFullYear(lastYear.getFullYear() - 1);
        const corrected = lastYear.getTime();
        result =
            corrected <= m.date + 2 * oneDay && corrected >= m.date - 7 * oneDay
                ? { ...result, value: corrected }
                : { value: m.date, source: 'sms', hasTime: true };
    }
    paymentDateCache.set(m, result);
    return result;
}
function latestPayments() {
    return messages
        .filter(
            (m) =>
                m.amount > 0 &&
                m.debit > 0 &&
                !m.credit &&
                !m.duplicate &&
                !m.ignored &&
                !isSelfTransfer(m) &&
                m.transferKind !== 'card-settlement',
        )
        .sort(
            (a, b) =>
                paymentDate(b).value - paymentDate(a).value ||
                b.date - a.date ||
                recordKey(a).localeCompare(recordKey(b)),
        );
}
function paymentName(m) {
    return m.payee?.label || m.sourceCard || m.source.label;
}
// What Latest payments shows as the recipient. Without a payee in the SMS it says so,
// instead of repeating the paying bank or card that already shows on the source line.
function paymentDisplayName(m) {
    return m.payee?.label || 'Recipient not in SMS';
}
function paymentSource(m) {
    return (
        (m.sourceCard ? m.sourceCard + ' · ' : '') +
        m.source.label +
        ' ' +
        (m.sourceKind || 'account') +
        (m.sourceAccount ? ' · ••' + m.sourceAccount : '')
    );
}
// Payment date as HTML. When the SMS gives a date but no time, a small "no time" clock
// follows the date, tinted with the theme colour.
function paymentDateHtml(m) {
    const stamp = paymentDate(m);
    if (stamp.hasTime) {
        return esc(smsDateTime(stamp.value));
    }
    return (
        esc(date(stamp.value)) +
        '<span class="time-missing" role="img" aria-label="Time not in the SMS" title="Time not in the SMS"></span>'
    );
}
function payeeSectionHeader() {
    return (
        '<div class="payee-heading ' +
        (payeeView === 'latest' ? 'latest-view' : '') +
        '">' +
        compactOptions(
            'payee-view',
            'Payment list view',
            [
                ['top', 'Top payee'],
                ['latest', 'Latest payments'],
            ],
            payeeView,
            'data-payment-view',
        ) +
        (payeeView === 'top' ? payeeToggle() : '') +
        '</div>'
    );
}
function latestPaymentRows() {
    return (
        latestPayments()
            .slice(0, latestPaymentLimit)
            .map((m) =>
                payeeCard({
                    extraClass: ' latest-payment',
                    accent: categoryRecordAppearance(m).color,
                    attributes:
                        'data-payment="' +
                        recordKey(m) +
                        '" aria-label="Open payment to ' +
                        esc(paymentDisplayName(m)) +
                        '"',
                    avatar: brandIcon(paymentDisplayName(m), false, m.payee?.kind || 'payment'),
                    name: paymentDisplayName(m),
                    amount: m.amount,
                    sublineHtml: paymentDateHtml(m) + notificationMark(m),
                    sourceIcon: brandIcon(m.sourceCard || m.source.label, true),
                    sourceLabel: paymentSource(m),
                    categoryButton:
                        '<button class="secondary payee-category" data-action="paymentCategory" data-key="' +
                        recordKey(m) +
                        '" aria-label="Edit category for ' +
                        esc(paymentDisplayName(m)) +
                        '">' +
                        categoryAppearanceIcon(categoryRecordAppearance(m)) +
                        '<span>' +
                        esc(learningCategoryLabel(m)) +
                        '</span></button>',
                }),
            )
            .join('') || emptyListImage()
    );
}
function payeeSectionBody() {
    if (payeeView === 'top') {
        const data = payeeRecords(),
            ranked = rankedPayees(data);
        return merchantRows(data, ranked) + merchantMore(data, ranked) + transferSummary(data);
    }
    return (
        smsDisclaimer(
            'Showing latest payments first. Period filter is not applicable. SMS received time is used when a transaction date is unavailable.',
        ) +
        latestPaymentRows() +
        (latestPayments().length > latestPaymentLimit
            ? '<button class="merchant-more" data-action="morePayments">Load more</button>'
            : '')
    );
}
function openPayment(key) {
    const m = messages.find((m) => recordKey(m) === key);
    if (!m) return;
    modal(
        '<h2>Payment · ' +
            esc(paymentDisplayName(m)) +
            '</h2><p>' +
            paymentDateHtml(m) +
            '</p>' +
            trainingSnippet(m, true) +
            '<p>' +
            esc(learningCategoryLabel(m)) +
            '</p>' +
            smsDisclaimer('Original source SMS. Long-press the message to copy its full content.'),
    );
}
document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.paymentView) {
        const top = document.querySelector('main').scrollTop;
        payeeView = b.dataset.paymentView === 'latest' ? 'latest' : 'top';
        render();
        document.querySelector('main').scrollTop = top;
        return;
    }
    if (b?.dataset.action === 'morePayments') {
        latestPaymentLimit += 4;
        appendListPage(b, payeeSectionBody(), '.latest-payment', document.querySelector('.merchants-card'));
    }
    if (b?.dataset.action === 'paymentCategory') {
        const m = messages.find((m) => recordKey(m) === b.dataset.key);
        if (!m) return;
        const group = rankedPayees(messages).find((g) => g.records.some((r) => recordKey(r) === recordKey(m)));
        if (group) {
            openPayeeCategory(recordKey(m));
            return;
        }
        capturePayeeCategoryOrigin(recordKey(m));
        payeeCategoryGroup = { sender: paymentName(m), records: [m] };
        payeeCategoryDraft = {
            category:
                m.customCategoryId ||
                (m.isInvestment ? 'topic:13' : m.isEmiRepayment ? '3' : m.spendGroup !== 5 ? String(m.spendGroup) : ''),
            name: '',
            preview: false,
            limit: 20,
        };
        payeeCategoryForm();
        return;
    }
    if (!e.target.closest('button,input,select,a,label')) {
        const row = e.target.closest('[data-payment]');
        if (row) openPayment(row.dataset.payment);
    }
});
// Top payee row: open its SMS in the category SMS list (20 at a time), returning to Home.
function openPayeeSms(key) {
    const group = rankedPayees(payeeRecords()).find((g) => g.records.some((m) => recordKey(m) === key));
    if (!group) {
        toast('This payee is no longer in the loaded data.');
        return;
    }
    categorySmsState = {
        index: 0,
        kind: null,
        limit: 20,
        parentScroll: document.querySelector('main').scrollTop,
        listScroll: 0,
        origin: 'home',
        payee: group.sender,
        payeeKind: group.iconKind,
        payeeKeys: group.records.map(recordKey),
    };
    go('categoryMessages');
}
document.addEventListener('click', (e) => {
    if (e.target.closest('button,input,select,a,label')) {
        return;
    }
    const row = e.target.closest('[data-payee-sms]');
    if (row) {
        openPayeeSms(row.dataset.payeeSms);
    }
});
document.addEventListener('keydown', (e) => {
    if (e.target.matches('[data-payee-sms]') && ['Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openPayeeSms(e.target.dataset.payeeSms);
    }
});
document.addEventListener('keydown', (e) => {
    if (e.target.matches('[data-payment]') && ['Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openPayment(e.target.dataset.payment);
    }
});
