(function(){var $=function(i){return document.getElementById(i)},L='pt';try{L=localStorage.getItem('maré')||'pt'}catch(e){}
var P={pt:['Bacalhau à Brás','','Arroz de tamboril','Carapaus fritos com arroz de tomate','Caldeirada de peixe','Filetes de pescada com salada russa','Polvo à lagareiro'],en:['Shredded cod with egg and potato','','Monkfish rice','Fried horse mackerel with tomato rice','Fish stew','Hake fillets with potato salad','Roast octopus with olive oil']};
function v(){var en=L==='en';document.documentElement.lang=en?'en':'pt-PT';
document.querySelectorAll('[data-pt]').forEach(function(e){e.textContent=e.dataset[L]});
document.querySelectorAll('.lin button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===L)});
if($('prato')){var h=new Date().getDay();$('hoje').textContent=h===1?(en?'Closed today. Tomorrow’s dish':'Hoje fechamos. O prato de amanhã'):(en?'Today’s dish':'Prato de hoje');$('prato').textContent=P[L][h===1?2:h]}
estado();if(window.reserva)reserva(L)}
document.querySelector('.lin').onclick=function(e){var l=e.target.dataset.l;if(l){L=l;try{localStorage.setItem('maré',l)}catch(x){}v()}};addEventListener('DOMContentLoaded',v)})();