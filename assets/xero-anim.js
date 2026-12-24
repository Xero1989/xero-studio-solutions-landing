/* Xero Studio Solutions — animaciones premium scroll (2026-12-24)
   Reveal al hacer scroll + stagger + barra de progreso + parallax suave.
   Sin dependencias. Respeta prefers-reduced-motion. No toca formularios,
   widgets de chat ni el cambio de idioma. */
(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  document.documentElement.classList.add("x-anim");

  /* Barra de progreso de lectura */
  var bar = document.createElement("div");
  bar.className = "x-progress";
  bar.setAttribute("aria-hidden","true");
  document.body.appendChild(bar);

  /* Elementos a revelar: secciones, tarjetas, titulares, FAQ, precios */
  var SEL = [
    "main section > .wrap > *", "main section > .container > *",
    "section > .wrap > *", "section > .container > *",
    ".card",".pk-card",".plan",".pack",".svc-card",".service-card",
    ".feature-card",".step",".faq-item","details",".testimonial",
    ".stat",".price-card","article",".hero-copy > *",".hero-visual",
    "h1","h2","footer .footer-grid > *"
  ].join(",");
  var seen = new WeakSet(), items = [];
  document.querySelectorAll(SEL).forEach(function(el){
    if (seen.has(el)) return;
    if (el.closest("#siteHeader,header .topbar,chat-widget,.cf-turnstile,form")) return;
    if (el.querySelector && el.querySelector("form,chat-widget")) {
      /* contenedor con formulario/widget: revelar solo sus hijos de texto */
      el.querySelectorAll("h1,h2,h3,p").forEach(function(c){
        if(!seen.has(c)){seen.add(c);items.push(c);}
      });
      return;
    }
    seen.add(el); items.push(el);
  });
  /* Quitar hijos de otro elemento ya seleccionado (evita doble animación) */
  items = items.filter(function(el){
    var p = el.parentElement;
    while (p) { if (seen.has(p) && p !== el && items.indexOf(p) > -1 && p.contains(el) && p.tagName!=="SECTION") {
      /* solo descartar si el ancestro también se revela y no es sección */
      if (p.classList && (p.classList.contains("card")||p.classList.contains("pk-card"))) return false;
    } p = p.parentElement; }
    return true;
  });

  items.forEach(function(el, i){
    el.classList.add("x-reveal");
    /* stagger por posición entre hermanos */
    var sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = Math.min(sibs, 6) * 70 + "ms";
    if (el.matches("h1,h2")) el.classList.add("x-reveal-left");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) {
          e.target.classList.add("x-in");
          io.unobserve(e.target);
          /* limpiar delay tras la entrada para que el hover sea instantáneo */
          setTimeout(function(){ e.target.style.transitionDelay = ""; }, 1100);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function(el){ io.observe(el); });
    /* Seguridad: nada queda oculto si algo falla */
    setTimeout(function(){
      items.forEach(function(el){
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add("x-in");
      });
    }, 2500);
  } else {
    items.forEach(function(el){ el.classList.add("x-in"); });
  }

  /* Progreso + parallax suave del hero */
  var hero = document.querySelector(".hero-visual,.hero img,.hero-media");
  var ticking = false;
  function onScroll(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
      if (hero && h.scrollTop < window.innerHeight) {
        hero.style.translate = "0 " + (h.scrollTop * 0.06) + "px";
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
