(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var burger = document.getElementById("burger");
  /* Each language is its own static page, so the language comes from <html lang>. */
  var current = (root.lang || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  var LABELS = {
    en: { burger_open: "Open menu", burger_close: "Close menu" },
    es: { burger_open: "Abrir menú", burger_close: "Cerrar menú" }
  };

  function menuOpen() {
    return !!header && header.classList.contains("is-open");
  }
  function setMenu(open) {
    if (!header || !burger) return;
    header.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    var d = LABELS[current] || LABELS.en;
    burger.setAttribute("aria-label", open ? d.burger_close : d.burger_open);
  }

  /* Mobile navigation panel. */
  if (burger && header) {
    burger.addEventListener("click", function () {
      setMenu(!menuOpen());
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuOpen()) {
        setMenu(false);
        burger.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (menuOpen() && !header.contains(event.target)) setMenu(false);
    });
    var panelLinks = document.querySelectorAll("#primary-nav a");
    for (var k = 0; k < panelLinks.length; k++) {
      panelLinks[k].addEventListener("click", function () {
        if (menuOpen()) setMenu(false);
      });
    }
    /* Never leave the panel open when the layout returns to desktop. */
    var wide = window.matchMedia("(min-width: 901px)");
    function closeIfDesktop(event) {
      if ((event.matches || wide.matches) && menuOpen()) setMenu(false);
    }
    if (wide.addEventListener) wide.addEventListener("change", closeIfDesktop);
    else if (wide.addListener) wide.addListener(closeIfDesktop);
  }

  /* Hero glow follows the pointer inside the art area only. */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var art = document.getElementById("hero-art");
  var glow = art ? art.querySelector(".glow") : null;
  if (art && glow && !reduce) {
    art.addEventListener("pointermove", function (event) {
      var box = art.getBoundingClientRect();
      var x = ((event.clientX - box.left) / box.width) * 100;
      var y = ((event.clientY - box.top) / box.height) * 100;
      glow.style.setProperty("--gx", Math.max(28, Math.min(72, x)) + "%");
      glow.style.setProperty("--gy", Math.max(24, Math.min(66, y)) + "%");
    });
    art.addEventListener("pointerleave", function () {
      glow.style.setProperty("--gx", "50%");
      glow.style.setProperty("--gy", "46%");
    });
  }

  /* Keep the nav underline on the section in view. */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var targets = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    var seen = new Map();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        seen.set(entry.target.id, entry.intersectionRatio);
      });
      var best = null, bestRatio = 0;
      seen.forEach(function (ratio, id) {
        if (ratio > bestRatio) { bestRatio = ratio; best = id; }
      });
      links.forEach(function (a) {
        if (best && a.getAttribute("href") === "#" + best) {
          a.setAttribute("aria-current", "true");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-30% 0px -50% 0px", threshold: [0, .25, .5, .75, 1] });

    targets.forEach(function (t) { observer.observe(t); });
  }
})();
