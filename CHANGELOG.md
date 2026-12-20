# Changelog

All notable project changes are documented here.

## Unreleased

### Added

- Store-ready extension packages: one for the Chrome Web Store and Edge Add-ons, one for Firefox Add-ons, built from the same bundle with a manifest per browser, and 16, 32, 48 and 128 px icons.
- Release workflow: pushing a `vX.Y.Z` tag checks that it matches the version, runs the quality gate and publishes a GitHub Release with the store packages, a source package for the Firefox review, the userscript and the unpacked extension. `npm run release -- X.Y.Z` prepares the version, date and changelog.
- Install guide per browser in the README, a privacy policy (`PRIVACY.md`) and the store listing checklist (`STORE.md`).

### Changed

- Store extensions and the userscript update themselves, so they no longer show the “more than 45 days old” notice. Console copies and the unpacked extension still do.
- The unpacked extension zip is now built for Chromium browsers only; Firefox gets its own package through Firefox Add-ons.
- The website's extension link now says it is the Chrome or Edge extension for developer mode, in every language.

## 3.1.0 — 2026-11-18

### Added

- Resumable action queue: a confirmed queue is saved per account and can be resumed from the report after it pauses itself or the tab closes.
- Follow back from “You don’t follow back”, next to Remove.
- Sent follow requests: import `pending_follow_requests.json` from Instagram’s data download and cancel the requests you no longer want. Requests already accepted are dropped.
- Activity log of every action made through FollowAudit, with undo (follow again) for unfollows.
- Follower history: a chart of your follower count per audit and, for each audit, who arrived and who left.
- Filters (verified, private, no profile photo), Shift+click ranges, “select the first N”, clear selection, keyboard shortcuts (J/K/X/A/P/?) with a help dialog, compact density, and a profile preview beside the panel.
- Exports as Excel (`.xlsx`) and JSON alongside CSV.
- Userscript with a launcher button and automatic updates, and a Manifest V3 browser extension (`activeTab` + `scripting` only), both linked from the website.
- Safety: a no-op pre-check before each queue, ±30% pause variation, a doubled pause after a failure, a rolling hourly cap (40 by default), persisted pacing settings, and a notice when a console copy is more than 45 days old.
- Contract tests against anonymized Instagram response fixtures and a Playwright end-to-end suite in CI.
- Two new guides in English and Brazilian Portuguese: who unfollowed you on Instagram, and Instagram unfollow limits.
- Search and AI-search discoverability: one pre-rendered, crawlable website page per language (`/pt-br/`, `/es/`, `/fr/`, `/de/`) with self-canonicals, reciprocal `hreflang`, localized titles, descriptions and Open Graph data, `SoftwareApplication` structured data, a generated `sitemap.xml`, `robots.txt` and `llms.txt`.
- Four new FAQ answers in all languages (what FollowAudit is, how to see who doesn't follow you back, TikTok support, ban risk) and a README FAQ.
- Website checks for hreflang, canonical, structured data and English-string drift against the translations.
- Two long-form guides on how to see who doesn't follow you back on Instagram: English (`/guides/who-doesnt-follow-you-back-on-instagram/`) and Brazilian Portuguese (`/pt-br/guias/quem-nao-te-segue-de-volta-no-instagram/`). Each opens with a direct answer, has a numbered step block and a risk section (private endpoints, Instagram's terms, no ban guarantee), `Article` and `HowTo` structured data that mirror the visible steps, reciprocal `hreflang`, sitemap and `llms.txt` entries, and links from every landing page (the Spanish, French and German pages link to the English guide).
- Guide checks in `npm run check`: canonical and `hreflang` reciprocity, the shared Content-Security-Policy, resolvable local links and anchors, 40–60 word answers, and structured data that must match the visible steps and dates.

### Changed

- The website language menu is now a set of links; language is no longer swapped in the browser, which removes the flash of English. Returning visitors are still forwarded from the English root to their saved or browser language.
- Page titles and headlines now name Instagram.
- An HTML answer from Instagram now stops the queue with “Instagram answered in an unexpected way … get the latest version” instead of telling you to wait a few hours.

