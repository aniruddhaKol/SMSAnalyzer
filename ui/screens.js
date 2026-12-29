const weekdayColors = ['#FF7900', '#00B8D9', '#E60026', '#00A651', '#FFD600', '#D500B7', '#6536D8'];
// Aniruddha DuttaChowdhury · ADChowdhury · app.adc.smsanalyzer
// Layouts from the supplied screen reference; all figures use loaded data.
const spendNames = [
    'Food & Dining',
    'Shopping',
    'Bills & Utilities',
    'EMI',
    'Travel',
    'Others',
    'Grocery',
    'Legal',
    'Entertainment',
    'Educational',
    'People',
    'Fuel',
    'Rent',
    'Electricity & Water',
    'Mobile & Internet',
    'Subscriptions',
    'Insurance',
    'Personal Care',
    'Gifts',
    'Cash Withdrawal',
    'Bank Charges',
    'Taxes',
    'Card EMI',
    'Refunds',
    'Healthcare',
];
const spendColors = [
    '#d29342',
    '#9274a2',
    '#568363',
    '#654633',
    '#b86383',
    '#aaa395',
    '#5f8f45',
    '#66899c',
    '#c49a2c',
    '#7a6fb0',
    '#8d6e63',
    '#c0592b',
    '#7b5e3b',
    '#3f88a8',
    '#5b6bbf',
    '#a0527a',
    '#4f7f6f',
    '#c46b9a',
    '#c2453d',
    '#6f8f3a',
    '#8a5a44',
    '#5d6d7e',
    '#7a4a2a',
    '#3b8f6b',
    '#2f8f9d',
];
const groupNames = [
    'Debits',
    'Credits',
    'OTP & Security',
    'Bills & Utilities',
    'Orders',
    'Travel',
    'Promotions',
    'EMI',
    'Government',
    'Healthcare',
    'Personal',
    'Spam & Fraud',
    'Others',
    'Investments',
    'Transfers',
    'Food & Dining',
    'Salary',
    'Grocery',
    'Legal',
    'Entertainment',
    'Educational',
    'People',
    'Fuel',
    'Rent',
    'Electricity & Water',
    'Mobile & Internet',
    'Subscriptions',
    'Insurance',
    'Personal Care',
    'Gifts',
    'Cash Withdrawal',
    'Bank Charges',
    'Taxes',
    'Card EMI',
    'Refunds',
];
const groupColors = [
    '#d29342',
    '#568363',
    '#9274a2',
    '#a98657',
    '#66899c',
    '#b86383',
    '#8c928b',
    '#654633',
    '#9274a2',
    '#2f8f9d',
    '#a98657',
    '#b34d3d',
    '#aaa395',
    '#668979',
    '#66899c',
    '#d29342',
    '#568363',
    '#5f8f45',
    '#66899c',
    '#c49a2c',
    '#7a6fb0',
    '#8d6e63',
    '#c0592b',
    '#7b5e3b',
    '#3f88a8',
    '#5b6bbf',
    '#a0527a',
    '#4f7f6f',
    '#c46b9a',
    '#c2453d',
    '#6f8f3a',
    '#8a5a44',
    '#5d6d7e',
    '#7a4a2a',
    '#3b8f6b',
];
// Defaults only: saved per-category icons take precedence in syncTrainingCategories.
const defaultCategoryIcons = {
    Promotions: 'emoji:📣',
    'Bills & Utilities': 'emoji:🧾',
    'OTP & Security': 'emoji:🔐',
    Travel: 'emoji:🧭',
    Healthcare: 'emoji:🏥',
    'Food & Dining': 'emoji:🍽️',
    Orders: 'emoji:🎁',
    'Spam & Fraud': 'emoji:🚨',
    Transfers: 'emoji:💱',
    Credits: 'emoji:💰',
    Debits: 'emoji:💸',
    Investments: 'emoji:📈',
    Personal: 'emoji:👤',
    Shopping: 'emoji:🛍️',
    EMI: 'emoji:📅',
    Salary: 'emoji:🪙',
    Grocery: 'emoji:🛒',
    Legal: 'emoji:⚖️',
    Entertainment: 'emoji:🎭',
    Educational: 'emoji:🎓',
    People: 'emoji:👥',
    Fuel: 'emoji:⛽',
    Rent: 'emoji:🏠',
    'Electricity & Water': 'emoji:💡',
    'Mobile & Internet': 'emoji:📶',
    Subscriptions: 'emoji:🔁',
    Insurance: 'emoji:🛡️',
    'Personal Care': 'emoji:💇',
    Gifts: 'emoji:🎀',
    'Cash Withdrawal': 'emoji:🏧',
    'Bank Charges': 'emoji:🏦',
    Taxes: 'emoji:🧮',
    'Card EMI': 'emoji:💳',
    Refunds: 'emoji:↩️',
};
const groupIcons = groupNames.map(
    (name, i) =>
        defaultCategoryIcons[name] ||
        [
            'chart',
            'chart',
            'shield',
            'chart',
            'category',
            'category',
            'message',
            'calendar',
            'home',
            'shield',
            'users',
            'shield',
            'category',
            'chart',
            'refresh',
            'category',
            'chart',
            'category',
            'category',
            'category',
            'category',
        ][i] ||
        'category',
);
let trendPeriod = 'month',
    merchantLimit = 4,
    payeeScope = 'all';
