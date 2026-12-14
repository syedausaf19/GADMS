// GADMS v9 interface polish — no new visible strings (15-language parity kept).
(function () {
  "use strict";
  function polish() {
    var here = location.pathname.split("/").pop() || "index.html";
    // Sidebar: mark the current page, keep it in view inside the rail.
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      var target = (a.getAttribute("href") || "").split("?")[0].split("/").pop();
      if (target === here) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
        if (a.scrollIntoView) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else {
        a.classList.remove("active");
        a.removeAttribute("aria-current");
      }
    });
    // Public top bar: drop exact duplicate links (same href + same label).
    var seen = {};
    document.querySelectorAll("body > .topbar a").forEach(function (a) {
      var key = a.getAttribute("href") + "|" + a.textContent.trim();
      if (seen[key]) a.remove(); else seen[key] = 1;
    });
    // Safe external links + image alt fallback.
    document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
      a.rel = "noopener noreferrer";
    });
    document.querySelectorAll("img:not([alt])").forEach(function (img) { img.alt = ""; });
    // Every button defaults to type=button (no accidental form submits).
    document.querySelectorAll("button:not([type])").forEach(function (b) { b.type = "button"; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", polish);
  else polish();
})();
