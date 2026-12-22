# SMSAnalyzer

Android SMS insights and local learning by **Aniruddha DuttaChowdhury** · **ADChowdhury**.

**Latest version:** 0.2.24 · **Application ID:** `app.adc.smsanalyzer`

[Get it on Google Play](https://play.google.com/store/apps/details?id=app.adc.smsanalyzer) · [Screenshot details](docs/SCREENSHOTS.md)

SMSAnalyzer reads permitted inbox messages on the device, identifies payments and credits, groups spending, and lets you correct classifications through a Learning Centre. The interface comes in Sunset (the default) and the TaskVilla Wood, Stone, Brick and BookShelves themes.

## The philosophy behind SMSAnalyzer

SMSAnalyzer is built on two beliefs.

<table>
    <tr>
        <td width="50%" valign="top">
            <h3>🤝 Giving back to open source</h3>
            <p>
                Open source should not be a one-way street. As technology professionals, we
                benefit every day from free software, libraries and frameworks, and from the
                collective ingenuity of countless contributors. It matters just as much that
                we contribute back.
            </p>
            <p>
                SMSAnalyzer is a modest attempt to return that generosity: something
                meaningful, freely available and useful to the wider community, with no
                commercial aims.
            </p>
        </td>
        <td width="50%" valign="top">
            <h3>🔍 Finding intelligence in everyday data</h3>
            <p>
                An ordinary SMS inbox is a greatly underestimated store of information.
                Beneath seemingly mundane messages lie financial transactions, spending
                patterns, behavioural insights and everyday digital interactions.
            </p>
            <p>
                SMSAnalyzer shows how one often-overlooked source can become meaningful,
                actionable insight through classification, structured data extraction and
                thoughtful analytics, all while respecting your privacy.
            </p>
        </td>
    </tr>
</table>

> The point is not merely to build another app, but to show what is possible when
> curiosity, engineering and the spirit of open source come together.

<p align="center">
    <strong>Consume.&nbsp;&nbsp;·&nbsp;&nbsp;Create.&nbsp;&nbsp;·&nbsp;&nbsp;Contribute.</strong>
</p>

## Video

[![Watch the SMSAnalyzer demo video on YouTube](docs/video-thumbnail.jpg)](https://youtu.be/Qo0RJZTIqkY)

## Screenshots

Real v0.2.24 screens from the Android emulator in the new Sunset theme, using **synthetic sample SMS** and a ₹50,000 sample budget, not a real inbox. Select an image to see it at full resolution.

| Home overview · Sunset | Balance Sheet · Sunset |
| --- | --- |
| <img src="docs/screenshots/home.png" alt="Spent, previous period and monthly budget gauge" width="300"> | <img src="docs/screenshots/balance-sheet.png" alt="Receipts and payments for the month with Gross/Net toggle, then Expense trend" width="300"> |

| Spend by source · Sunset | Categories · Sunset |
| --- | --- |
| <img src="docs/screenshots/trends.png" alt="Source donut with Gross/Net tabs and Spend by weekday" width="300"> | <img src="docs/screenshots/categories.png" alt="Category share bars and category tiles" width="300"> |

| Upcoming dues · Sunset | Top payee · Sunset |
| --- | --- |
| <img src="docs/screenshots/upcoming-dues.png" alt="Detected recharges and bills, then Latest payments" width="300"> | <img src="docs/screenshots/top-payee.png" alt="Aggregated payees with category buttons" width="300"> |

| Settings · Sunset | Learning Centre · Sunset |
| --- | --- |
| <img src="docs/screenshots/settings.png" alt="Preferences, budget and the theme picker with Sunset selected" width="300"> | <img src="docs/screenshots/learning-centre.png" alt="Training progress and Accounts, Categories and Rules entries" width="300"> |

## Features

### 🔒 Private and free
- 📱 Every SMS is analysed on the phone. Nothing is uploaded; no sign-in or account.
- 🚫 No ads, analytics, tracking or subscriptions.
- ✋ Read-only: the app never sends, deletes, blocks or forwards SMS.

### 🏠 Home at a glance
- 💸 Spend and 💰 credits for any period, compared with the previous period.
- 🎯 Monthly budget with a live gauge and the amount left or over.
- 🏷️ Spend by category, ⏰ upcoming bills, 👥 top payees and 🧾 latest payments.
- 🔄 Pull to refresh; ⚡ Home opens from the saved analysis in about a second, even with thousands of SMS.

### 🤖 Automatic detection
- 💳 Payments and credits from bank, card, UPI and wallet alerts, with amount, payee and transaction date.
- 🏦 Bank accounts and 💳 credit/debit cards detected from repeated transactions.
- 🔁 Self transfers between your own accounts, matched by account, amount and reference, or by your bank's transfer SMS. Never counted as spend or income.
- 🧾 Credit-card bill payments kept under Transfers, so card spends are not counted twice.
- ♊ Duplicate alerts for one transaction are counted once.
- 🔐 OTPs never count as spend; 🚨 suspicious SMS are flagged as Spam & Fraud.
- 👤 Your name suggested from identity SMS (Aadhaar, CKYC and similar), saved only after you confirm.

### 🗂️ Categories
- 🍽️ Food & Dining, 🛒 Grocery, 🛍️ Shopping, 🎁 Orders, 🧾 Bills & Utilities, 📅 EMI, 🧭 Travel, 🎭 Entertainment, 🎓 Educational, ⚖️ Legal, 🏥 Healthcare, 📈 Investments, 🪙 Salary, 💱 Transfers and more.
- ➕ Custom categories with your own name, emoji and colour.
- 🧮 Any category can be excluded from spend and budget; EMI and Transfers are excluded by default.
- 📊 Category share donut; only categories with SMS are shown, plus Credits and Debits.

### 📈 Trends
- 📉 Expense trend marking first spend, the day the budget was reached and today. Tap a dot for details.
- 💳 Spend by source per card or account, with **Gross Spend** and **Net Spend** tabs.
- 📆 Weekday and category charts, and the top category of the period.

### 🧠 Learning Centre
- ✏️ Correct a payee, category, income or self transfer once; similar SMS follow your rule.
- 👀 Preview matching SMS before saving, and undo any saved correction.
- 🛠️ Manage recipients, accounts, rules and categories in one place.

### 🌐 Banks and merchants
- 🏛️ Offline catalogue of 1,500+ banks and institutions, with official logos where available.
- 🔄 Names and logos update silently from a public catalogue at most once a day. Only the last-update date is sent.

### 🎨 Look and feel
- 🌅 Sunset (default), 🪵 Wood, 🧱 Brick, 🪨 Stone and 📚 BookShelves themes.
- 📋 Long-press any SMS to copy it.

## Data and privacy

The Android shell requests **READ_SMS** and **INTERNET**. Internet is used only for the public bank/merchant catalogue sync; SMS are never uploaded. It does not request SMS-send permission. Original imported SMS are retained as plain JSON in a local SQLite archive in the app's private storage, protected by the Android app sandbox, device encryption and disabled app backup. Since v0.1.170 the archive is no longer encrypted with an Android Keystore key: inbox SMS are already readable by any app holding SMS permission, and per-message Keystore decryption made cold starts take over a minute. Rows written by earlier versions are converted once in the background after upgrading. Analysis and learning remain on the device. Refresh adds records without purging messages removed from the inbox. There is no automatic archive expiry.

Import runs on app open and pull to refresh. Messages deleted before their first import cannot be recovered. Uninstalling or clearing app data removes the local archive. The UI has no archive/export block; an export is performed only following an explicit request outside the app. Personal inboxes, learned recipient data, archives and signing keys are not included in this repository or release assets.

SMS interpretation is heuristic: unsupported wording, unclear ownership, transaction-date formats and overlapping alerts can affect results. The app keeps originals available for review. It does not send or delete inbox SMS.

## Attribution

Roboto Mono is included under the [SIL Open Font License](ui/assets/fonts/RobotoMono-OFL.txt). Bank and merchant marks identify transaction sources; they belong to their respective owners and do not imply endorsement. See [artwork attribution](ui/assets/brands/ATTRIBUTION.txt) and [retrieved sources](ui/assets/brands/sources.json). Bank directory data is from Razorpay IFSC under its [MIT licence](ui/assets/banks/IFSC-LICENSE.txt), supplemented with RBI directory names. See [bank catalogue/artwork provenance](ui/assets/banks/SOURCES.json) and [bank artwork attribution](ui/assets/banks/ATTRIBUTION.txt). TaskVilla-style themes and the ADChowdhury signature are reused at the author's direction.


## License

See the [SMSAnalyzer License](https://aniruddhakol.github.io/common/smsanalyzer/license.html) (PolyForm Noncommercial 1.0.0).
