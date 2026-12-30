/* Miruva: efeitos de página. Sem a classe .ef (movimento reduzido ou falha) tudo aparece parado e completo. */
(function(){
var d=document,raiz=d.documentElement,ef=raiz.classList.contains('ef');window.__palco=true;
var $$=function(q,c){return [].slice.call((c||d).querySelectorAll(q))},$=function(q){return d.querySelector(q)},lim=function(v){return v<0?0:v>1?1:v},suave=function(t){return t*t*(3-2*t)};
/* antes e depois */
var ad=$('.ad'),ai=ad&&ad.querySelector('input');if(ai)ai.addEventListener('input',function(){ad.style.setProperty('--v',ai.value+'%');ad.dataset.mexeu=1});
/* o botão flutuante sai onde já há outro igual */
var flut=$('.flut'),vis=new Set(),fio=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):vis.delete(e.target)});flut.classList.toggle('fora',vis.size>0)});
$$('.hero .acoes,#form').forEach(function(x){fio.observe(x)});
/* avisos da conversa */
var av=$$('.aviso'),na=0,cala=function(){flut.classList.add('calado');try{sessionStorage.setItem('calado','1')}catch(e){}};
$('.fechar').onclick=cala;try{if(sessionStorage.getItem('calado'))flut.classList.add('calado')}catch(e){}
function aviso(){if(flut.classList.contains('calado')||na>=av.length)return;if(flut.classList.contains('fora')){setTimeout(aviso,1500);return}
  av[na].classList.add('on');av.forEach(function(a,i){a.classList.toggle('tras',i===na-1);a.classList.toggle('tras2',i===na-2)});flut.classList.add('tem');na++;if(na>=av.length)setTimeout(function(){flut.classList.add('calado')},12000);else setTimeout(aviso,7000)}
/* no telemóvel os avisos tapavam o texto: fica só o botão */
if(innerWidth>=700)setTimeout(aviso,2500);
/* menu no telemóvel */
var tp=$('.topo'),am=$('.abre-menu');function menu(x){tp.classList.toggle('aberto',x);am.setAttribute('aria-expanded',String(x))}
am.addEventListener('click',function(){menu(!tp.classList.contains('aberto'))});
d.addEventListener('click',function(e){if(!e.target.closest('.abre-menu')&&(!e.target.closest('#menu')||e.target.closest('#menu a')))menu(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&tp.classList.contains('aberto')){menu(false);am.focus()}});
tp.addEventListener('focusout',function(e){if(e.relatedTarget&&!tp.contains(e.relatedTarget))menu(false)});
/* secção atual no menu */
var nv=$('.topo nav'),tr=nv.querySelector('i'),ls=$$('a',nv),io0=new IntersectionObserver(function(es){es.forEach(function(e){var l=ls.filter(function(a){return a.getAttribute('href')==='#'+e.target.id})[0];if(!l)return;
  if(e.isIntersecting){ls.forEach(function(a){a.classList.toggle('ca',a===l);if(a===l)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});tr.style.opacity=1;tr.style.transform='translateX('+l.offsetLeft+'px) scaleX('+l.offsetWidth+')'}
  else if(l.classList.contains('ca')){l.classList.remove('ca');l.removeAttribute('aria-current');tr.style.opacity=0}})},{rootMargin:'-45% 0px -50% 0px'});
ls.forEach(function(a){var s=$(a.getAttribute('href'));if(s)io0.observe(s)});
/* claro e escuro: segue o aparelho até a pessoa escolher; a troca abre em círculo a partir do botão */
var bt=$('.tema'),mq=matchMedia('(prefers-color-scheme: light)');
function poe(t){raiz.dataset.tema=t;$('meta[name=theme-color]').content=t==='claro'?'#f6f8fc':'#051214';bt.setAttribute('aria-label',t==='claro'?'Mudar para modo escuro':'Mudar para modo claro')}
poe(raiz.dataset.tema||'escuro');
mq.addEventListener('change',function(e){var g;try{g=localStorage.getItem('tema')}catch(x){}if(!g)poe(e.matches?'claro':'escuro')});
addEventListener('storage',function(e){if(e.key==='tema'&&e.newValue)poe(e.newValue)});
bt.addEventListener('click',function(){var n=raiz.dataset.tema==='claro'?'escuro':'claro';try{localStorage.setItem('tema',n)}catch(x){}
  if(!ef||!d.startViewTransition){poe(n);return}
  var r=bt.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));raiz.classList.add('a-trocar');
  var v=d.startViewTransition(function(){poe(n)}),fim=function(){raiz.classList.remove('a-trocar')};v.finished.then(fim,fim);
  v.ready.then(function(){raiz.animate({clipPath:['circle(0 at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},{duration:400,easing:'cubic-bezier(.3,0,.1,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){})});
if(!ef)return;

/* deslizar com peso */
var lenis=window.Lenis?new Lenis({autoRaf:true,lerp:.085,syncTouch:false,allowNestedScroll:true,stopInertiaOnNavigate:true}):null;
function vai(y,t){lenis?lenis.scrollTo(y,{duration:t||1.35,easing:function(k){return k>=1?1:1-Math.pow(2,-10*k)}}):scrollTo(0,typeof y==='number'?y:y.getBoundingClientRect().top+scrollY-96)}
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;var el=d.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();history.pushState(null,'',a.getAttribute('href'));vai(el.id==='conteudo'?0:el);if(!el.hasAttribute('tabindex')){el.tabIndex=-1;el.style.outline='none'}el.focus({preventScroll:true})});

