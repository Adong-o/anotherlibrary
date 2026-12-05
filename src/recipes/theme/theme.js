/*!
 * anotherlibrary theme switch. Follows the visitor's system setting, remembers their choice and
 * toggles every <button data-theme-toggle>. Colors come from the [data-theme] attribute on <html>.
 * Load it once, near the end of <body> (or as a classic script in your app shell).
 */
(function () {
  "use strict";
  var KEY = "another-theme";
  var root = document.documentElement;

  function systemMode() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function saved() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(mode, remember) {
    root.setAttribute("data-theme", mode);
    if (remember) { try { window.localStorage.setItem(KEY, mode); } catch (e) { /* private mode */ } }
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-pressed", String(mode === "dark"));
  }

  apply(saved() || systemMode(), false);

  // One delegated listener also reaches buttons inside Shadow DOM (clicks are composed).
  document.addEventListener("click", function (event) {
    var target = (event.composedPath && event.composedPath()[0]) || event.target;
    var button = target && target.closest && target.closest("[data-theme-toggle]");
    if (button) apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  window.AnotherTheme = { set: function (mode) { apply(mode === "dark" ? "dark" : "light", true); } };
})();
