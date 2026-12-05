/* Sublimission - script comum das páginas */
var WHATSAPP = (window.SM && SM.whatsapp) || "5521995851494";
var SHEET_URL = (window.SM && SM.sheetUrl) || "";
var IG_USER = "sublimission_";
(function(){
  var $ = function(id){return document.getElementById(id)};
  function logOrder(d){
    if(!SHEET_URL) return;
    try{ d.id="P"+Date.now().toString(36).toUpperCase(); d.pagina=location.href.split("#")[0];
      fetch(SHEET_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(d)}).catch(function(){}); }catch(_){}
  }
  // vídeo do topo
  var v=$("reel"), pb=$("pauseBtn");
  if(v&&pb){
    pb.addEventListener("click",function(){ if(v.paused){ v.play(); pb.textContent="❚❚"; pb.setAttribute("aria-label","Pausar vídeo"); } else { v.pause(); pb.textContent="▶"; pb.setAttribute("aria-label","Reproduzir vídeo"); } });
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){ v.removeAttribute("autoplay"); v.pause(); pb.textContent="▶"; }
  }
  // links diretos para o WhatsApp
  document.querySelectorAll("[data-contact]").forEach(function(a){
    var p=a.getAttribute("data-produto"), m="Olá, Sublimission! Quero fazer um orçamento"+(p?" de: "+p:"")+".";
    a.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m); a.target="_blank"; a.rel="noopener";
  });
  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(a.getAttribute("data-wa")); a.target="_blank"; a.rel="noopener";
  });
  // contador do carrinho (carrinho único, da loja)
  function cartCount(){ try{ var s=JSON.parse(localStorage.getItem("sm-loja-cart")||"[]"); return Array.isArray(s)?s.reduce(function(n,l){return n+(l.qty|0);},0):0; }catch(_){ return 0; } }
  function badge(){ var n=cartCount(); document.querySelectorAll(".cartlink .cnt").forEach(function(c){ c.hidden=!n; c.textContent=n; });
    var f=$("fab"); if(f) f.classList.toggle("show", n>0); }
  badge(); window.addEventListener("storage",badge); window.addEventListener("pageshow",badge); window.smBadge=badge;
  // menu
  var burger=$("burger"), menu=$("menu");
  if(burger&&menu){
    function setMenu(o){ menu.hidden=!o; burger.setAttribute("aria-expanded",o?"true":"false"); burger.setAttribute("aria-label",o?"Fechar menu":"Abrir menu"); }
    burger.addEventListener("click",function(){ setMenu(menu.hidden); });
    menu.addEventListener("click",function(e){ if(e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") setMenu(false); });
  }
  // galeria Uchiha
  document.querySelectorAll(".th").forEach(function(b){ b.addEventListener("click",function(){
    var m=$("uMain"); if(!m) return; m.src=b.getAttribute("data-src"); m.alt=b.getAttribute("data-alt");
    document.querySelectorAll(".th").forEach(function(o){ o.classList.toggle("on",o===b); }); }); });
  // tabela de medidas
  var modal=$("modal");
  if(modal&&$("sizeBtn")){
    $("sizeBtn").addEventListener("click",function(){ modal.hidden=false; $("mclose").focus(); });
    function closeM(){ modal.hidden=true; }
    $("mclose").addEventListener("click",closeM);
    modal.addEventListener("click",function(e){ if(e.target===modal) closeM(); });
    document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeM(); });
  }
  // prévia do nome no kimono
  (function(){
    var st=$("pvStage"); if(!st) return;
    var N=$("pvN"),A=$("pvA"),At=$("pvAt"),Ai=$("pvAi"),I=$("pvI"),L=$("pvL"),M=$("pvM"),cor="#0b0b0b",corNome="Preto",fonte="Esportiva",estilo="Sólido",sty="solid",kim="Branco";
    function fit(el,mw,mh,base){ var w=st.clientWidth; if(!w) return; var f=w*base/100; el.style.fontSize=f+"px";
      var n=0; while(n++<40 && f>6 && (el.scrollWidth>w*mw/100+1 || (mh && el.scrollHeight>w*mh/100*1.19+1))){ f*=.94; el.style.fontSize=f+"px"; } }
    function up(){
      N.textContent=($("pvNome").value.trim()||"NOME").toUpperCase();
      At.textContent=($("pvArte").value.trim()||"SUA ARTE AQUI").toUpperCase();
      var ig=$("pvIg").value.trim()||"@seuinstagram"; if(ig.charAt(0)!=="@") ig="@"+ig; I.textContent=ig.toUpperCase();
      st.style.setProperty("--pc",cor);
      N.className="pv-t pv-n"+(sty==="solid"?"":" s-"+sty);
      L.hidden=!$("pvLine").checked; M.hidden=!$("pvMark").checked;
      N.style.fontSize=""; I.style.fontSize=""; A.style.fontSize="";
      var w=st.clientWidth; if(!w) return;
      N.style.fontSize=(w*.11)+"px"; I.style.fontSize=(w*.062)+"px";
      fit(N,52,0,11); fit(I,62,0,6.2);
      if(Ai.hidden){ A.style.fontSize=(w*.15)+"px"; var f=w*.15,n=0; while(n++<40&&f>6&&(At.scrollWidth>w*.66+1||At.offsetHeight>w*.27*1.19)){ f*=.94; A.style.fontSize=f+"px"; } }
    }
    ["pvNome","pvArte","pvIg"].forEach(function(id){ $(id).addEventListener("input",up); });
    ["pvLine","pvMark"].forEach(function(id){ $(id).addEventListener("change",up); });
    function radios(sel,fn){ document.querySelectorAll(sel).forEach(function(b){ b.addEventListener("click",function(){
      document.querySelectorAll(sel).forEach(function(o){ o.setAttribute("aria-checked", String(o===b)); }); fn(b); up(); }); }); }
    radios(".kc2",function(b){ kim=b.getAttribute("data-n"); var k=b.getAttribute("data-k");
      $("pvK").src=k==="branco"?"img/kimono-limpo.jpg":"img/kimono-"+k+".jpg"; st.setAttribute("data-k",k);
      var dark=k!=="branco", sw=document.querySelectorAll(".sw");
      if(dark&&cor==="#0b0b0b"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Branco") o.click(); }); }
      if(!dark&&cor==="#f4f4f4"){ sw.forEach(function(o){ if(o.getAttribute("data-n")==="Preto") o.click(); }); } });
    radios(".sw",function(b){ cor=b.getAttribute("data-c"); corNome=b.getAttribute("data-n"); });
    radios(".stl",function(b){ sty=b.getAttribute("data-s"); estilo=b.textContent; });
    radios(".fo",function(b){ fonte=b.textContent; st.style.setProperty("--pf",b.getAttribute("data-ff")); st.style.setProperty("--pi",b.getAttribute("data-fs")); st.style.setProperty("--pw",b.getAttribute("data-fw"));
      if(document.fonts&&document.fonts.load){ document.fonts.load(b.getAttribute("data-fw")+" 40px "+b.getAttribute("data-ff").split(",")[0]).then(up); } });
    $("pvFile").addEventListener("change",function(){ var f=this.files&&this.files[0]; if(!f||!/^image\//.test(f.type)) return;
      var r=new FileReader(); r.onload=function(){ Ai.src=r.result; Ai.hidden=false; At.hidden=true; $("pvRm").hidden=false; up(); }; r.readAsDataURL(f); });
    $("pvRm").addEventListener("click",function(){ Ai.hidden=true; Ai.removeAttribute("src"); At.hidden=false; $("pvRm").hidden=true; $("pvFile").value=""; up(); });
    $("pvAdd").addEventListener("click",function(){
      var n=$("pvNome").value.trim(), a=$("pvArte").value.trim(), g=$("pvIg").value.trim();
      try{ localStorage.setItem("sm-previa",JSON.stringify({nome:n,arte:Ai.hidden?a:"",ig:g,cor:corNome,kimono:kim,fonte:fonte,estilo:estilo})); }catch(_){}
    });
    window.addEventListener("resize",up);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(up);
    up();
  })();
  // pedido para equipes
  (function(){
    var f=$("ef"); if(!f) return;
    function money2(n){ return "R$ "+n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}); }
    function needCor(){ return ["evento","camisa"].indexOf($("eProd").value)<0; }
    function q(){ var v=parseInt($("eQtd").value,10); return isNaN(v)||v<1?1:Math.min(999,v); }
    function msg(){
      var o=$("eProd").options[$("eProd").selectedIndex], p=parseFloat(o.getAttribute("data-p")), arte=f.querySelector('input[name="eArte"]:checked'), x=+(arte.getAttribute("data-x")||0);
      var tot=isNaN(p)?null:p*q()+x;
      var l=["Olá, Sublimission! Quero um orçamento para equipe/academia:","","Equipe: "+$("eEq").value.trim(),"Responsável: "+$("eRe").value.trim(),"Produto: "+o.textContent.replace(/ \(.*\)$/,""),"Quantidade: "+q()];
      if(needCor()) l.push("Cor do kimono: "+$("eCor").value);
      l.push("Arte: "+arte.value);
      if($("eData").value){ var d=$("eData").value.split("-"); l.push("Data desejada: "+d[2]+"/"+d[1]+"/"+d[0]); }
      if(tot!==null) l.push("Estimativa: "+money2(tot)+" + frete");
      if($("eLista").value.trim()) l.push("","Nomes e tamanhos:",$("eLista").value.trim());
      if($("eObs").value.trim()) l.push("","Observações: "+$("eObs").value.trim());
      return {t:l.join("\n"),tot:tot,opt:o,x:x};
    }
    function r(){
      var m=msg(); $("eQtd").value=q();
      $("eSProd").textContent=m.opt.textContent.replace(/ \(.*\)$/,""); $("eSQtd").textContent=q(); $("eSVet").hidden=!m.x;
      $("eTot").textContent=m.tot===null?"Sob consulta":money2(m.tot);
      $("eNote").textContent=m.tot===null?"Valor combinado no WhatsApp.":"+ frete. Valor final para equipes combinado no WhatsApp.";
      $("eCorW").hidden=!needCor();
      var ok=$("eEq").value.trim()&&$("eRe").value.trim()&&(!needCor()||$("eCor").value), s=$("eSend");
      $("eHint").hidden=!!ok;
      if(ok){ s.removeAttribute("aria-disabled"); s.href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m.t); } else { s.setAttribute("aria-disabled","true"); s.href="#equipes"; }
    }
    f.addEventListener("input",r); f.addEventListener("change",r);
    $("eMenos").addEventListener("click",function(){ $("eQtd").value=Math.max(1,q()-1); r(); });
    $("eMais").addEventListener("click",function(){ $("eQtd").value=Math.min(999,q()+1); r(); });
    $("eSend").addEventListener("click",function(e){ if(this.getAttribute("aria-disabled")==="true"){ e.preventDefault(); return; }
      var m=msg(), arte=f.querySelector('input[name="eArte"]:checked');
      logOrder({tipo:"Equipe",itens:m.opt.textContent+" x"+q(),total:m.tot===null?"":m.tot,aConsultar:m.tot===null?"sim":"não",cor:needCor()?$("eCor").value:"",tamanho:"",arte:arte.value,nome:$("eRe").value.trim(),equipe:$("eEq").value.trim(),obs:($("eData").value?"Data desejada: "+$("eData").value+". ":"")+($("eLista").value.trim()?"Lista: "+$("eLista").value.trim()+". ":"")+$("eObs").value.trim(),mensagem:m.t});
    });
    f.addEventListener("submit",function(e){ e.preventDefault(); });
    r();
  })();
  // revelar ao rolar
  (function(){
    var sel=".sec-head,.pv-stage,.eqf,.eqs,.prod,.combo,.svc>a,.step,.inf,.diff,.gal>figure,.qa,.care,.fgrid>div";
    var els=[].slice.call(document.querySelectorAll(sel));
    if(!("IntersectionObserver" in window) || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }); },{threshold:.08});
    els.forEach(function(el){ el.classList.add("rvl"); io.observe(el); });
    setTimeout(function(){ els.forEach(function(el){ el.classList.add("in"); }); },6000);
  })();

})();

(function(){var lb=document.getElementById("lb");if(!lb)return;var im=lb.querySelector("img");
document.addEventListener("click",function(e){var b=e.target.closest(".pbtn");if(b){im.src=b.getAttribute("data-full");lb.hidden=false;return;}
if(e.target.closest(".lbx")||e.target===lb)lb.hidden=true;});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true;});})();
