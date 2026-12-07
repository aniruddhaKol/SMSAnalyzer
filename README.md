# SMSAnalyzer

Android SMS insights and local learning by **Aniruddha DuttaChowdhury** · **ADChowdhury**.

**Latest source version:** 0.2.9 · **Application ID:** `app.adc.smsanalyzer`

[Latest published APK](https://github.com/aniruddhaKol/SMSAnalyzer/releases/latest) · [Published v0.2.0 release notes](docs/release-v0.2.0.md) · [Screenshot details](docs/SCREENSHOTS.md)

Latest changes are described in [the v0.2.0 release notes](docs/release-v0.2.0.md) and [v0.1.174](docs/release-v0.1.174.md).

SMSAnalyzer reads permitted inbox messages on the device, identifies payments and credits, groups spending, and lets you correct classifications through a Learning Centre. The interface follows the TaskVilla Wood, Stone, Brick and BookShelves themes.

## Video

[![Watch the SMSAnalyzer demo video on YouTube](docs/video-thumbnail.jpg)](https://youtu.be/Qo0RJZTIqkY)

## Screenshots

These are actual v0.2.9 interface renders with **synthetic sample SMS** and a ₹50,000 sample budget, not a real inbox. Native Android system bars are not included. Select an image to see it at full resolution.

| Home overview · Wood | Top payee · Stone |
| --- | --- |
| <img src="docs/screenshots/home.png" alt="Home spending overview and monthly budget in the Wood theme" width="300"> | <img src="docs/screenshots/top-payee.png" alt="Aggregated Top payee list with matching-height dropdown and period toggle" width="300"> |

| Latest payments · Stone | Categories · Brick |
| --- | --- |
| <img src="docs/screenshots/latest-payments.png" alt="Individual outgoing payments ordered by transaction date, with the period toggle hidden" width="300"> | <img src="docs/screenshots/categories.png" alt="Category tags and debit and credit totals in the Brick theme" width="300"> |

| Trends · Wood | Settings · Stone |
| --- | --- |
| <img src="docs/screenshots/trends.png" alt="Expense trend with first-spend, budget-reached and current markers, and the Spend by source donut with Gross and Net tabs" width="300"> | <img src="docs/screenshots/settings.png" alt="Settings with default period, monthly budget, themes and training entry" width="300"> |

| Learning Centre · Wood |
| --- |
| <img src="docs/screenshots/learning-centre.png" alt="Learning progress and compact review and management controls" width="300"> |

## Features

- Home spending and credit summaries, previous-period comparison and monthly budget. Categories can be excluded from spending and the monthly budget; EMI and Transfers are excluded by default.
- **Top payee** aggregates identified recipients for All time or the selected period. **Latest payments** shows individual outgoing payments, newest first, with five more records per Load more action. Its period toggle is hidden; returning to Top payee restores the previous selection.
- Latest payments uses an extracted transaction date/time when supported and labels SMS received-time fallback. Existing duplicate and payment-treatment rules exclude duplicate notices, internal movements and non-payments.
- Category amounts, source SMS previews, spending trends, bill/OTP/spam estimates and bank/merchant icons.
- Learning Centre under Settings: correct recipients, categories, income and self-transfers; preview historical matches; save reusable rules or individual corrections; undo saved corrections; add custom categories.
- Owned accounts can be saved with account types and aliases, or detected from repeated source-account transaction evidence. Credit and debit cards are detected from repeated spend alerts on different days; they label spend sources but never take part in own-transfer matching. Your name is suggested from greetings in identity SMS (Aadhaar, CKYC, Income Tax, EPFO) and saved only after you confirm it. Internal transfers between verified owned accounts are excluded from both spending and income; uncertain transfers remain Others.
- An offline catalogue includes 1,520 institution entries, including historical names. Official logos are bundled where retrieved; other entries use neutral bank symbols. Bank and account-type selectors are alphabetically sorted.
- Bills due includes detected upcoming dates beyond the current week and opens the original SMS; bill rows use the 🧾 receipt icon.
- Trends: the Expense trend marks the first spend, the day the monthly budget was reached and today; tap a dot for its date, cumulative amount and budget percentage. **Spend by source** shows a donut of the current month's spend per card or account, with **Gross Spend** (every debit, including EMI, transfers and card-bill payments, excluding self transfers and duplicates) and **Net Spend** (spend as counted on Home) tabs. Home notice cards use painted icon edges and number glyph bounds for optical alignment.
- Conservative multipart reconstruction and related-message learning. Separate messages are not merged merely because they arrive together.
- Pull to refresh; long-press displayed SMS content to copy the full message. Dropdowns dismiss on outside taps. Buttons show a matching pressed bevel before activation.
- Categories uses a donut for SMS category-tag shares; Home uses expense amounts. Unified Travel and Food & Dining choices preserve existing corrections.
- Learning management provides Recipients, My accounts, Rules and Categories tabs. Custom categories support names, emoji and colours; default names remain fixed. Bill and flagged-SMS lists reuse category review/editing.
- Fast startup: Home opens from the saved analysis in about a second. When new SMS, rules or catalogue rows arrive, the saved analysis is shown at once and only the missing SMS are read; the full analysis then refreshes Home in the background. Large cache payloads are read in bounded chunks to avoid Android SQLite cursor limits.
- Merchant and payee lookups are indexed once per catalogue load, so a full analysis of about 5,000 SMS takes around a second on a current phone.
- Bank and merchant catalogues sync silently from a public Supabase catalogue at most once every 24 hours. Only the catalogue's last-updated time is sent; no SMS or personal data leaves the phone.

## Data and privacy

The Android shell requests **READ_SMS** and **INTERNET**. Internet is used only for the public bank/merchant catalogue sync; SMS are never uploaded. It does not request SMS-send permission. Original imported SMS are retained as plain JSON in a local SQLite archive in the app's private storage, protected by the Android app sandbox, device encryption and disabled app backup. Since v0.1.170 the archive is no longer encrypted with an Android Keystore key: inbox SMS are already readable by any app holding SMS permission, and per-message Keystore decryption made cold starts take over a minute. Rows written by earlier versions are converted once in the background after upgrading. Analysis and learning remain on the device. Refresh adds records without purging messages removed from the inbox. There is no automatic archive expiry.

Import runs on app open and pull to refresh. Messages deleted before their first import cannot be recovered. Uninstalling or clearing app data removes the local archive. The UI has no archive/export block; an export is performed only following an explicit request outside the app. Personal inboxes, learned recipient data, archives and signing keys are not included in this repository or release assets.

SMS interpretation is heuristic: unsupported wording, unclear ownership, transaction-date formats and overlapping alerts can affect results. The app keeps originals available for review. It does not send or delete inbox SMS.

## Attribution

Roboto Mono is included under the [SIL Open Font License](ui/assets/fonts/RobotoMono-OFL.txt). Bank and merchant marks identify transaction sources; they belong to their respective owners and do not imply endorsement. See [artwork attribution](ui/assets/brands/ATTRIBUTION.txt) and [retrieved sources](ui/assets/brands/sources.json). Bank directory data is from Razorpay IFSC under its [MIT licence](ui/assets/banks/IFSC-LICENSE.txt), supplemented with RBI directory names. See [bank catalogue/artwork provenance](ui/assets/banks/SOURCES.json) and [bank artwork attribution](ui/assets/banks/ATTRIBUTION.txt). TaskVilla-style themes and the ADChowdhury signature are reused at the author's direction.


## License

See the [SMSAnalyzer License](https://aniruddhakol.github.io/common/smsanalyzer/license.html) (PolyForm Noncommercial 1.0.0).
