# FollowAudit privacy policy

_Last updated: 2026-12-20. Applies to the FollowAudit browser extension (Chrome Web Store, Microsoft Edge Add-ons, Firefox Add-ons), the userscript and the console script._

FollowAudit does not collect, transmit, sell or share any personal data. It has no server, no account, no analytics and no tracking.

## What it does with your data

- **When it runs:** only after you click the FollowAudit button (or paste the script) on an Instagram or TikTok tab. The extension asks only for `activeTab` and `scripting`, so it cannot read or change any page until you click it on that tab.
- **Your lists:** the people you follow and who follow you are read from your own logged-in Instagram session, in that tab, and held in memory for the current run.
- **What is saved, and where:** the accounts you mark as protected, your last follower list (to show who left), the per-audit history, the activity log, a paused action queue and your interface settings. All of it is stored in that browser's `localStorage` for instagram.com or tiktok.com, on your device. Nothing is saved by the extension itself. **Settings → Clear audit history** removes the list, history and log; removing site data for instagram.com removes everything.
- **Network requests:** only to instagram.com (or tiktok.com), from your tab and with your existing session, the same requests Instagram's own web page makes. FollowAudit never sends your data anywhere else.
- **Cookies and tokens:** used by the browser for those same-origin requests. FollowAudit reads your numeric user ID and the request token right before a request; they are never stored, exported or logged.
- **Files you choose:** TikTok exports and Instagram's `pending_follow_requests.json` are read locally and never uploaded. Exports (CSV, Excel, JSON) are created in your browser and saved only where you save them.

## Contact

Questions or concerns: open an issue at <https://github.com/marquezinii/follow-audit/issues>, or a private [security advisory](https://github.com/marquezinii/follow-audit/security/advisories/new) for anything sensitive.
