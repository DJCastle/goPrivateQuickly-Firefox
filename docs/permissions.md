# Permissions & Reviewer Notes — Go Private Quickly (Firefox)

This document explains what the extension requests from the browser (nothing)
and why. It is written for store reviewers and privacy-conscious users. The
canonical privacy policy is [`../PRIVACY.md`](../PRIVACY.md).

## Final permission list

This repository ships the **Firefox** build.

**None.** The manifest has no `permissions` key. The extension stores nothing.

No host permissions. No `tabs`, `activeTab`, `cookies`, `downloads`,
`bookmarks`, `history`, `management`, `proxy`, `webRequest`,
`declarativeNetRequest`, `nativeMessaging`, or clipboard permissions.

Firefox does **not** request `privacy`. Firefox's `BrowserSetting` API has no
private-session scope, so the extension never mutates global privacy config. The
Firefox build therefore offers no Hardened Private Mode at all — it only opens
private windows, one click from the toolbar.

> The Chromium build (also permission-free, from its 1.3.1 release) ships from
> a separate repository:
> [goPrivateQuickly-Chromium](https://github.com/DJCastle/goPrivateQuickly-Chromium).

## Reviewer note — why `storage` was removed in 1.2.2

Versions up to 1.2.1 requested `storage` for a single `onboardingShown` boolean,
so the one-time welcome page wouldn't re-open. The browser already sends
`runtime.onInstalled` with reason `"install"` once per installation, so the flag
did no work, and the permission went with it. Removing a permission needs no
user re-consent.

`"incognito": "spanning"` is a manifest key, not a permission: one extension
instance serves normal and private windows.

## What this build never changes

The Firefox build changes no browser settings at all — it only opens private
windows. Security protections are never read or written: Safe Browsing,
phishing/malware protection, certificate validation, HTTPS protections,
browser-update checks, download scanning, password-manager protections, and
autofill. (The Chromium build, which dropped its Hardened Mode in
1.3.0, changes no settings either.)

## No remote code, no network

All code ships in the package. There is no `eval`, no `new Function`, no remote
script loading, no `fetch`/`XMLHttpRequest`/WebSocket, no analytics, telemetry,
or crash reporting. Pages run under an explicit strict CSP
(`script-src 'self'; object-src 'self'`).
