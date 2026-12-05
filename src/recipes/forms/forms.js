/*!
 * anotherlibrary form helper. Makes every <form action="mailto:..."> work on a static site: it opens an email with
 * the answers already written out, then replaces the form with a thank-you message (and a way back to the form).
 * Without JavaScript the form still opens the visitor's email app, so nothing breaks.
 *
 * Optional attributes on the <form>:
 *   data-subject="Booking request"      the email subject (the visitor's name is added when there is a name field)
 *   data-thanks="We will confirm soon."  the thank-you text
 * Load it once, near the end of <body>.
 */
(function () {
  "use strict";

  var CSS =
    "[data-al-hid]{display:none!important}" +
    "[data-al-thanks]{display:grid;gap:.6rem;justify-items:start;padding:clamp(1rem,3vw,1.5rem);border:1px solid var(--al-border,currentColor);border-radius:var(--al-radius,.75rem);" +
    "background:color-mix(in oklab,var(--al-accent,#2563eb) 9%,var(--al-bg,transparent));color:var(--al-fg,inherit);font:inherit;outline:none}" +
    "[data-al-thanks] p{margin:0}[data-al-thanks] .al-thanks__t{font:700 1.125rem/1.3 var(--al-font-display,inherit)}" +
    "[data-al-thanks] .al-thanks__small{font-size:.875rem;opacity:.8}[data-al-thanks] a{color:inherit;text-underline-offset:.2em}" +
    "[data-al-thanks] button{font:inherit;font-weight:600;cursor:pointer;padding:.55rem 1rem;border-radius:var(--al-radius-sm,.5rem);border:1px solid var(--al-border,currentColor);background:transparent;color:inherit}" +
    "[data-al-thanks] button:hover{background:color-mix(in oklab,currentColor 8%,transparent)}" +
    "@media (prefers-reduced-motion:no-preference){[data-al-thanks]{animation:al-thanks-in .45s cubic-bezier(.2,.7,.2,1) both}}" +
    "@keyframes al-thanks-in{from{opacity:0;translate:0 .6rem}}";

  function addStyle() {
    if (document.getElementById("al-forms-style")) return;
    var s = document.createElement("style");
    s.id = "al-forms-style";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function text(node) { return (node && node.textContent ? node.textContent : "").replace(/\s+/g, " ").trim(); }

  /** The human words for a control: its <label>, the group legend for radios, then placeholder, aria-label, name. */
  function labelOf(el, form) {
    var t = "";
    if (el.id) { var l = form.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]'); if (l) t = text(l); }
    if (!t) {
      var wrap = el.closest ? el.closest("label") : null;
      if (wrap) { var c = wrap.cloneNode(true); var inner = c.querySelectorAll("input,select,textarea,svg"); for (var i = 0; i < inner.length; i++) inner[i].parentNode.removeChild(inner[i]); t = text(c); }
    }
    return t;
  }
  function groupOf(el, form) {
    var fs = el.closest ? el.closest("fieldset") : null;
    var lg = fs ? fs.querySelector("legend") : null;
    var t = text(lg);
    if (t) return t;
    return el.getAttribute("aria-label") || el.getAttribute("placeholder") || labelOf(el, form) || (el.name || "").replace(/[-_]+/g, " ").replace(/^.*?([a-z]+)$/i, "$1");
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  /** Collects { title, values[] } in field order. */
  function answers(form) {
    var order = [], map = {}, who = "";
    var els = form.elements;
    function put(key, value) { if (!value) return; if (!map[key]) { map[key] = []; order.push(key); } map[key].push(value); }
    for (var i = 0; i < els.length; i++) {
      var el = els[i], type = (el.type || "").toLowerCase();
      if (!el.name && !el.id) continue;
      if (el.disabled || /^(button|submit|reset|image|file|password|hidden)$/.test(type)) continue;
      var key = cap(groupOf(el, form)), val = "";
      if (type === "checkbox" || type === "radio") {
        if (!el.checked) continue;
        val = labelOf(el, form) || (el.value && el.value !== "on" ? el.value : "Yes");
      } else if (el.tagName === "SELECT") {
        var opts = [];
        for (var o = 0; o < el.options.length; o++) if (el.options[o].selected && (el.options[o].value || el.options[o].text)) opts.push(text(el.options[o]));
        val = opts.join(", ");
      } else {
        val = String(el.value || "").trim();
        if (!who && /name/i.test((el.name || "") + " " + (el.autocomplete || "")) && !/(user|company|business)/i.test(el.name || "")) who = val;
      }
      put(key, val);
    }
    var lines = [];
    for (var k = 0; k < order.length; k++) lines.push(order[k] + ": " + map[order[k]].join(", "));
    return { lines: lines, who: who };
  }

  function show(form, to) {
    addStyle();
    var kids = form.children, i;
    for (i = 0; i < kids.length; i++) if (!kids[i].hasAttribute("data-al-thanks")) kids[i].setAttribute("data-al-hid", "");
    var panel = form.querySelector("[data-al-thanks]");
    if (!panel) {
      panel = document.createElement("div");
      panel.setAttribute("data-al-thanks", "");
      panel.setAttribute("role", "status");
      panel.tabIndex = -1;
      var t = document.createElement("p"); t.className = "al-thanks__t"; t.textContent = "Thank you";
      var p = document.createElement("p"); p.textContent = form.getAttribute("data-thanks") || "Your email app should now be open with your message ready to send. Press send there and we will get back to you.";
      var s = document.createElement("p"); s.className = "al-thanks__small"; s.appendChild(document.createTextNode("Nothing opened? Write to "));
      var a = document.createElement("a"); a.href = "mailto:" + to; a.textContent = to; s.appendChild(a); s.appendChild(document.createTextNode("."));
      var b = document.createElement("button"); b.type = "button"; b.textContent = "Write another message";
      b.addEventListener("click", function () {
        var hid = form.querySelectorAll("[data-al-hid]");
        for (var j = 0; j < hid.length; j++) hid[j].removeAttribute("data-al-hid");
        panel.setAttribute("data-al-hid", "");
        form.reset();
        var first = form.querySelector("input:not([type=hidden]),textarea,select");
        if (first) first.focus();
      });
      panel.appendChild(t); panel.appendChild(p); panel.appendChild(s); panel.appendChild(b);
      form.appendChild(panel);
    }
    panel.removeAttribute("data-al-hid");
    panel.focus();
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.nodeType !== 1 || form.tagName !== "FORM") return;
    var action = form.getAttribute("action") || "";
    if (action.slice(0, 7).toLowerCase() !== "mailto:") return;
    event.preventDefault();
    var to = action.slice(7).split("?")[0];
    var got = answers(form);
    var subject = form.getAttribute("data-subject") || "New message from your website";
    if (got.who) subject += " (" + got.who + ")";
    var body = got.lines.join("\n");
    var url = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    while (url.length > 1900 && body.length > 40) { body = body.slice(0, Math.floor(body.length * 0.9)); url = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); }
    show(form, to);
    // A real link click opens the visitor's mail app the same way in every browser.
    var link = document.createElement("a");
    link.href = url;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
})();
