# Privacy Policy — Go Private Quickly (GPQ)

**Last updated:** December 1, 2026

## The short version

Go Private Quickly does not collect, store, transmit, sell, share, or
otherwise process any personal data. No analytics. No tracking. No
telemetry. No network requests at all. It asks your browser for no
permissions and stores nothing.

If you're the kind of person who only reads the short version, you're
done. Thanks for caring about privacy.

## The slightly longer version

I built Go Private Quickly because I wanted a single-click way to open
a new private/incognito window. That is the entire purpose of the
extension. GPQ has no settings, on any browser, and nothing to
remember: it stores nothing on your device and sends nothing anywhere.

## What GPQ collects

Nothing.

## What GPQ stores on your device

Nothing, from version 1.2.2 on Firefox and 1.3.1 on the Chromium
browsers.

Earlier versions stored one tiny value: an `onboardingShown` flag
(`true` / `false`) in `chrome.storage.local`, remembering that the
one-time welcome page had been shown. It never left your browser, was
not synced, and said nothing about what you browse. If you installed an
earlier version, that flag may remain in your browser's local extension
storage until you remove the extension; current versions no longer have
the permission to read or write it.

## What GPQ transmits

Nothing. There are no network requests in the extension's code. No
`fetch`, no `XMLHttpRequest`, no WebSocket, no image beacons, no
third-party SDKs, no remote scripts, no CDN, no Google Fonts.
Nothing.

If you want technical confirmation, the extension's permissions list
in your browser's extension manager will show that GPQ requests no
permissions and no host permissions at all — your browser itself
won't let it read or transmit page data even if it wanted to.

The only "external" links you'll see are in the onboarding page —
links to this website and a `mailto:` link to the support email. Those
links only do anything when *you* click them. Until then, no requests
are made.

## What permissions GPQ requests, and why

None, on every browser — Firefox and the Chromium browsers (Chrome,
Edge, Brave, Arc, Vivaldi, etc.) alike. GPQ has no options page and
syncs nothing. (Versions before Firefox 1.2.2 and Chromium 1.3.1
requested one permission, `"storage"`, for the first-run flag described
above.)

GPQ never changes any browser settings, so your security protections —
Safe Browsing, phishing and malware protection, certificate and HTTPS
checks, browser updates, download scanning, and your password manager —
are never touched.

GPQ does not request, and does not have access to:

- Your browsing history
- Your tabs' URLs or content
- Your cookies, cache, or downloads
- Your bookmarks
- Any specific websites (no host permissions)
- Your location, microphone, camera, or any other sensor
- Any VPN software, installed applications, or other extensions
- Anything else

## Third parties

There are no third parties. No analytics provider, no error-reporting
service, no payment processor, no ad network, no CDN. GPQ is a single
self-contained extension with no external dependencies at runtime.

## Children

GPQ doesn't collect anything from anyone, so there's nothing
child-specific to disclose. It's safe for any age group that's old
enough to use a web browser.

## Changes to this policy

If this policy ever changes, the updated version will live at the same
URL ([codecraftedapps.com/extensions/go-private-quickly/privacy.html](https://codecraftedapps.com/extensions/go-private-quickly/privacy.html))
with a new "Last updated" date at the top. Material changes will be
called out in the changelog of any release that introduces them.

## Contact

If you have a privacy question or want to verify any of the above,
email me at [support@codecraftedapps.com](mailto:support@codecraftedapps.com).
