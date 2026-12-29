/* Nas demonstrações nada é enviado: mostra-se a mensagem que o dono receberia. */
(function(){
var b=document.body,nome=b.dataset.nome;
var wa='https://wa.me/351966186179?text='+encodeURIComponent('Olá! Vi a demonstração "'+nome+'" no site da Miruva e queria um site assim para o meu negócio.');
var f=document.createElement('div');f.className='faixa';
f.innerHTML='<span>Demonstração. Este negócio não existe.</span><a href="/#exemplos">Voltar à Miruva</a>';
b.insertBefore(f,b.firstChild);
var d=document.createElement('dialog');d.setAttribute('aria-labelledby','dt');
d.innerHTML='<h2 id="dt"></h2><p class="bolha"></p><p class="exp"></p><div><a target="_blank" rel="noopener">Quero um site assim</a><button type="button">Continuar a ver</button></div>';
d.querySelector('a').href=wa;b.appendChild(d);
d.querySelector('button').onclick=function(){d.close()};
d.onclick=function(e){if(e.target===d)d.close()};
function abre(t,m,x){d.querySelector('h2').textContent=t;var p=d.querySelector('.bolha');p.textContent=m||'';p.hidden=!m;d.querySelector('.exp').textContent=x;d.showModal()}
window.pedir=function(m){abre('É esta a mensagem que o dono recebe.',m,'Num site verdadeiro, abria o WhatsApp do negócio com tudo escrito. Aqui nada foi enviado.')};
document.addEventListener('click',function(e){var l=e.target.closest('[data-demo]');if(!l)return;e.preventDefault();
abre(l.dataset.demo==='ligar'?'Aqui começava a chamada.':'Aqui abria o mapa.','',l.dataset.demo==='ligar'?'Num site verdadeiro, um toque ligava logo para o negócio.':'Num site verdadeiro, abria o caminho até à porta no Google Maps.')});
/* próximos dias em que a casa está aberta */
window.dias=function(n,fechados,lingua){var r=[],h=new Date();for(var i=1;r.length<n;i++){var x=new Date(h.getFullYear(),h.getMonth(),h.getDate()+i);if(fechados.indexOf(x.getDay())<0)r.push({d:x,s:x.toLocaleDateString(lingua||'pt-PT',{weekday:'short'}).replace('.',''),n:x.getDate(),l:x.toLocaleDateString(lingua||'pt-PT',{weekday:'long',day:'numeric',month:'long'})})}return r};
})();
