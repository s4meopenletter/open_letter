"use strict";
(() => {
  const formUrl = window.OPEN_LETTER_CONFIG?.formUrl;
  if (typeof formUrl === "string" && formUrl.trim()) {
    try {
      const url = new URL(formUrl);
      const allowed = url.protocol === "https:" && !url.username && !url.password &&
        ((url.hostname === "forms.gle" && url.pathname.length > 1) ||
        (url.hostname === "docs.google.com" && url.pathname.startsWith("/forms/")));
      if (allowed) {
        const link = document.getElementById("form-link");
        link.href = url.href;
        link.rel = "noreferrer";
        document.getElementById("signing-action").hidden = false;
        document.getElementById("signing-privacy").hidden = false;
        document.getElementById("signing-status").textContent =
          "Read and support the letter? Submit your details using our Google Form.";
      }
    } catch { /* Missing or invalid configuration leaves signing closed. */ }
  }

  const entries = window.OPEN_LETTER_SIGNATORIES;
  if (!Array.isArray(entries)) return;
  const list = document.getElementById("signatories-list");
  const fragment = document.createDocumentFragment();
  for (const entry of entries) {
    // Fail closed on malformed records. This is not a substitute for reviewing the public file.
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
    const keys = Object.keys(entry);
    if (keys.length !== 2 || !keys.includes("name") || !keys.includes("publicTitle")) continue;
    if (typeof entry.name !== "string" || typeof entry.publicTitle !== "string") continue;
    if (!entry.name.trim() || !entry.publicTitle.trim()) continue;
    const item = document.createElement("li");
    item.textContent = `${entry.name.trim()}, ${entry.publicTitle.trim()}`;
    fragment.append(item);
  }
  if (fragment.childNodes.length) {
    list.append(fragment);
    list.hidden = false;
    document.getElementById("signatories-empty").hidden = true;
  }
})();
