// Go Private Quickly — onboarding page
//
// Opened automatically on first install (chrome.runtime.onInstalled).
// Detects whether the user has enabled GPQ in private windows and walks them
// through enabling it if not.
//
// Detection: chrome.extension.isAllowedIncognitoAccess() returns a
// Promise<boolean>.
//
// Opening the settings page: Firefox does not let an extension open
// about:addons — neither a plain link nor chrome.tabs.create is allowed to
// load it. So the page never tries; it gives the menu route and a copyable
// address instead, and the user opens the Add-ons page themselves.

const SETTINGS_URL = "about:addons";

const pendingEl = document.getElementById("permission-pending");
const grantedEl = document.getElementById("permission-granted");
const missingEl = document.getElementById("permission-missing");
const urlEl = document.getElementById("settings-url");
const copyBtn = document.getElementById("copy-url");
const recheckBtn = document.getElementById("recheck");

urlEl.textContent = SETTINGS_URL;

function showSection(el) {
  for (const node of [pendingEl, grantedEl, missingEl]) {
    node.hidden = node !== el;
  }
}

async function refreshPermissionStatus() {
  showSection(pendingEl);
  try {
    const allowed = await chrome.extension.isAllowedIncognitoAccess();
    showSection(allowed ? grantedEl : missingEl);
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
