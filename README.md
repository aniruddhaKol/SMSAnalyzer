# SMSAnalyzer

Android SMS insights and local learning by **Aniruddha DuttaChowdhury** · **ADChowdhury**.

**Latest source version:** 0.2.9 · **Application ID:** `app.adc.smsanalyzer`

[Latest published APK](https://github.com/aniruddhaKol/SMSAnalyzer/releases/latest) · [Published v0.2.0 release notes](docs/release-v0.2.0.md) · [Screenshot details](docs/SCREENSHOTS.md)

Latest changes are described in [the v0.2.0 release notes](docs/release-v0.2.0.md) and [v0.1.174](docs/release-v0.1.174.md).

SMSAnalyzer reads permitted inbox messages on the device, identifies payments and credits, groups spending, and lets you correct classifications through a Learning Centre. The interface follows the TaskVilla Wood, Stone, Brick and BookShelves themes.

## Video

[![SMSAnalyzer demo video](https://img.youtube.com/vi/Qo0RJZTIqkY/hqdefault.jpg)](https://youtu.be/Qo0RJZTIqkY)

[Watch the SMSAnalyzer demo on YouTube](https://youtu.be/Qo0RJZTIqkY)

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

## Install

The current source and latest published APK are v0.2.0, a non-debuggable release build. It detects cards, suggests your name for own-transfer matching, stops false unsaved-changes prompts in account editors and updates the help manual. Versions now use 0.x.0–0.x.49 before moving to the next minor version. v0.1.174 applied a newly downloaded bank/merchant catalogue before the background analysis, so a catalogue update needs one re-analysis instead of two. v0.1.173 kept Expense trend axis labels readable when spending is far over budget. v0.1.172 added Expense trend markers, the Spend by source donut and the receipt bill icon. v0.1.170 made startup fast in every case (about one second on a Galaxy S25 with about 5,300 SMS, previously up to 78 seconds) and stores the archive unencrypted. Analysis results are unchanged.

Download `smsanalyzer-v0.2.0.apk` from the [release](https://github.com/aniruddhaKol/SMSAnalyzer/releases/tag/v0.2.0), install it on Android 8.0/API 26 or newer, then grant SMS access when requested. Pull down on Home to refresh. Google Play Protect may block browser-downloaded APKs requesting SMS access; a valid signature does not guarantee installation approval.

Published APKs are release builds: they are not debuggable and WebView debugging is off. The released APK retains the existing signing identity for compatible updates. A locally rebuilt APK signed with a different key cannot replace that installation as an in-place update.

## Source layout

| Path | Purpose |
| --- | --- |
| `ui/` | HTML/CSS/JavaScript interface, classification, learning and assets |
| `android/src/` | Java WebView shell, local SQLite archive and catalogue sync |
| `android/res/` | Android resources and launcher artwork |
| `android/build.ps1` | Build, align and sign the APK; copies `ui/` into Android assets |
| `docs/screenshots/` | Eight synthetic-data screenshots embedded above |
| `scripts/` | Reproducible screenshot capture |

## Build

Requires Windows PowerShell, Android SDK platform 36/build-tools 36.0.0 and JDK 27 (the existing script uses `C:/jdk-27`). The SDK defaults to `%LOCALAPPDATA%/Android/Sdk`; set `ANDROID_HOME` to use another location.

```powershell
./android/build.ps1             # release APK (not debuggable)
./android/build.ps1 -DebugBuild # debuggable APK for USB/WebView debugging on a test phone
```

The script uses the existing local review keystore when present and generates a new local review key when it is absent. Signing files are ignored by Git. Keep the original key privately if producing updates for existing installations; generating another key changes signature compatibility. Output is written under `android/releases/v0.2.0/` (`-debug.apk` suffix for debug builds).

## Reproduce screenshots

Install Node.js, Playwright and Microsoft Edge, then run:

```powershell
npm install --no-save playwright
node scripts/capture-screenshots.cjs
```

Use `SCREENSHOT_BROWSER` to choose another installed Playwright Chromium channel. The script generates synthetic messages only; it never connects to a phone.

## Validation

The v0.2.0 release build was installed on Galaxy S25 over v0.1.173; Home opened in about 0.47 s. On an emulator with a fresh export of about 5,200 SMS, card detection added two credit cards and a debit card while every spend, credit, self-transfer and card-settlement total stayed identical. On an Android 16 emulator with about 4,900 SMS, a catalogue update with 218 merchant changes now runs one full re-analysis instead of two; the time from Home to updated merchants dropped from about 4.4 s to 3.3 s on the emulator. The v0.1.173 release build was installed on Galaxy S25; Home opened in about 0.4 s. Expense trend axis spacing was checked at about 114% and 380% of budget with synthetic data. The v0.1.172 release build was installed on Galaxy S25; Home opened in about 0.5 s, and the Spend by source Net total matched Home's spend exactly. The v0.1.171 release build was installed on Galaxy S25 over v0.1.170 and opened Home in about 0.45 s with a saved analysis; `run-as` access is refused. The v0.1.170 build was installed on Galaxy S25 as an in-place update with the existing signing certificate. With about 5,300 archived SMS, cold starts took about 0.9 s with a saved analysis, about 1.1 s after new SMS or a catalogue change, and about 1.2 s with no saved analysis. A full re-analysis produced output identical to v0.1.168 for every record. After the background conversion, every archived SMS matched its original fingerprint and the archive revision was unchanged.

The Android v0.1.66 build was installed on Galaxy S25 with the existing package and signing certificate. Live checks confirmed account editing/removal, saved-rule preservation, alphabetical selectors and upcoming-bill SMS previews. The notice-card alignment was checked against native screenshot pixels, including the visible SVG stroke and number glyphs. Device captures and inboxes are private and excluded from this repository.

With Node.js, Playwright and Microsoft Edge available, run:

```powershell
node scripts/verify-ui.cjs
node scripts/verify-category-replacement.cjs
node scripts/verify-payee-preview.cjs
node scripts/verify-owned-transfers.cjs
node scripts/verify-bank-accounts.cjs
node scripts/verify-overview-alerts.cjs
```

These synthetic regressions cover dropdown dismissal and period restoration, newest-category precedence and undo, fixed preview actions, ownership and duplicate guards, compact controls, account detection and removal confirmation, sorted selectors, upcoming dates and SMS pagination. Earlier archive/encryption (before v0.1.170) and native clipboard checks are documented in the [historical version guide](docs/v0.1.54-guide.md).

## Attribution

Roboto Mono is included under the [SIL Open Font License](ui/assets/fonts/RobotoMono-OFL.txt). Bank and merchant marks identify transaction sources; they belong to their respective owners and do not imply endorsement. See [artwork attribution](ui/assets/brands/ATTRIBUTION.txt) and [retrieved sources](ui/assets/brands/sources.json). Bank directory data is from Razorpay IFSC under its [MIT licence](ui/assets/banks/IFSC-LICENSE.txt), supplemented with RBI directory names. See [bank catalogue/artwork provenance](ui/assets/banks/SOURCES.json) and [bank artwork attribution](ui/assets/banks/ATTRIBUTION.txt). TaskVilla-style themes and the ADChowdhury signature are reused at the author's direction.


## License

Copyright © 2026 Aniruddha DuttaChowdhury.

Original project material is licensed under the **PolyForm Noncommercial License 1.0.0**. Personal, academic, research, educational and other qualifying noncommercial uses, modifications and redistribution are permitted in accordance with its terms. Commercial uses outside those permissions require separate authorization from the copyright holder.

Anyone redistributing covered software, including within another application, must pass along the license terms or their URL and all applicable Required Notices identifying the original author, project and source repository. This license does not require publication of the modified application's source code.

For complete terms, see [LICENSE.md](LICENSE.md). Third-party software, libraries, fonts, data and artwork remain subject to their respective licenses; see [third-party notices and unresolved permissions](THIRD-PARTY-NOTICES.md).

### Redistribution attribution example

For an application derived from `SMSAnalyzer`, accompany the distributed software with the license terms or their URL and these notices, for example in licensing documents or an attribution file:

```text
Based on: SMSAnalyzer
Required Notice: Copyright © 2026 Aniruddha DuttaChowdhury.
Required Notice: Original Author: Aniruddha DuttaChowdhury.
Required Notice: Original Project: SMSAnalyzer.
Required Notice: Original Source: https://github.com/aniruddhaKol/SMSAnalyzer
License: PolyForm Noncommercial License 1.0.0
License terms: https://polyformproject.org/licenses/noncommercial/1.0.0
```

An About screen acknowledgment is encouraged. The standard license does not impose separate app-store attribution or UI-branding requirements, or require public disclosure of modified source code.
