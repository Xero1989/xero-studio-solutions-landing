/* Xero Studio Solutions — cursor flecha premium (Jorge, 2026-12-29)
   Mismo cursor de /crear-recepcionista/ en todas las páginas del dominio.
   Solo desktop con puntero fino >=900px; sin bolita ni anillo.
   Respeta prefers-reduced-motion. No duplica si la página ya lo trae. */
(function(){
try{
if(window.__xeroCursor)return; window.__xeroCursor=1;
if(!window.matchMedia('(pointer:fine)').matches)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function init(){
 if(document.querySelector('.xero-cursor-dot'))return;
 var st=document.createElement('style');
 st.textContent='.xero-cursor-dot{position:fixed;top:0;left:0;width:34px;height:38px;pointer-events:none;z-index:99999;opacity:0;will-change:transform;filter:drop-shadow(0 6px 10px rgba(16,16,28,.35));transform-origin:4px 2px}'
 +'.xero-cursor-dot svg{display:block;width:100%;height:100%;overflow:visible}'
 +'html.xero-cursor-on,html.xero-cursor-on body,html.xero-cursor-on *,html.xero-cursor-on *:hover,html.xero-cursor-on *:focus,html.xero-cursor-on *:active,html.xero-cursor-on a,html.xero-cursor-on button,html.xero-cursor-on input,html.xero-cursor-on select,html.xero-cursor-on textarea,html.xero-cursor-on label,html.xero-cursor-on [role=button]{cursor:none!important}'
 +'@media(pointer:coarse),(prefers-reduced-motion:reduce){.xero-cursor-dot{display:none!important}}';
 document.head.appendChild(st);
 var dot=document.createElement('div');dot.className='xero-cursor-dot';dot.setAttribute('aria-hidden','true');
 dot.innerHTML='<svg viewBox="0 0 30 34"><defs><linearGradient id="xcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs><path d="M4 2 L26 17 L16.5 19.5 L21 30 L15.5 32.5 L11 21.5 L4 27 Z" fill="url(#xcg)" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';
 document.body.appendChild(dot);
 document.body.classList.add('xero-cursor-on');document.documentElement.classList.add('xero-cursor-on');
 var mx=innerWidth/2,my=innerHeight/2,px=mx,shown=false,tilt=0,scale=1;
 function draw(){dot.style.transform='translate('+(mx-3)+'px,'+(my-2)+'px) rotate('+tilt+'deg) scale('+scale+')';}
 addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;
  if(!shown){shown=true;dot.style.opacity='1';}
  var t=(e.target&&e.target.closest)?e.target.closest('a,button,input,select,textarea,label,summary,.tchip,.chip'):null;
  scale=t?1.18:1;tilt=Math.max(-18,Math.min(18,(mx-px)*1.4));px=mx;draw();
 },{passive:true});
 addEventListener('mousedown',function(){scale=.86;draw();});
 addEventListener('mouseup',function(){scale=1;draw();});
 document.addEventListener('mouseleave',function(){dot.style.opacity='0';shown=false;});
}
if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
}catch(e){}
})();

/* Nota minutos demo (Jorge, 2026-12-30): letra chiquita junto al boton/numero
   demo +1 754 242 6050 en paginas y demos: 10 minutos gratis por numero. */
(function(){try{
  function nota(){
    if(document.querySelector('.xero-demo-minutos'))return;
    var en=(document.documentElement.lang||'').toLowerCase().indexOf('en')===0;
    var txt=en?'10 free trial minutes per phone number':'10 minutos de prueba gratis por número';
    var targets=[];
    document.querySelectorAll('a[href*="7542426050"]').forEach(function(a){targets.push(a);});
    if(!targets.length){
      document.querySelectorAll('p,span,div,li').forEach(function(el){
        if(el.children.length===0&&el.textContent.indexOf('754 242 6050')>=0)targets.push(el);
      });
    }
    targets.slice(0,6).forEach(function(t){
      if(t.parentElement&&t.parentElement.querySelector('.xero-demo-minutos'))return;
      var s=document.createElement('span');
      s.className='xero-demo-minutos';
      s.textContent=txt;
      s.style.cssText='display:block;font-size:11px;line-height:1.35;opacity:.65;margin-top:4px;font-weight:400;letter-spacing:.01em';
      t.insertAdjacentElement('afterend',s);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nota);else nota();
}catch(e){}})();
