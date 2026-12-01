(function () {
  "use strict";

  /* Both dictionaries. about_a1/about_a2 stay separate from faq_a1..faq_a5:
     reusing one key for two sections means the later definition silently
     wins and the About copy is lost on a language switch. */
  var T = {
    en: {
      page_title: "Heimdall Hack 2025 | Hands-on cybersecurity, online and free",
      meta_desc: "Heimdall Hack: three days of hands-on cybersecurity \u2014 workshops where you write code, 30-minute talks and a 24-hour CTF. Online, free, from anywhere on Earth.",
      credits_icons: "Icons by",
      credits_via: "via",
      tag_demo: "Demo",
      burger_open: "Open menu",
      burger_close: "Close menu",
      nav_speakers: "Speakers",
      nav_talks: "Talks 2024",
      nav_sponsors: "Sponsors",
      nav_faq: "FAQ",
      nav_contact: "Contact us",
      h1: "Three days of hands-on cybersecurity, online and free.",
      lede: "Workshops where you write code, 30-minute talks and a 24-hour CTF. For starting from zero or going deeper, from wherever you are.",
      when: "Sep 24 to 26",
      where: "Online, from anywhere on Earth",
      cta: "Get my seat",
      h_speakers: "Speakers",
      r1: "Distributed systems engineer",
      r2: "Cloud security researcher",
      r3: "DevSecOps platform developer",
      r4: "Cloud services architect",
      r5: "Networks and protocols specialist",
      r6: "Machine learning engineer",
      r7: "Data analysis and visualization",
      r8: "Accessible interfaces developer",
      h_talks: "Talks 2024",
      t1: "From code to breach: anatomy of an intrusion",
      t2: "Phishing: what attackers see when they look at you",
      t3: "Automated recon without tripping alarms",
      h_about: "Heimdall Hack 2025",
      about_a1: "Three days online with workshops where you actually write code, talks with no filler and a 24-hour CTF. All you need is a computer, a stable connection and zero excuses.",
      about_a2: "No experience? No problem: every workshop lists its level and there are starter tracks. What matters is practicing and connecting with the community; leave the ego at home.",
      cta2: "I want to join the challenge",
      h_sponsors: "Sponsors",
      sponsors_note: "Demo brands. Your logo could be here: write to us.",
      h_faq: "FAQ",
      q1: "Do I need prior experience?",
      faq_a1: "All you need is curiosity and the will to learn. There are starter tracks and every workshop lists its level.",
      q2: "Should I bring anything special?",
      faq_a2: "A laptop and charger. For workshops and the CTF you need permission to install tools on your machine.",
      q3: "Do the talks cost anything?",
      faq_a3: "Admission is free. Workshop seats are limited and confirmed in registration order, not by insistence.",
      q4: "Does the CTF cost anything? Are there prizes?",
      faq_a4: "It is free and it pays out: the prize list is published in the talks section two weeks before the event.",
      q5: "Can I join from any country?",
      faq_a5: "Yes. The event is online: live talks and the CTF on the event platform. Your location matters less than your connection.",
      h_contact: "Contact us",
      demo: "Demo site: this form does not send data.",
      f_email: "Email",
      f_name: "Full name",
      f_msg: "Message",
      f_send: "Send message",
      foot_tag: "Three days of challenges, community and learning",
      rights: "All rights reserved Heimdall Hack © 2025",
      site_by: "Site built by Karen Gil",
      legal: "Legal",
      l_priv: "Privacy Policy",
      l_cook: "Cookie Policy",
      l_notice: "Legal Notice",
      l_a11y: "Accessibility Statement",
      follow: "Follow us",
      demo2: "Demo page built for a portfolio. No data is collected or sent."
    },
    es: {
      page_title: "Heimdall Hack 2025 | Ciberseguridad pr\u00e1ctica en l\u00ednea",
      meta_desc: "Heimdall Hack: tres d\u00edas de ciberseguridad pr\u00e1ctica en l\u00ednea. Talleres donde escribes c\u00f3digo, charlas de 30 minutos y un CTF de 24 horas. Entrada gratuita, desde cualquier lugar del mundo.",
      credits_icons: "Íconos de",
      credits_via: "mediante",
      tag_demo: "Demo",
      burger_open: "Abrir menú",
      burger_close: "Cerrar menú",
      nav_speakers: "Ponentes",
      nav_talks: "Charlas 2024",
      nav_sponsors: "Sponsors",
      nav_faq: "FAQ",
      nav_contact: "Contáctanos",
      h1: "Tres días de ciberseguridad práctica, en línea y gratis.",
      lede: "Talleres donde escribes código, charlas de 30 minutos y un CTF de 24 horas. Para empezar desde cero o para profundizar, desde donde estés.",
      when: "24 al 26 de septiembre",
      where: "En línea, desde cualquier lugar del mundo",
      cta: "Reservar mi lugar",
      h_speakers: "Ponentes",
      r1: "Ingeniera de sistemas distribuidos",
      r2: "Investigador de seguridad en la nube",
      r3: "Desarrolladora de plataformas DevSecOps",
      r4: "Arquitecto de servicios cloud",
      r5: "Especialista en redes y protocolos",
      r6: "Ingeniero de aprendizaje automático",
      r7: "Analista de datos y visualización",
      r8: "Desarrolladora de interfaces accesibles",
      h_talks: "Charlas 2024",
      t1: "Del código a la brecha: anatomía de una intrusión",
      t2: "Phishing: qué ven los atacantes cuando te miran",
      t3: "Recon automática sin disparar alarmas",
      h_about: "Heimdall Hack 2025",
      about_a1: "Tres días en línea con talleres donde realmente escribes código, charlas sin relleno y un CTF de 24 horas. Lo único que necesitas es una computadora, una conexión estable y cero excusas.",
      about_a2: "¿Sin experiencia? No pasa nada: cada taller indica su nivel y hay pistas para empezar desde cero. Lo importante es practicar y conectar con la comunidad; el ego, mejor queda en casa.",
      cta2: "Quiero unirme al reto",
      h_sponsors: "Sponsors",
      sponsors_note: "Marcas de demostración.",
      h_faq: "Frequently Asked Questions",
      q1: "¿Necesito experiencia previa?",
      faq_a1: "Lo único que necesitas es curiosidad y ganas de aprender. Hay pistas para empezar desde cero y todos los talleres indican su nivel.",
      q2: "¿Debo llevar algo especial?",
      faq_a2: "Portátil y cargador. Para los talleres y el CTF necesitas permiso para instalar herramientas en tu equipo.",
      q3: "¿Las conferencias tienen costo?",
      faq_a3: "La entrada es gratuita. El cupo de los talleres es limitado y se confirma por orden de inscripción, no por orden de insistencia.",
      q4: "¿El CTF tiene costo o premios?",
      faq_a4: "Es gratuito y entrega premios: la lista se publica en la sección de charlas dos semanas antes del evento.",
      q5: "¿Puedo participar desde cualquier país?",
      faq_a5: "Sí. El evento es en línea: charlas en directo y CTF en la plataforma del evento. Tu ubicación importa menos que tu conexión.",
      h_contact: "Contáctanos",
      demo: "Sitio de demostración: este formulario no envía datos.",
      f_email: "Email",
      f_name: "Nombre y Apellido",
      f_msg: "Mensaje",
      f_send: "Enviar mensaje",
      foot_tag: "Tres días de retos, comunidad y aprendizaje",
      rights: "Todos los derechos reservados Heimdall Hack © 2025",
      site_by: "Sitio hecho por Karen Gil",
      legal: "Legal",
      l_priv: "Política de Privacidad",
      l_cook: "Política de Cookies",
      l_notice: "Aviso Legal",
      l_a11y: "Declaración de Accesibilidad",
      follow: "Síguenos",
      demo2: "Página de demostración para portafolio. Ningún dato es recogido ni enviado."
    }
  };

  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");
  var header = document.querySelector(".site-header");
  var burger = document.getElementById("burger");
  var STORE = "hh-lang";

  function storedLang() {
    try {
      var v = localStorage.getItem(STORE);
      return v === "es" || v === "en" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORE, lang); } catch (e) { /* private mode */ }
  }

  var current = storedLang() || (root.lang === "es" ? "es" : "en");

  function menuOpen() {
    return !!header && header.classList.contains("is-open");
  }
  function setMenu(open) {
    if (!header || !burger) return;
    header.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    var d = T[current] || T.en;
    burger.setAttribute("aria-label", open ? d.burger_close : d.burger_open);
  }

  function apply(lang) {
    var dict = T[lang] || T.en;
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }
    var pics = document.querySelectorAll("[data-alt-" + lang + "]");
    for (var j = 0; j < pics.length; j++) {
      pics[j].setAttribute("alt", pics[j].getAttribute("data-alt-" + lang));
    }
    var meta = document.getElementById("meta-desc");
    if (meta) meta.setAttribute("content", dict.meta_desc);
    document.title = dict.page_title;
    root.lang = lang;
    if (burger) {
      burger.setAttribute("aria-label", menuOpen() ? dict.burger_close : dict.burger_open);
    }
    if (toggle) {
      /* Label shows the language you would switch TO. */
      toggle.textContent = lang === "en" ? "ES" : "EN";
    }
    current = lang;
    saveLang(lang);
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(current === "en" ? "es" : "en");
    });
  }

  apply(current);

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