/* texto que entra desfocado, palavra a palavra; no fim volta o original */
function parte(t){var html=t.innerHTML,n=0;(function anda(no){[].slice.call(no.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(' '));return}var s=d.createElement('span');s.className='pal';s.style.setProperty('--i',n++);s.textContent=p;f.appendChild(s)});no.replaceChild(f,c)}else if(c.nodeType===1)anda(c)})})(t);
  var at=n>14?22:60;t.style.setProperty('--at',at+'ms');t.classList.add('pr0');t.getBoundingClientRect();t.classList.add('on');setTimeout(function(){t.innerHTML=html;t.classList.remove('on')},1000+n*at)}
var esp=new Promise(function(r){setTimeout(r,900)});
Promise.race([d.fonts?d.fonts.ready:esp,esp]).then(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);parte(e.target)}else if(e.boundingClientRect.bottom<0){io.unobserve(e.target);e.target.classList.add('pr0')}})},{rootMargin:'0px 0px -8% 0px'});$$('[data-pal]').forEach(function(x){io.observe(x)})});

/* cartões que entram; miniaturas que trabalham uma vez, quando ficam à vista */
var io1=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.bottom<0){e.target.classList.add('on');io1.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
$$('.cx,.nums li,.faq details,.chama').forEach(function(x){var i=[].indexOf.call(x.parentNode.children,x);x.style.setProperty('--n',i%3);io1.observe(x)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io2.unobserve(e.target);e.target.classList.add('vivo');if(e.target.contains(ad))mostra()})},{threshold:.25});$$('.cx').forEach(function(x){io2.observe(x)});
var jaM=false;function mostra(){if(jaM||ad.dataset.mexeu)return;jaM=true;var i=performance.now();(function q(t){if(ad.dataset.mexeu)return;var p=lim((t-i-500)/2600),v=50+34*Math.sin(p*Math.PI*2)*(1-p*.3);ad.style.setProperty('--v',v.toFixed(1)+'%');ai.value=v;if(p<1)requestAnimationFrame(q)})(i)}
/* luz que segue o rato; tecla que se inclina */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){$$('.cx,.nums li').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
  var gt=$('.gtecla');gt.parentNode.addEventListener('pointermove',function(e){var r=gt.getBoundingClientRect();gt.dataset.x=((e.clientX-r.left)/r.width-.5)*22;gt.dataset.y=((e.clientY-r.top)/r.height-.5)*-16;pede()})}

/* frase final que se transforma: dá uma volta e para em "traz clientes" */
var mu=$$('.muda span'),mi=0;function troca(){if(d.hidden||scrollY>innerHeight){setTimeout(troca,1500);return}var a=mu[mi];mi=(mi+1)%mu.length;var b=mu[mi],i=performance.now(),D=900;
  (function q(t){var p=lim((t-i)/D);[[a,1-p],[b,p]].forEach(function(z){var k=z[1];z[0].style.filter=k>=1?'none':'blur('+Math.min(8/Math.max(k,.01)-8,6).toFixed(1)+'px)';z[0].style.opacity=Math.pow(k,.4).toFixed(3)});if(p<1)requestAnimationFrame(q);else{a.style.opacity=0;b.style.filter='none';if(mi)setTimeout(troca,2300)}})(i)}
setTimeout(troca,3600);

/* faíscas: nascem ao centro, abrem em roda e fogem do rato */
var fa={"escuro":["230,97,76","69,232,200","162,243,227"],"claro":["230,194,76","14,48,127","14,48,127"]},cv=$('.hero canvas'),cx=cv.getContext('2d'),W,H,P=[],rx=-999,ry=-999,vivo=true,t0=performance.now();
function mede(){var r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);var n=W<700?46:96;while(P.length<n){var a=Math.random()*6.283;P.push({a:a,r:.35+Math.random()*.75,v:(Math.random()-.5)*.00016+.00006,s:1+Math.random()*3.6,f:Math.random()*6.283,c:Math.random()<.2?0:Math.random()<.5?1:2,dx:0,dy:0})}P.length=n}
mede();addEventListener('resize',mede);cv.parentNode.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();rx=e.clientX-r.left;ry=e.clientY-r.top});
function pinta(t){if(!vivo)return;cx.clearRect(0,0,W,H);var k=1-Math.pow(1-lim((t-t0-250)/2600),4),bx=Math.min(W*.5,680),by=H*.42;
  P.forEach(function(p){p.a+=p.v*16;var x=W/2+Math.cos(p.a)*bx*p.r*k,y=H*.6+Math.sin(p.a)*by*p.r*k+Math.sin(t*.0006+p.f)*9,ex=x-rx,ey=y-ry,q=Math.hypot(ex,ey),fx=0,fy=0;if(q<130){fx=ex/q*(130-q)*.6;fy=ey/q*(130-q)*.6}p.dx+=(fx-p.dx)*.09;p.dy+=(fy-p.dy)*.09;
    cx.beginPath();cx.arc(x+p.dx,y+p.dy,p.s,0,6.283);cx.fillStyle='rgba('+fa[raiz.dataset.tema==='claro'?'claro':'escuro'][p.c]+','+((.28+.5*(.5+.5*Math.sin(t*.0013+p.f)))*k).toFixed(3)+')';cx.fill()});requestAnimationFrame(pinta)}
