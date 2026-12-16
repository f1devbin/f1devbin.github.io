/* f1devbin.github.io — remember the language choice, and send first-time
   visitors on English pages to the version that matches their browser. */
(function () {
  var supported = ["en", "ru", "es", "pt", "tr", "vi", "zh"];
  var KEY = "f1devbin_lang";

  function norm(c) {
    c = (c || "").toLowerCase();
    return c.indexOf("zh") === 0 ? "zh" : c.split("-")[0];
  }

  var cur = norm(document.documentElement.getAttribute("lang"));
  var ua = navigator.userAgent || "";
  if (/bot|crawler|spider|slurp|bingpreview|googlebot|yandex|baidu|duckduck|lighthouse|pagespeed|facebookexternalhit|twitterbot/i.test(ua) || navigator.webdriver) return;

  var pref = null;
  try { pref = localStorage.getItem(KEY); } catch (e) {}
  if (pref && supported.indexOf(pref) < 0) pref = null;
  if (!pref) {
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var c = norm(list[i]);
      if (supported.indexOf(c) >= 0) { pref = c; break; }
    }
    if (!pref) pref = "en";
  }

  if (cur !== "en" || pref === "en") return;

  var links = document.querySelectorAll('link[rel="alternate"][hreflang]');
  var target = null;
  for (var j = 0; j < links.length; j++) {
    if (norm(links[j].getAttribute("hreflang")) === pref) { target = links[j]; break; }
  }
  if (!target) return;

  var url = new URL(target.href, location.href);
  if (url.pathname === location.pathname) return;
  url.search = location.search;
  url.hash = location.hash;
  location.replace(url.href);
})();

document.addEventListener("click", function (ev) {
  var a = ev.target && ev.target.closest ? ev.target.closest("a[data-lang]") : null;
  if (!a) return;
  var c = a.getAttribute("data-lang");
  if (["en", "ru", "es", "pt", "tr", "vi", "zh"].indexOf(c) >= 0) {
    try { localStorage.setItem("f1devbin_lang", c); } catch (e) {}
  }
});
