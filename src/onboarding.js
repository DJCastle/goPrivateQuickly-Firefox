// Go Private Quickly — onboarding page
//
// Opened automatically on first install (chrome.runtime.onInstalled).
// Detects whether the user has enabled GPQ in private windows and walks them
// through enabling it if not.
//
// Detection: chrome.extension.isAllowedIncognitoAccess() returns a
// Promise<boolean>.
//
// A third state: the background script opens this page with ?reason=blocked
// when GPQ is allowed in private windows but Firefox still refused to open
// one — private browsing is turned off for this browser (an organization's
// policy, parental controls). The setup steps can't help there, so the page
// says what happened instead of "You're all set."
//
// Opening the settings page: Firefox does not let an extension open
// about:addons — neither a plain link nor chrome.tabs.create is allowed to
// load it. So the page never tries; it gives the menu route and a copyable
// address instead, and the user opens the Add-ons page themselves.

const SETTINGS_URL = "about:addons";
const OPENED_BECAUSE_BLOCKED =
  new URLSearchParams(location.search).get("reason") === "blocked";

const pendingEl = document.getElementById("permission-pending");
const grantedEl = document.getElementById("permission-granted");
const blockedEl = document.getElementById("permission-blocked");
const missingEl = document.getElementById("permission-missing");
const urlEl = document.getElementById("settings-url");
const copyBtn = document.getElementById("copy-url");
const recheckBtn = document.getElementById("recheck");

urlEl.textContent = SETTINGS_URL;

function showSection(el) {
  for (const node of [pendingEl, grantedEl, blockedEl, missingEl]) {
    node.hidden = node !== el;
  }
}

async function refreshPermissionStatus() {
  showSection(pendingEl);
  try {
    const allowed = await chrome.extension.isAllowedIncognitoAccess();
    if (!allowed) showSection(missingEl);
    else showSection(OPENED_BECAUSE_BLOCKED ? blockedEl : grantedEl);
  } catch {
    // API unavailable for some reason — show the instructions as a
    // safe default so the user can still proceed manually.
    showSection(missingEl);
  }
}

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SETTINGS_URL);
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = original; }, 1500);
  } catch {
    // Clipboard write can fail in private contexts or if the document
    // isn't focused. Fall back to selecting the URL so the user can
    // copy manually.
    const range = document.createRange();
    range.selectNodeContents(urlEl);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
});

recheckBtn.addEventListener("click", refreshPermissionStatus);

refreshPermissionStatus();
