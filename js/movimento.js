/* Quatro efeitos independentes. Para desligar um, tire a classe m-… no <head> do index.html. */
(function(){
var d=document,raiz=d.documentElement,tem=function(c){return raiz.classList.contains(c)};
window.__mov=true;
var calmo=matchMedia('(prefers-reduced-motion: reduce)'),lenis=null;
function cada(q,f){[].forEach.call(d.querySelectorAll(q),f)}

/* 1. deslizar com peso (roda e trackpad); no toque fica o deslizar do telemóvel */
if(tem('m-inercia')&&window.Lenis){
  lenis=new Lenis({autoRaf:true,lerp:.075,wheelMultiplier:.95,syncTouch:false,allowNestedScroll:true,stopInertiaOnNavigate:true});
}
/* links internos: deslizam, atualizam o endereço e levam o foco do teclado */
if(lenis)d.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
  var id=a.getAttribute('href').slice(1),el=id&&d.getElementById(id);if(!el)return;
  e.preventDefault();if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
  lenis.scrollTo(id==='conteudo'?0:el,{duration:1.35,easing:function(t){return t>=1?1:1-Math.pow(2,-10*t)}});
  if(!el.hasAttribute('tabindex')){el.tabIndex=-1;el.style.outline='none'}el.focus({preventScroll:true});
});

/* 2. títulos: cada linha sobe de trás de uma máscara; no fim volta o texto original */
function parte(t){
  var orig=t.innerHTML,txt=t.textContent.trim(),pal=txt.split(/ +/),linhas=[],y=null;
  t.innerHTML='';pal.forEach(function(p,i){var s=d.createElement('span');s.textContent=p;t.appendChild(s);if(i<pal.length-1)t.appendChild(d.createTextNode(' '))});
  [].forEach.call(t.children,function(s){if(y===null||Math.abs(s.offsetTop-y)>4){linhas.push([]);y=s.offsetTop}linhas[linhas.length-1].push(s.textContent)});
  t.innerHTML='';t.setAttribute('aria-label',txt);
  linhas.forEach(function(l,i){var m=d.createElement('span'),s=d.createElement('span');m.className='linha';m.setAttribute('aria-hidden','true');m.style.setProperty('--i',i);s.textContent=l.join(' ');m.appendChild(s);t.appendChild(m)});
  t.classList.add('pronto','fatias');t.getBoundingClientRect();t.classList.add('sobe');
  setTimeout(function(){t.innerHTML=orig;t.removeAttribute('aria-label');t.classList.remove('sobe','fatias')},950+linhas.length*110);
}
if(tem('m-titulos')){
  var espera=new Promise(function(r){setTimeout(r,900)});
  Promise.race([d.fonts?d.fonts.ready:espera,espera]).then(function(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting&&e.boundingClientRect.top>0)return;io.unobserve(e.target);
      if(e.isIntersecting)parte(e.target);else e.target.classList.add('pronto');
    })},{rootMargin:'0px 0px -10% 0px'});
    cada('h1,main h2',function(t){io.observe(t)});
  });
}

/* 3 e 4. o que depende da posição da página: uma só leitura por fotograma */
var viva=d.querySelector('.viva'),teclas=d.querySelector('.teclas'),como=d.getElementById('como'),passos=como?como.querySelectorAll('.passos li'):[];
var pinoMq=matchMedia('(min-width:60rem) and (min-height:36rem)'),pedido=0;
function desenha(){
  pedido=0;var y=scrollY,h=innerHeight;
  if(tem('m-foto')&&viva&&y<h*1.2)viva.style.setProperty('--y',(y*.16).toFixed(1));
  if(tem('m-pino')&&como&&pinoMq.matches){
    var r=como.getBoundingClientRect(),p=(h*.25-r.top)/(r.height-h*1.15+h*.25);
    [].forEach.call(passos,function(li,i){li.style.setProperty('--k',Math.min(1,Math.max(0,(p-i*.3)/.32)).toFixed(3))});
  }
}
function pede(){if(!pedido)pedido=requestAnimationFrame(desenha)}
if(tem('m-foto')||tem('m-pino')){addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);desenha()}
if(tem('m-foto')&&teclas){
  new IntersectionObserver(function(e){teclas.classList.toggle('longe',!e[0].isIntersecting)}).observe(teclas);
  var b=d.createElement('button');b.type='button';b.className='parar';b.textContent='Parar movimento da imagem';
  b.onclick=function(){var p=teclas.classList.toggle('parada');b.textContent=p?'Retomar movimento da imagem':'Parar movimento da imagem'};
  teclas.parentNode.insertBefore(b,teclas);
}
if(tem('m-pino')){
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('chegou');io2.unobserve(e.target)}})},{rootMargin:'0px 0px -18% 0px'});
  [].forEach.call(passos,function(li){io2.observe(li)});
}

/* se a pessoa ligar "reduzir movimento" a meio, tudo para logo */
calmo.addEventListener('change',function(){if(!calmo.matches)return;raiz.classList.remove('m-inercia','m-titulos','m-foto','m-pino');if(lenis){lenis.destroy();lenis=null}});
})();
