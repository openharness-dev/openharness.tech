// Analytics consent. Google Analytics loads only after the visitor accepts;
// the choice is a cookie on .openharness.tech, shared with the app
// (app.openharness.tech), so one answer covers both. A file rather than inline
// script, so the Content-Security-Policy needs no exception.
(function () {
  var script = document.currentScript;
  var id = script && script.dataset.id;
  if (!id) return;
  var NAME = "oh_consent";

  function read() {
    var m = document.cookie.match(/(?:^|; )oh_consent=(granted|denied)/);
    return m ? m[1] : null;
  }
  function domain() {
    var h = location.hostname;
    return h === "openharness.tech" || /\.openharness\.tech$/.test(h) ? "; domain=.openharness.tech" : "";
  }
  function write(v) {
    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = NAME + "=" + v + "; path=/; max-age=31536000; SameSite=Lax" + domain() + secure;
  }
  function clear() {
    document.cookie = NAME + "=; path=/; max-age=0" + domain();
  }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  function banner() {
    if (document.getElementById("consent")) return;
    var box = document.createElement("div");
    box.id = "consent";
    box.className = "consent";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Cookie choice");
    var p = document.createElement("p");
    p.textContent = "We'd like to use Google Analytics cookies to see which pages are used. Nothing you type is sent. ";
    var a = document.createElement("a");
    a.href = "/privacy";
    a.textContent = "Privacy policy";
    p.appendChild(a);
    var actions = document.createElement("div");
    actions.className = "consent-actions";
    var no = document.createElement("button");
    no.type = "button";
    no.className = "btn secondary small";
    no.textContent = "Decline";
    var yes = document.createElement("button");
    yes.type = "button";
    yes.className = "btn small";
    yes.textContent = "Accept";
    no.addEventListener("click", function () { write("denied"); box.remove(); });
    yes.addEventListener("click", function () { write("granted"); box.remove(); loadAnalytics(); });
    actions.appendChild(no);
    actions.appendChild(yes);
    box.appendChild(p);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  var choice = read();
  if (choice === "granted") loadAnalytics();
  else if (choice === null) banner();

  // "Cookie settings" in the footer asks again.
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest("[data-cookie-settings]")) {
      e.preventDefault();
      clear();
      banner();
    }
  });
})();
