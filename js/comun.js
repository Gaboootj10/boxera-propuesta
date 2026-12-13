/* Cabecera, pie, carrito y ficha del equipo: compartidos por todas las páginas. */
const BASE = window.BASE || '';
const INICIO = BASE || './';
const go = c => BASE ? `${BASE}?f=${c}#productos` : '#productos';
const $ = id => document.getElementById(id);
const ICO = {
  buscar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="15" height="15"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  bolsa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5.5 8h13l-.9 12.2a1 1 0 0 1-1 .8H7.4a1 1 0 0 1-1-.8L5.5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  tienda:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16"><path d="M4 10v10h16V10M3 10l1.6-5h14.8L21 10H3zM10 20v-5h4v5"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
};

document.body.insertAdjacentHTML('afterbegin', `
<div class="aviso">Delivery <b>gratis</b> en Lima · Envíos a todo el Perú con Olva Courier · <b>12 meses</b> de garantía</div>
<header>
  <div class="wrap top">
    <a class="logo" href="${INICIO}"><img src="${BASE}img/logo.png" alt="Boxera"></a>
    <label class="buscar">${ICO.buscar}<input id="q" type="search" placeholder="Buscar en Boxera" aria-label="Buscar"></label>
    <div class="der">
      <label class="tienda-sel">${ICO.tienda}<span>Tu tienda</span><select id="tiendaSel" aria-label="Elige tu tienda"><option value="">Elegir</option><option>San Miguel</option><option>Miraflores</option><option>MegaPlaza</option></select></label>
      <button class="ico" id="cartBtn" aria-label="Bolsa de compras">${ICO.bolsa}<b id="cartN">0</b></button>
    </div>
  </div>
  <nav class="wrap cats">
    <a href="${go('iphone')}" data-go="iphone">iPhone</a>
    <a href="${go('samsung')}" data-go="samsung">Samsung</a>
    <a href="${go('mac')}" data-go="mac">Mac</a>
    <a href="${go('watch')}" data-go="watch">Watch</a>
    <a href="${go('pencil')}" data-go="pencil">Apple Pencil</a>
    <a href="${go('oferta')}" data-go="oferta">Ofertas</a>
    <a class="sep" href="${BASE}comparar/">Comparar</a>
    <a href="${INICIO}#planes">Plan Acumulativo</a>
    <a href="${INICIO}#tecnico">Servicio Técnico</a>
    <a href="${INICIO}#tiendas">Tiendas</a>
  </nav>
</header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer><div class="wrap">
  <div class="cols">
    <div><img src="${BASE}img/logo.png" alt="Boxera" style="height:26px;margin-bottom:14px"><p style="max-width:280px">iPhone, Samsung y Apple con garantía de 12 meses. Tiendas en San Miguel, Miraflores y MegaPlaza.</p></div>
    <div><h4>Comprar</h4><ul><li><a href="${go('iphone')}" data-go="iphone">iPhone</a></li><li><a href="${go('samsung')}" data-go="samsung">Samsung</a></li><li><a href="${go('mac')}" data-go="mac">Mac</a></li><li><a href="${go('watch')}" data-go="watch">Apple Watch</a></li><li><a href="${BASE}comparar/">Comparar modelos</a></li></ul></div>
    <div><h4>Servicios</h4><ul><li><a href="${INICIO}#planes">Plan Acumulativo</a></li><li><a href="${INICIO}#planes">Equipo como parte de pago</a></li><li><a href="${INICIO}#tecnico">Servicio Técnico</a></li></ul></div>
    <div><h4>Contacto</h4><ul><li><a href="${wa('Hola Boxera')}" target="_blank">913 251 708</a></li><li>oficinayredesbox@gmail.com</li><li><a href="https://www.instagram.com/boxera.pe/" target="_blank">Instagram</a> · TikTok · Facebook</li></ul></div>
  </div>
  <div class="legal"><span>Copyright © 2026 Boxera. Todos los derechos reservados.</span><span>Términos · Privacidad · Libro de Reclamaciones</span></div>
</div></footer>
<div class="velo" id="velo"></div>
<div class="ficha" id="ficha" role="dialog" aria-modal="true" aria-labelledby="fNom"></div>
<aside class="drawer" id="drawer" aria-label="Bolsa de compras">
  <div class="hd"><h3>Tu bolsa</h3><button class="ico" id="cerrar" aria-label="Cerrar">${ICO.x}</button></div>
  <div class="items" id="items"></div><div class="pie" id="pie"></div>
</aside>
<div class="toast" id="toast" role="status"></div>
<a class="fab" href="${wa('Hola Boxera')}" target="_blank" aria-label="Escríbenos por WhatsApp">${ICO.wa}</a>`);

