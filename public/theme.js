// Light/dark toggle. Without a saved choice the site follows the system
// setting; a click saves the other theme for this browser.
(function () {
  var KEY = "openharness.theme";
  var root = document.documentElement;
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;
  function current() {
    return root.dataset.theme || (dark.matches ? "dark" : "light");
  }
  function label() {
    var next = current() === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    btn.title = "Switch to " + next + " theme";
  }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage blocked: the choice lasts for this page only */
    }
    label();
  });
  dark.addEventListener("change", label);
  label();
  btn.hidden = false;
})();
