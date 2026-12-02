# Testing Checklist — Go Private Quickly (Firefox)

Manual checklist. Run before every store submission. (There is no automated
suite; CI checks that the package builds.)

## Build

```
node build.mjs
# load dist/firefox/ as a temporary add-on in Firefox (about:debugging)
```

## Browsers to cover

- [ ] Firefox (current stable)
- [ ] Firefox ESR (if available)

## Functional tests

- [ ] Clicking the toolbar icon opens a new private window immediately — there
      is no popup.
- [ ] The toolbar icon reflects each window's own state: with a normal and a
      private window side by side, the private one shows the private-state
      mask and the normal one keeps the normal mask, whichever has focus.
- [ ] Windows that were already open when the extension loads (browser start,
      update, after "Run in Private Windows: Allow") show the right icon.
- [ ] If GPQ is **not yet allowed in private windows**, clicking the icon opens
      the onboarding page instead of failing silently.
- [ ] After setting "Run in Private Windows: Allow," clicking the icon opens a
      private window.
- [ ] With private browsing turned off by policy (`DisablePrivateBrowsing`) and
      GPQ allowed in private windows, clicking the icon opens the welcome page
      in its "Private windows are turned off in this browser" state — not
      "You're all set."
- [ ] Multiple private windows can be opened safely; repeated clicks don't error.
- [ ] Normal (non-private) browsing settings remain unchanged throughout.

## Onboarding

- [ ] On first install the welcome page opens automatically (once).
- [ ] Step 1 gives the menu route and a copyable `about:addons`; **Copy** puts
      it on the clipboard. (There is no "open" button: Firefox does not let an
      extension open `about:addons`.)
- [ ] After setting "Run in Private Windows: Allow," **Re-check** flips the page
      to the "You're all set" state.

## Privacy & data hygiene

- [ ] No external network requests anywhere (DevTools → Network, background +
      onboarding).
- [ ] No private-window URLs are stored in sync/local/session storage.
- [ ] No private-window URLs appear in console logs.
- [ ] No remote resources (scripts, fonts, images) are loaded.
- [ ] The installed add-on lists no permissions (`about:addons` → Go Private
      Quickly → Permissions and data), and its extension storage is empty.
- [ ] Updating from 1.2.1 does not re-open the welcome page and shows no
      permission prompt.

## Accessibility

- [ ] Onboarding controls are reachable and labeled for screen readers.
