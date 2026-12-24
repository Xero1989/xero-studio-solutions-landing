/* Xero Studio Solutions - selector de idioma ES/EN/FR funcional.
   Traduce la pagina completa con Google Translate (elemento oculto),
   recuerda la eleccion y actualiza bandera/codigo del menu. */
(function () {
  "use strict";
  var LANGS = ["es", "en", "fr"];
  var btn = document.getElementById("langBtn");
  var menu = document.getElementById("langMenu");
  if (!btn || !menu) return;
  var wrap = btn.closest(".lang-wrap");
  var currentEl = document.getElementById("langCurrent");
  var flagEl = document.getElementById("langFlag");

  function savedLang() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q && LANGS.indexOf(q) !== -1) return q;
      var s = window.localStorage.getItem("xero-lang");
      if (s && LANGS.indexOf(s) !== -1) return s;
    } catch (e) {}
    return "es";
  }
  var lang = savedLang();

  function setCookie(value) {
    var host = window.location.hostname;
    document.cookie = "googtrans=" + value + ";path=/";
    if (host && host.indexOf(".") !== -1) {
      document.cookie = "googtrans=" + value + ";path=/;domain=." + host.replace(/^www\./, "");
    }
  }
  function clearCookie() {
    var host = window.location.hostname;
    var past = ";expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    document.cookie = "googtrans=" + past;
    if (host && host.indexOf(".") !== -1) {
      document.cookie = "googtrans=" + past + ";domain=." + host.replace(/^www\./, "");
    }
  }

  function paint() {
    if (currentEl) currentEl.textContent = lang.toUpperCase();
    document.documentElement.setAttribute("lang", lang);
    menu.querySelectorAll(".lang-opt").forEach(function (opt) {
      var on = opt.getAttribute("data-lang") === lang;
      opt.classList.toggle("active", on);
      opt.setAttribute("aria-checked", on ? "true" : "false");
      if (on && flagEl) {
        var flag = opt.querySelector(".flag");
        if (flag) flagEl.innerHTML = flag.innerHTML;
      }
    });
  }

  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!menu.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".lang-wrap")) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  menu.querySelectorAll(".lang-opt").forEach(function (opt) {
    opt.addEventListener("click", function () {
      var next = opt.getAttribute("data-lang");
      setOpen(false);
      if (!next || next === lang) return;
      try { window.localStorage.setItem("xero-lang", next); } catch (e) {}
      if (next === "es") clearCookie();
      else setCookie("/es/" + next);
      var url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.location.href = url.toString();
    });
  });

  paint();
  if (lang === "es") { clearCookie(); return; }

  /* Traduccion completa de la pagina al idioma elegido. */
  setCookie("/es/" + lang);
  var holder = document.createElement("div");
  holder.id = "google_translate_element";
  holder.style.display = "none";
  document.body.appendChild(holder);
  window.googleTranslateElementInit = function () {
    try {
      new window.google.translate.TranslateElement({
        pageLanguage: "es",
        includedLanguages: "es,en,fr",
        autoDisplay: false
      }, "google_translate_element");
    } catch (e) {}
    /* Si la cookie no disparo la traduccion, forzar via el combo. */
    var tries = 0;
    var timer = window.setInterval(function () {
      tries++;
      var combo = document.querySelector(".goog-te-combo");
      if (combo) {
        if (combo.value !== lang) {
          combo.value = lang;
          combo.dispatchEvent(new Event("change"));
        }
        window.clearInterval(timer);
      } else if (tries > 40) {
        window.clearInterval(timer);
      }
    }, 250);
  };
  var s = document.createElement("script");
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.head.appendChild(s);
})();
