// Aniruddha DuttaChowdhury · ADChowdhury
// Sender identity is a source; body text supplies merchant/recipient evidence.
function accountToken(text) {
    const hit = text.match(/\b(?:a\/?c|ac|account)(?:\s*(?:no\.?|number))?\s*[:#.-]?\s*([xX*0-9]{4,})/i);
    const digits = hit ? hit[1].replace(/\D/g, '') : '';
    return digits.length >= 4 ? digits.slice(-4) : null;
}
function referenceToken(text) {
    const hit = text.match(
        /\b(?:UPI\s*(?:Ref(?:erence)?|ID)|UTR|(?:Txn|Transaction)\s*(?:Ref|ID)|Ref(?:erence)?(?:\s*no\.?)?)\s*[:#.-]?\s*([A-Z0-9]{6,})/i,
    );
    return hit ? hit[1].toUpperCase() : null;
}
// Payee names repeat across SMS and rules; reuse results until the merchant catalogue changes.
const payeeIdentityCache = new Map();
function payeeIdentity(text) {
    let found = payeeIdentityCache.get(text);
    if (!found) {
        found = payeeIdentityUncached(text);
        if (payeeIdentityCache.size > 50000) payeeIdentityCache.clear();
        payeeIdentityCache.set(text, found);
    }
    return { ...found };
}
function payeeIdentityUncached(text) {
    const key = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const known = [
        [
            /^(?:AMAZON(?:INDI|INDIA|IN|PAY|PAYINDIA|RETAIL|SELLERSERVICES)?(?:PVTLTD|PRIVATELIMITED)?|AMZN(?:PAY)?)$/,
            'Amazon',
        ],
        [/^SWIGGY(?:LIQU|LIQUOR|INSTAMART)?$/, 'Swiggy'],
        [/^ZOMATO(?:LIMITED|LTD)?$/, 'Zomato'],
        [/^BLINKIT/, 'Blinkit'],
        [/^MEESHO(?:TECH|TECHNOLOGIES)?$/, 'Meesho'],
        [/^AIRINDIA(?:L|LIMITED|LTD)?$/, 'Air India'],
        [/^PVRINOX(?:LI|LIMITED|LTD)?$/, 'PVR INOX'],
        [/^FLIPKART(?:INTERNET|PAYMENTS)?$/, 'Flipkart'],
        [/^(?:AIRTEL|BHARTIAIRT?|BHARTIAIRTEL|AIRTELPREPAID|AIRTELRECHARGE)$/, 'Airtel'],
    ];
    const alias = known.find(([pattern]) => pattern.test(key)),
        label = alias ? alias[1] : catalogueMerchant(text)?.name || text.trim();
    const business = /shop|store|mart|enterprise|trader|limited|ltd|pvt/i.test(label);
    const person =
        !business &&
        (/^(?:md|mohd|mohammed|muhammad)\b/i.test(label) ||
            /^mr\b|^mrs\b|^ms\b/i.test(label) ||
            /\b(?:bera|biswa|biswas|majumd|majumdar|sarkar|bairagi|dutta|chowdhury|das)\b/i.test(label));
    const kind = /air india|airline|airways|indigo/i.test(label)
        ? 'airline'
        : /zomato|swiggy|cafe|restaurant|dhaba|kitchen|biryani|vegit|eatery/i.test(label)
          ? 'eatery'
          : person
            ? 'person'
            : 'shop';
    return { key: alias ? alias[1].toUpperCase() : key, label, kind };
}
// "Sent Rs.30 to  on 16-12-26" has no name; the date must never become a payee or a rule name.
function dateLikeText(text) {
    return /^(?:on|dt|dated)\b|\b\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}\b/i.test(text);
}
function validPayee(text) {
    return (
        text &&
        text.length <= 80 &&
        /[a-z]/i.test(text) &&
        !dateLikeText(text) &&
        !/(?:\[account\]|\[recipient\]|\[sender\]|^loan\b|^your\b|^a\/?c\b|^account\b|balance|(?<!private |pvt )\blimit\b|\blimite\b|not you|sms block|^\d|^(?:rs\.?|inr)\s*\d|^(?:rs|inr)\.?$|^http|\{payeeName\})/i.test(
            text,
        )
    );
}
function mandateToken(body) {
    if (!/\b(?:autopay|auto[- ]?debit|mandate)\b/i.test(body)) return null;
    const hit = body.match(
        /\b(?:Refer\s+UM|UM|Mandate|Ref(?:erence)?)\s*(?:no\.?|number|id)?\s*[:#.-]?\s*([a-z0-9]{8,64})\b/i,
    );
    return hit ? hit[1].toUpperCase() : null;
}
function extractPayee(body) {
    const mandatePayee =
        /\b(?:autopay|auto[- ]?debit|mandate)\b/i.test(body) &&
        body.match(
            /\b(?:autopay|auto[- ]?debit|mandate)\b[\s\S]{0,100}?\b(?:towards|for)\s+([^\r\n]+?)(?=\s+(?:is scheduled|scheduled|on|ref|refer|regards)\b|[.;]|$)/i,
        );
    if (mandatePayee && validPayee(mandatePayee[1].trim())) return payeeIdentity(mandatePayee[1].trim());
    const lines = body
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean),
        limit = lines.findIndex((line) => /^(?:avl|available)\.?\s*(?:limit|balance)/i.test(line));
    if (/\bcard\b/i.test(body) && limit > 0 && validPayee(lines[limit - 1])) return payeeIdentity(lines[limit - 1]);
    const hit = body.match(
        /\b(?:spent|paid|payment|purchase|card|used)\b[\s\S]{0,160}?\bat\s+([^\n;]+?)(?=\s+(?:on|using|via|with|ref|avl|available)\b|\s+for\s+(?:inr|rs\.?|₹)|\.|$)/i,
    );
    if (hit && validPayee(hit[1].trim())) return payeeIdentity(hit[1]);
    const upiTarget = body.match(/\bto\s+(?:UPI(?:\s+ID)?\s*[:.-]?\s*)?([a-z0-9][a-z0-9._-]*@[a-z][a-z0-9.-]*)/i);
    if (upiTarget) return payeeIdentity(upiTarget[1].replace(/[.;,]+$/, ''));
    // Wallet receipts: "your purchase of Google Play Recharge worth Rs.300 is successful".
    const purchase = body.match(/\byour purchase of\s+([^\n]+?)\s+worth\b/i);
    if (purchase && validPayee(purchase[1].trim())) return payeeIdentity(purchase[1].trim());
    // HDFC UPI puts the recipient on its own line: Sent Rs.160.00 / From HDFC Bank A/C *3696 / To NAME / On 19/12/26.
    const recipient = body
        .replace(/\b(Mr|Mrs|Ms)\./gi, '$1')
        .match(
            /\b(?:transferred to|transfer to|trf to|sent\b[^\n]{0,120}?\bto|sent\b[\s\S]{0,120}?\n\s*to)\s+([^\n]+?)(?=\s+(?:on|dt|via|ref(?:no|erence)?|a\/?c|ac|avl|available)\b|\s*\(|\.|$)/i,
        );
    if (recipient && validPayee(recipient[1].trim())) {
        return payeeIdentity(recipient[1]);
    }
    return otherBankPayee(body);
}

// Recipient wording used by other Indian banks, cards and wallets, taken from real SMS templates
// (public parser fixtures). Runs only when the rules above find nothing, so it never changes a payee
// those rules already read. Each pattern captures the recipient in group 1.
const OTHER_BANK_PAYEE_PATTERNS = [
    // VPA after to / towards / Cr. to / for linked: "to VPA amit.v@okicici(UPI", "towards 99999@bank."
    /\b(?:to|towards|cr\.?\s*to|for linked)\s+(?:VPA\s+)?([a-z0-9][a-z0-9._-]*@[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)*)/i,
    // Axis UPI: "UPI/P2M/64630485/SAI BHAKRI CENTRE Not you?"
    /\bUPI\/P2[AM]\/[^/\s]+\/([^\n]+?)(?=\s+(?:not you|sms block)|\n|$)/i,
    // ICICI, IDFC, IDBI: "on 09-May-26; Pune Metro credited."
    /;\s*(?:bal\s+(?:rs\.?|inr)\s*[\d,]+(?:\.\d+)?\s+)?([^;\n]+?)\s+credited\b/i,
    // HDFC funds transfer: "Info: FT - Dr - XXXXXXXXXX1498 - ANURAG JAIN."
    /\bInfo:\s*FT\s*-\s*Dr\s*-\s*\S+\s*-\s*([^.\n]+)/i,
    // IDFC NEFT/RTGS, South Indian UPI: "Info: NEFT/ IDFB0000X/NAME.", "Info:UPI/ICIC/2223/Demo Merchant on"
    /\bInfo:\s*(?:NEFT|RTGS|IMPS|UPI)\/\s*(?:[A-Z]{4}\/)?[^/\s]+\/([^.\n]+?)(?=\s+on\s+\d|\.|\n|$)/i,
    // HDFC NetBanking/AMC: "Info: EXAMPLEAMC/1000000000000221-XXXX."
    /\bInfo:\s*(?!(?:NEFT|RTGS|IMPS|UPI|FT)\b)([A-Za-z][A-Za-z0-9 &.]*?)\//i,
    // ICICI: "InfoACH*BAJAJ FINSERV EMI.", "InfoNACH*...", "InfoBIL*Auto Loan."
    /\bInfo(?:ACH|NACH|BIL)\*(?!NEFT\b)([^.*\n]+)/i,
    // ICICI prepaid card: "Info- SAMPLE CAFE."
    /\bInfo-\s*([^.\n]+)/i,
    // Canara, Bandhan: "towards UPI/429855559999/Swiggy.", "towards UPI/DR/D1230/Amazon Pa Value 16-NOV"
    /\btowards\s+UPI\/(?:DR\/)?[^/\s]+\/([^.\n]+?)(?=\s+value\b|\.|\n|$)/i,
    // Autopay: "towards Netflix Entertainment Ser for AutoPay", "towards EXAMPLE TECH UPI Autopay"
    /\btowards\s+([^\n]+?)\s+(?:for\s+AutoPay|UPI\s+Autopay)\b/i,
    // ICICI mandate: "raised by SAMPLE FUND MANAGER on 18-Jul-26"
    /\braised by\s+([^\n]+?)\s+on\b/i,
    // Bank of India: "and credited to SAI MISAL via UPI"
    /\bcredited to\s+(?!(?:a\/?c|acct|account)\b)([^\n]+?)\s+via\b/i,
    // Union Bank: "Fvg: RAHUL SHARMA Avl Bal"
    /\bFvg:\s*([^\n]+?)\s+Avl\b/i,
    // Yes Bank IMPS: "IMPS:600000000000/Mr SAMPLE NAME."
    /\bIMPS:\d+\/([^.\n]+)/i,
    // Yes Bank card on UPI: "@UPI_MOHAMMED AKRAM 23-08-2025"
    /@UPI_([^\n]+?)\s+\d{1,2}-\d{1,2}-\d{2,4}\b/i,
    // AU: "NEFT DR-AUBLN0000 -SAMPLE PAYEE"
    /\bNEFT DR-\S+\s+-([^\n]+)/i,
    // IndusInd ACH: "Ref-ACH DR INW PAY/0000WD2C/Grow.Bal"
    /\bACH DR INW PAY\/[^/\s]+\/([^.\n]+?)\.Bal\b/i,
    // South Indian: "DEBIT:Rs.983.75 SPICE KITCHEN MCT Bal:"
    /\bDEBIT:\s*(?:rs\.?|inr)\s*[\d,]+(?:\.\d+)?\s+([^\n]+?)\s+Bal:/i,
    // Axis account card: "debited from A/c no. XX1234 on BURGRILL 04-12-2025"
    /\bdebited from A\/c no\.\s*\S+\s+on\s+([^\n]+?)\s+\d{1,2}-\d{1,2}-\d{2,4}\b/i,
    // ICICI credit card: "spent using ICICI Bank Card XX0000 on 01-May-26 on ONYX BAR."
    /\bspent\b[^\n]{0,80}?\bon\s+\d{1,2}-[a-z]{3}-\d{2,4}\s+on\s+([^.\n]+)/i,
    // HDFC card with dots: "At ..SAMPLE CAFE HOUSE On 2026-11-22"
    /\bat\s+\.+\s*([^\n]+?)\s+on\s+\d/i,
    // HDFC debit card short form: "Spent Rs.2 From DAILY FRESH MART On 2025-12-16"
    /\bspent\s+(?:rs\.?|inr)\s*[\d,]+(?:\.\d+)?\s+from\s+(?!(?:hdfc|your|a\/?c|ac)\b)([^\n]+?)\s+on\s+\d/i,
    // Scapia/Federal reward SMS: "Your txn of ₹2,351.00 at Amazon on your"
    /\btxn of\b[^\n]{0,40}?\bat\s+([^\n]+?)\s+on\b/i,
    // Federal outgoing NEFT: "Nippon India Mutual Fund has received Rs 1000.00 from your A/c"
    /^\s*([A-Za-z][^\n]{1,60}?)\s+has received\s+(?:rs\.?|inr|₹)[\s\S]{0,40}?\bfrom your\b/i,
    // Debit card e-mandate: "payment of INR 199.00 for Netflix via e-mandate"
    /\bfor\s+([^\n]+?)\s+via e-mandate\b/i,
    // IDFC merchant: "is debited by INR 12,345.00 on 05-Aug-2026 13:34 for SamplePay Private Limited transaction."
    /\bdebited by\b[^\n]{0,80}?\bfor\s+([^\n]+?)\s+transaction\b/i,
    // PhonePe wallet: "via PhonePe wallet for SAMPLE KIRANA STORE."
    /\bpaid\b[^\n]{0,60}?\bwallet for\s+([^.\n]+)/i,
    // PNB debit card: "thru Debitcard XXXX0000 at Example Shop on 01-01-2026"
    /\bdebitcard\b[^\n]{0,40}?\bat\s+([^\n]+?)\s+on\b/i,
    // Generic "to NAME" after a debit word, ending at on <date>, from, thru, via, ;, (, .Ref/.RRN/. Avl
    // (Federal, Canara, PNB, Equitas, Indian Bank, HDFC NetBanking, HSBC, Paytm, slice, Jupiter, PhonePe, BOB "to:")
    /\b(?:paid|sent|transferred|debited|dr\.?|payment)\b[^\n]{0,120}?\bto\b\s*:?\s*(?!(?:a\/?c|acct|account|your|vpa)\b)([^\n]+?)(?=\s+on\s+(?:\d|[a-z]{3}\s+\d)|\s+from\b|\s+thru\b|\s+via\b|\s*;|\s*\(|\s*\.\s*(?:ref|rrn|upi|avl|bal|total|not)\b|\.(?:ref|rrn)|\s*,\s*upi\b)/i,
];

function otherBankPayee(body) {
    for (const pattern of OTHER_BANK_PAYEE_PATTERNS) {
        const hit = body.match(pattern);
        if (!hit) {
            continue;
        }
        const name = hit[1]
            .replace(/\.(?:ref|rrn)\b[\s\S]*$/i, '')
            .replace(/^\.+\s*/, '')
            .replace(/^(?:RAZ|PYU|PAYU|PAY)\*\s*/i, '')
            .replace(/\s{2,}/g, ' ')
            .replace(/[.,;:\s]+$/, '')
            .trim();
        const accountOnly = /^(?:a\/?c|acct|account)\b|^[x*]+\d|^\d+$/i.test(name);
        // UPI IDs may start with a mobile number, which validPayee would reject.
        if (name && !accountOnly && (/@/.test(name) || validPayee(name))) {
            return payeeIdentity(name);
        }
    }
    return null;
}
// UPI and bank transfers to a plain 2-4 word name ("RAVI CHAURASIA") count as People; business words keep it a merchant.
function personLikeName(label) {
    const name = String(label || '')
        .replace(/^(?:mr|mrs|ms|md|mohd|dr|shri|smt)\.?\s+/i, '')
        .trim();
    if (!/^[a-z]+(?:\s+[a-z]+){1,3}$/i.test(name)) {
        return false;
    }
    if (
        /\b(?:shop|store|stores|mart|enterprises?|traders?|trading|limited|ltd|pvt|private|services?|servi|cent(?:re|er)|fuels?|petroleum|medical|medicos?|pharma\w*|hospital|clinic|bank|travels?|tours?|agency|agencies|industries|foods?|hotel|restaurant|bazaa?r|electricals?|electronics|motors|automobiles|garments|jewell?ers|sweets|hardware|stationery|company|co|corporation|solutions|technologies|infotech|associates|and|the|rolls|kathi|bhandar|bhander|sanchar|saloon|salon|insuranc\w*|pg|golgappe?|globals?|motors?|dasakarma)\b/i.test(
            name,
        )
    ) {
        return false;
    }
    return !catalogueMerchant(name);
}
function cardPaymentReceipt(body) {
    return (
        /\bcredit\s+card\b/i.test(body) &&
        /\bpayment\b[\s\S]{0,100}\breceived\b[\s\S]{0,50}\b(?:towards|for|on)\b/i.test(body) &&
        !/\b(?:refund|reversal|cashback|failed|declined)\b/i.test(body)
    );
}
// A notification's title may be the bank ("HDFC Bank", "AX-HDFCBK") or just a headline
// ("₹500 paid to Ramesh"); then the posting app's name identifies the source instead.
function notificationSource(m) {
    const known = (value) => !!value && (!!lookupBank(value) || /\bbank\b|^sbi$/i.test(merchantIdentity(value).label));
    if (known(m.sender)) {
        return merchantIdentity(m.sender);
    }
    if (m.appLabel) {
        return merchantIdentity(m.appLabel);
    }
    return merchantIdentity(m.sender);
}
function describePayment(m) {
    m.debit = m.amount;
    m.source = m.channel === 'notification' ? notificationSource(m) : merchantIdentity(m.sender);
    m.sourceKind = /\bcard\b/i.test(m.body) || m.source.label === 'Scapia' ? 'card' : 'account';
    m.sourceCard = /\bscapia\b/i.test(m.body) && m.source.label !== 'Scapia' ? 'Scapia' : null;
    const instructionSource = m.body.match(/\bfrom\s+([xX*0-9]{4,})\s+to\s+bene/i);
    m.sourceAccount =
        (instructionSource ? instructionSource[1].replace(/\D/g, '').slice(-4) : null) ||
        accountToken(m.body) ||
        accountToken(m.body.replace(/\bcard\s*(?:no\.?|number)?\s*/gi, 'account '));
    m.reference = referenceToken(m.body);
    if (beneficiaryConfirmation(m.body)) {
        m.credit = 0;
        m.amount = 0;
        m.debit = 0;
        m.confirmationAmount = transactionAmount(m.body);
        m.sourceAccount = null;
    }
    m.payee = extractPayee(m.body);
    if (
        m.spendGroup === 5 &&
        m.payee &&
        (m.payee.kind === 'person' || (!/\bcard\b/i.test(m.body) && personLikeName(m.payee.label)))
    ) {
        m.spendGroup = 10;
    }
    m.isEmiRepayment =
        m.debit > 0 &&
        m.loan &&
        /\b(?:emi|repayment|repaid|instalment|installment)\b|standing instruction[\s\S]*\bloan\b/i.test(m.body);
    m.isBankTransfer =
        m.debit > 0 &&
        !m.loan &&
        /\b(?:transferred|transfer|sent\s+(?:rs\.?|inr|₹)|neft|imps|rtgs|trf to)\b/i.test(m.body);
    const target = m.body.match(
        /\b(?:transferred to|transfer to|to\s+(?:(?:your|bene(?:ficiary)?)\s+)?(?:a\/?c|account))\b[\s\S]{0,120}/i,
    );
    m.destinationAccount = destinationToken(m.body) || (target ? accountToken(target[0]) : null);
    const explicitOwn =
        m.isBankTransfer && /\b(?:self[- ]?transfer|own account|between (?:my|your|own) accounts)\b/i.test(m.body);
    const cardSettlement =
        m.debit > 0 &&
        !m.loan &&
        /\bcredit card\b[\s\S]{0,50}\b(?:payment|bill|repayment)\b|\bpayment\b[\s\S]{0,50}\bcredit card\b/i.test(
            m.body,
        );
    m.transferKind = explicitOwn ? 'own' : cardSettlement ? 'card-settlement' : m.isBankTransfer ? 'unmatched' : null;
    if (cardPaymentReceipt(m.body) && !m.isOtp) {
        m.cardSettlementAmount = transactionAmount(m.body);
        m.credit = 0;
        m.amount = 0;
        m.debit = 0;
        m.incomeType = null;
        m.transferKind = 'card-settlement';
        m.group = 14;
    }
    if (m.transferKind === 'own' || m.transferKind === 'card-settlement') {
        m.amount = 0;
        m.group = 14;
    }
    return m;
}
function reconcileTransactions(records) {
    records.forEach((m) => {
        m.detectedCredit = m.credit;
        m.detectedDebit = m.debit;
    });
    const kept = dropNotificationCopies(records);
    consolidateAlerts(kept);
    reconcileCardPayments(kept);
    return kept;
}
// One transaction can arrive several times: the bank SMS, the SMS app's notification, Truecaller's
// notification, the bank app's push. Copies match on amount, direction and time (within 5 minutes),
// with no conflicting account or reference, plus a shared account, reference, source or payee, or
// being the only candidate. The SMS wins whenever one exists; otherwise the first notification
// wins. Dropped copies are removed, and the winner keeps their keys (aliasKeys) so a correction
// made on a notification (such as Non-transaction SMS) stays on the SMS that replaces it.
function dropNotificationCopies(records) {
    const windowMs = 5 * 60000;
    const isNotification = (m) => m.channel === 'notification';
    if (!records.some(isNotification)) {
        return records;
    }
    const side = (m) => (m.debit > 0 ? 'debit' : m.credit > 0 ? 'credit' : '');
    const value = (m) => m.debit || m.credit;
    const conflict = (a, b) => !!a && !!b && a !== b;
    const compatible = (a, b) =>
        side(a) !== '' &&
        side(a) === side(b) &&
        Math.abs(value(a) - value(b)) < 0.005 &&
        Math.abs(a.date - b.date) <= windowMs &&
        !conflict(a.sourceAccount, b.sourceAccount) &&
        !conflict(a.reference, b.reference);
    const strong = (a, b) =>
        (!!a.sourceAccount && a.sourceAccount === b.sourceAccount) ||
        (!!a.reference && a.reference === b.reference) ||
        a.source?.key === b.source?.key ||
        (!!a.payee?.key && a.payee.key === b.payee?.key);
    // SMS first, then notifications oldest first: an SMS always becomes the kept copy.
    const ordered = [...records].sort((a, b) => {
        if (isNotification(a) !== isNotification(b)) {
            return isNotification(a) ? 1 : -1;
        }
        return a.date - b.date;
    });
    const winners = [];
    const dropped = new Set();
    for (const m of ordered) {
        if (!isNotification(m) || side(m) === '') {
            winners.push(m);
            continue;
        }
        const candidates = winners.filter((w) => !w.duplicate && compatible(w, m));
        const matches = candidates.filter((w) => strong(w, m));
        const winner = matches.length ? matches[0] : candidates.length === 1 ? candidates[0] : null;
        if (!winner) {
            winners.push(m);
            continue;
        }
        winner.aliasKeys = [...(winner.aliasKeys || []), recordKey(m)];
        winner.copySources = [...(winner.copySources || []), m.appLabel || m.sender];
        dropped.add(m);
    }
    return records.filter((m) => !dropped.has(m));
}
function consolidateAlerts(records) {
    const duplicate = (m, reason) => {
        m.duplicate = true;
        m.duplicateReason = reason;
        m.amount = 0;
        m.credit = 0;
    };
    const exact = new Map(),
        refs = new Map();
    for (const m of [...records].sort((a, b) => a.date - b.date)) {
        if (!m.debit && !m.credit) continue;
        const side = m.debit > 0 ? 'debit' : 'credit',
            value = m.debit || m.credit,
            body = m.body.toLowerCase().replace(/\s+/g, ' ').trim(),
            key = m.source.key + '|' + side + '|' + body;
        const same = exact.get(key);
        if (same && Math.abs(same.date - m.date) <= 2 * 86400000) {
            duplicate(m, 'Repeated identical alert');
            continue;
        }
        exact.set(key, m);
        if (m.reference) {
            const refKey = m.source.key + '|' + side + '|' + value + '|' + m.reference,
                prior = refs.get(refKey);
            if (prior && Math.abs(prior.date - m.date) <= 2 * 86400000) {
                duplicate(m, 'Repeated transaction reference');
                continue;
            }
            refs.set(refKey, m);
        }
    }
    const loanReceipts = records.filter(
        (m) => !m.duplicate && m.isEmiRepayment && /standing instruction[\s\S]*successfully executed/i.test(m.body),
    );
    for (const receipt of loanReceipts) {
        const candidates = records.filter(
            (m) =>
                m !== receipt &&
                !m.duplicate &&
                !m.isEmiRepayment &&
                m.isBankTransfer &&
                m.source.key === receipt.source.key &&
                m.sourceAccount &&
                m.sourceAccount === receipt.sourceAccount &&
                Math.abs(m.debit - receipt.debit) < 0.005 &&
                Math.abs(m.date - receipt.date) <= 30 * 60000,
        );
        if (candidates.length === 1) duplicate(candidates[0], 'Debit also confirmed by loan standing instruction');
    }
    // A merchant's own receipt ("Recharge of INR 349.00 is successful", Paytm "your purchase of ... worth Rs.300
    // is successful") repeats the bank or card debit for the same payment. Drop the receipt when exactly one
    // bank/card debit of the same amount from another sender is within 30 minutes; when several are, keep only
    // those paid to the same brand.
    const merchantReceipt =
        /recharge[\s\S]*(?:successful|completed)|\byour purchase of\b[\s\S]*\bworth\b[\s\S]*\bsuccessful\b/i;
    for (const receipt of records.filter((m) => !m.duplicate && m.debit > 0 && merchantReceipt.test(m.body))) {
        const provider = payeeIdentity(receipt.source.label),
            providerBrands = brandKeys(receipt.source.label);
        let candidates = records.filter(
            (m) =>
                m !== receipt &&
                !m.duplicate &&
                m.source.key !== receipt.source.key &&
                !merchantReceipt.test(m.body) &&
                Math.abs(m.debit - receipt.debit) < 0.005 &&
                Math.abs(m.date - receipt.date) <= 30 * 60000,
        );
        if (candidates.length > 1) {
            candidates = candidates.filter(
                (m) =>
                    m.payee?.key === provider.key ||
                    brandKeys(m.payee?.label || '').some((key) => providerBrands.includes(key)),
            );
        }
        if (candidates.length === 1) duplicate(receipt, 'Merchant receipt also reported by the bank or card');
    }
}
function budgetSpend(data) {
    return totalSpend(data);
}
function monthlyBudgetRecords(now = new Date()) {
    const start = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    return messages.filter((m) => m.date >= start && m.date <= now.getTime());
}

// A co-branded card app also sells travel: require a unique matching issuer receipt.
function reconcileCardPayments(records) {
    const receipts = records.filter((m) => m.cardSettlementAmount > 0 && !m.duplicate),
        debits = records.filter((m) => m.debit > 0 && !m.duplicate && !m.isOtp);
    const route = (debit, receipt) => {
        const key = String(debit.payee?.label || '')
            .replace(/[^a-z]/gi, '')
            .toLowerCase();
        return key === 'scapia'
            ? ['AXIS BANK', 'FEDERAL BANK'].includes(receipt.source.key)
            : key && merchantIdentity(debit.payee.label).key === receipt.source.key;
    };
    const same = (debit, receipt) =>
        Math.abs(debit.debit - receipt.cardSettlementAmount) < 0.005 &&
        Math.abs(debit.date - receipt.date) <= 2 * 86400000 &&
        route(debit, receipt);
    for (const debit of debits) {
        const matches = receipts.filter((r) => same(debit, r));
        if (matches.length !== 1 || debits.filter((d) => same(d, matches[0])).length !== 1) continue;
        debit.amount = 0;
        debit.transferKind = 'card-settlement';
        debit.group = 14;
        debit.settlementMatch = 'Matching issuer card-payment receipt';
    }
}