/* Bolsa (carrito) */
let bolsa = JSON.parse(localStorage.getItem('bxBolsa') || '[]'); // [{id,color,q}]
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1900)}
function velo(on){$('velo').classList.toggle('on',on)}
function abrirBolsa(on){$('drawer').classList.toggle('on',on);velo(on||$('ficha').classList.contains('on'))}
function agregar(id,color){const x=porId(id);color=color||x.colores[0].n;const it=bolsa.find(i=>i.id===id&&i.color===color);it?it.q++:bolsa.push({id,color,q:1});guardar();toast(`${x.n} · ${color} agregado a tu bolsa`)}
function guardar(){localStorage.setItem('bxBolsa',JSON.stringify(bolsa));pintarBolsa()}
function pintarBolsa(){
  bolsa=bolsa.filter(i=>i.q>0&&porId(i.id));
  const n=bolsa.reduce((s,i)=>s+i.q,0),t=bolsa.reduce((s,i)=>s+i.q*porId(i.id).p,0);
  $('cartN').textContent=n;$('cartN').classList.toggle('on',n>0);
  if(!n){$('items').innerHTML='<p class="vacio">Tu bolsa está vacía.</p>';$('pie').innerHTML='';return}
  $('items').innerHTML=bolsa.map((i,k)=>{const x=porId(i.id);return `<div class="it"><img src="${foto(x,BASE,i.color)}" alt=""><div class="nm">${x.n}<small>${i.color} · ${sol(x.p)}</small></div><div class="qty"><button data-k="${k}" data-d="-1" aria-label="Quitar uno">−</button>${i.q}<button data-k="${k}" data-d="1" aria-label="Agregar uno">+</button></div></div>`}).join('');
  const tienda=$('tiendaSel').value;
  const msg='Hola Boxera, quiero hacer este pedido:\n'+bolsa.map(i=>`- ${i.q} x ${porId(i.id).n} (${i.color}) ${sol(porId(i.id).p)}`).join('\n')+`\nTotal: ${sol(t)}`+(tienda?`\nTienda: ${tienda}`:'');
  $('pie').innerHTML=`<div class="tot"><span>Total</span><span>${sol(t)}</span></div><small>Delivery gratis en Lima · Envíos a provincia con Olva Courier</small><a class="btn prim" style="width:100%" target="_blank" href="${wa(msg)}">Finalizar pedido por WhatsApp</a>`;
}
$('items').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;bolsa[b.dataset.k].q+= +b.dataset.d;guardar()});
$('cartBtn').onclick=()=>abrirBolsa(true);$('cerrar').onclick=()=>abrirBolsa(false);

/* Ficha del equipo */
let fichaId=null;
function abrirFicha(id,color){
  const x=porId(id);if(!x)return;fichaId=id;let ci=Math.max(0,x.colores.findIndex(c=>c.n===color));
  const f=$('ficha');
  f.innerHTML=`<button class="ico fx" id="fCerrar" aria-label="Cerrar">${ICO.x}</button>
   <div class="vis"><img id="fImg" src="${foto(x,BASE,x.colores[ci].n)}" alt="${x.n}"><div class="tono" id="fTono"></div></div>
   <div class="info">
     <span class="eyebrow">${x.b||'&nbsp;'}</span>
     <h2 id="fNom">${x.n}</h2>
     <div class="pr">${sol(x.p)}<small>O sepáralo desde S/ 50 con el Plan Acumulativo</small></div>
     <h4>Color <span id="fCol"></span></h4>
     <div class="swatches" id="fSw">${x.colores.map((c,i)=>`<button class="sw" data-i="${i}" style="background:${c.h}" aria-label="${c.n}" title="${c.n}"></button>`).join('')}</div>
     <h4>Características</h4>
     <dl class="specs">${Object.entries(x.s).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
     <div class="acc"><button class="btn prim" id="fAdd">Agregar a la bolsa</button><a class="btn sec" id="fWa" target="_blank">Consultar stock</a></div>
     <a class="lnk" style="margin-top:16px;font-size:14px" href="${BASE}comparar/?a=${x.id}">Comparar con otro modelo ›</a>
     <p class="nota">Disponibilidad de colores sujeta a stock en tienda. Especificaciones de referencia del fabricante.</p>
   </div>`;
  const elegir=i=>{ci=i;f.querySelectorAll('.sw').forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-pressed',k===i)});$('fCol').textContent='· '+x.colores[i].n;$('fTono').textContent=x.colores.length>1?`${x.n} en ${x.colores[i].n}`:'';
    cambiarFoto($('fImg'),foto(x,BASE,x.colores[i].n),`${x.n} en ${x.colores[i].n}`);
    $('fWa').href=wa(`Hola Boxera, ¿tienen stock del ${x.n} en color ${x.colores[i].n}?`)};
  f.querySelectorAll('.sw').forEach(s=>s.onclick=()=>elegir(+s.dataset.i));elegir(ci);
  $('fAdd').onclick=()=>agregar(x.id,x.colores[ci].n);
  $('fCerrar').onclick=cerrarFicha;
  f.classList.add('on');velo(true);history.replaceState(null,'','#'+x.id);
  setTimeout(()=>$('fCerrar').focus(),50);
}
function cerrarFicha(){$('ficha').classList.remove('on');fichaId=null;velo($('drawer').classList.contains('on'));if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
$('velo').onclick=()=>{cerrarFicha();abrirBolsa(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'){cerrarFicha();abrirBolsa(false)}});

/* Cambia una foto con un fundido suave, ya cargada */
function cambiarFoto(img,src,alt){
  if(!img||img.getAttribute('src')===src){if(img)img.alt=alt;return}
  const pre=new Image();pre.onload=()=>{img.style.opacity=0;setTimeout(()=>{img.src=src;img.alt=alt;img.style.opacity=1},160)};pre.src=src;
}
/* Precarga las fotos de colores al pasar el mouse */
function precargar(x){(x.colores||[]).forEach(c=>{const i=new Image();i.src=foto(x,BASE,c.n)})}

/* Clics comunes */
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');if(a){e.preventDefault();e.stopPropagation();agregar(a.dataset.add,a.dataset.color);return}
  const v=e.target.closest('[data-ver]');if(v){e.preventDefault();abrirFicha(v.dataset.ver,v.dataset.color)}
});

/* Tienda elegida */
$('tiendaSel').value=localStorage.getItem('bxTienda')||'';
$('tiendaSel').addEventListener('change',()=>{localStorage.setItem('bxTienda',$('tiendaSel').value);pintarBolsa()});
pintarBolsa();
if(BASE)$('q').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim())location.href=`${BASE}?q=${encodeURIComponent(e.target.value.trim())}#productos`});
if(location.hash&&porId(location.hash.slice(1)))abrirFicha(location.hash.slice(1));
