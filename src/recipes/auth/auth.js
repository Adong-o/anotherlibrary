/*!
 * anotherlibrary auth.js: dependency free wiring for the sign-in screens.
 *
 * Any <form data-auth="login|signup|forgot|reset"> is validated in the browser and sent as JSON
 * to its action (default /api/auth/<kind>). The server answers { ok, error?, message?, redirect? }.
 * Errors and notices appear in the element marked [data-auth-error]. A button marked
 * [data-auth-reveal][aria-controls="<input id>"] shows or hides a password.
 * Works with plain HTML, React, Svelte, Leptos and Web Components. No framework needed.
 */
(function () {
  "use strict";

  var DEFAULT_REDIRECT = { login: "/", signup: "/", forgot: null, reset: "/login" };

  function message(form, text, kind) {
    var box = form.querySelector("[data-auth-error]");
    if (!box) {
      box = document.createElement("p");
      box.setAttribute("data-auth-error", "");
      box.setAttribute("role", "alert");
      box.className = "al-help";
      form.appendChild(box);
    }
    box.textContent = text || "";
    box.hidden = !text;
    box.setAttribute("data-kind", kind || "error");
  }

  function setBusy(form, busy) {
    form.setAttribute("aria-busy", String(busy));
    var buttons = form.querySelectorAll('[type="submit"]');
    for (var i = 0; i < buttons.length; i++) buttons[i].disabled = busy;
  }

  function submit(form, event) {
    event.preventDefault();
    var kind = form.getAttribute("data-auth");
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var password = form.elements.namedItem("password");
    var confirm = form.elements.namedItem("confirm");
    if (password && confirm && password.value !== confirm.value) {
      message(form, "The two passwords do not match.");
      confirm.focus();
      return;
    }

    var data = {};
    new FormData(form).forEach(function (value, key) { if (key !== "confirm") data[key] = value; });
    setBusy(form, true);
    message(form, "");

    fetch(form.getAttribute("action") || "/api/auth/" + kind, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(data)
    })
      .then(function (response) {
        return response.json().catch(function () { return {}; });
      })
      .then(function (body) {
        if (body && body.ok) {
          if (body.message) message(form, body.message, "ok");
          var to = body.redirect || form.getAttribute("data-redirect") || DEFAULT_REDIRECT[kind];
          if (to) window.location.assign(to);
        } else {
          message(form, (body && body.error) || "Something went wrong. Please try again.");
        }
      })
      .catch(function () {
        message(form, "Could not reach the server. Check your connection and try again.");
      })
      .then(function () { setBusy(form, false); });
  }

  // Forms inside a Shadow DOM do not bubble "submit" to the document, so components call attach().
  function attach(form) {
    if (form.__anotherAuth) return;
    form.__anotherAuth = true;
    form.addEventListener("submit", function (event) { submit(form, event); });
  }

  document.addEventListener("submit", function (event) {
    var form = event.target;
    if (form && form.matches && form.matches("form[data-auth]") && !form.__anotherAuth) submit(form, event);
  });

  document.addEventListener("click", function (event) {
    var target = (event.composedPath && event.composedPath()[0]) || event.target;
    var button = target && target.closest && target.closest("[data-auth-reveal]");
    if (!button) return;
    var scope = button.getRootNode();
    var input = scope.getElementById && scope.getElementById(button.getAttribute("aria-controls"));
    if (!input) return;
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-pressed", String(show));
  });

  window.AnotherAuth = { attach: attach };
})();