const trendGlyph = (up) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="${up ? 'M3 17l6-6 4 4 8-10M15 5h6v6' : 'M3 7l6 6 4-4 8 10M15 19h6v-6'}"/></svg>`;
function privacyContent() {
    return `<h2>Privacy</h2><h3>Permission and control</h3><p>SMSAnalyzer reads your SMS inbox after you grant Android's SMS permission. Tap the edit icon beside SMS access in Settings to open the system permission page. You can revoke access at any time.</p><h3>Notification access (optional)</h3><p>If you turn on Notification access in Settings, Android lets SMSAnalyzer read notifications posted on your phone. Each one is checked on the phone. Only notifications with an amount and a transaction word such as debited, paid or received are kept, in the same local archive as SMS; all others are discarded at once. Kept notifications are never uploaded or shared. The app never replies to, dismisses or changes notifications. Tap the edit icon beside Notification access in Settings to turn it off at any time.</p><h3>On-device analysis</h3><p>Categories, sender groups, spending charts and alert estimates are calculated on your phone. The app downloads public bank and merchant names and icons from Supabase. SMS, account information and personal rules stay on your phone. There is no advertising or analytics. It does not send SMS, read contacts, block senders or delete inbox messages.</p><h3>What is kept</h3><p>Original SMS are stored in a local SQLite archive in the app's private storage with no automatic deletion. Reopening or refreshing imports new inbox records without removing archived SMS. Export occurs only on request. Clearing app data or uninstalling removes the local archive. Calculated analysis is rebuilt from the archive. Theme, duration, onboarding, budget and your explicit training rules are saved locally. Training stores recipient aliases, masked account suffixes, categories and alert fingerprints; full SMS bodies stay in memory. Loaded inbox records, the SMS on your phone and preferences remain intact.</p><h3>Accuracy and sensitive messages</h3><p>OTP amounts are excluded from spending. Loan receipts, credits and unsuccessful payments are handled separately. Classification is still based on wording: duplicate alerts, uncommon formats and missing dates can affect results. Review original alerts and bank statements before relying on a total.</p>`;
}
function aboutContent() {
    return (
        '<h2>About & Help</h2>' +
        '<div class="help-doc">\n  <fieldset id="features">\n    <legend>✨ Why SMSAnalyzer</legend>\n    <table class="ts">\n      <tr><th>🔒&nbsp;Private</th><td>Every SMS is analysed on your phone. Nothing is uploaded.</td></tr>\n      <tr><th>💸&nbsp;Free</th><td>No ads, no subscriptions, no analytics.</td></tr>\n      <tr><th>🤖&nbsp;Automatic</th><td>Spends, credits, accounts, cards, bills and self transfers are found for you.</td></tr>\n      <tr><th>🎯&nbsp;Budget</th><td>A monthly limit with a live gauge and trend.</td></tr>\n      <tr><th>🧠&nbsp;Learns</th><td>Correct an SMS once and similar SMS follow your rule.</td></tr>\n      <tr><th>⚡&nbsp;Fast</th><td>Home opens in about a second, even with thousands of SMS.</td></tr>\n    </table>\n  </fieldset>\n\n  <fieldset id="start">\n    <legend>🚀 Getting started</legend>\n    <ul>\n      <li>Tap <strong>Allow SMS access</strong> on the welcome screen. If it was declined twice, tap <strong>Open settings</strong> and allow SMS there.</li>\n      <li>📥 The inbox is read on open and when you pull down on <strong>Home</strong>, <strong>Categories</strong> or <strong>Financials</strong>.</li>\n      <li>🗓️ <strong>Duration</strong> on Home sets the period for its summaries.</li>\n      <li>🎯 Set a monthly budget in <strong>Settings</strong>.</li>\n      <li>🔔 Optional: turn on <strong>Notification access</strong> in <strong>Settings</strong> to also read transaction notifications from bank, UPI and other apps.</li>\n    </ul>\n  </fieldset>\n\n  <fieldset id="screens">\n    <legend>📱 Screens</legend>\n    <table class="ts">\n      <tr><th>🏠&nbsp;Home</th><td>Spend, credits, monthly budget, categories, upcoming dues, top payees and latest payments.</td></tr>\n      <tr><th>🗂️&nbsp;Categories</th><td>Category shares in a scrolling list and a tile for each category with SMS. Credits and Debits always show. Tap a tile to see its SMS.</td></tr>\n      <tr><th>📊&nbsp;Financials</th><td>Balance sheet of the current month with Gross or Net payments and every category on its own row (Show all rows), expense trend, spend by source, weekday and category charts, and the top category of the period.</td></tr>\n      <tr><th>⚙️&nbsp;Settings</th><td>SMS access, notification access, default range, monthly budget, theme and help.</td></tr>\n      <tr><th>🎓&nbsp;Learning Centre</th><td>In Settings. Review SMS, correct categories and manage accounts, rules and recipients.</td></tr>\n    </table>\n  </fieldset>\n\n  <fieldset id="categories">\n    <legend>🏷️ Built-in categories</legend>\n    <table class="ts">\n      <tr><th>🍽️&nbsp;Food &amp; Dining</th><td>Restaurants, cafés and food delivery.</td></tr>\n      <tr><th>🛒&nbsp;Grocery</th><td>Groceries and daily essentials.</td></tr>\n      <tr><th>🛍️&nbsp;Shopping</th><td>Online and in-store shopping.</td></tr>\n      <tr><th>🎁&nbsp;Orders</th><td>Order and delivery updates.</td></tr>\n      <tr><th>🧾&nbsp;Bills &amp; Utilities</th><td>Gas, DTH, society maintenance and other bills.</td></tr>\n      <tr><th>📅&nbsp;EMI</th><td>Loan repayments. Excluded from the budget by default.</td></tr>\n      <tr><th>🧭&nbsp;Travel</th><td>Flights, trains, stays, cabs, metro, tolls and FASTag.</td></tr>\n      <tr><th>🎭&nbsp;Entertainment</th><td>Movies, events and games.</td></tr>\n      <tr><th>🎓&nbsp;Educational</th><td>Fees, courses and learning apps.</td></tr>\n      <tr><th>⚖️&nbsp;Legal</th><td>Legal and professional services.</td></tr>\n      <tr><th>👥&nbsp;People</th><td>UPI and bank transfers to a person. Card spends stay with the shop.</td></tr>\n      <tr><th>🏠&nbsp;Rent</th><td>House, room and PG rent.</td></tr>\n      <tr><th>💡&nbsp;Electricity &amp; Water</th><td>Electricity boards and water bills.</td></tr>\n      <tr><th>📶&nbsp;Mobile &amp; Internet</th><td>Recharges, postpaid, broadband and fibre.</td></tr>\n      <tr><th>⛽&nbsp;Fuel</th><td>Petrol, diesel and CNG.</td></tr>\n      <tr><th>🔁&nbsp;Subscriptions</th><td>Streaming, apps and memberships.</td></tr>\n      <tr><th>🛡️&nbsp;Insurance</th><td>Policy premiums and renewals.</td></tr>\n      <tr><th>💇&nbsp;Personal Care</th><td>Salons, spas and grooming.</td></tr>\n      <tr><th>🎀&nbsp;Gifts</th><td>Gifts, flowers and gift cards.</td></tr>\n      <tr><th>🏧&nbsp;Cash Withdrawal</th><td>ATM and cash withdrawals.</td></tr>\n      <tr><th>🏦&nbsp;Bank Charges</th><td>Fees, penalties and charges from your bank or card.</td></tr>\n      <tr><th>🧮&nbsp;Taxes</th><td>Income tax, GST and other challans.</td></tr>\n      <tr><th>💳&nbsp;Card EMI</th><td>Card purchases converted to EMI.</td></tr>\n      <tr><th>↩️&nbsp;Refunds</th><td>Choose it for refund SMS you want tracked on their own.</td></tr>\n      <tr><th>🏥&nbsp;Healthcare</th><td>Hospitals, clinics and pharmacies.</td></tr>\n      <tr><th>📈&nbsp;Investments</th><td>Mutual funds, PPF, NPS and stocks.</td></tr>\n      <tr><th>🪙&nbsp;Salary</th><td>Salary credits.</td></tr>\n      <tr><th>💱&nbsp;Transfers</th><td>Self transfers between your own accounts and card bill payments. Never counted as spend. Money sent to other people stays in spend, under People or its category.</td></tr>\n      <tr><th>💰&nbsp;Credits · 💸 Debits</th><td>All money in and all money out.</td></tr>\n      <tr><th>🏛️&nbsp;Government · 👤 Personal</th><td>Official notices and personal messages.</td></tr>\n      <tr><th>📣&nbsp;Promotions · 🔐 OTP &amp; Security</th><td>Offers, OTPs and security alerts. Never counted as spend.</td></tr>\n      <tr><th>🚨&nbsp;Spam &amp; Fraud</th><td>Suspicious wording, flagged for review.</td></tr>\n      <tr><th>🗃️&nbsp;Others</th><td>Anything not yet sorted.</td></tr>\n    </table>\n    <p>➕ Add your own categories in <strong>Learning Centre</strong>. Any category can be excluded from the budget. Category fields open a picker with icons and search.</p>\n  </fieldset>\n\n  <fieldset id="detection">\n    <legend>🤖 Automatic detection</legend>\n    <table class="ts">\n      <tr><th>💳&nbsp;Payments &amp; credits</th><td>Amount, payee and date from bank, card, UPI and wallet alerts.</td></tr>\n      <tr><th>🔔&nbsp;Notifications</th><td>With Notification access on (Settings), transaction notifications from any app are read too. When the bank SMS for the same transaction arrives, the SMS is kept and the notification copy is dropped. A bell marks a transaction known only from a notification.</td></tr>\n      <tr><th>🏷️&nbsp;Categories</th><td>Known merchants and SMS wording (bills, recharges, fuel, tolls, rent, tax) are sorted into categories automatically.</td></tr>\n      <tr><th>👥&nbsp;People</th><td>Transfers to a plain person name go to People. Names with shop words such as Stores or Bhandar stay merchants.</td></tr>\n      <tr><th>🏦&nbsp;Bank accounts</th><td>Added to My accounts after repeated transactions with references. Marked Detected.</td></tr>\n      <tr><th>💳&nbsp;Cards</th><td>Credit and debit cards from repeated spend alerts on different days. Marked Detected.</td></tr>\n      <tr><th>👤&nbsp;Your name</th><td>Suggested from greetings in Aadhaar, CKYC and similar SMS. Saved only when you tap <strong>Use this name</strong>.</td></tr>\n      <tr><th>🔁&nbsp;Self transfers</th><td>Between your saved accounts, matched by account, amount and reference, or by your bank\'s transfer SMS. Not counted as spend or income.</td></tr>\n      <tr><th>🧾&nbsp;Card bill payments</th><td>Kept under Transfers so card spends are not counted twice.</td></tr>\n      <tr><th>♊&nbsp;Duplicates</th><td>Repeated alerts for one transaction are counted once.</td></tr>\n      <tr><th>⏰&nbsp;Bills due</th><td>Bills with a due date, plan, PUC and insurance expiries, and expected recurring payments such as standing instructions appear in Upcoming dues on Home. Expired renewals stay until you tap Done.</td></tr>\n      <tr><th>🔐&nbsp;OTP &amp; spam</th><td>OTPs never count as spend. Suspicious SMS go to Spam &amp; Fraud.</td></tr>\n      <tr><th>🌐&nbsp;Banks &amp; merchants</th><td>Names and logos update from the online catalogue at most once a day.</td></tr>\n    </table>\n  </fieldset>\n\n  <fieldset id="budgets">\n    <legend>🎯 Budget</legend>\n    <ul>\n      <li>📆 Covers the current calendar month. EMI and Transfers are excluded by default.</li>\n      <li>🏠 <strong>Home</strong> shows the budget gauge and the amount left or over.</li>\n      <li>📈 <strong>Expense trend</strong> marks first spend, the day the budget was reached and today. Tap a dot for its date and amount.</li>\n      <li>🗑️ <strong>Remove</strong> in Settings clears only the budget.</li>\n    </ul>\n  </fieldset>\n\n  <fieldset id="sources">\n    <legend>💳 Spend by source</legend>\n    <table class="ts">\n      <tr><th>📊&nbsp;Gross Spend</th><td>Every debit from each card or account, including EMI, transfers and card bills. Self transfers excluded.</td></tr>\n      <tr><th>✅&nbsp;Net Spend</th><td>Spend as counted on Home, after category exclusions.</td></tr>\n      <tr><th>❔&nbsp;Account not stated</th><td>The SMS has no account number, so it is shown by bank.</td></tr>\n    </table>\n  </fieldset>\n\n  <fieldset id="privacy">\n    <legend>🔒 Privacy &amp; data</legend>\n    <ul>\n      <li>📱 All analysis runs on your phone. SMS, accounts and rules never leave it.</li>\n      <li>🌐 Only the public bank and merchant catalogue is downloaded. No ads or analytics.</li>\n      <li>🗄️ Imported SMS stay in the app\'s local archive, even if deleted from the inbox. Uninstalling or clearing app data removes it.</li>\n      <li>✋ The app never sends, blocks or deletes SMS.</li>\n      <li>🔔 With Notification access on, every notification is checked on the phone, but only those with an amount and words such as debited, paid or received are kept. All others are discarded at once. Kept ones are stored in the same local archive as SMS and never leave the phone. The app never replies to, dismisses or changes notifications. Notification access is optional: turn it off any time in <strong>Settings</strong>.</li>\n    </ul>\n  </fieldset>\n\n  <fieldset id="help">\n    <legend>🛠️ Troubleshooting</legend>\n    <table class="ts">\n      <tr><th>🚫&nbsp;SMS access declined</th><td>Tap <strong>Open settings</strong> on the welcome screen and allow SMS.</td></tr>\n      <tr><th>🫙&nbsp;Home is empty</th><td>Check SMS access or choose a longer duration.</td></tr>\n      <tr><th>🏷️&nbsp;Wrong category or payee</th><td>Correct it in Learning Centre. Similar SMS follow your rule.</td></tr>\n      <tr><th>🫥&nbsp;SMS without a name</th><td>When the bank leaves the recipient blank, a correction changes only that SMS, never other SMS.</td></tr>\n      <tr><th>📊&nbsp;Category missing in Balance Sheet</th><td>Tap <strong>Show all rows</strong>. The card shows three rows until then.</td></tr>\n      <tr><th>🏦&nbsp;Account or card missing</th><td>Add it on the Accounts tab of Learning Centre.</td></tr>\n      <tr><th>⏰&nbsp;Bill not listed</th><td>The SMS needs a due date the app can read.</td></tr>\n      <tr><th>🔔&nbsp;Bell on a payment</th><td>It is known only from a notification so far. When the bank SMS arrives, the SMS replaces it and the bell goes away. If it is not a real transaction, mark it <strong>Non-transaction SMS</strong>; that applies to this transaction only.</td></tr>\n      <tr><th>👯&nbsp;Same payment twice</th><td>Copies merge when amount, direction and time (within 5 minutes) match and the account or reference does not differ. Correct a leftover copy in Learning Centre.</td></tr>\n      <tr><th>📭&nbsp;Notifications not read</th><td>Check <strong>Notification access</strong> in Settings. Only notifications that arrive while access is on are read; earlier ones are not.</td></tr>\n    </table>\n  </fieldset>\n\n  <fieldset id="credits">\n    <legend>🙏 Credits</legend>\n    <ul>\n      <li>Designed and built by Aniruddha DuttaChowdhury.</li>\n      <li>TaskVilla styling and the author stamp are reused at the author\'s direction.</li>\n      <li>Roboto Mono by Google, under the SIL Open Font License.</li>\n    </ul>\n  </fieldset>\n\n  <footer><a class="powered-by" href="https://www.quadrafort.com"><span class="bolt" aria-hidden="true">⚡</span>Powered by <img class="q-letter" src="assets/quadrafort-q.png" alt=""><strong>quadrafort</strong></a></footer>\n</div>'.replace(
            '<footer>',
            legalBlock() + '<footer>',
        )
    );
}
document.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.dataset.action === 'dialogClose') closeTrainingDialog();
});
function currencyMatches(body) {
    return [...body.matchAll(/(?:INR|Rs\.?|₹)\s*[:.]?\s*([\d,]+(?:\.\d{1,2})?)/gi)]
        .map((m) => ({ value: Number(m[1].replace(/,/g, '')), start: m.index, end: m.index + m[0].length }))
        .filter((m) => Number.isFinite(m.value));
}
function currencyAmount(body) {
    return currencyMatches(body)[0]?.value || 0;
}
function transactionAmount(body) {
    const matches = currencyMatches(body);
    if (matches.length < 2) return matches[0]?.value || bareBankTransactionAmount(body);
    const scored = matches.map((m) => {
        const before = body.slice(Math.max(0, m.start - 40), m.start).toLowerCase(),
            after = body.slice(m.end, m.end + 40).toLowerCase();
        let score = 0;
        if (/(?:balance|bal|limit|outstanding)\s*[:.=-]?\s*$/.test(before)) score -= 10;
        if (
            /(?:debited|credited|paid|received|repayment|emi|instalments?|installments?)\s*(?:of|for|by|amount|is|:)?\s*$/.test(
                before,
            )
        )
            score += 5;
        if (/^\s*(?:has been |is |was )?(?:debited|credited|paid|received|repaid|deducted|collected)/.test(after))
            score += 5;
        return { ...m, score };
    });
    scored.sort((a, b) => b.score - a.score || a.start - b.start);
    return scored[0].value;
}
// Built-in spend category from the SMS wording when no merchant rule or correction applies.
// Order matters: specific signals (school fees, groceries) come before broad ones (bill, shop).
// Brand names match anywhere because UPI IDs glue them to other text (upiswiggy, zomatoonlineord); short words need whole-word matches.
const spendKeywordRules = [
    [22, /\b(?:converted\s+(?:in)?to\s+(?:an?\s+)?emi|card\s+emi|emi\s+(?:on|for)\s+(?:your\s+)?(?:credit\s+)?card)\b/],
    [
        21,
        /\b(?:income\s+tax|advance\s+tax|self[- ]assessment\s+tax|property\s+tax|professional\s+tax|gst\s+(?:payment|challan)|tax\s+payment|tds\s+payment|challan|cbdt)\b/,
    ],
    [
        20,
        /\b(?:(?:annual|joining|late(?:\s+payment)?|processing|sms(?:\s+alert)?|service|amc|cheque\s+(?:return|bounce)|ecs\s+return|penal|non[- ]maintenance|min(?:imum)?\s+balance)\s+(?:fees?|charges?)|penalty|gst\s+on\s+(?:charges|fees?))\b/,
    ],
    [19, /\batm\b[^.]{0,60}\b(?:withdraw\w*|wdl|cash)\b|\b(?:withdraw\w*|wdl)\b[^.]{0,60}\batm\b|\bcash\s+withdraw\w*/],
    [12, /(?:nobroker|magicbricks)|\b(?:rent|house\s+rent|room\s+rent|pg\s+rent)\b/],
    [
        9,
        /(?:byju|unacademy|vedantu|udemy|coursera|upgrad|aakash|fiitjee|physicswallah|vidyalaya)|\b(?:school|college|universit\w*|tuition|coaching|academy|admission|exam\s+fees?|course\s+fees?|semester)\b/,
    ],
    [
        6,
        /(?:grocery|groceries|blinkit|bigbasket|bbnow|zepto|instamart|jiomart|dmart|foodmart|reliancefresh|smartbazaar|starbazaar)|\b(?:d-mart|more\s+retail|spencers?|reliance\s+fresh|smart\s+bazaa?r|star\s+bazaa?r|nature'?s\s+basket|kirana|dairy)\b/,
    ],
    [
        0,
        /(?:swiggy|zomato|dominos|mcdonald|starbucks|haldiram|eatsure|dineout|food)|\b(?:restaurant|cafe|domino'?s|pizza|kfc|burger|bakery|biryani)\b/,
    ],
    [
        15,
        /(?:netflix|hotstar|primevideo|spotify|sonyliv|zee5|jiocinema|openai|chatgpt|icloud|apple\.com|googleplay|audible|linkedin|canva|adobe|office365)|\b(?:subscription|membership|prime\s+video|youtube\s+premium|google\s+(?:one|play))\b/,
    ],
    [
        16,
        /(?:policybazaar|licindia|starhealth|hdfcergo|icicilombard|bajajallianz|tataaig|hdfclife|maxlife|sbilife)|\b(?:insurance|lic|(?:insurance|policy|renewal)\s+premium|premium\s+(?:due|paid|received)|policy\s+(?:no|number))\b/,
    ],
    [8, /(?:youtube|bookmyshow|cinepolis|playstation)|\b(?:pvr|inox|cinema|movies?|steam|xbox|concert|gaming)\b/],
    [7, /\b(?:advocate|lawyer|legal|court\s+fees?|notary|stamp\s+duty)\b/],
    [
        11,
        /(?:indianoil|iocl|hpcl|bpcl|jiobp|nayara)|\b(?:petrol|diesel|fuels?|indian\s+oil|jio-bp|filling\s+station|petroleum|cng|shell)\b/,
    ],
    [
        4,
        /(?:fastag|rapido|blusmart)|\b(?:uber|ola|cab|taxi|metro|toll|netc|parking|auto\s*rickshaw)\b|\bfor\s+[a-z]{2}\d{1,2}[a-z]{1,3}\d{3,4}\b/,
    ],
    [
        4,
        /(?:irctc|redbus|makemytrip|goibibo|cleartrip|airbnb|indigo|vistara|spicejet|ixigo)|\b(?:travel|booking|flights?|air\s*india|akasa|railways?|hotel|oyo|yatra|airport|resort)\b/,
    ],
    [
        13,
        /(?:electricity|bescom|cesc|wbsedcl|wbsdcl|tsspdcl|apspdcl|tsnpdcl|kseb|msedcl|tatapower|torrentpower|tneb|bses)|\b(?:electric\w*|power\s+bill|tata\s+power|adani\s+electricity|torrent\s+power|water|jal\s+board)\b/,
    ],
    [
        14,
        /(?:broadband|airtel|vodafone|bsnl|mtnl|actfibernet|hathway|excitel|jiofiber)|\b(?:jio|recharge|prepaid|postpaid|mobile\s+bill|fib(?:er|re)|internet|wi-?fi|data\s+pack)\b/,
    ],
    [
        2,
        /(?:indane|bharatgas|hpgas|tataplay)|\b(?:bill|utility|gas|hp\s+gas|bharat\s+gas|lpg|dth|tata\s+play|maintenance|society|dish\s*tv)\b/,
    ],
    [17, /(?:urbanclap|urbancompany|lakme|jawedhabib)|\b(?:salon|saloon|spa|parlou?r|barber|grooming|unisex)\b/],
    [18, /(?:fernsnpetals|archies|giftcard|winni)|\b(?:gifts?|gift\s+card|florist|fnp)\b/],
    [
        1,
        /(?:amazon|amzn|flipkart|meesho|myntra|ajio|nykaa|tatacliq|croma|decathlon|ikea|pantaloons|zudio|westside)|\b(?:shop\w*|tata\s+cliq|reliance\s+digital|purchase|mall|store|lifestyle|bata|\w*mart)\b/,
    ],
];
function spendKeywordGroup(text) {
    return spendKeywordRules.find(([, pattern]) => pattern.test(text))?.[0] ?? 5;
}
// Debit wording used by other Indian banks, cards and wallets, taken from real SMS templates
// (public parser fixtures). Checked on the lower-cased body in addition to the usual debit words.
const OTHER_BANK_DEBIT_PATTERNS = [
    // Bank of Baroda, Canara, AU: "Rs.230.00 Dr. from A/C", "Acct XXXX0000 Dr. INR 7.00", "Dr INR 1,234.00 - AU A/c"
    /(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+dr\.?\s+from\b/,
    /\bdr\.?\s+(?:inr|rs\.?|₹)\s*[\d,]/,
    // South Indian Bank: "DEBIT:Rs.983.75", "UPI debit:INR Rs.250.50"
    /\b(?:upi\s+)?debit\s*:\s*(?:inr\s*)?(?:rs\.?|inr|₹)/,
    // Axis (older): "Debit INR 500.00 A/c no."
    /^\s*debit\s+(?:inr|rs\.?|₹)\s*[\d,]/,
    // HDFC card on UPI: "Txn Rs.100.00 On HDFC Bank Card"
    /\btxn\s+(?:rs\.?|inr|₹)\s*[\d,]/,
    // SBI debit card, HDFC Pixel: "transaction number 0000 for Rs.100.00 ... done at", "A transaction of Rs. 2,222 was made using"
    /\btransaction\b[\s\S]{0,60}?(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?[\s\S]{0,80}?\b(?:done at|was made using|made using)\b/,
    // Scapia/Federal: "Your txn of ₹2,351.00 at Amazon on your ... card"
    /\byour txn of\s+(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+at\b/,
    // HDFC NetBanking: "Payment Successful! Rs. 12345.67 from A/c"
    /\bpayment successful!?\s*(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+from\b/,
    // Debit-card e-mandate: "payment of INR 199.00 for Netflix via e-mandate ... is processed successfully"
    /\bpayment of\s+(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+for\b[\s\S]{0,120}?\bprocessed successfully\b/,
    // ICICI mandate: "the mandate of INR 1,234.56 raised by X ... is successfully redeemed"
    /\bmandate of\s+(?:rs\.?|inr|₹)\s*[\d,][\s\S]{0,120}?\bsuccessfully redeemed\b/,
    // Federal outgoing NEFT: "X has received Rs 1000.00 from your A/c 3363"
    /\bhas received\s+(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+from your\s+a\/?c\b/,
    // Paytm Payments Bank: "Rs.550 sent to abcd@okicici from PPBL a/c"
    /(?:rs\.?|inr|₹)\s*[\d,]+(?:\.\d+)?\s+sent to\b/,
    // HSBC cards: "Thank you for using HSBC Debit Card XX for INR 305.00", "Credit Card xx0000 used at X for INR 100.00"
    /\bfor using\b[\s\S]{0,40}?\b(?:debit|credit) card\b[\s\S]{0,40}?\bfor\s+(?:inr|rs\.?|₹)/,
    /\bcard\b[\s\S]{0,30}?\bused at\b[\s\S]{0,80}?\bfor\s+(?:inr|rs\.?|₹)/,
];
function otherBankDebit(lowerBody) {
    return OTHER_BANK_DEBIT_PATTERNS.some((pattern) => pattern.test(lowerBody));
}
function analyzeRecord(m) {
    const standard = standardSmsContext(m),
        b = m.body.toLowerCase(),
        otp = isOtpMessage(m.body) || /\b(?:password|pin)\b.{0,35}\b(?:changed|reset|incorrect|wrong)\b/.test(b);
    const loan = /\b(?:emi|loan|repayments?|instalments?|installments?)\b/.test(b);
    const rejected =
        /\b(?:failed|declined|unsuccessful|bounced|not\s+(?:paid|debited|deducted|received|processed)|could not)\b/.test(
            b,
        );
    const future = /\b(?:will be|to be|scheduled|due|payable|please pay|please repay)\b/.test(b);
    const repayment =
        loan &&
        (/\b(?:repayment|emi|instalment|installment)\b.{0,70}\b(?:received|successful|completed|processed|collected|deducted|paid|repaid)\b/.test(
            b,
        ) ||
            /\b(?:received|collected|deducted|repaid)\b.{0,70}\b(?:repayment|emi|instalment|installment)\b/.test(b) ||
            /standing instruction.{0,50}successfully executed/.test(b));
    const recharge = /\brecharge\b.{0,100}\b(?:successful|completed)\b/.test(b);
    const sentFromAccount =
        currencyMatches(m.body).length > 0 &&
        /\b(?:sent|transferred)\s+from\s+[^\r\n]{0,60}\b(?:a\/?c|account)\b/.test(b);
    const explicitDebit =
        /\b(?:debited|spent|withdrawn|paid|repaid|deducted|payment (?:of|for|to).*?(?:successful|completed))\b/.test(
            b,
        ) ||
        /\b(?:sent|transferred)\s+(?:rs\.?|inr|₹)/.test(b) ||
        completedTransfer(m.body) ||
        sentFromAccount ||
        standard.debit ||
        recharge ||
        otherBankDebit(b);
    const investment = standard.investment;
    const bankDeposit = /\bdeposited\s+(?:in|into|to)\b.{0,40}\bbank\b/.test(b) && !investment;
    const credit =
        (/\b(?:credited|refunded)\b|\breceived\s+(?:an?\s+)?(?:amount\s+of\s+)?(?:rs\.?|inr|₹)|(?:rs\.?|inr|₹)\s*[\d,.]+\s+(?:has been\s+)?received|\brefund\b[\s\S]*\bprocessed\b/i.test(
            m.body,
        ) ||
            bankDeposit ||
            standard.credit) &&
        !repayment &&
        !standard.investmentReceipt &&
        !standard.investmentValuation &&
        !standard.receipt &&
        !beneficiaryConfirmation(m.body);
    const settled =
        !rejected &&
        !standard.pending &&
        (!future || /\b(?:has been|was|successfully)\s+(?:debited|paid|repaid|deducted)\b/.test(b));
    m.loan = loan;
    m.isInvestment = investment;
    m.isOtp = isOtpMessage(m.body);
    m.credit = !otp && settled && credit && (!explicitDebit || bankDeposit) ? transactionAmount(m.body) : 0;
    m.amount = !otp && settled && !m.credit && (explicitDebit || repayment) ? transactionAmount(m.body) : 0;
    m.spendGroup = loan ? 3 : spendKeywordGroup(b);
    const promotional =
        /-P$/i.test(m.sender) ||
        m.category === 'Promotional' ||
        /bonus points|reward.{0,30}wallet|shop now|redeem.{0,40}(?:stores|shopping)/.test(b);
    const government =
        /tax|aadhaar|passport|government|pan card|\btds\b|\bmorth\b|\bgovt\b|\bepfo\b/.test(b) ||
        /-G$/i.test(m.sender) ||
        /[-\s](?:vaahan|tcspsk|itdcpc|wbifms|epfoho|arwgov|wbgovt)[-\s]/i.test(m.sender);
    m.group = m.spam
        ? 11
        : otp
          ? 2
          : m.credit > 0
            ? 1
            : loan || /insurance/.test(b)
              ? 7
              : investment
                ? 13
                : m.amount > 0
                  ? 0
                  : promotional
                    ? 6
                    : government
                      ? 8
                      : /bill|electric|broadband|utility|recharge|prepaid|postpaid|pack valid|callcost/.test(b)
                        ? 3
                        : /order|package|delivery|delivered|shipped|india\s*post|inpost/.test(b)
                          ? 4
                          : /travel|booking|flight|rail|ticket/.test(b)
                            ? 5
                            : /health|hospital|pharmacy|lab report|medical/.test(b)
                              ? 9
                              : m.category === 'Personal'
                                ? 10
                                : 12;
    m.isEcommerce =
        !otp &&
        /\b(?:amazon|amzn(?:in|pay)?|blinkit|blinkt|flipkart|flpkrt|meesho|myntra|ajio|nykaa|bigbasket|bbnow|zepto|jiomart|instamart|snapdeal|firstcry|tatacliq|tata\s*cliq|dmart)\b/i.test(
            m.body + ' ' + m.sender,
        );
    m.incomeType =
        m.credit > 0 &&
        /\b(?:salary|payroll|sal\s+credit)\b/i.test(m.body.replace(/\bsalary\s+(?:bank\s+)?account\b/gi, 'account')) &&
        !/\b(?:refund|reversal|loan|not\s+(?:a\s+)?salary)\b/i.test(m.body)
            ? 'salary'
            : null;
    if (m.incomeType === 'salary') m.group = 16;
    if (standard.group !== null && !m.amount && !m.credit && !otp) m.group = standard.group;
    m.standardLabel = !m.amount && !m.credit ? standard.label : '';
    m.investmentAmount = standard.investmentReceipt ? transactionAmount(m.body) : 0;
    m.investmentKind = standard.investmentReceipt ? 'confirmation' : standard.investmentValuation ? 'valuation' : null;
    m.receiptAmount = standard.receipt ? transactionAmount(m.body) : 0;
    m.subscription = /subscription|membership|renews?|recurring/.test(b) && !otp;
    m.scheduledDebit = scheduledDebitNotice(m.body);
    m.due = explicitDueDate(m.body, m.date);
    m.dueKind = m.due == null ? null : renewalExpiry(m.body, m.date) != null ? 'renewal' : 'bill';
    if (isBillDueNotice(m) && !otp) m.group = 3;
    return describePayment(m);
}
function scheduledDebitNotice(body) {
    return (
        /\b(?:autopay|auto[- ]?debit|mandate)\b/i.test(body) &&
        /\bscheduled\s+(?:on|for)\b|\bwill\s+be\s+(?:auto[- ]?)?debited\b/i.test(body) &&
        !/\b(?:cancelled|canceled|revoked|failed|unsuccessful|declined)\b/i.test(body)
    );
}
// Renewals: plan, pack, policy or certificate expiry dates, including today/tonight/tomorrow.
const renewalContext =
    /\b(?:plan|pack|validity|recharge|subscription|policy|insurance|certificate|pucc?|pollution|licen[cs]e|membership|fastag|registration)\b/i;
function renewalExpiry(body, received) {
    if (
        !/\b(?:expir(?:e|es|ed|ing|y)|ending|ends)\b/i.test(body) ||
        !renewalContext.test(body) ||
        /\b(?:points?|offers?|cashback|coupons?|vouchers?|rewards?|discounts?|bonus|sale)\b/i.test(body)
    )
        return null;
    const day = new Date(received);
    day.setHours(0, 0, 0, 0);
    const relative = body.match(/\b(?:expir(?:es|ed|ing|e)|ending|ends)\s+(today|tonight|tomorrow)\b/i);
    if (relative) return day.getTime() + (relative[1].toLowerCase() === 'tomorrow' ? 86400000 : 0);
    const year2 = (y, month) => {
        if (!y) {
            let year = day.getFullYear();
            if (month < day.getMonth() - 6) year++;
            return year;
        }
        y = Number(y);
        return y < 100 ? 2000 + y : y;
    };
    const named = body.match(
        /\b(?:expir(?:e|es|ed|ing|y)|ending|ends)(?:\s+date)?(?:\s+(?:on|by|is))?\s*[:\-]?\s*(\d{1,2})[\s\-/]+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:[\s\-/,]+(\d{4}|\d{2})\b)?/i,
    );
    if (named) {
        const month = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(
                named[2].slice(0, 3).toLowerCase(),
            ),
            year = year2(named[3], month),
            d = new Date(year, month, Number(named[1]));
        return d.getMonth() === month ? d.getTime() : null;
    }
    const numeric = body.match(
        /\b(?:expir(?:e|es|ed|ing|y)|ending|ends)(?:\s+date)?(?:\s+(?:on|by|is))?\s*[:\-]?\s*(\d{1,2})[\/-](\d{1,2})(?:[\/-](\d{4}|\d{2}))?\b/i,
    );
    if (numeric) {
        const month = Number(numeric[2]) - 1,
            year = year2(numeric[3], month),
            d = new Date(year, month, Number(numeric[1]));
        return d.getMonth() === month ? d.getTime() : null;
    }
    return null;
}
function renewalLabel(m) {
    const vehicle =
            (m.body.match(/\b[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{3,4}\b/) || [''])[0].replace(/\s/g, '') ||
            (/plan|pack|recharge|validity/i.test(m.body) ? (m.body.match(/\b[6-9]\d{9}\b/) || [''])[0] : ''),
        kind = /\bpucc?\b|pollution/i.test(m.body)
            ? 'PUC'
            : /insurance|policy/i.test(m.body)
              ? 'Insurance'
              : /registration/i.test(m.body)
                ? 'Registration'
                : /licen[cs]e/i.test(m.body)
                  ? 'Licence'
                  : /plan|pack|recharge|validity/i.test(m.body)
                    ? 'Recharge'
                    : 'Renewal';
    return kind + (vehicle ? ' · ' + vehicle : '');
}
function explicitDueDate(body, received) {
    const renewal = renewalExpiry(body, received);
    if (renewal != null) return renewal;
    if (scheduledDebitNotice(body))
        body = body
            .replace(/\bscheduled\s+(?:on|for)\b/i, 'due on')
            .replace(/\bwill\s+be\s+(?:auto[- ]?)?debited\b.{0,80}?\b(?:on|by)\b/i, 'due on');
    if (!/\b(due|renew(?:s|al)?)\b/i.test(body)) return null;
    const hit = body.match(
        /\b(?:due(?:\s+date)?(?:\s+(?:on|by|is))?|renews?(?:\s+on)?)\s*[:\-]?\s*(\d{1,2})[\s\-/]+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:[\s\-/]+(\d{4}))?/i,
    );
    if (!hit) {
        const numeric = body.match(
            /\b(?:due(?:\s+date)?(?:\s+(?:on|by|is))?|renews?(?:\s+on)?)\s*[:\-]?\s*(\d{1,2})[\/-](\d{1,2})(?:[\/-](\d{2}|\d{4}))?\b/i,
        );
        if (!numeric) return null;
        const day = Number(numeric[1]),
            month = Number(numeric[2]) - 1,
            r = new Date(received);
        let year = numeric[3] ? Number(numeric[3]) : r.getFullYear();
        if (year < 100) year += 2000;
        if (!numeric[3] && month < r.getMonth() - 6) year++;
        const d = new Date(year, month, day);
        return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day ? d.getTime() : null;
    }
    const month = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(
        hit[2].slice(0, 3).toLowerCase(),
    );
    let year = hit[3] ? Number(hit[3]) : new Date(received).getFullYear();
    if (!hit[3] && month < new Date(received).getMonth() - 6) year++;
    const d = new Date(year, month, Number(hit[1]));
    return d.getMonth() === month && d.getDate() === Number(hit[1]) ? d.getTime() : null;
}
function categorySpendExcluded(name, config = training) {
    if (name === 'Transfers') return true;
    const custom = config.categories.find((c) => c.id === name || c.name === name);
    if (custom) return !!custom.excludeFromSpend;
    const saved = config.defaultAppearance?.[name]?.excludeFromSpend;
    return saved === undefined ? ['EMI', 'Transfers'].includes(name) : !!saved;
}
// The owned account a payment left from: same last four digits, preferring the matching bank.
function ownedSpendAccount(m, config = training) {
    const last4 = m.sourceAccount;
    if (!last4) return null;
    const owned = (config.accounts || []).filter((a) => a.last4 === last4);
    if (!owned.length) return null;
    const token = (value) =>
            String(value || '')
                .toLowerCase()
                .replace(/bank|ltd|limited|[^a-z0-9]/g, ''),
        bank = (m.source || merchantIdentity(m.sender)).label;
    return owned.find((a) => token(lookupBank(a.bank)?.name || a.bank) === token(bank)) || owned[0];
}
function accountSpendExcluded(m, config = training) {
    return (config.accounts || []).some((a) => a.excludeFromSpend) && !!ownedSpendAccount(m, config)?.excludeFromSpend;
}
function spendAmount(m, config = training) {
    if (m.duplicate || m.ignored || isSelfTransfer(m)) return 0;
    if (accountSpendExcluded(m, config)) return 0;
    if (m.customCategoryId) return categorySpendExcluded(m.customCategoryId, config) ? 0 : m.amount || 0;
    const names = new Set([trainingCore.names[m.spendGroup], trainingCore.groups[m.group]]);
    if (m.isEmiRepayment) names.add('EMI');
    if (isSelfTransfer(m) || m.transferKind === 'card-settlement') names.add('Transfers');
    if ([...names].some((name) => name && categorySpendExcluded(name, config))) return 0;
    return m.amount || (isSelfTransfer(m) || m.transferKind === 'card-settlement' ? m.debit || 0 : 0);
}
const totalSpend = (data, config = training) => data.reduce((sum, m) => sum + spendAmount(m, config), 0);
const isSelfTransfer = (m) => ['own', 'own-credit'].includes(m.transferKind);
const totalCredit = (data) => data.reduce((s, m) => s + (isSelfTransfer(m) ? 0 : m.credit), 0);
function compactMoney(n) {
    return n >= 100000
        ? '₹' + displayNumber(n / 100000) + 'L'
        : n >= 1000
          ? '₹' + displayNumber(n / 1000) + 'k'
          : money(n);
}
function periodLabel() {
    return (durations.find(([n]) => n === prefs.range) || durations[2])[1];
}
function shiftCalendarMonths(anchor, months) {
    const d = new Date(anchor),
        day = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(day, last));
    return d;
}
function analysisWindow(now = new Date()) {
    const end = now.getTime();
    if (prefs.range === 0) return { start: 0, end, previousStart: null };
    if (prefs.range < 0) {
        const year = now.getFullYear(),
            month = now.getMonth();
        let start, previousStart;
        if (prefs.range === -12) {
            start = new Date(year, 0, 1);
            previousStart = new Date(year - 1, 0, 1);
        } else if (prefs.range === -13) {
            const fiscalYear = month < 3 ? year - 1 : year;
            start = new Date(fiscalYear, 3, 1);
            previousStart = new Date(fiscalYear - 1, 3, 1);
        } else {
            const months = -prefs.range;
            start = new Date(year, month - months + 1, 1);
            previousStart = new Date(year, month - months * 2 + 1, 1);
        }
        return { start: start.getTime(), end, previousStart: previousStart.getTime() };
    }
    const start = new Date(now),
        previous = new Date(now);
    start.setDate(start.getDate() - prefs.range);
    previous.setDate(previous.getDate() - prefs.range * 2);
    return { start: start.getTime(), end, previousStart: previous.getTime() };
}
function previousData(window = analysisWindow()) {
    return window.previousStart === null
        ? []
        : messages.filter((m) => m.date >= window.previousStart && m.date < window.start);
}
function comparisonFigures(current, window = analysisWindow()) {
    const records = previousData(window),
        previous = Math.round(totalSpend(records) * 100) / 100;
    const earliest = rawMessages.length ? Math.min(...rawMessages.map((m) => m.date)) : null;
    const complete = earliest !== null && earliest <= window.previousStart;
    return {
        current: Math.round(current * 100) / 100,
        previous,
        records: records.length,
        complete,
        percent: previous > 0 ? ((current - previous) / previous) * 100 : null,
    };
}
function previousPeriodDate(value) {
    const d = new Date(value);
    return (
        String(d.getDate()).padStart(2, '0') +
        ' ' +
        ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] +
        ' ' +
        d.getFullYear()
    );
}
// One capsule for a date range (calendar, from -> to), same shape as the Balance Sheet range.
function periodRangePill(from, to) {
    return (
        '<span class="period-range-pill">' +
        ic('calendar') +
        '<b>' +
        esc(from) +
        '</b>' +
        '<svg class="period-range-arrow" viewBox="0 0 24 8" aria-label="to"><path d="M1 4h21M18 1l4 3-4 3"/></svg>' +
        '<b>' +
        esc(to) +
        '</b></span>'
    );
}
function spendingComparison(current, window = analysisWindow()) {
    if (window.previousStart === null) return '<span class="trend-note neutral">All time · no previous period</span>';
    const f = comparisonFigures(current, window),
        range = periodRangePill(previousPeriodDate(window.previousStart), previousPeriodDate(window.start - 1));
    let text,
        tone = 'neutral',
        value = '',
        glyph = '';
    if (!f.records) text = 'No SMS loaded for the previous period';
    else if (rawMessages.length && !f.complete) text = 'Previous period incompletely covered by loaded SMS';
    else if (f.previous === 0)
        text = f.current === 0 ? 'No spending in either period' : 'Previous spending was ₹0 · percentage unavailable';
    else if (f.current === f.previous) text = 'Same as the previous period';
    else {
        tone = f.current > f.previous ? 'higher' : 'lower';
        value = displayNumber(Math.abs(f.percent)) + '%';
        text = tone + ' than the previous period';
        glyph = trendGlyph(tone === 'higher');
    }
    return (
        '<div class="period-comparison"><span class="trend-note ' +
        tone +
        '">' +
        glyph +
        (value ? '<b>' + value + '</b> ' : '') +
        '<span>' +
        esc(text) +
        '</span></span><aside class="transfer-disclaimer previous-disclaimer"><img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt=""><small class="previous-total"><span class="previous-value">Previous period: ' +
        flowMoney(f.previous, 'debit') +
        '</span><span class="previous-dates">' +
        range +
        '</span></small></aside></div>'
    );
}
function spendBreakdown(data) {
    const values = spendNames.map(() => 0);
    data.forEach((m) => (values[m.spendGroup] += spendAmount(m)));
    return values;
}
function categoryShareBars(entries, extraClass, showIcons = false) {
    entries = [...entries].sort(
        (a, b) => b.value - a.value || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }),
    );
    const total = entries.reduce((sum, e) => sum + e.value, 0),
        max = Math.max(1, ...entries.map((e) => e.value));
    return `<div class="category-share-bars ${extraClass}">${entries.map((e) => `<div class="category-share-row"><span class="category-share-heading"><span class="chart-series-name">${showIcons ? categoryAppearanceIcon(e.appearance) : ''}${esc(e.name)}</span><b>${total ? displayNumber((e.value / total) * 100) : 0}%</b></span><span class="category-share-track" aria-hidden="true"><span class="category-share-fill" style="width:${(e.value / max) * 100}%;background:${e.color}"></span></span></div>`).join('')}${!entries.length ? emptyListImage() : ''}</div>`;
}
function spendRing(data) {
    const values = spendBreakdown(data);
    return categoryShareBars(
        spendNames
            .map((name, i) => ({
                name,
                i,
                value: values[i],
                color: spendColors[i],
                appearance:
                    training.categories.find((c) => c.name === name) ||
                    defaultCategoryEntries().find((c) => c.name === name),
            }))
            .filter((e) => e.value > 0 && !categorySpendExcluded(e.name)),
        'home-category-bars category-share-scroll',
        true,
    );
}

function isBillDueNotice(m) {
    return (
        m.due != null &&
        !m.ignored &&
        !m.spam &&
        !m.isOtp &&
        !m.duplicate &&
        !m.amount &&
        !m.credit &&
        (!m.subscription || m.scheduledDebit || m.dueKind === 'renewal')
    );
}
function billCycleKey(m) {
    const account = m.sourceAccount || accountToken(m.body.replace(/\bcard\s*(?:no\.?|number)?\s*/gi, 'account '));
    return account && m.due != null ? merchantIdentity(m.sender).key + '|' + account + '|' + m.due : null;
}
function billIsPaid(bill, all = messages, config = training) {
    const key = billCycleKey(bill);
    if (!key) return false;
    const confirmed = (config.billSettlements || []).find(
        (s) =>
            s.key === key &&
            s.confirmed &&
            all.some((m) => recordKey(m) === s.receiptKey && m.cardSettlementAmount > 0),
    );
    if (confirmed) return true;
    if (bill.scheduledDebit) {
        const ref = mandateToken(bill.body),
            total = billNoticeAmount(bill.body);
        if (
            ref &&
            total &&
            all.some(
                (m) =>
                    !m.duplicate &&
                    !m.isOtp &&
                    m.debit > 0 &&
                    Math.abs(m.debit - total) < 0.005 &&
                    mandateToken(m.body) === ref &&
                    m.source.key === merchantIdentity(bill.sender).key &&
                    (!bill.sourceAccount || !m.sourceAccount || bill.sourceAccount === m.sourceAccount) &&
                    m.date >= Math.max(bill.date, bill.due - 86400000) &&
                    m.date <= bill.due + 7 * 86400000 &&
                    m.date <= Date.now(),
            )
        )
            return true;
    }
    if (bill.sourceKind !== 'card' && !/\bcredit\s+card\b/i.test(bill.body)) return false;
    const total = billNoticeAmount(bill.body);
    if (!total) return false;
    const start = Math.min(
        bill.date,
        ...all.filter((m) => isBillDueNotice(m) && billCycleKey(m) === key).map((m) => m.date),
    );
    return all.some(
        (m) =>
            !m.duplicate &&
            m.cardSettlementAmount >= total - 0.005 &&
            m.source.key === merchantIdentity(bill.sender).key &&
            m.sourceAccount === bill.sourceAccount &&
            m.date >= start &&
            m.date <= Date.now(),
    );
}
// Loan EMI notices carry no amount; earlier standing-instruction SMS name the loan account and its instalment.
function loanAccountToken(body) {
    return ((body.match(/\b(?:loan\s+)?a\/?c(?:count)?\s*(?:no\.?)?\s*[x*]*(\d{4,})/i) || [])[1] || '').slice(-6);
}
function loanInstalment(m, all = messages) {
    if (!/\bemi\b/i.test(m.body)) return 0;
    const loan = loanAccountToken(m.body);
    if (!loan) return 0;
    const si = all
        .filter(
            (x) =>
                /standing\s+instruction/i.test(x.body) &&
                new RegExp('loan\\s+a\\/?c[^0-9]*[x*]*\\d*' + loan, 'i').test(x.body),
        )
        .sort((a, b) => b.date - a.date)[0];
    return si ? transactionAmount(si.body) || 0 : 0;
}
function loanEmiPaid(m, all = messages) {
    const amount = loanInstalment(m, all);
    if (!amount) return false;
    const source = merchantIdentity(m.sender).key;
    return all.some(
        (x) =>
            !x.duplicate &&
            x.debit > 0 &&
            Math.abs(x.debit - amount) < 0.005 &&
            (x.source?.key || merchantIdentity(x.sender).key) === source &&
            x.date >= m.date - 86400000 &&
            x.date <= m.due + 7 * 86400000,
    );
}
// One key per due: the bill cycle, the renewal (kind and date) or the expected payment.
function dueKey(m) {
    if (m.predictKey) return m.predictKey + '|' + m.due;
    if (m.dueKind === 'renewal') return 'renewal|' + renewalLabel(m).split(' · ')[0] + '|' + m.due;
    return billCycleKey(m) || merchantIdentity(m.sender).key + '|' + m.due;
}
function duePaid(m) {
    return (prefs.paidBills || []).includes(dueKey(m));
}
// Expected payments: the same debit (source, account, amount) on about the same day in consecutive months.
// Standing instructions, NACH, mandates, autopay and EMIs need 2 months; anything else needs 3.
// Payments already sorted into a spending category (Travel, Food, Shopping, custom...) are not predicted; only bills, EMIs and unsorted debits are.
const expectedDueCategories = ['Bills & Utilities', 'EMI', 'Others'];
const dueClosure =
    /\b(?:loan\s+(?:account\s+)?(?:has\s+been\s+|is\s+)?(?:closed|fore-?closed)|closure|fore-?clos\w*|no\s+objection|noc|last\s+emi|final\s+emi|paid\s+in\s+full|(?:mandate|auto-?pay|standing\s+instruction|nach|si)\b[^.]{0,60}\b(?:revoked|cancell?ed|stopped|deleted)|(?:revoke|cancel|stop)\b[^.]{0,40}\b(?:mandate|auto-?pay|standing\s+instruction))\b/i;
function expectedDues(all, notices) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = today.getTime(),
        groups = new Map(),
        day = 86400000;
    for (const m of all) {
        if (
            m.duplicate ||
            m.ignored ||
            m.isOtp ||
            !(m.debit > 0) ||
            m.customCategoryId ||
            !expectedDueCategories.includes(spendNames[m.spendGroup])
        )
            continue;
        const key =
                (m.source?.key || merchantIdentity(m.sender).key) +
                '|' +
                (m.sourceAccount || '') +
                '|' +
                m.debit.toFixed(2),
            g = groups.get(key) || { rows: [], recurring: false };
        g.rows.push(m);
        g.recurring = g.recurring || /\b(?:standing\s+instruction|nach|e-?mandate|auto-?pay|emi)\b/i.test(m.body);
        groups.set(key, g);
    }
    const out = [];
    for (const [key, g] of groups) {
        const months = [];
        for (const m of g.rows.sort((a, b) => a.date - b.date)) {
            const d = new Date(m.date),
                index = d.getFullYear() * 12 + d.getMonth();
            if (!months.length || months[months.length - 1].index !== index)
                months.push({ index, day: d.getDate(), m, count: 1 });
            else months[months.length - 1].count++;
        }
        if (!g.recurring && months.slice(-3).some((x) => x.count > 1)) continue;
        let run = 1;
        for (
            let i = months.length - 1;
            i > 0 && months[i].index - months[i - 1].index === 1 && Math.abs(months[i].day - months[i - 1].day) <= 3;
            i--
        )
            run++;
        if (run < (g.recurring ? 2 : 3) || (prefs.ignoredExpected || []).includes('expected|' + key)) continue;
        const last = months[months.length - 1].m,
            ld = new Date(last.date);
        let next = new Date(
            ld.getFullYear(),
            ld.getMonth() + 1,
            Math.min(ld.getDate(), new Date(ld.getFullYear(), ld.getMonth() + 2, 0).getDate()),
        ).getTime();
        const who = (String(last.payee?.label || '')
                .toLowerCase()
                .match(/[a-z]{4,}/) || [''])[0],
            loan = ((last.body.match(/loan\s+a\/?c[^0-9]*[x*]*(\d{4,})/i) || [])[1] || '').slice(-6);
        if (
            all.some(
                (x) =>
                    x.date > last.date &&
                    dueClosure.test(x.body) &&
                    ((who && x.body.toLowerCase().includes(who)) || (loan && x.body.includes(loan))),
            )
        )
            continue;
        const source = last.source?.key || merchantIdentity(last.sender).key,
            covering = (next) =>
                notices.find((n) => merchantIdentity(n.sender).key === source && Math.abs(n.due - next) <= 5 * day);
        if (covering(next) && duePaid(covering(next)))
            next = new Date(
                new Date(next).getFullYear(),
                new Date(next).getMonth() + 1,
                new Date(next).getDate(),
            ).getTime();
        if (next < start || next > start + 40 * day || covering(next)) continue;
        const loanNo =
                g.rows.map((m) => (m.body.match(/loan\s+a\/?c[^0-9]*[x*]*(\d{4,})/i) || [])[1]).find(Boolean) || '',
            bank = String(last.source?.label || merchantIdentity(last.sender).label || '').replace(/\s*bank$/i, ''),
            payee = String(
                g.rows
                    .map((m) => m.payee?.label)
                    .filter(Boolean)
                    .pop() || '',
            )
                .replace(/\b(?:ltd|limited|pvt|private)\b\.?/gi, '')
                .trim()
                .toLowerCase()
                .replace(/\b[a-z]/g, (c) => c.toUpperCase());
        const emi =
                !!loanNo ||
                /\b(?:finance|fin|capital|credit|loan|housing|hfc)\b/i.test(payee) ||
                g.rows.some((m) => /\b(?:emi|loan)\b/i.test(m.body)),
            kind = emi ? 'EMI' : g.recurring ? 'AutoPay' : 'Recurring';
        out.push({
            ...last,
            due: next,
            dueKind: 'expected',
            expectedAmount: last.debit,
            predictKey: 'expected|' + key,
            dueTitle: loanNo ? bank + ' Loan ••' + loanNo.slice(-4) : payee || bank,
            dueSub: kind + ' · ' + bank + (last.sourceAccount ? ' ••' + last.sourceAccount : ''),
        });
    }
    return out;
}
// Expired renewals (PUC, insurance, recharge) stay listed until marked Done, for up to 6 months; only the latest reminder per item counts.
// Renewed: a success SMS from 30 days before the expiry onwards - same operator for recharges, same vehicle (when named) for insurance.
const renewalSuccess =
    /\b(?:recharge|renewal|renewing|renewed|policy)\b.{0,90}?\b(?:successful|success|issued)\b|\bdownload\s+your\b[^.]{0,60}\bpolicy\b/i;
function renewalBrand(m) {
    return String(m.source?.label || m.sender)
        .toLowerCase()
        .replace(/[^a-z]/g, '')
        .replace(/(?:pay|inf|info|care|mca)$/, '');
}
function renewalDone(m, all = messages) {
    const [kind, vehicle = ''] = renewalLabel(m).split(' · '),
        brand = renewalBrand(m),
        plate = /\b[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{3,4}\b/;
    return all.some(
        (x) =>
            x.date >= m.due - 30 * 86400000 &&
            renewalSuccess.test(x.body) &&
            renewalExpiry(x.body, x.date) == null &&
            (kind === 'Recharge'
                ? /recharge|pack|plan/i.test(x.body) &&
                  !!brand &&
                  (x.sender + x.body)
                      .toLowerCase()
                      .replace(/[^a-z]/g, '')
                      .includes(brand)
                : kind === 'Insurance'
                  ? /insurance|policy/i.test(x.body) &&
                    (!vehicle || !plate.test(x.body) || x.body.replace(/\s/g, '').toUpperCase().includes(vehicle))
                  : new RegExp(kind, 'i').test(x.body)),
    );
}
function renewalItem(m) {
    return merchantIdentity(m.sender).key + '|' + renewalLabel(m);
}
function dueBills(data) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = today.getTime(),
        latest = new Map();
    for (const m of data)
        if (m.dueKind === 'renewal' && isBillDueNotice(m)) {
            const item = renewalItem(m);
            if (!latest.has(item) || latest.get(item) < m.due) latest.set(item, m.due);
        }
    const notices = uniqueAlerts(
            data.filter(
                (m) =>
                    isBillDueNotice(m) &&
                    !billIsPaid(m) &&
                    !loanEmiPaid(m, data) &&
                    (m.dueKind === 'renewal'
                        ? m.due === latest.get(renewalItem(m)) &&
                          m.due >= start - 183 * 86400000 &&
                          !renewalDone(m, data)
                        : m.due >= start),
            ),
        ),
        seen = new Set();
    return [
        ...notices.sort(
            (a, b) => (renewalLabel(b).includes(' · ') ? 1 : 0) - (renewalLabel(a).includes(' · ') ? 1 : 0),
        ),
        ...expectedDues(data, notices),
    ]
        .filter((m) => {
            const key = dueKey(m);
            if (seen.has(key) || duePaid(m)) return false;
            seen.add(key);
            return true;
        })
        .sort((a, b) => a.due - b.due);
}
// Every SMS behind one due row, newest first: all reminders (any sender) and the payment or renewal SMS;
// for an expected payment, the earlier monthly debits it was learned from.
function relatedDueSms(item, all = messages) {
    const day = 86400000;
    let rows;
    if (item.dueKind === 'expected') {
        const key = item.predictKey.slice('expected|'.length);
        rows = all.filter(
            (m) =>
                !m.duplicate &&
                m.debit > 0 &&
                m.date >= Date.now() - 183 * day &&
                (m.source?.key || merchantIdentity(m.sender).key) +
                    '|' +
                    (m.sourceAccount || '') +
                    '|' +
                    m.debit.toFixed(2) ===
                    key,
        );
    } else if (item.dueKind === 'renewal') {
        const [kind, vehicle = ''] = renewalLabel(item).split(' · '),
            brand = renewalBrand(item);
        rows = all.filter(
            (m) =>
                m.date >= item.due - 60 * day &&
                ((m.dueKind === 'renewal' &&
                    renewalLabel(m).split(' · ')[0] === kind &&
                    Math.abs(m.due - item.due) <= 7 * day &&
                    (m.due === item.due || renewalBrand(m) === brand) &&
                    (!vehicle || !renewalLabel(m).includes(' · ') || renewalLabel(m).includes(vehicle))) ||
                    (m.date >= item.due - 30 * day &&
                        renewalSuccess.test(m.body) &&
                        renewalExpiry(m.body, m.date) == null &&
                        (kind === 'Recharge'
                            ? !!brand &&
                              (m.sender + m.body)
                                  .toLowerCase()
                                  .replace(/[^a-z]/g, '')
                                  .includes(brand)
                            : new RegExp(kind, 'i').test(m.body)))),
        );
    } else {
        const key = dueKey(item),
            amount = loanInstalment(item, all),
            source = merchantIdentity(item.sender).key;
        rows = all.filter(
            (m) =>
                (isBillDueNotice(m) && dueKey(m) === key) ||
                (amount &&
                    !m.duplicate &&
                    m.debit > 0 &&
                    Math.abs(m.debit - amount) < 0.005 &&
                    (m.source?.key || merchantIdentity(m.sender).key) === source &&
                    m.date >= item.date - day &&
                    m.date <= item.due + 7 * day) ||
                (item.sourceKind === 'card' &&
                    m.cardSettlementAmount > 0 &&
                    m.source?.key === source &&
                    m.sourceAccount === item.sourceAccount &&
                    m.date >= item.date),
        );
    }
    const seen = new Set();
    return rows
        .sort((a, b) => b.date - a.date)
        .filter((m) => {
            const text = m.body.replace(/\s+/g, ' ').trim() + '|' + new Date(m.date).toDateString();
            if (seen.has(text)) return false;
            seen.add(text);
            return true;
        });
}
// AutoPay / e-mandate notices are named after the merchant, with the paying card: "OpenAI (Axis ••3435)".
function mandateMerchant(body) {
    const hit =
        body.match(/\b(?:for|towards)\s+([A-Za-z][A-Za-z0-9&.\- ]{1,40}?)\s+(?:will|via|is|has|on|by)\b/i) ||
        body.match(/\bMerchant:\s*([^\n,]+)/i);
    if (!hit) return '';
    const name = hit[1]
        .trim()
        .replace(/(?:\s*(?:LLC|LTD|LIMITED|PVT|PRIVATE|INC|CORP|CO))+\.?$/i, '')
        .trim();
    return name === name.toUpperCase() && name.length > 3
        ? name.toLowerCase().replace(/(^|\s)([a-z])/g, (x, space, letter) => space + letter.toUpperCase())
        : name;
}
function dueName(m) {
    if (m.dueTitle) return m.dueTitle;
    const name = String(m.source?.label || m.sender);
    if (m.scheduledDebit && m.dueKind !== 'expected') {
        const merchant = mandateMerchant(m.body),
            last4 = m.sourceAccount || (m.body.match(/\b[x*]{2,}(\d{4})\b/i) || [])[1];
        if (merchant) return merchant;
    }
    if (m.dueKind !== 'renewal') return name;
    const brand = name.replace(/(?:PAY|INF|INFO|CARE|MCA|SVC|VOC|MRT)$/i, '') || name;
    return brand === brand.toUpperCase() ? brand[0] + brand.slice(1).toLowerCase() : brand;
}
function dueSubLabel(m) {
    if (m.dueSub) return m.dueSub;
    if (m.scheduledDebit && m.dueKind !== 'expected' && mandateMerchant(m.body)) {
        const last4 = m.sourceAccount || (m.body.match(/\b[x*]{2,}(\d{4})\b/i) || [])[1];
        return (
            'AutoPay · ' + String(m.source?.label || m.sender).replace(/\s*bank$/i, '') + (last4 ? ' ••' + last4 : '')
        );
    }
    return '';
}
// Row icon: the merchant's or bank's logo when the catalogue has one, otherwise the due-type emoji.
function dueLogo(m) {
    const names = [
        m.scheduledDebit ? mandateMerchant(m.body) : '',
        m.payee?.label,
        m.dueKind === 'renewal' ? renewalBrand(m) : '',
        dueName(m).replace(/\s*(?:Loan\s*)?••\d+$/, ''),
    ].filter(Boolean);
    for (const name of names) {
        const bank = lookupBank(name);
        if (bank) return '<img class="brand-logo due-logo" src="' + bank.icon + '" alt="" aria-hidden="true">';
        const key = brandKeys(name)[0];
        if (key)
            return '<img class="brand-logo due-logo" src="' + brandAssetSource(key) + '" alt="" aria-hidden="true">';
    }
    return '';
}
function dueText(m) {
    if (m.due == null)
        return m.debit > 0 || m.cardSettlementAmount > 0
            ? 'Paid ' + date(m.date)
            : renewalSuccess.test(m.body)
              ? 'Renewed ' + date(m.date)
              : 'Due unknown';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return (
        (m.dueKind === 'renewal'
            ? m.due < today.getTime()
                ? 'Expired '
                : 'Expires '
            : m.dueKind === 'expected'
              ? 'Expected '
              : 'Due ') + date(m.due)
    );
}
function dueAmount(m) {
    return m.expectedAmount || billNoticeAmount(m.body) || loanInstalment(m);
}
// Statement totals can include Dr./Cr.; minimum dues are not the bill total.
function billNoticeAmount(body) {
    const normalized = body.replace(/((?:INR|Rs\.?|₹)\s*[:.]?\s*)(?:Dr|Cr)\.?\s*/gi, '$1');
    const total = normalized.match(
        /\btotal\s+(?:amt|amount|dues?|outstanding)(?:\s+due)?\s*[:=-]?\s*((?:INR|Rs\.?|₹)\s*[:.]?\s*[\d,]+(?:\.\d{1,2})?)/i,
    );
    return currencyAmount(total ? total[1] : normalized);
}
function uniqueAlerts(data) {
    const seen = new Set();
    return [...data]
        .sort((a, b) => b.date - a.date)
        .filter((m) => {
            const source = merchantIdentity(m.sender).key,
                amount = billNoticeAmount(m.body),
                account =
                    m.sourceAccount || accountToken(m.body.replace(/\bcard\s*(?:no\.?|number)?\s*/gi, 'account '));
            const card = m.sourceKind === 'card' || /\bcard\b/i.test(m.body);
            // Different wording merges only with an identified card, due date and total.
            const identity =
                card && (!account || m.due == null || !amount)
                    ? m.body.toLowerCase().replace(/\s+/g, ' ').trim()
                    : [card ? 'card' : 'account', account || '', m.due, amount.toFixed(2)].join('|');
            const key = source + '|' + identity;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
}
function merchantIdentity(sender) {
    const raw = String(sender).trim();
    if (/^[+\d\s()-]{7,}$/.test(raw)) return { key: raw, label: raw };
    let name = raw
        .toUpperCase()
        .replace(/^[A-Z]{2}[-\s]+(?=[A-Z])/, '')
        .replace(/[-_\s]+[PSGT]$/, '')
        .replace(/[^A-Z0-9]/g, '');
    const aliases = [
        [/^(?:AXIS|AXISBK|AXISBANK|AXSBANK|AXISB)(?:\d+)?$/, 'Axis Bank'],
        [/^(?:HDFC|HDFCBK|HDFCBANK)(?:\d+)?$/, 'HDFC Bank'],
        [/^(?:ICICI|ICICIB|ICICIBK|ICICIBANK)(?:\d+)?$/, 'ICICI Bank'],
        [/^(?:SBI|SBIBNK|SBIBANK|CBSSBI|YONO|YONOSBI|SBIYONO|SBYONO|SBIUPI|SBIINB|SBIPSG|SBICMP)(?:\d+)?$/, 'SBI'],
        [/^(?:KOTAK|KOTAKB|KOTAKBK)(?:\d+)?$/, 'Kotak Bank'],
        [/^(?:SCAPIA|SCPIA)$/, 'Scapia'],
        [/^(?:FEDERAL|FEDBNK|FEDBANK)$/, 'Federal Bank'],
        [/^(?:AMAZON|AMAZONIN)$/, 'Amazon'],
        [/^(?:FLIPKT|FLIPKART)$/, 'Flipkart'],
    ];
    const alias = aliases.find(([pattern]) => pattern.test(name));
    const bank = alias ? null : lookupBank(raw);
    const label = alias ? alias[1] : bank?.name || catalogueMerchant(raw, true)?.name || name || raw;
    return { key: bank?.key || label.toUpperCase(), label };
}
function groupedMerchants(data) {
    const groups = new Map();
    data.filter((m) => m.amount > 0).forEach((m) => {
        const role =
            m.transferKind === 'possible-own'
                ? 'Possible own transfer'
                : m.isEmiRepayment && !m.trainedRecipient
                  ? 'Loan recipient'
                  : m.payee
                    ? m.payee.kind === 'person'
                        ? 'Payee'
                        : 'Merchant'
                    : 'Source';
        let identity =
            role === 'Loan recipient' || role === 'Possible own transfer'
                ? m.source
                : m.payee || m.source || merchantIdentity(m.sender);
        if (m.payee && ['Merchant', 'Payee'].includes(role) && brandKeys(identity.label).includes('zomato'))
            identity = payeeIdentity('Zomato');
        const key =
            m.payee && ['Merchant', 'Payee'].includes(role)
                ? 'Recipient|' + payeeIdentity(identity.label).key
                : role + '|' + identity.key;
        const g = groups.get(key) || {
            sender: identity.label,
            role,
            iconKind: identity.kind || (role === 'Payee' ? 'person' : 'payment'),
            n: 0,
            total: 0,
            group: m.spendGroup,
            sources: new Set(),
            records: [],
            spend: spendNames.map(() => 0),
            transfer: false,
        };
        g.records.push(m);
        g.n++;
        g.total += m.amount;
        g.sources.add(
            (m.sourceCard ? m.sourceCard + ' · ' : '') +
                (m.source || merchantIdentity(m.sender)).label +
                ' ' +
                (m.sourceKind || 'account'),
        );
        g.spend[m.spendGroup] += m.amount;
        g.group = g.spend.indexOf(Math.max(...g.spend));
        g.transfer = g.transfer || m.isBankTransfer;
        groups.set(key, g);
    });
    return [...groups.values()].sort((a, b) => b.total - a.total);
}
function payeeRecords() {
    return payeeScope === 'all' ? messages.filter((m) => m.date <= Date.now()) : filtered();
}
function rankedPayees(data) {
    const recipients = data.map((m) =>
        !m.payee &&
        brandKeys(m.source.label).some((k) =>
            ['amazon', 'swiggy', 'zomato', 'blinkit', 'meesho', 'airtel', 'flipkart', 'airindia', 'pvr'].includes(k),
        )
            ? { ...m, payee: payeeIdentity(m.source.label) }
            : m,
    );
    return groupedMerchants(recipients).filter(
        (g) => g.role === 'Merchant' || g.role === 'Payee' || g.role === 'Loan recipient',
    );
}
function payeeToggle() {
    return (
        '<div class="payee-toggle" role="group" aria-label="Top payee period">' +
        [
            ['all', 'All time'],
            ['selected', 'Selected period'],
        ]
            .map(
                ([key, label]) =>
                    '<button data-payee-scope="' +
                    key +
                    '" aria-pressed="' +
                    (payeeScope === key) +
                    '" ' +
                    (payeeView === 'latest' ? 'disabled' : '') +
                    '>' +
                    label +
                    '</button>',
            )
            .join('') +
        '</div>'
    );
}
function payeeCategoryLabel(g) {
    const labels = [...new Set(g.records.map(learningCategoryLabel))];
    return labels.length === 1 ? labels[0] : 'Mixed categories';
}
// Home payee card (Latest payments and Top payee): logo on the left, name and amount, a second line,
// then a full-width row with the paying bank/card and the category button.
function payeeCard(options) {
    return (
        '<div class="row merchant-row payee-card category-accent' +
        (options.extraClass || '') +
        '" style="--category-accent:' +
        options.accent +
        '" role="button" tabindex="0" ' +
        options.attributes +
        '>' +
        '<span class="merchant-avatar">' +
        options.avatar +
        '</span>' +
        '<div class="merchant-body"><div class="merchant-name"><strong>' +
        esc(options.name) +
        '</strong><b>' +
        flowMoney(options.amount, 'debit') +
        '</b></div>' +
        '<small class="payment-date">' +
        (options.sublineHtml ?? esc(options.subline)) +
        '</small></div>' +
        '<div class="merchant-details payee-foot"><span class="merchant-source-count">' +
        options.sourceIcon +
        '</span>' +
        '<small class="merchant-source-label">' +
        esc(options.sourceLabel) +
        '</small>' +
        '<div class="merchant-meta">' +
        options.categoryButton +
        '</div></div>' +
        '</div>'
    );
}
function merchantRows(data, ranked = rankedPayees(data)) {
    return (
        ranked
            .slice(0, merchantLimit)
            .map((g) => {
                const sources = [...g.sources];
                const last = Math.max(...g.records.map((m) => m.date));
                return payeeCard({
                    accent: payeeAppearance(g.records).color,
                    attributes:
                        'data-payee-sms="' +
                        recordKey(g.records[0]) +
                        '" aria-label="Open SMS for ' +
                        esc(g.sender) +
                        '"',
                    avatar: brandIcon(g.sender, false, g.iconKind),
                    name: g.sender,
                    amount: g.total,
                    subline: g.n + ' SMS · last ' + date(last),
                    sourceIcon: sourceIcons(sources) || brandIcon(sources[0], true),
                    sourceLabel: sources.join(', '),
                    categoryButton:
                        '<button class="secondary payee-category" data-action="payeeCategory" data-key="' +
                        recordKey(g.records[0]) +
                        '" aria-label="Edit category for ' +
                        esc(g.sender) +
                        '">' +
                        categoryAppearanceIcon(payeeAppearance(g.records)) +
                        '<span>' +
                        esc(payeeCategoryLabel(g)) +
                        '</span></button>',
                });
            })
            .join('') || emptyListImage()
    );
}
function merchantMore(data, ranked = rankedPayees(data)) {
    const remaining = ranked.length - merchantLimit;
    return remaining > 0 ? '<button class="merchant-more" data-action="moreMerchants">Load more</button>' : '';
}
function transferSummary(data) {
    const excluded = data.filter(
            (m) =>
                (m.transferKind === 'own' || m.transferKind === 'card-settlement') &&
                categorySpendExcluded('Transfers'),
        ),
        unmatched = data.filter((m) => m.isBankTransfer && m.amount > 0),
        notes = [];
    if (excluded.length)
        notes.push(
            money(excluded.reduce((sum, m) => sum + m.debit, 0)) +
                ' in own-account transfers/card settlements excluded from spending.',
        );
    if (unmatched.length) notes.push('Unmatched transfers remain included until their purpose can be identified.');
    return notes.length
        ? '<aside class="transfer-disclaimer">' +
              '<img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt="">' +
              '<div>' +
              notes.map((n) => '<p>' + esc(n) + '</p>').join('') +
              '</div></aside>'
        : '';
}
let amountResizeObserver;
function fitSummaryLine(el, max, min = 6) {
    if (!el) return;
    el.style.fontSize = max + 'px';
    const available = el.clientWidth;
    if (!available) return;
    let size = max;
    while (el.scrollWidth > available && size > min) {
        size = Math.max(min, Math.min(size - 0.25, (size * available) / el.scrollWidth - 0.2));
        el.style.fontSize = size + 'px';
    }
}
function fitSummaryAmounts() {
    const summary = document.querySelector('.spending-summary');
    if (!summary) return;
    for (const el of summary.querySelectorAll('.spend-total,.summary-metrics strong'))
        fitSummaryLine(el, el.classList.contains('spend-total') ? 28 : 22);
    for (const el of summary.querySelectorAll('.previous-total>span')) fitSummaryLine(el, 11, 9);
    for (const el of summary.querySelectorAll('.trend-note>span')) fitSummaryLine(el, 9, 5);
}
function bindAmountSizing() {
    if (amountResizeObserver) amountResizeObserver.disconnect();
    fitSummaryAmounts();
    document.fonts?.ready.then(fitSummaryAmounts);
    const summary = document.querySelector('.spending-summary');
    if (!summary) return;
    if (typeof ResizeObserver !== 'undefined') {
        let width = summary.getBoundingClientRect().width;
        amountResizeObserver = new ResizeObserver((entries) => {
            const next = entries[0].target.getBoundingClientRect().width;
            if (Math.abs(next - width) > 0.1) {
                width = next;
                fitSummaryAmounts();
            }
        });
        amountResizeObserver.observe(summary);
    }
}
function compactOptions(id, label, entries, value, attribute) {
    return (
        '<details id="' +
        id +
        '" class="duration duration-compact"><summary aria-label="' +
        esc(label) +
        '"><span><strong>' +
        esc(entries.find(([key]) => key === value)?.[1] || entries[0][1]) +
        '</strong></span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="duration-menu">' +
        entries
            .map(
                ([key, text]) =>
                    '<button ' +
                    attribute +
                    '="' +
                    key +
                    '" aria-pressed="' +
                    (key === value) +
                    '" class="' +
                    (key === value ? 'selected' : '') +
                    '"><span>' +
                    esc(text) +
                    '</span>' +
                    (key === value ? '✓' : '') +
                    '</button>',
            )
            .join('') +
        '</div></details>'
    );
}
function compactRange() {
    return ranges()
        .replace('class="duration"', 'class="duration duration-compact"')
        .replace(/<small>Duration<\/small>/, '')
        .replace(ic('calendar'), '');
}
function pageToolbar(label) {
    return `<div class="page-toolbar"><span>${esc(label)}</span>${compactRange()}</div>`;
}
function budgetTone(spent, budget) {
    return !budget ? 'unset' : spent > budget ? 'over' : spent / budget <= 0.75 ? 'safe' : 'warning';
}
// Keep the scatter stable while the screen rerenders.
const budgetCurrencyMarks = Array.from({ length: 5 }, (_, i) => ({
    offset: (Math.random() - 0.5) * 0.46,
    slant: (i % 2 === 0 ? 1 : -1) * (19 + Math.random() * 24),
    inset: (Math.random() - 0.5) * 11,
    size: 32 + Math.random() * 8,
}));
function budgetGaugeArtwork(progress) {
    const centerX = 626,
        baseline = 805,
        radius = 491;
    const point = (fraction) => [
        centerX - radius * Math.cos(Math.PI * fraction),
        baseline - radius * Math.sin(Math.PI * fraction),
    ];
    const arc = (start, end) => 'M' + point(start).join(' ') + ' A491 491 0 0 1 ' + point(end).join(' ');
    const track = arc(0, 1);
    const image = '<image href="assets/budget-gauge-reference.png" width="1254" height="1254"/>';
    // The exposed reference track is slightly off-circle. Its midpoint was
    // sampled between the coloured inner and outer edges in the SVG coordinates.
    const trackMidpoints = [
        [0.6, 495.5],
        [0.65, 491.5],
        [0.7, 487.5],
        [0.75, 484.5],
        [0.8, 481.5],
        [0.85, 481],
        [0.9, 482.5],
        [0.95, 485],
        [1, 488.5],
    ];
    const fillPoint = (fraction) => {
        // The green part is drawn as a true circle at the radius where the reference art's yellow begins.
        if (fraction <= trackMidpoints[0][0]) {
            const angle = Math.PI * fraction;
            return [
                centerX - trackMidpoints[0][1] * Math.cos(angle),
                baseline - trackMidpoints[0][1] * Math.sin(angle),
            ];
        }
        const next = trackMidpoints.findIndex(([end]) => fraction <= end);
        const [start, inner] = trackMidpoints[next - 1],
            [end, outer] = trackMidpoints[next];
        const measuredRadius = inner + ((outer - inner) * (fraction - start)) / (end - start);
        const angle = Math.PI * fraction;
        return [centerX - measuredRadius * Math.cos(angle), baseline - measuredRadius * Math.sin(angle)];
    };
    const measuredArc = (start, end) =>
        'M' +
        Array.from({ length: 181 }, (_, i) =>
            fillPoint(start + ((end - start) * i) / 180)
                .map((n) => n.toFixed(2))
                .join(' '),
        ).join(' L');
    const fillArc =
        'M' +
        Array.from({ length: 121 }, (_, i) =>
            fillPoint((progress * i) / 120)
                .map((n) => n.toFixed(2))
                .join(' '),
        ).join(' L');
    const ribbon = (phase, width, opacity) => {
        const steps = Math.max(2, Math.ceil(160 * progress));
        const samples = Array.from({ length: steps + 1 }, (_, i) => {
            const fraction = (progress * i) / steps,
                angle = Math.PI * fraction;
            const ripple = 22 * Math.sin(7.5 * angle + phase) + 3 * Math.sin(15 * angle + phase);
            const [x, y] = fillPoint(fraction);
            return (x - ripple * Math.cos(angle)).toFixed(1) + ' ' + (y - ripple * Math.sin(angle)).toFixed(1);
        });
        return (
            '<path d="M' +
            samples.join(' L') +
            '" stroke="url(#budget-ribbon)" stroke-width="' +
            width +
            '" opacity="' +
            opacity +
            '"/>'
        );
    };
    const markCount = Math.min(5, Math.floor(progress * 12));
    const rupees = budgetCurrencyMarks
        .slice(0, markCount)
        .map((mark, i) => {
            const fraction = (progress * (i + 0.5 + mark.offset)) / markCount;
            const [x, y] = fillPoint(fraction),
                angle = Math.PI * fraction;
            const markX = x - mark.inset * Math.cos(angle),
                markY = y - mark.inset * Math.sin(angle);
            const rotation = 180 * fraction - 90 + mark.slant;
            return `<text transform="translate(${markX} ${markY}) rotate(${rotation})" text-anchor="middle" dominant-baseline="central" fill="#ffe47e" opacity=".66" font-family="system-ui,sans-serif" font-size="${mark.size}">₹</text>`;
        })
        .join('');
    const fineRibbons = Array.from({ length: 12 }, (_, i) =>
        ribbon(i * 0.09 + (i >= 6 ? Math.PI : 0), i % 6 === 0 ? 4 : 1.3, i % 6 === 0 ? 0.88 : 0.38),
    ).join('');
    const glow = (fraction, angle) => {
        const [x, y] = fillPoint(fraction);
        return (
            '<ellipse cx="0" cy="0" rx="63" ry="30" transform="translate(' +
            x +
            ' ' +
            y +
            ') rotate(' +
            angle +
            ')" fill="url(#budget-end-glow)"/>'
        );
    };
    const fill =
        progress > 0
            ? `<path d="${fillArc}" stroke="#513300" stroke-opacity=".66" stroke-width="66" mask="url(#budget-fill-outline)"/><path d="${fillArc}" stroke="url(#budget-rim)" stroke-width="60" mask="url(#budget-fill-outline)"/><path d="${fillArc}" stroke="url(#budget-glass)" stroke-width="52"/>
 <g mask="url(#budget-fill-mask)">${fineRibbons}${glow(0, -90)}${glow(progress, 180 * progress - 90)}${rupees}</g>`
            : '';

    return `<svg viewBox="83 255 1090 620" aria-hidden="true">
 <defs>
  <linearGradient id="budget-green" x2="0" y2="1"><stop stop-color="#57cf05"/><stop offset="1" stop-color="#158a19"/></linearGradient>
  <linearGradient id="budget-glass" x2="0" y2="1"><stop stop-color="#b9ffce" stop-opacity=".32"/><stop offset=".24" stop-color="#08734f" stop-opacity=".74"/><stop offset=".52" stop-color="#052f25" stop-opacity=".78"/><stop offset=".81" stop-color="#137a54" stop-opacity=".72"/><stop offset="1" stop-color="#e9ffbc" stop-opacity=".38"/></linearGradient>
  <linearGradient id="budget-rim" x2="0" y2="1"><stop stop-color="#fff2b0" stop-opacity=".9"/><stop offset=".45" stop-color="#d5a32a" stop-opacity=".8"/><stop offset="1" stop-color="#ffe374" stop-opacity=".92"/></linearGradient>
  <radialGradient id="budget-end-glow"><stop stop-color="#fff9c7" stop-opacity=".95"/><stop offset=".34" stop-color="#ffe956" stop-opacity=".75"/><stop offset="1" stop-color="#ffbb20" stop-opacity="0"/></radialGradient>
  <linearGradient id="budget-ribbon" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffddd"/><stop offset=".45" stop-color="#f6c741" stop-opacity=".55"/><stop offset=".76" stop-color="#fff6a8"/><stop offset="1" stop-color="#d79716" stop-opacity=".55"/></linearGradient>
  <mask id="budget-fill-outline" maskUnits="userSpaceOnUse" x="83" y="255" width="1090" height="620"><path d="${fillArc}" fill="none" stroke="white" stroke-linecap="round" stroke-width="66"/><path d="${fillArc}" fill="none" stroke="black" stroke-linecap="round" stroke-width="52"/></mask>
  <mask id="budget-fill-mask" maskUnits="userSpaceOnUse" x="83" y="255" width="1090" height="620"><path d="${fillArc}" fill="none" stroke="white" stroke-linecap="round" stroke-width="51"/></mask>
  <clipPath id="budget-reference-track"><polygon points="814,252 1173,252 1173,875 596,875"/></clipPath>
  <mask id="budget-track-mask" maskUnits="userSpaceOnUse" x="83" y="255" width="1090" height="620"><path d="${measuredArc(0, 1)}" fill="none" stroke="white" stroke-linecap="round" stroke-width="82"/></mask>
  <mask id="budget-reference-ticks" maskUnits="userSpaceOnUse" x="83" y="255" width="1090" height="620"><path d="M217 832 A411 445 0 0 1 1039 832" stroke="white" stroke-width="42" fill="none"/></mask>
  <filter id="budget-tick-ink" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .14 0 0 0 0 .09 0 0 0 0 .05 -.42 -.75 -.16 0 1.26"/></filter>
 </defs>
 <g fill="none" stroke-linecap="round"><path d="${measuredArc(0, 1)}" stroke="#fdfaf3" stroke-width="91"/><path d="${measuredArc(0, 0.01)}" stroke="url(#budget-green)" stroke-width="78"/><path d="${measuredArc(0, 0.603)}" stroke="url(#budget-green)" stroke-width="78" stroke-linecap="butt"/></g>
 <g clip-path="url(#budget-reference-track)" mask="url(#budget-track-mask)">${image}</g>
 <g mask="url(#budget-reference-ticks)"><g filter="url(#budget-tick-ink)">${image}</g></g>
 <g fill="none" stroke-linecap="round">${fill}</g>
 </svg>`;
}
function budgetWidget() {
    const spent = budgetSpend(monthlyBudgetRecords()),
        budget = Number(prefs.budget) || 0,
        pct = budget ? displayNumber((spent / budget) * 100) : 0,
        balance = Math.round((budget - spent) * 100) / 100;
    return `<section class="card monthly-budget-card" data-budget-tone="${budgetTone(spent, budget)}"><div class="split section-heading"><h2>Monthly budget</h2><small class="trend-period-pill">${ic('calendar')}Current month</small></div><div class="budget-gauge">${budgetGaugeArtwork(budget ? Math.max(0, Math.min(spent / budget, 1)) : 0)}<div><strong class="${budget && String(pct).length > 5 ? 'budget-percentage-long' : ''}">${budget ? pct + '%' : '—'}</strong><small>${budget ? flowMoney(spent, 'debit') + ' of ' + money(budget) : 'Set your own spending limit'}</small></div></div>${budget ? '<aside class="transfer-disclaimer budget-disclaimer"><img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt=""><div><strong>' + flowMoney(Math.abs(balance), balance < 0 ? 'debit' : 'credit') + '</strong>' + (balance < 0 ? ' extra' : ' left') + '</div></aside>' : '<button class="secondary budget-set" data-action="budget">' + ic('calculator') + 'Set budget</button>'}</section>`;
}
function overviewScreen() {
    const window = analysisWindow(),
        data = messages.filter((m) => m.date >= window.start && m.date <= window.end),
        spent = totalSpend(data),
        credit = totalCredit(data),
        upcoming = dueBills(messages);
    return `${pageToolbar('Overview for')}<section class="card spending-summary"><div class="summary-topline"><small class="summary-caption">Spent</small><strong class="spend-total">${money(spent)}</strong></div><svg class="summary-art" aria-hidden="true"></svg>${spendingComparison(spent, window)}<div class="summary-metrics"><div class="credit-metric"><span class="metric-icon credit-emoji" aria-hidden="true">💰</span><div><small>Credited</small><strong>${money(credit)}</strong></div></div><div class="parsed-metric"><span class="metric-icon">${ic('message')}</span><div><small title="Non-duplicate messages with detected spending or credits">Financial SMS</small><strong>${data.filter((m) => !m.duplicate && (m.amount || m.credit)).length}</strong></div></div></div></section>${budgetWidget()}<section class="card"><div class="split section-heading"><h2>Spend by category</h2></div>${spendRing(data)}</section>${upcomingBillsHome(upcoming)}<section class="card merchants-card">${payeeSectionHeader()}${payeeSectionBody()}</section>${analysisCleared ? '<section class="card notice">Analysis cleared. Your inbox records are retained. Pull down to rebuild the results.</section>' : !messages.length ? empty('Your overview is ready', 'Allow SMS access to analyse your inbox.') : ''}`;
}
function categoryRecords(data, index) {
    const spending = { 3: 2, 4: 1, 5: 4, 7: 3, 12: 5, 15: 0 };
    // Healthcare (group 9) predates the built-in spend categories; its spends live in spend category Healthcare.
    if (
        (index === 9 || index >= 17) &&
        index < trainingCore.groups.length &&
        trainingCore.names.includes(trainingCore.groups[index])
    )
        spending[index] = trainingCore.names.indexOf(trainingCore.groups[index]);
    return data.filter((m) =>
        index === 0
            ? m.debit > 0 && !m.ignored && !isSelfTransfer(m)
            : index === 1
              ? m.credit > 0 && !isSelfTransfer(m)
              : index === 13
                ? m.isInvestment || m.group === 13
                : index === 16
                  ? m.credit > 0 && m.incomeType === 'salary' && m.transferKind !== 'own-credit'
                  : index === 4
                    ? m.isEcommerce || m.group === 4 || (m.amount > 0 && m.spendGroup === 1)
                    : spending[index] !== undefined && m.amount > 0
                      ? m.spendGroup === spending[index]
                      : m.group === index,
    );
}
function categoryAmounts(data, index) {
    const rows = categoryRecords(data, index).filter((m) => !m.duplicate),
        out = rows.reduce((sum, m) => sum + (m.amount || 0), 0),
        incoming = totalCredit(rows),
        parts = [],
        add = (label, amount, flow = 'neutral') => parts.push({ label, amount, flow });
    if (out) add(index === 7 ? 'Repaid' : 'Debited', out, 'debit');
    if (incoming && index !== 13) add('Credited', incoming, 'credit');
    const seen = new Set(),
        info = rows
            .filter((m) => !m.amount && !m.credit && !m.isOtp)
            .filter((m) => {
                const key = m.source.key + '|' + m.body;
                const prior = seen.has(key);
                seen.add(key);
                return !prior;
            });
    if (index === 13) {
        const investmentRows = rows.filter((m) => !m.isOtp),
            confirmed = investmentRows.filter((m) =>
                /purchase[\s\S]*(?:processed|allotted)|fund confirmation|contribution[\s\S]*(?:credited|received)|(?:ppf|nps)[\s\S]*deposited/i.test(
                    m.body,
                ),
            );
        const invested = confirmed.reduce((n, m) => n + transactionAmount(m.body), 0);
        if (invested) add('Confirmed investments', invested, 'debit');
        const values = investmentRows
            .filter((m) => /value of investments|portfolio value|current value|valuation of/i.test(m.body))
            .sort((a, b) => b.date - a.date);
        if (values.length) {
            const message = values[0],
                marker = message.body.search(/value of investments|portfolio value|current value|valuation of/i),
                amount = currencyAmount(message.body.slice(marker));
            if (amount) add('Latest valuation · ' + date(message.date), amount);
        }
        const redeemed = investmentRows
            .filter((m) => /redemption[\s\S]*processed/i.test(m.body))
            .reduce((n, m) => n + transactionAmount(m.body), 0);
        if (redeemed) add('Redemptions processed', redeemed, 'credit');
        if (!parts.length) {
            const mentioned = [
                ...new Set(
                    investmentRows.flatMap((m) => currencyMatches(m.body).map((x) => x.value)).filter((v) => v > 0),
                ),
            ];
            if (mentioned.length) mentioned.slice(0, 3).forEach((amount) => add('Amount mentioned', amount));
        }
    } else if (index === 14) {
        const moved = rows
            .filter((m) => m.transferKind === 'own' || m.transferKind === 'card-settlement')
            .reduce((n, m) => n + m.debit, 0);
        if (moved) add('Moved / settled', moved);
    } else if (![2, 6, 11].includes(index)) {
        const due = uniqueAlerts(info.filter((m) => /\bdue\b|\bpayable\b|please pay/i.test(m.body))).reduce(
            (n, m) => n + billNoticeAmount(m.body),
            0,
        );
        if (due) add('Due / requested', due);
        const orders = info
            .filter((m) =>
                /\b(?:order|booking)\b[\s\S]*\b(?:total|amount|value)\b|\btotal\b[\s\S]*\border\b/i.test(m.body),
            )
            .reduce((n, m) => n + transactionAmount(m.body), 0);
        if (orders) add('Order / booking amounts', orders);
    }
    return parts
        .map(
            (p) =>
                '<small class="category-amount"><span class="category-amount-label">' +
                esc(p.label) +
                '</span><b class="category-amount-value">' +
                flowMoney(p.amount, p.flow) +
                '</b></small>',
        )
        .join('');
}
function categoryMetrics(data, index, count, total) {
    const spent = totalSpend(categoryRecords(data, index)),
        share = index !== 0 && spent > 0 && total > 0 ? displayNumber((spent / total) * 100) : null;
    return (
        '<div class="category-metrics"><span class="category-message-count" aria-label="' +
        count +
        ' SMS">' +
        ic('messageSquareText') +
        '<strong class="tile-count">' +
        count +
        '</strong></span>' +
        (share !== null
            ? '<span class="category-metric-separator" aria-hidden="true"></span><strong class="tile-percentage" title="Share of detected spending">' +
              share +
              '%</strong>'
            : '') +
        '</div>'
    );
}
function categoryTagRing(counts, tagTotal, messageTotal) {
    // Debit and Credit are directions, not categories, so the share chart leaves them out.
    return categoryShareBars(
        categoryChartOrder()
            .filter(({ i }) => i > 1 && counts[i])
            .map(({ name, i }) => ({
                name,
                i,
                value: counts[i],
                color: groupColors[i],
                appearance:
                    training.categories.find((c) => c.name === name) ||
                    defaultCategoryEntries().find((c) => c.name === name),
            })),
        'category-share-scroll',
        true,
    );
}

function categoryScreens() {
    const data = filtered(),
        counts = groupNames.map((_, i) => categoryRecords(data, i).length),
        tagTotal = counts.reduce((a, b) => a + b, 0),
        expenseTotal = totalSpend(data);
    return (
        pageToolbar(data.length.toLocaleString('en-IN') + ' Message(s)') +
        '<section class="card"><div class="split section-heading"><h2>Category share</h2><small class="trend-period-pill">' +
        ic('calendar') +
        periodLabel() +
        '</small></div>' +
        categoryTagRing(counts, tagTotal, data.length) +
        '</section><div class="category-grid">' +
        groupNames
            .map((name, i) => ({ name, i }))
            .filter(({ i }) => i <= 1 || counts[i] > 0)
            .sort((a, b) => {
                const rank = (i) => (i === 1 ? 0 : i === 0 ? 1 : 2);
                return rank(a.i) - rank(b.i) || a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
            })
            .map(
                ({ name, i }) =>
                    '<section class="card category-tile ' +
                    (i === 0 ? 'debit-tile' : i === 1 ? 'credit-tile' : '') +
                    '" style="--category-border:' +
                    groupColors[i] +
                    '"><button class="category-open" data-open-category="' +
                    i +
                    '" aria-label="View ' +
                    esc(name) +
                    ' SMS"></button><div class="tile-heading"><span class="tile-icon" style="background:' +
                    groupColors[i] +
                    '20;color:' +
                    groupColors[i] +
                    '">' +
                    categoryDisplayIcon(i) +
                    '</span><h3>' +
                    esc(name) +
                    '</h3></div>' +
                    categoryMetrics(data, i, counts[i], expenseTotal) +
                    categoryAmounts(data, i) +
                    '</section>',
            )
            .join('') +
        '</div>'
    );
}
function weekdayAverages(data, window = analysisWindow(), amount = spendAmount) {
    const totals = Array(7).fill(0),
        occurrences = Array(7).fill(0),
        rows = data.filter((m) => m.date >= window.start && m.date <= window.end);
    const earliest = window.start || rawMessages.reduce((min, m) => Math.min(min, m.date), window.end),
        day = new Date(earliest);
    day.setHours(0, 0, 0, 0);
    const last = new Date(window.end);
    last.setHours(0, 0, 0, 0);
    while (day <= last) {
        occurrences[day.getDay()]++;
        day.setDate(day.getDate() + 1);
    }
    rows.forEach((m) => (totals[new Date(m.date).getDay()] += amount(m)));
    return [1, 2, 3, 4, 5, 6, 0].map((weekday, i) => ({
        weekday,
        label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
        total: totals[weekday],
        days: occurrences[weekday],
        average: occurrences[weekday] ? totals[weekday] / occurrences[weekday] : 0,
    }));
}
function weekdayChart(data, window = analysisWindow(), showDisclaimer = true, amount = spendAmount) {
    const values = weekdayAverages(data, window, amount),
        max = Math.max(...values.map((x) => x.average), 1);
    return (
        '<div class="weekday-chart">' +
        values
            .map(
                (v, i) =>
                    '<div title="' +
                    money(v.total) +
                    ' / ' +
                    v.days +
                    ' ' +
                    v.label +
                    ' dates"><small>' +
                    compactMoney(v.average) +
                    '</small><i style="height:' +
                    Math.max((v.average / max) * 100, 2) +
                    'px;background:' +
                    weekdayColors[v.weekday] +
                    '"></i><span>' +
                    v.label +
                    '</span></div>',
            )
            .join('') +
        '</div>' +
        (showDisclaimer
            ? '<aside class="transfer-disclaimer weekday-disclaimer"><img class="disclaimer-icon" src="assets/disclaimer-warning.png" alt=""><div>Detected spending, excluding categories marked out of spending · divided by weekday dates in this period, including dates with no spending. Boundary dates may be partial.</div></aside>'
            : '')
    );
}
function alertEmpty() {
    return (
        '<div class="alert-empty"><span aria-hidden="true">' +
        ic('calendar') +
        '</span><p class="muted">No matching alerts detected in this period.</p></div>'
    );
}
function calendarPill(label) {
    return '<span class="calendar-pill">' + ic('calendar') + '<span>' + esc(label) + '</span></span>';
}
function billRows(data, limit = dueLimit) {
    return (
        data
            .slice(0, limit)
            .map(
                (m) =>
                    `<div class="due-row"><button class="row merchant-row alert-sms-row" data-alert-sms="${recordKey(m)}" data-due-key="${esc(dueKey(m))}" data-alert-kind="bills" aria-label="Open SMS for ${esc(dueName(m))}"><span class="tile-icon">${dueLogo(m) || (m.dueKind === 'expected' ? '<span class="bill-emoji" aria-hidden="true">🔁</span>' : m.dueKind === 'renewal' ? '<span class="bill-emoji" aria-hidden="true">⏳</span>' : m.subscription ? ic('calendar') : '<span class="bill-emoji" aria-hidden="true">🧾</span>')}</span><div><span class="due-head"><strong>${esc(dueName(m))}</strong><b class="bill-due-amount">${dueAmount(m) ? money(dueAmount(m)) : '—'}</b></span>${m.dueKind === 'renewal' ? '<small class="due-label">' + esc(renewalLabel(m)) + '</small>' : dueSubLabel(m) ? '<small class="due-label">' + esc(dueSubLabel(m)) + '</small>' : ''}<small>${m.due !== null ? calendarPill(dueText(m)) : 'Renewal date not detected'}</small></div></button><button class="bevel due-paid" data-due-paid="${esc(dueKey(m))}" data-due-expected="${esc(m.predictKey || '')}" data-due-name="${esc(dueName(m) + ' · ' + dueText(m))}" aria-label="Mark as done"><img class="due-done-icon" src="assets/done-wood.png" alt="" aria-hidden="true"><span>Done</span></button></div>`,
            )
            .join('') || alertEmpty()
    );
}
// Home shows 2 dues; Load more expands the list in place.
let dueLimit = 2;
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-due-paid]');
    if (!b) return;
    const expected = b.dataset.dueExpected,
        key = esc(b.dataset.duePaid),
        actions = expected
            ? '<button class="secondary" data-due-cancel>Cancel</button><button class="secondary" data-due-confirm="once" data-key="' +
              key +
              '">Only this one</button><button class="primary" data-due-confirm="always" data-key="' +
              key +
              '" data-expected="' +
              esc(expected) +
              '">Always</button>'
            : '<button class="secondary" data-due-cancel>Cancel</button><button class="primary" data-due-confirm="once" data-key="' +
              key +
              '">Done</button>';
    modal(
        '<h2>' +
            (expected ? 'Ignore expected payment?' : 'Mark as done?') +
            '</h2><div class="due-confirm"><p><strong>' +
            esc(b.dataset.dueName) +
            '</strong></p><p>' +
            (expected
                ? 'Hide only this date, or always ignore this recurring payment.'
                : 'It will be removed from Upcoming dues.') +
            '</p></div><div class="dialog-actions">' +
            actions +
            '</div>',
    );
});
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-due-confirm],[data-due-cancel]');
    if (!b) return;
    document.querySelector('#dialog').close();
    if (b.dataset.dueCancel !== undefined) return;
    if (b.dataset.dueConfirm === 'always')
        prefs.ignoredExpected = [...new Set([...(prefs.ignoredExpected || []), b.dataset.expected])];
    else prefs.paidBills = [...(prefs.paidBills || []).filter((k) => k !== b.dataset.key), b.dataset.key].slice(-200);
    save();
    toast(b.dataset.dueConfirm === 'always' ? 'Always ignored' : 'Marked as done');
    const main = document.querySelector('main'),
        top = main.scrollTop;
    render();
    document.querySelector('main').scrollTop = top;
    fitDueList();
});
let innerScrollChain = null;
document.addEventListener(
    'touchstart',
    (e) => {
        const list = e.target.closest('.due-list.expanded,.category-share-scroll');
        innerScrollChain = list && e.touches.length === 1 ? { list, y: e.touches[0].clientY } : null;
    },
    { passive: true },
);
document.addEventListener(
    'touchmove',
    (e) => {
        if (!innerScrollChain || e.touches.length !== 1) return;
        const y = e.touches[0].clientY,
            dy = innerScrollChain.y - y,
            list = innerScrollChain.list;
        innerScrollChain.y = y;
        const atTop = list.scrollTop <= 0,
            atBottom = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
        if ((dy > 0 && atBottom) || (dy < 0 && atTop)) {
            const main = document.querySelector('main');
            if (main) main.scrollTop += dy;
        }
    },
    { passive: true },
);
document.addEventListener(
    'touchend',
    () => {
        innerScrollChain = null;
    },
    { passive: true },
);
function fitDueList() {
    const list = document.querySelector('.due-list.expanded');
    if (!list) return;
    const rows = [...list.children];
    list.style.maxHeight = rows.length > 4 ? rows.slice(0, 4).reduce((h, r) => h + r.offsetHeight, 0) + 'px' : '';
}
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-due-more]');
    if (!b) return;
    dueLimit = Infinity;
    const main = document.querySelector('main'),
        top = main.scrollTop;
    render();
    document.querySelector('main').scrollTop = top;
    fitDueList();
});
function upcomingBillsHome(bills) {
    if (!bills.length) return '';
    return (
        '<section class="card upcoming-bills-home"><div class="split section-heading"><h2>Upcoming dues <small class="due-count">(' +
        bills.length +
        ' detected)</small></h2><button class="due-expand" data-overview-alert="bills" aria-label="Show all due SMS"><img src="assets/maximize-wood.png" alt="" aria-hidden="true"></button></div><div class="due-list' +
        (dueLimit === Infinity ? ' expanded' : '') +
        '">' +
        billRows(bills) +
        '</div>' +
        (bills.length > dueLimit
            ? '<button class="secondary load-more-control" data-due-more><img class="load-more-icon" src="assets/load-more-wood.png" alt="">Load more</button>'
            : '') +
        '</section>'
    );
}
document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.payeeScope && !b.disabled && payeeView !== 'latest') {
        const top = document.querySelector('main').scrollTop;
        payeeScope = b.dataset.payeeScope;
        prefs.payeeScope = payeeScope;
        merchantLimit = 4;
        save();
        render();
        document.querySelector('main').scrollTop = top;
    }
    if (b.dataset.action === 'moreMerchants') {
        merchantLimit += 4;
        appendListPage(b, payeeSectionBody(), '.merchant-row', document.querySelector('.merchants-card'));
    }
    if (b.dataset.trend) {
        trendPeriod = b.dataset.trend;
        renderAtCurrentScroll(b);
    }
    if (b.dataset.action === 'budget') {
        modal(
            '<h2>Monthly budget</h2><div class="budget-form-scroll"><p class="budget-description">Current calendar month. Categories marked Exclude from spending are omitted. EMI and Transfers are excluded by default.</p><label for="budget-value">Amount in INR</label><div class="budget-input"><span aria-hidden="true">₹</span><input id="budget-value" type="text" inputmode="decimal" autocomplete="off" aria-label="Monthly budget amount in INR" value="' +
                formatBudgetAmount(String(Number(prefs.budget) || '')) +
                '"></div></div><div class="dialog-actions"><button class="secondary" data-action="clearBudget">Remove</button><button class="primary" data-action="saveBudget">Save</button></div>',
        );
        document.querySelector('#budget-value').dataset.previous = document.querySelector('#budget-value').value;
    }
    if (b.dataset.action === 'saveBudget') {
        const value = parseBudgetAmount(document.querySelector('#budget-value').value);
        if (!Number.isFinite(value) || value < 1 || value > 100000000) {
            toast('Enter an amount from ₹1 to ₹10,00,00,000');
            return;
        }
        prefs.budget = Math.round(value);
        save();
        document.querySelector('#dialog').close();
        render();
    }
    if (b.dataset.action === 'clearBudget') {
        delete prefs.budget;
        save();
        document.querySelector('#dialog').close();
        render();
    }
});

function formatBudgetAmount(value) {
    const [whole, fraction] = value.split('.');
    const grouped = whole ? Number(whole).toLocaleString('en-IN', { maximumFractionDigits: 0 }) : '';
    return grouped + (fraction !== undefined ? '.' + fraction : '');
}
function parseBudgetAmount(value) {
    const plain = value.replace(/[₹,\s]/g, '');
    return /^\d+(?:\.\d{1,2})?$/.test(plain) ? Number(plain) : NaN;
}
document.addEventListener('input', (e) => {
    const input = e.target;
    if (input.id !== 'budget-value') return;
    const value = input.value,
        plain = value.replace(/[₹,\s]/g, ''),
        before = value.slice(0, input.selectionStart).replace(/[₹,\s]/g, '').length;
    if (!/^\d*(?:\.\d{0,2})?$/.test(plain)) {
        input.value = input.dataset.previous || '';
        return;
    }
    const formatted = formatBudgetAmount(plain);
    input.value = formatted;
    input.dataset.previous = formatted;
    let position = 0,
        count = 0;
    while (position < formatted.length && count < before) {
        if (formatted[position] !== ',') count++;
        position++;
    }
    input.setSelectionRange(position, position);
});
