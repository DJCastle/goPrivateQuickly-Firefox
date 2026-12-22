# Firefox Add-ons (AMO) — Listing Copy

> **Do not paste this before version 1.2.2 is live in the store.** It says the extension asks for no permissions and stores nothing. That is true of 1.2.2; the version in the store today asks for `storage`.

This document is structured so you can copy-paste each field straight
into the Firefox Add-ons developer hub
(addons.mozilla.org/developers/). AMO uses different field names than
the Chrome Web Store and has different limits.

---

## Release notes — 1.2.2

> Go Private Quickly now requests no permissions at all and stores nothing. Each window's toolbar icon shows its own state, so a normal window never shows the private mask. The welcome page's setup step no longer relies on a button Firefox doesn't allow, and it now tells you plainly when private windows are turned off on your computer.

## Add-on name

> Go Private Quickly

_AMO suggests keeping names under 50 chars. Currently: 22._

## Summary (short description)

> One click opens a fresh private window, right from your toolbar. Free, open source, and genuinely zero-tracking — no analytics, no network requests, nothing collected.

_AMO summary is shown in search results. Max 250 chars. Currently: 165._

## Categories

- **Primary:** Privacy & Security
- **Secondary:** Other

## Tags

> privacy

_AMO now offers only a fixed tag list; "privacy" is the one honest fit ("security" would overstate it)._

## Description

Plain text — reads human and pastes cleanly into AMO (it auto-links the URLs).

```
Go Private Quickly does one small thing and tries to do it well: it puts a button in your toolbar that opens a new private window. Click the icon, you're private. That's the whole idea.

I built it because I open private windows all day and wanted it to be one click instead of a trip through a menu — and because I wanted something that stayed out of the way and didn't quietly phone home. This one never connects to the internet at all.

WHAT YOU GET
- One click to a new private window, straight from the toolbar.
- A toolbar icon that quietly shows whether the window you're in is private.
- It changes no browser settings. It opens the window and stays out of the way.

WHAT IT HONESTLY DOES NOT DO (I'd rather set expectations than oversell)
- It's not a VPN. Your network, ISP, employer, or school can still see the sites you visit.
- It doesn't hide your IP, block ads or trackers, or make you anonymous.
- It doesn't touch your normal browsing or clear anything.

If you want real anonymity, use Tor. For network privacy, a reputable VPN. For tracker blocking, uBlock Origin or Firefox's built-in protection. GPQ plays nicely alongside all of them — it just gets you into a private window faster.

PRIVACY, FOR REAL
- No data collection. None.
- No analytics, no telemetry, no error reporting.
- Zero network requests — the extension never connects to the internet, period.
- It requests no permissions at all and stores nothing.
- No third-party code, no CDNs, no remote scripts. It's open source, so you can read every line.

ONE-TIME SETUP
Firefox sensibly won't let an extension switch itself on in private windows. The first time you install, a short welcome page walks you through flipping that one switch. You only do it once.

Open source under the MIT License: https://github.com/DJCastle/goPrivateQuickly-Firefox
Questions or problems: support@codecraftedapps.com
```

## Privacy policy URL

> https://codecraftedapps.com/extensions/go-private-quickly/privacy.html

## Support email

> support@codecraftedapps.com

## Support website

> https://codecraftedapps.com/extensions/go-private-quickly/support.html

## Homepage URL

> https://codecraftedapps.com/extensions/go-private-quickly/

## Add-on type / license

- **License:** MIT License (already declared in manifest's
  `browser_specific_settings.gecko` block is optional for this; AMO
  asks separately during submission).

## Screenshots (up to 10; AMO recommends at least 4)

No screenshot files are kept in this folder at the moment. The three that were
here showed the 1.0.0 popup and Hardened Private Mode, both since removed, and
were deleted in 1.2.2.

The live listing carries three screenshots, with these captions:

1. "One click opens a fresh Firefox Private Browsing window — straight from
   your toolbar." (toolbar icon in a private window: silver mask)
2. "A one-time welcome page walks you through the single setup step. That's
   it." (the welcome page in its setup state)
3. "Your toolbar icon shows where you are: full-color in a normal window,
   dimmed silver in a private one." (toolbar icon in a normal window)

**Screenshot 2 must be retaken for 1.2.2.** The one on the listing predates
1.2.1: it still describes the icon colors in reverse and shows the "Open
Add-ons settings" button that 1.2.2 removed. Capture from a clean Firefox
profile so no account, bookmarks or other add-ons appear, save the new files
here, and upload them. AMO accepts native size as-is and displays it scaled —
no resizing needed.

## Notes for AMO reviewers (paste into "Notes to reviewer" field)

```
This extension is a single-purpose tool: a one-click way to open a
new private/incognito window.

PERMISSIONS

None. The manifest has no "permissions" key and the extension stores
nothing. ("storage" was requested up to 1.2.1 for a first-run flag and
was removed in 1.2.2: runtime.onInstalled with reason "install" already
fires once per installation.)

"incognito": "spanning" is set so the same extension instance serves
both normal and private windows.

The extension changes no browser settings — it only opens private
windows.

No host permissions, no content scripts, no tabs permission, no
activeTab. The extension does not read, modify, or inject anything
into any web page.

NETWORK

The extension makes ZERO network requests. There is no `fetch`,
`XMLHttpRequest`, WebSocket, EventSource, image beacon, external
font, CDN, or third-party SDK in the package. You can verify this in
the source files under src/ — the shipped .js files are short, vanilla,
and self-contained: background.js and onboarding.js.

OUTBOUND LINKS

The onboarding page contains three outbound links:
- https://codecraftedapps.com/extensions/go-private-quickly/ (twice: the
  product page)
- mailto:support@codecraftedapps.com (support email)

All only activate when the user clicks them.

SOURCE

The unminified source matches the submitted package and is publicly
available at https://github.com/DJCastle/goPrivateQuickly-Firefox
(extension files at the repo root). The build pipeline is a
zero-dependency Node script (build.mjs) that drops manifest.json at the
package root and copies src/ to dist/firefox/. Nothing is transformed.

If you have questions, please contact
support@codecraftedapps.com.
```

## Pricing

> Free
