// Go Private Quickly — background script
//
// Responsibilities:
//   - Toolbar click opens a new private window.
//   - Each window's toolbar icon shows whether that window is private
//     (muted silver mask when private, colorful otherwise).
//   - On first install, open the onboarding page once.
//
// The toolbar click opens a private window directly — this build has no popup.
// Firefox has no private-session scope, so Hardened Private Mode isn't offered
// here, which leaves a single private-window action with no chooser to wrap it.
//
// Firefox requires the extension to be allowed in private windows before it can
// open one programmatically. If that access hasn't been granted yet, the click
// opens onboarding (which walks the user through enabling it) rather than
// failing silently. If access is granted and Firefox still refuses, the click
// opens onboarding in its "private windows are turned off" state.
//
// Notes:
//   - This runs as a non-persistent event page on Firefox. The same `chrome.*`
//     surface used here is available there.
//   - The event page can be unloaded when idle — never cache state in module
//     scope. Every event handler re-derives state from the browser.

// Ships a single icon style ("venetian-mask"). To add more styles
// later, drop additional <style>/ folders under src/icons/.
const ICON_STYLE = "venetian-mask";

const INACTIVE_ICONS = {
  16: `icons/${ICON_STYLE}/icon-16.png`,
  32: `icons/${ICON_STYLE}/icon-32.png`,
  48: `icons/${ICON_STYLE}/icon-48.png`,
  128: `icons/${ICON_STYLE}/icon-128.png`,
};

const ACTIVE_ICONS = {
  16: `icons/${ICON_STYLE}/icon-active-16.png`,
  32: `icons/${ICON_STYLE}/icon-active-32.png`,
  48: `icons/${ICON_STYLE}/icon-active-48.png`,
  128: `icons/${ICON_STYLE}/icon-active-128.png`,
};

// Firefox lets an extension set the toolbar icon per window (`windowId`), so
// each window carries its own icon: a normal window never shows the private
// mask just because a private window has focus. A window's privacy never
// changes after it opens, so the icon is set once when the window is created.
async function setIconForWindow(win) {
  try {
    await chrome.action.setIcon({
      path: win.incognito ? ACTIVE_ICONS : INACTIVE_ICONS,
      windowId: win.id,
    });
  } catch {
    // setIcon can throw if the window closed in the meantime. Safe to ignore.
  }
}

async function setIconsForAllWindows() {
  try {
    const windows = await chrome.windows.getAll();
    await Promise.all(windows.map(setIconForWindow));
  } catch {
    // getAll can throw briefly during shutdown. Safe to ignore — the next
    // startup will set the icons again.
  }
}

chrome.windows.onCreated.addListener(setIconForWindow);

// Run at event-page startup to cover windows that were already open when the
// extension loaded (install, update, browser start, or being allowed in
// private windows, which reloads the extension).
setIconsForAllWindows();

// ---- Toolbar click: open a private window ------------------------------

// `reason` tells the page why it was opened: "blocked" means GPQ is allowed in
// private windows but Firefox still refused to open one.
async function openOnboarding(reason) {
  const page = reason ? `onboarding.html?reason=${reason}` : "onboarding.html";
  try {
    await chrome.tabs.create({ url: chrome.runtime.getURL(page) });
  } catch (err) {
    console.warn("Go Private Quickly: could not open onboarding —", err);
  }
}

chrome.action.onClicked.addListener(async () => {
  // Firefox won't let an extension open a private window unless it's allowed in
  // private windows. Check first; if not allowed, send the user to onboarding.
  let allowed = false;
  try {
    allowed = await chrome.extension.isAllowedIncognitoAccess();
  } catch {
    allowed = false;
  }
  if (!allowed) {
    await openOnboarding();
    return;
  }

  try {
    await chrome.windows.create({ incognito: true });
  } catch (err) {
    // Access was granted but the window still failed — in practice private
    // browsing is turned off for this Firefox (an organization's policy or
    // parental controls). Say so, rather than showing "You're all set."
    console.warn("Go Private Quickly: could not open private window —", err);
    await openOnboarding("blocked");
  }
});

// ---- First-install onboarding ------------------------------------------

const ONBOARDING_SHOWN_KEY = "onboardingShown";

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason !== "install") return;
  try {
    const res = await chrome.storage.local.get({ [ONBOARDING_SHOWN_KEY]: false });
    if (res[ONBOARDING_SHOWN_KEY]) return;
    await chrome.storage.local.set({ [ONBOARDING_SHOWN_KEY]: true });
  } catch {
    // If storage is unavailable, still show onboarding — the worst
    // case is the user sees it twice on a future reinstall.
  }
  try {
    await chrome.tabs.create({ url: chrome.runtime.getURL("onboarding.html") });
  } catch (err) {
    console.warn("Go Private Quickly: could not open onboarding —", err);
  }
});
