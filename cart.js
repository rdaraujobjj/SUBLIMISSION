/* Carrinho Amor em Movimento. OS PREÇOS DO SITE INTEIRO FICAM SÓ AQUI (PRECOS): cards, carrinho e mensagem do WhatsApp. */
(function(){
var WHATS='5521995851494';
var PRECOS=[
 {g:'Cestas prontas',id:'romantica',s:'Cesta Romântica',n:'Cesta Romântica',p:150},
 {g:'Cestas prontas',id:'premium',s:'Cesta Premium',n:'Cesta Premium',p:220},
 {g:'Cestas prontas',id:'cafe',s:'Cesta de Café da Manhã',n:'Cesta Café da Manhã',p:250},
 {g:'Cestas prontas',id:'pai',s:'Cesta do Pai',n:'Cesta do Pai',p:100},
 {g:'Cestas prontas',id:'espumante',s:'Cesta Premium com Espumante (Natal)',n:'Cesta Premium com Espumante (Natal)',p:200},
 {g:'Cestas prontas',id:'vinho',s:'Cesta Premium com Vinho (Natal)',n:'Cesta Premium com Vinho (Natal)',p:200},
 {g:'Cestas prontas',id:'desculpa',s:'Cesta Desculpa, Amor',n:'Cesta Desculpa, Amor (buquê de rosas e Ferrero Rocher)',p:120},
];
/* FRETE POR REGIÃO: troque os valores aqui (site e carrinho leem daqui). */
var FRETES=[{id:'norte',n:'Zona Norte',p:15},{id:'sul',n:'Zona Sul',p:30},{id:'oeste',n:'Zona Oeste',p:40}];
var q={},KEY='aem_carrinho';
try{q=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
function brl(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function find(id){for(var i=0;i<PRECOS.length;i++)if(PRECOS[i].id===id)return PRECOS[i]}
function tot(){var t=0,c=0;PRECOS.forEach(function(x){var n=q[x.id]||0;t+=n*x.p;c+=n});return{t:t,c:c}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(q))}catch(e){}}
var css='#aem-fab{position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;gap:8px;align-items:center;min-height:52px;padding:0 20px;background:#d4af37;color:#0e0c0b;font:600 16px Inter,system-ui,sans-serif;border:0;border-radius:28px;cursor:pointer;box-shadow:0 6px 24px #000a}'+
'#aem-ov{position:fixed;inset:0;background:#000b;z-index:9999;display:none}#aem-ov.on{display:block}'+
'#aem-p{position:absolute;right:0;top:0;bottom:0;width:min(460px,100%);background:#15110e;color:#f3ece3;font:16px/1.5 Inter,system-ui,sans-serif;border-left:1px solid #d4af37;display:flex;flex-direction:column}'+
'#aem-p h2{margin:0;font:700 24px "Playfair Display",Georgia,serif;color:#d4af37}#aem-p h3{margin:18px 0 6px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#d4af37}'+
'.aem-h{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #2a221d}.aem-b{flex:1;overflow:auto;padding:4px 20px 20px}.aem-f{padding:14px 20px;border-top:1px solid #2a221d;background:#0e0c0b}'+
'.aem-r{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #2a221d}.aem-r span{flex:1;min-width:0}.aem-r small{color:#d4af37;display:block}'+
'.aem-q{display:flex;align-items:center;gap:8px}.aem-q button{width:36px;height:36px;border-radius:50%;border:1px solid #d4af37;background:0;color:#d4af37;font-size:20px;cursor:pointer}'+
'#aem-p input,#aem-p textarea,#aem-p select{width:100%;box-sizing:border-box;margin:4px 0 8px;padding:10px;background:#0e0c0b;color:#f3ece3;border:1px solid #2a221d;border-radius:4px;font:inherit}'+
'#aem-send{width:100%;min-height:52px;background:#d4af37;color:#0e0c0b;font:600 17px Inter,system-ui,sans-serif;border:0;border-radius:4px;cursor:pointer}#aem-send:disabled{opacity:.4;cursor:default}';
function build(){
 var st=document.createElement('style');st.textContent=css;
 var root=document.createElement('div');root.id='aem-root';
 root.innerHTML='<button id="aem-fab" type="button"></button><div id="aem-ov"><div id="aem-p" role="dialog" aria-label="Carrinho"><div class="aem-h"><h2 id="aem-title">Seu pedido</h2><button type="button" data-aem-close style="background:0;border:0;color:#f3ece3;font-size:28px;cursor:pointer" aria-label="Fechar">&times;</button></div><div class="aem-b" id="aem-list"></div><div class="aem-f"><div id="aem-sub" style="font-size:14px;color:#b9afa4;margin-bottom:4px"></div><div style="display:flex;justify-content:space-between;font-size:20px;font-weight:600;margin-bottom:8px"><span>Total</span><span id="aem-tot" style="color:#d4af37"></span></div><button id="aem-send" type="button">Enviar pedido pelo WhatsApp</button><div id="aem-note" style="font-size:13px;color:#b9afa4;margin-top:6px"></div></div></div></div>';
 document.head.appendChild(st);document.body.appendChild(root);
 var f=document.getElementById('aem-fab');f.onclick=open;
 root.addEventListener('click',function(e){var t=e.target;
  if(t.id==='aem-ov'||t.hasAttribute('data-aem-close'))close();
  var s=t.getAttribute&&t.getAttribute('data-step');if(s){var id=t.getAttribute('data-id');q[id]=Math.max(0,(q[id]||0)+(+s));if(id==='desculpa'&&!q[id])PRECOS.forEach(function(x){if(x.id.charAt(0)==='c')q[x.id]=0});save();render()}
  var v=t.getAttribute&&t.getAttribute('data-view');if(v){view=v;render()}});
 document.getElementById('aem-send').onclick=send;
 root.addEventListener('change',function(e){if(e.target.id==='aem-r')render()});render();
}
var view='cart',saved={n:'',e:'',d:'',m:'',r:''};
function fields(){var o={};['n','e','d','m','r'].forEach(function(k){var el=document.getElementById('aem-'+k);o[k]=el?el.value:saved[k]});return o}
function row(x,n){return '<div class="aem-r"><span>'+x.n+'<small>'+brl(x.p)+(n>1?' cada \u00b7 '+brl(n*x.p)+' no total':'')+'</small></span><div class="aem-q"><button type="button" data-step="-1" data-id="'+x.id+'" aria-label="Tirar">&minus;</button><b style="min-width:18px;text-align:center">'+n+'</b><button type="button" data-step="1" data-id="'+x.id+'" aria-label="Adicionar">+</button></div></div>'}
function frete(){var v=(document.getElementById('aem-r')||{}).value||saved.r||'';if(v==='outra')return{n:'outra região',p:0};for(var i=0;i<FRETES.length;i++)if(FRETES[i].id===v)return FRETES[i];return null}
function render(){
 saved=fields();var h='',T=tot(),pick=view==='pick';
 document.getElementById('aem-title').textContent=view==='checkout'?'Finalizar pedido':'Seu pedido';
 if(!T.c){
  h+='<p style="color:#b9afa4;margin:24px 0">Seu carrinho está vazio. Escolha uma cesta no site e toque em "Adicionar ao carrinho".</p><button type="button" data-aem-close style="width:100%;min-height:48px;background:transparent;color:#d4af37;border:1px solid #d4af37;border-radius:4px;font:600 16px Inter,system-ui,sans-serif;cursor:pointer">Ver as cestas</button>';
 }else if(view==='checkout'){
  h+='<button type="button" data-view="cart" style="margin-top:12px;background:0;border:0;color:#d4af37;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;padding:0">&larr; Voltar aos itens</button>';
  h+='<h3>Dados da entrega</h3><select id="aem-r"><option value="">Região da entrega (para o frete)</option>'+FRETES.map(function(z){return '<option value="'+z.id+'">'+z.n+' - frete '+brl(z.p)+'</option>'}).join('')+'<option value="outra">Outra região (frete a combinar)</option></select><input id="aem-n" placeholder="Seu nome" autocomplete="name"><input id="aem-e" placeholder="Endereço e bairro da entrega"><input id="aem-d" placeholder="Data e horário da entrega"><textarea id="aem-m" rows="3" placeholder="Mensagem do cartão (opcional)"></textarea>';
 }else{
  h+='<h3>Itens escolhidos</h3>';
  PRECOS.forEach(function(x){var n=q[x.id]||0;if(n)h+=row(x,n)});
 }
 document.getElementById('aem-list').innerHTML=h;
 ['n','e','d','m','r'].forEach(function(k){var el=document.getElementById('aem-'+k);if(el)el.value=saved[k]});
 var co=view==='checkout'&&T.c,F=co?frete():null;
 document.getElementById('aem-tot').textContent=brl(T.t+(F?F.p:0));
 document.getElementById('aem-sub').textContent=co?('Itens '+brl(T.t)+' · Frete: '+(F?(F.p?brl(F.p)+' ('+F.n+')':'a combinar no WhatsApp'):'escolha a região da entrega')):'';
 var sb=document.getElementById('aem-send');sb.textContent=co?'Enviar pedido pelo WhatsApp':'Finalizar pedido';sb.disabled=co?!F:!T.c;
 document.getElementById('aem-note').textContent=co?'Frete por região; outras regiões são combinadas no WhatsApp. Bebida alcoólica só para maiores de 18 anos.':'O frete é calculado ao finalizar o pedido. Bebida alcoólica só para maiores de 18 anos.';
 document.getElementById('aem-fab').textContent=T.c?'Carrinho ('+T.c+') - '+brl(T.t):'Carrinho';
}
function send(){
 if(view!=='checkout'){if(tot().c){view='checkout';render()}return}
 var T=tot(),F=frete();if(!T.c||!F)return;var f=fields(),L=['Olá! Quero fazer um pedido na Amor em Movimento.','','Pedido:'];
 PRECOS.forEach(function(x){var n=q[x.id]||0;if(n)L.push('- '+n+'x '+x.n+' ('+brl(n*x.p)+')')});
 L.push('','Itens: '+brl(T.t),'Frete ('+F.n+'): '+(F.p?brl(F.p):'a combinar'),'Total: '+brl(T.t+F.p)+(F.p?'':' (mais o frete a combinar)'),'','Nome: '+(f.n||'a informar'),'Endereço: '+(f.e||'a informar'),'Data e horário: '+(f.d||'a combinar'));
 if(f.m)L.push('Mensagem do cartão: '+f.m);
 L.push('','Pagamento: Pix ou dinheiro.');
 window.open('https://wa.me/'+WHATS+'?text='+encodeURIComponent(L.join('\n')),'_blank');
}
function open(){document.getElementById('aem-ov').classList.add('on')}
function close(){document.getElementById('aem-ov').classList.remove('on')}
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('[data-add],[data-open]');if(!t)return;
 var a=t.getAttribute('data-add');if(a&&find(a)){q[a]=(q[a]||0)+1;save()}
 view='cart';render();open();
});
function sync(){
 var fl=document.querySelectorAll('[data-frete-lista]'),k,tx=FRETES.map(function(z){return z.n+' R$ '+z.p}).join(' · ');
 for(k=0;k<fl.length;k++)fl[k].textContent=tx;
 var a=document.querySelectorAll('[data-price]'),i,x;
 for(i=0;i<a.length;i++){x=find(a[i].getAttribute('data-price'));if(x)a[i].textContent=(x.p%1?brl(x.p):'R$ '+x.p)}
 a=document.querySelectorAll('[data-pedir]');
 for(i=0;i<a.length;i++){x=find(a[i].getAttribute('data-pedir'));if(x)a[i].href='https://wa.me/'+WHATS+'?text='+encodeURIComponent('Olá! Quero pedir a '+(x.s||x.n)+' ('+brl(x.p)+').')}
}
function init(){if(!document.getElementById('aem-root'))build();sync()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('load',function(){setTimeout(init,300)});
})();
