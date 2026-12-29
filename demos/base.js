/* Nas demonstrações nada é enviado: mostra-se a mensagem que o dono receberia. */
(function(){
var d=document,b=d.body,en=function(){return d.documentElement.lang==='en'};
var wa='https://wa.me/351966186179?text='+encodeURIComponent('Olá! Vi a demonstração "'+b.dataset.nome+'" no site da Miruva e queria um site assim para o meu negócio.');
var j=d.createElement('dialog');j.setAttribute('aria-labelledby','dt');
j.innerHTML='<h2 id="dt"></h2><p class="bolha"></p><p class="exp"></p><div><a target="_blank" rel="noopener">Quero um site assim</a><button type="button">Continuar a ver</button></div>';
j.querySelector('a').href=wa;b.appendChild(j);j.querySelector('button').onclick=function(){j.close()};j.onclick=function(e){if(e.target===j)j.close()};
function abre(t,m,x){j.querySelector('h2').textContent=t;var p=j.querySelector('.bolha');p.textContent=m||'';p.hidden=!m;j.querySelector('.exp').textContent=x;j.showModal()}
window.pedir=function(m){abre('É esta a mensagem que o dono recebe.',m,'Num site verdadeiro, abria o WhatsApp do negócio com tudo escrito. Aqui nada foi enviado.')};
d.addEventListener('click',function(e){var l=e.target.closest('[data-demo]');if(!l)return;e.preventDefault();var g=l.dataset.demo==='ligar';abre(g?'Aqui começava a chamada.':'Aqui abria o mapa.','',g?'Num site verdadeiro, um toque ligava logo para o negócio.':'Num site verdadeiro, abria o caminho até à porta no Google Maps.')});
/* menu */
var m=d.querySelector('.men');if(m){var f=function(a){b.classList.toggle('menu',a);m.setAttribute('aria-expanded',a)};m.onclick=function(){f(!b.classList.contains('menu'))};d.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.classList.contains('menu')){f(false);m.focus()}})}
/* a barra de baixo sai quando já há um botão de enviar à vista */
var br=d.querySelector('.barra'),alvo=d.querySelectorAll('form,.abre .ac');if(br&&'IntersectionObserver' in window){var v=new Set(),o=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?v.add(e.target):v.delete(e.target)});br.classList.toggle('fora',v.size>0)});alvo.forEach(function(x){o.observe(x)})}
window.dias=function(n,fechados,lingua){var r=[],h=new Date();for(var i=1;r.length<n;i++){var x=new Date(h.getFullYear(),h.getMonth(),h.getDate()+i);if(fechados.indexOf(x.getDay())<0)r.push({d:x,s:x.toLocaleDateString(lingua||'pt-PT',{weekday:'short'}).replace('.',''),n:x.getDate(),l:x.toLocaleDateString(lingua||'pt-PT',{weekday:'long',day:'numeric',month:'long'})})}return r};
/* aberto ou fechado, à hora de Lisboa. data-horas: "2-5:10-19.5;6:9-18" */
window.estado=function(){d.querySelectorAll('[data-horas]').forEach(function(el){
var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Lisbon',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
var dow=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h=+p.hour+p.minute/60,T=[];
el.dataset.horas.split(';').forEach(function(s){var q=s.split(':'),z=q[0].split('-'),t=q[1].split('-');for(var i=+z[0];i<=+(z[1]||z[0]);i++)T.push([i%7,+t[0],+t[1]])});
var hh=function(x){var a=Math.floor(x),c=Math.round((x-a)*60);return en()?a+':'+(c<10?'0':'')+c:a+'h'+(c?(c<10?'0':'')+c:'')};
var a=T.filter(function(x){return x[0]===dow&&h>=x[1]&&h<x[2]})[0];el.classList.toggle('sim',!!a);
if(a){el.textContent=(en()?'Open now, until ':'Aberto agora, até às ')+hh(a[2]);return}
for(var k=0;k<8;k++){var c=T.filter(function(x){return x[0]===(dow+k)%7&&(k||x[1]>h)}).sort(function(x,y){return x[1]-y[1]})[0];if(c){var nm=en()?['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']:['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
el.textContent=en()?'Closed. Opens '+(k===0?'today':k===1?'tomorrow':'on '+nm[c[0]])+' at '+hh(c[1]):'Fechado. Abre '+(k===0?'hoje':k===1?'amanhã':(c[0]%6?'na ':'no ')+nm[c[0]])+' às '+hh(c[1]);return}}})};
estado();
/* peça que roda com o deslizar da página */
var g=d.querySelectorAll('[data-roda]');if(g.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var t=0,r=function(){t=0;g.forEach(function(x){x.style.transform='rotate('+(scrollY*x.dataset.roda).toFixed(2)+'deg)'})};addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(r)},{passive:true})}
})();
