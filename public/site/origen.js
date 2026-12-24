// De dónde llegó la visita: lo recuerda mientras dure la pestaña y lo pasa a los
// formularios (window.atOrigen()) y al texto de los enlaces de WhatsApp.
// AT OS lee ese texto («Llegué por: …»): si lo cambias aquí, cámbialo también en
// src/lib/agents/prospeccion/whatsapp-leads-reglas.ts.
(function(){
var CLAVE='at_origen',NUMERO='573045248141';
function leer(){try{return JSON.parse(sessionStorage.getItem(CLAVE)||'null');}catch(_){return window.__atOrigen||null;}}
function guardar(o){window.__atOrigen=o;try{sessionStorage.setItem(CLAVE,JSON.stringify(o));}catch(_){}}
function detectar(){
  var q=new URLSearchParams(location.search),v=function(k){return (q.get(k)||'').trim().slice(0,150);};
  var o={utm_source:v('utm_source'),utm_medium:v('utm_medium'),utm_campaign:v('utm_campaign'),utm_term:v('utm_term'),utm_content:v('utm_content'),gclid:v('gclid'),fbclid:v('fbclid')};
  var dominio='';try{dominio=document.referrer?new URL(document.referrer).hostname.replace(/^(www|m|l|lm)\./,''):'';}catch(_){}
  if(/(^|\.)altotrafico\.co$/.test(dominio)||dominio===location.hostname.replace(/^www\./,''))dominio='';
  var clicGoogle=o.gclid||v('gbraid')||v('wbraid'),clicTikTok=v('ttclid');
  var pagado=/cpc|ppc|paid|pago|ads|search|cpm|lead/i.test(o.utm_medium)||/ads/i.test(o.utm_source);
  // La fuente: primero la etiqueta del anuncio, luego el clic que marca la plataforma y al final la página anterior.
  var pista=(o.utm_source||(clicGoogle&&'google')||(clicTikTok&&'tiktok')||(o.fbclid&&'facebook')||dominio).toLowerCase();
  if(!pista)return null;
  var red=/google|adwords/.test(pista)?'google':/facebook|instagram|meta|^fb$|^ig$/.test(pista)?'facebook':/tiktok/.test(pista)?'tiktok':/linkedin|lnkd/.test(pista)?'linkedin':'';
  if(clicGoogle||clicTikTok)pagado=true;
  if(red==='google')o.plataforma=pagado?'Google Ads':'Google orgánico';
  // fbclid también llega en enlaces sin pauta: sin etiqueta no se puede afirmar que fue un anuncio.
  else if(red==='facebook')o.plataforma=pagado?'Meta Ads':'Facebook o Instagram';
  else if(red==='tiktok')o.plataforma=pagado?'TikTok Ads':'TikTok orgánico';
  else if(red==='linkedin')o.plataforma=pagado?'LinkedIn Ads':'LinkedIn orgánico';
  else o.plataforma=pista.replace(/[^a-z0-9áéíóúñ._ -]/g,'').slice(0,50);
  if(!o.plataforma)return null;
  if(!o.utm_source){o.utm_source=red||pista.slice(0,100);o.utm_medium=pagado?'cpc':red==='google'?'organic':red?'social':'referral';}
  o.landing_url=(location.origin+location.pathname).slice(0,300);
  return o;
}
var nuevo=detectar();if(nuevo)guardar(nuevo);
window.atOrigen=function(){return leer()||{};};
// Se ajusta el enlace justo antes de abrirlo: sirve en todas las páginas y no toca el HTML.
function marcar(e){
  var a=e.target&&e.target.closest&&e.target.closest('a[href*="wa.me/'+NUMERO+'"]');if(!a)return;
  try{
    var u=new URL(a.href),en=(document.documentElement.lang||'es').indexOf('en')===0,texto=u.searchParams.get('text');
    if(!texto)texto=en?'Hello, I would like to discuss a solution for my business.':'Hola, quisiera conversar sobre una solución para mi empresa.';
    var de=window.atOrigen().plataforma;
    if(de&&!/\((Llegué por|I found you through): /.test(texto))texto+=en?' (I found you through: '+de+')':' (Llegué por: '+de+')';
    a.href='https://wa.me/'+NUMERO+'?text='+encodeURIComponent(texto);
  }catch(_){}
}
document.addEventListener('pointerdown',marcar,true);document.addEventListener('click',marcar,true);
})();
