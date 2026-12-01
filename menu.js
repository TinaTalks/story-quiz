/* Tina Talks site menu. One file, used on every Wix page via Settings > Custom Code.
   Edit the ITEMS list below to change the menu everywhere at once. */
(function(){
  try{ if(window.self!==window.top) return; }catch(e){ return; }
  var p=location.pathname.replace(/\/+$/,'');
  if(p===''||p==='/') return;                       /* home page already has the quiz and its own menu */
  if(document.getElementById('tt-menu-host')) return;

  var BASE='https://quiz.tinatalks.uk';
  var ITEMS=[
    {t:'Home',s:'Back to the start',h:'https://www.tinatalks.uk',n:0},
    {t:'About Tina',s:'Who is behind this',h:'https://www.tinatalks.uk/about-tina',n:0},
    {t:'Five Good Years',s:'The book where this began',h:'https://www.fivegoodyears.com',n:1},
    {t:'The Thirties Guide',s:'For the woman in her thirties',h:BASE+'/the-thirties-guide.pdf',n:1},
    {t:'Take the quiz',s:'Your Story Quiz',h:BASE,n:1}
  ];

  var host=document.createElement('div');host.id='tt-menu-host';
  host.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483000;';
  var root=host.attachShadow({mode:'open'});
  var nav=ITEMS.map(function(i){
    return '<a href="'+i.h+'"'+(i.n?' target="_blank" rel="noopener"':'')+'>'+i.t+'<span>'+i.s+'</span></a>';
  }).join('');
  root.innerHTML='\
<style>\
@import url("https://fonts.googleapis.com/css2?family=Allura&family=Playfair+Display:wght@400&family=Inter:wght@400&display=swap");\
:host{all:initial}\
*{box-sizing:border-box}\
.top{padding:max(env(safe-area-inset-top),14px) 0 8px;background:linear-gradient(180deg,rgba(24,14,24,.94),rgba(11,11,12,.9));border-bottom:1px solid rgba(242,102,143,.22);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}\
.in{max-width:1180px;margin:0 auto;padding:0 28px;height:84px;display:flex;align-items:center;justify-content:space-between;gap:20px}\
.hdr{display:flex;align-items:center;gap:26px}\
.hdtag{font:italic 400 17px "Playfair Display",Georgia,serif;color:#f7c9d6;white-space:nowrap}\
.hdtag em{color:#F2668F}\
.in a.lg{display:block;line-height:0}\
.logo{height:62px;width:auto;display:block;filter:drop-shadow(0 4px 18px rgba(242,102,143,.35))}\
.burger{width:54px;height:54px;border-radius:50%;border:2px solid rgba(235,186,77,.7);background:rgba(235,186,77,.08);cursor:pointer;display:grid;place-content:center;gap:6px}\
.burger:hover{border-color:#F2668F;background:rgba(242,102,143,.12)}\
.burger i{display:block;width:24px;height:3px;border-radius:2px;background:#EBBA4D}\
.veil{position:fixed;inset:0;background:rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .25s}\
.menu{position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);background:#101012;border-left:1px solid rgba(244,241,233,.14);transform:translateX(100%);visibility:hidden;transition:transform .3s,visibility 0s .3s;padding:28px 34px;display:flex;flex-direction:column;overflow:auto}\
.open .menu{transform:none;visibility:visible;transition:transform .3s,visibility 0s}\
.open .veil{opacity:1;pointer-events:auto}\
.x{align-self:flex-end;background:none;border:1px solid rgba(244,241,233,.14);color:#f4f1e9;width:44px;height:44px;border-radius:50%;font-size:20px;cursor:pointer}\
nav{margin-top:40px;display:grid}\
nav a{display:block;text-align:left;border-bottom:1px solid rgba(244,241,233,.14);padding:22px 0;color:#f4f1e9;text-decoration:none;font:400 26px "Playfair Display",Georgia,serif}\
nav a:hover{color:#EBBA4D}\
nav span{display:block;margin-top:4px;font:400 13px Inter,sans-serif;color:#9a968f}\
.sg{margin-top:auto;padding-top:30px;font:400 34px Allura,cursive;color:#EBBA4D}\
@media(max-width:520px){.in{height:68px;padding:0 18px}.logo{height:52px}.burger{width:48px;height:48px}.burger i{width:20px}.hdtag{display:none}}\
</style>\
<div class="wrap">\
<header class="top"><div class="in"><a class="lg" href="https://www.tinatalks.uk" aria-label="Tina Talks, home"><img class="logo" alt="Tina Talks" src="'+BASE+'/logo.png"></a>\
<div class="hdr"><span class="hdtag">Beautiful lives from <em>broken stories</em></span><button class="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div></div></header>\
<div class="veil"></div>\
<aside class="menu" aria-label="Menu"><button class="x" aria-label="Close menu">&times;</button><nav>'+nav+'</nav><div class="sg">Tina</div></aside>\
</div>';
  var wrap=root.querySelector('.wrap');
  function set(o){wrap.classList.toggle('open',o);root.querySelector('.burger').setAttribute('aria-expanded',o)}
  root.querySelector('.burger').addEventListener('click',function(){set(true)});
  root.querySelector('.x').addEventListener('click',function(){set(false)});
  root.querySelector('.veil').addEventListener('click',function(){set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  function go(){
    document.body.appendChild(host);
    /* push the page down by the header height so the top of the hero is never covered */
    var sp=document.createElement('div');sp.id='tt-menu-spacer';sp.setAttribute('aria-hidden','true');
    document.body.insertBefore(sp,document.body.firstChild);
    function fit(){var h=host.getBoundingClientRect().height;sp.style.cssText='display:block;width:100%;height:'+Math.round(h)+'px;background:#000;';}
    fit();window.addEventListener('resize',fit);window.addEventListener('load',fit);setTimeout(fit,600);
  }
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
