/* Xero Studio Solutions — medición de actividad en demos personalizadas.
   Regla permanente (Jorge, 2026-12-28): cada demo nueva lleva este script.
   Eventos: abrio (1 vez por sesión), voz (esfera Camila), chat, whatsapp.
   Envía a n8n «Actividad demos - alerta Jorge» -> alerta Telegram a Jorge.
   Filtro anti-escáner (Jorge, 2026-12-29): «abrio» solo se envía tras señal
   humana (interacción o 8 s visible); n8n además filtra UA/IP de escáneres,
   aperturas <2 min del envío y duplicadas del día. Sin aviso a Jorge si es
   probable escáner de seguridad del correo.
   No bloquea ni modifica Camila, el chat ni los botones. */
(function () {
  "use strict";
  var slug = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  if (!slug || slug === "demo") return;
  var negocio = (document.title || slug).split("|")[0].trim() || slug;
  /* Origen por canal: ?origen=correo|whatsapp|facebook|instagram|tiktok.
     Sin parámetro (o valor desconocido) = directo. Links viejos siguen igual.
     ?enviado=<epoch s> = hora de envío del correo (para el filtro <2 min). */
  var origen = "directo", enviado = 0;
  try {
    var q = new URLSearchParams(location.search);
    var o = (q.get("origen") || "").toLowerCase();
    if (["correo", "whatsapp", "facebook", "instagram", "tiktok"].indexOf(o) >= 0) origen = o;
    enviado = parseInt(q.get("enviado") || "0", 10) || 0;
  } catch (e) {}
  var URL = "https://n8n-obdp.srv1774131.hstgr.cloud/webhook/actividad-demos";
  var sent = {}, inicio = Date.now(), interactuo = false;
  function send(evento) {
    if (sent[evento]) return;
    sent[evento] = 1;
    try {
      fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: slug, negocio: negocio, evento: evento, origen: origen,
          enviado: enviado || undefined,
          webdriver: !!(navigator && navigator.webdriver),
          interactuo: interactuo,
          permanencia_ms: Date.now() - inicio,
          visible: document.visibilityState === "visible"
        }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  /* «abrio» con señal humana: interacción real o 8 s con la página visible.
     Un escáner que detona el enlace y se va no genera aviso. */
  var abrioPendiente = false;
  try {
    var k = "xero-demo-abrio-" + slug + "-" + origen;
    if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, "1"); abrioPendiente = true; }
  } catch (e) { abrioPendiente = true; }
  function confirmarAbrio() { if (abrioPendiente) { abrioPendiente = false; send("abrio"); } }
  if (abrioPendiente) {
    var visibleMs = 0, ultimo = Date.now();
    var reloj = setInterval(function () {
      var ahora = Date.now();
      if (document.visibilityState === "visible") visibleMs += ahora - ultimo;
      ultimo = ahora;
      if (visibleMs >= 8000) { clearInterval(reloj); confirmarAbrio(); }
      if (!abrioPendiente) clearInterval(reloj);
    }, 1000);
    ["pointerdown", "touchstart", "keydown", "wheel"].forEach(function (ev) {
      document.addEventListener(ev, function () { interactuo = true; confirmarAbrio(); }, { passive: true });
    });
    var scrollY0 = window.scrollY || 0;
    document.addEventListener("scroll", function () {
      if (Math.abs((window.scrollY || 0) - scrollY0) > 40) { interactuo = true; confirmarAbrio(); }
    }, { passive: true });
  }
  document.addEventListener("click", function (e) {
    interactuo = true;
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if (a) { send("whatsapp"); return; }
    if (t.closest('#camila, .camila, [data-camila], [data-widget-id="6af54b155cfb44d5cd6f6003"], [data-widget-id="6b347f45555108f259c470e3"]')) { send("voz"); return; }
    if (t.closest("#chatsend, .chat-send, [data-chat-send]")) { send("chat"); return; }
  }, true);
  document.addEventListener("submit", function (e) {
    interactuo = true;
    if (e.target && e.target.closest && e.target.closest("#chatForm")) send("chat");
  }, true);
  document.addEventListener("keydown", function (e) {
    interactuo = true;
    if (e.key === "Enter" && e.target && e.target.closest && e.target.closest("#chatin, #chatInput, .chat-input, [data-chat-input]")) send("chat");
  }, true);
})();

/* Cursor flecha premium en todo el dominio (Jorge, 2026-12-29) */
(function(){try{
  if(!window.__xeroCursorLoader){window.__xeroCursorLoader=1;
    var s=document.createElement('script');s.src='/assets/xero-cursor.js?v=4';s.defer=true;
    (document.body||document.documentElement).appendChild(s);}
}catch(e){}})();