requestAnimationFrame(pinta);new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vivo){vivo=true;requestAnimationFrame(pinta)}vivo=v}).observe(cv);

/* o que depende do scroll: teclas a voar, anel e roda de projetos */
var voo=$('.voo'),ts=$$('.voo img'),pj=$('.proj'),an=$('.anel'),ai2=$$('.anel img'),rd=$('.roda'),ct=$$('.cartao'),tt=$('.proj__t'),gim=$('.gtecla'),gis=$$('.gtecla img'),ped=0,N=ct.length;
function desenha(){ped=0;var h=innerHeight,w=innerWidth,r=voo.getBoundingClientRect();
  if(r.top<h*1.3&&r.bottom>-h*.3){var c=(r.top+r.height/2-h/2)/h,e=1-Math.pow(1-lim(1.15-c*1.25),3);ts.forEach(function(m){var z=+m.dataset.z;m.style.transform='translate3d('+((1-e)*(50-parseFloat(m.style.getPropertyValue('--x')))*.5).toFixed(1)+'vw,'+(c*h*.34*z+(1-e)*160).toFixed(1)+'px,0) rotate('+(c*26*z+(1-e)*-50).toFixed(1)+'deg) scale('+(.35+.65*e).toFixed(3)+')'})}
  r=pj.getBoundingClientRect();if(r.top<h&&r.bottom>0){
    var pas=(r.height-h)/5,q=(-r.top)/pas,raio=Math.min(w*.36,h*.335),abre=suave(lim((q-.55)/.5)),c0=Math.min(w*.25,h*.27);
    an.style.setProperty('--c',c0+'px');an.style.visibility=abre>=1?'hidden':'visible';var gi=q*62+(h-r.top)/h*18;
    ai2.forEach(function(m,i){var a=i*45+gi-90,R=raio*(1+abre*1.5),x=Math.cos(a*Math.PI/180)*R,y=Math.sin(a*Math.PI/180)*R;m.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) rotate('+(a+90).toFixed(1)+'deg) scale('+(1+abre*.7).toFixed(3)+')';m.style.opacity=(1-abre).toFixed(3)});
    var tf=suave(lim((q-.4)/.4));tt.style.opacity=1-tf;tt.style.transform='scale('+(1-tf*.25).toFixed(3)+')';tt.style.visibility=tf>=1?'hidden':'visible';
    rd.style.visibility=q>.5?'visible':'hidden';var pos=q-1.25;if(pos>0){var b=Math.floor(pos),f=pos-b;pos=b+suave(lim((f-.3)/.7))}pos=Math.min(pos,N-1);
    ct.forEach(function(k,i){var o=i-pos,m=Math.abs(o);k.style.visibility=m>1.7?'hidden':'';k.style.transform='translate3d(0,'+(o*h*.6).toFixed(1)+'px,'+(-m*260).toFixed(0)+'px) rotateX('+(-o*42).toFixed(1)+'deg)';k.style.zIndex=10-Math.round(m*3);k.style.opacity=lim(1.6-m*.8).toFixed(3);k.querySelector('.leg').style.opacity=lim(1-m*2.4).toFixed(3);k.style.pointerEvents=m<.5?'':'none'})}
  if(gim){r=gim.getBoundingClientRect();if(r.top<h*1.2&&r.bottom>-200){var u=(r.top+r.height/2-h/2)/h,D=gim.dataset,T='translateY('+(u*50).toFixed(1)+'px) rotate('+(u*-24).toFixed(1)+'deg) rotateY('+(D.x||0)+'deg) rotateX('+(D.y||0)+'deg)';gis.forEach(function(m){m.style.transform=T})}}
}
function pede(){if(!ped)ped=requestAnimationFrame(desenha)}addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);desenha();
/* teclado: ao focar um projeto, a roda leva-o para o centro */
ct.forEach(function(k,i){k.querySelector('a').addEventListener('focus',function(){if(!this.matches(':focus-visible'))return;var h=innerHeight,r=pj.getBoundingClientRect();vai(r.top+scrollY+(1.3+i)*(r.height-h)/5,.9)})});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',function(e){if(e.matches)location.reload()});
})();
