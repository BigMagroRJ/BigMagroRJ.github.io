(function(){var $=function(i){return document.getElementById(i)};if(!$('bots'))return;var S=[
['Range a travar','Ande devagar e deixe mais distância. Se o pedal for ao fundo, pare e peça reboque.','Pastilhas, discos e líquido dos travões.'],
['Luz acesa no painel','Se a luz for vermelha, pare em segurança e ligue-nos. Se for amarela, venha assim que puder.','Leitura dos erros na centralina e o que os causou.'],
['Não pega','Não insista na chave. Diga-nos se ouve um clique ou se não faz nada.','Bateria, motor de arranque e alternador.'],
['Aquece demais','Pare em segurança e desligue o motor. Não abra o depósito da água enquanto estiver quente.','Radiador, termóstato, ventoinha e fugas.'],
['Está na hora da revisão','Traga o livro de revisões, se o tiver.','Óleo, filtros, travões, pneus e luzes.'],
['Pneus gastos ou em baixo','Se estiver muito em baixo, não ande com ele. Ponha o suplente ou ligue-nos.','Furos, desgaste, pressão e alinhamento.']],k=0;
$('bots').innerHTML=S.map(function(x,i){return '<button type="button" data-i="'+i+'">'+x[0]+'</button>'}).join('');
function v(){$('t').textContent=S[k][0];$('a').textContent=S[k][1];$('v').textContent=S[k][2];document.querySelectorAll('#bots button').forEach(function(b,i){b.setAttribute('aria-pressed',i===k)})}
$('bots').onclick=function(e){var b=e.target.closest('button');if(b){k=+b.dataset.i;v()}};v();
$('mat').oninput=function(){var c=this.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);this.value=c.replace(/(..)(?=.)/g,'$1-')};
document.querySelector('.ficha').onsubmit=function(e){e.preventDefault();pedir('Olá! O meu carro: '+S[k][0].toLowerCase()+'.'+($('mat').value?'\nMatrícula: '+$('mat').value:'')+'\nQuando posso levá-lo?')}})();