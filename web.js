(function(){
var hdr=document.getElementById('top-hdr'),ids=['inicio','experiencia','aporto','alejandria','ladf','lab','metodo','contacto'],act='',raf=0;
function pad(){document.documentElement.style.scrollPaddingTop=(hdr.offsetHeight+8)+'px'}
function spy(){raf=0;var line=hdr.getBoundingClientRect().bottom+120,a='';
ids.forEach(function(id){var e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<=line)a=id});
if(a===act)return;act=a;var nav=hdr.querySelector('.navx');if(a==='inicio')nav.scrollLeft=0;
nav.querySelectorAll('a').forEach(function(l){if(l.getAttribute('href')==='#'+a){l.setAttribute('aria-current','true');if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=l.offsetLeft-nav.offsetLeft-20}else l.removeAttribute('aria-current')})}
document.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(spy)},{passive:true});
window.addEventListener('resize',pad);pad();spy();
var b=document.querySelector('.mqb'),m=document.querySelector('.mq');
if(b&&m)b.addEventListener('click',function(){b.setAttribute('aria-pressed',String(m.classList.toggle('off')))});
})();
