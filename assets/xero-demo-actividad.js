/* Xero Studio Solutions — medición de actividad en demos personalizadas.
   Regla permanente (Jorge, 2026-12-28): cada demo nueva lleva este script.
   Eventos: abrio (1 vez por sesión), voz (esfera Camila), chat, whatsapp.
   Envía a n8n «Actividad demos - alerta Jorge» -> alerta Telegram a Jorge.
   No bloquea ni modifica Camila, el chat ni los botones. */
(function () {
  "use strict";
  var slug = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
  if (!slug || slug === "demo") return;
  var negocio = (document.title || slug).split("|")[0].trim() || slug;
  /* Origen por canal: ?origen=correo|whatsapp|facebook|instagram|tiktok.
     Sin parámetro (o valor desconocido) = directo. Links viejos siguen igual. */
  var origen = "directo";
  try {
    var o = (new URLSearchParams(location.search).get("origen") || "").toLowerCase();
    if (["correo", "whatsapp", "facebook", "instagram", "tiktok"].indexOf(o) >= 0) origen = o;
  } catch (e) {}
  var URL = "https://n8n-obdp.srv1774131.hstgr.cloud/webhook/actividad-demos";
  var sent = {};
  function send(evento) {
    if (sent[evento]) return;
    sent[evento] = 1;
    try {
      fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: slug, negocio: negocio, evento: evento, origen: origen }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  try {
    var k = "xero-demo-abrio-" + slug + "-" + origen;
    if (!sessionStorage.getItem(k)) { sessionStorage.setItem(k, "1"); send("abrio"); }
  } catch (e) { send("abrio"); }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
    if (a) { send("whatsapp"); return; }
    if (t.closest('#camila, .camila, [data-camila], [data-widget-id="6af54b155cfb44d5cd6f6003"]')) { send("voz"); return; }
    if (t.closest("#chatsend, .chat-send, [data-chat-send]")) { send("chat"); return; }
  }, true);
  document.addEventListener("submit", function (e) {
    if (e.target && e.target.closest && e.target.closest("#chatForm")) send("chat");
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.closest && e.target.closest("#chatin, #chatInput, .chat-input, [data-chat-input]")) send("chat");
  }, true);
})();