### Fixed

- Instagram unfollows and follower removals work again. Instagram now requires its `fb_dtsg` request token on write requests and, without it, answers HTTP 200 with its web page, which stopped the queue on the first account. FollowAudit now sends the token (and `jazoest`) like Instagram's own web client, and refuses to send the action if the token cannot be found.

## 3.0.0 — 2026-10-20

### Added

- New FollowAudit visual identity across the script, website, icons, social preview, and documentation.
- “Who unfollowed you”: each followers audit is compared with the previous local snapshot, with a dedicated view.
- Protected-list backup: export and import protected accounts as JSON.
- Minimize the panel into a floating pill and keep browsing while it works.
- One audit now loads Following and Followers together, once each, instead of re-downloading the opposite list for every scan.
- Time-left estimate while the action queue runs.
- Keyboard shortcut <kbd>/</kbd> to focus search; keystrokes no longer leak into the platform's shortcuts.
- Read-only TikTok audits from the official follower and following JSON export files, with automatic Instagram or TikTok mode selection.
- Website FAQ, feature overview, real product screenshots, Content-Security-Policy, and Open Graph image.
- Issue and pull-request templates, Dependabot, EditorConfig, and a CI check that `public/dist.js` matches the sources.

### Changed

- Rebuilt the interface as a side panel docked beside Instagram or TikTok that opens as an account report (both counts on a versus axis, ranked segments, then lists), with WCAG AA contrast in light and dark themes.
- Rebuilt the website around a versus layout that demonstrates the Following ↔ Followers matching, with real panel screenshots, a how-to-run guide, and an FAQ.
- Split the interface into focused modules (`ui/`, `storage.ts`, `preview.ts`).
- Embedded a Latin-subset WOFF2 font, shrinking the bundle from about 310 KB to about 130 KB.
- Large lists render in pages of 200 rows; progress no longer rebuilds the whole table.
- When the opposite list was already loaded in the session, Instagram scans reuse it instead of downloading it again.
- Updated development dependencies and resolved the reported `brace-expansion` advisory.

### Fixed

- The action queue now stops on rate limits (HTTP 429), session or challenge errors, HTTP 200 refusal bodies, and after three consecutive failures, instead of continuing to hit Instagram.
- Progress shows an indeterminate state instead of a misleading percentage when Instagram does not report a total.
- CSV downloads no longer revoke the file URL before the browser starts the download.
- Missing or expired profile pictures fall back to a neutral avatar.
- Running the script twice restores the existing panel instead of doing nothing.
- Followers removed through FollowAudit are no longer reported as having unfollowed you.
- An HTTP 200 web page (login or checkpoint) after an action now counts as a refusal instead of a success.
- Protection cannot change while a queue runs, and protected accounts are re-checked right before every action.
- "Select visible" selects only rows actually shown on screen.
- Copying the script now works in Safari, which requires the clipboard write inside the click.

## 2.1.0 — 2026-09-07

### Added

- Follower audits and explicitly confirmed follower removal alongside the existing following workflow.
- Independent review state for Following and Followers.

### Fixed

- Anchored hidden checkboxes to their rows so selecting the last account cannot scroll the overlay out of view.
- Bypassed stale browser and CDN caches when copying or previewing the distributable bundle.
- Stopped repeated pagination cursors before they can generate unnecessary Instagram requests.
- Cleared protected accounts from both action selections and recovered safely from unavailable local storage.

### Changed

- Moved live announcements from the account table to the concise audit status message.

## 2.0.0 — 2026-09-06

### Added

- Local-first review workspace mounted in Shadow DOM.
- Paginated following audit with payload validation and bounded read retries.
- Search, relationship views, protected accounts, CSV export, and local preview data.
- Explicitly confirmed, sequential, cancellable unfollow queue.
- Automated linting, tests, type checking, dependency audit, and production builds.

### Changed

- Rebuilt the application around browser-native APIs and zero runtime dependencies.
- Consolidated the codebase into three focused TypeScript modules.
- Reworked the project website, documentation, visual identity, and contributor guidance.
