/* 5. voo entre o cartão e a demonstração. Sem suporte no navegador, o link abre normalmente. */
(function(){
var casa=location.pathname==='/'||location.pathname==='/index.html';
function demo(u){var m=/^\/demos\/([^/]+)\/(index\.html)?$/.exec(new URL(u,location.href).pathname);return m&&m[1]}
function ehCasa(u){var p=new URL(u,location.href).pathname;return p==='/'||p==='/index.html'}
function alvo(outra){
  if(casa){var n=demo(outra);return n&&document.querySelector('.loja a[href="/demos/'+n+'/"] .montra')}
  return ehCasa(outra)&&document.querySelector('.abre');
}
function voa(e,outra){
  if(!e.viewTransition||!outra)return;var el=alvo(outra);
  if(!el){e.viewTransition.skipTransition();return}
  el.style.viewTransitionName='montra';var limpa=function(){el.style.viewTransitionName=''};e.viewTransition.finished.then(limpa,limpa);
}
addEventListener('pageswap',function(e){voa(e,e.activation&&e.activation.entry&&e.activation.entry.url)});
addEventListener('pagereveal',function(e){var a=window.navigation&&navigation.activation;voa(e,a&&a.from&&a.from.url)});
})();
