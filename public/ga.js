// Google Analytics 4 bootstrap, loaded only when a Measurement ID is set at
// build time. Kept as a file so the Content-Security-Policy needs no inline
// script. Sends page views only; never any text typed on the site.
(function () {
  var id = document.currentScript && document.currentScript.dataset.id;
  if (!id) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
})();
