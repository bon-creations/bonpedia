/* bp_pin.js — Bonpediaを ホームに おく ボタン(ブラウザ: ついか / アプリの中: ブラウザで ひらく あんない) */
(function(){try{
var inApp=window.__BPAPP||/[?&]app=1(?:&|$)/.test(location.search)||matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
var URLH="https://bon-creations.github.io/bonpedia/bonpedia.html?pin=1",dp=null;
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
var box=document.createElement("div");box.id="bpPinBox";
box.innerHTML='<button type="button" id="bpPin">📱 Bonpediaを ホームに おく</button><div id="bpPinSel" hidden><p id="bpPinMsg"></p><p id="bpPinAct"></p></div>';
var st=document.createElement("style");st.textContent="#bpPinBox{margin:18px auto 96px;text-align:center;max-width:460px;padding:0 10px}#bpPin{padding:10px 16px;min-height:44px;border-radius:999px;border:2px solid #55602A;background:#FFFBF0;color:#3b4219;font:700 14px sans-serif}#bpPinSel{margin-top:8px;padding:10px;border-radius:12px;background:#FFFBF0;border:1px solid #cfd3a8;color:#3b4219;font:13px/1.6 sans-serif}#bpPinSel p{margin:4px 0}#bpPinAct button{padding:8px 14px;min-height:44px;border-radius:999px;border:2px solid #55602A;background:#fff;color:#3b4219;font:700 13px sans-serif}@media print{#bpPinBox{display:none}}";
document.head.appendChild(st);
var msg=box.querySelector("#bpPinMsg"),act=box.querySelector("#bpPinAct"),sel=box.querySelector("#bpPinSel");
addEventListener("beforeinstallprompt",function(e){e.preventDefault();dp=e});
function show(){
 if(inApp){msg.textContent="アプリの 中からは ついか できないんだ。Safariか Chromeで この URLを ひらいてね。";
  act.innerHTML='<button type="button" id="bpCopy">URLを コピー</button>';
  act.firstChild.onclick=function(){var b=this;function done(ok){if(window.bpCopyFlash)window.bpCopyFlash(b,ok);msg.textContent=ok?"ブラウザに はって ひらいてね。":URLH}
   function old(){var t=document.createElement("textarea");t.value=URLH;t.setAttribute("readonly","");t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}t.remove();done(ok)}
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(URLH).then(function(){done(true)},old);else old()};
 }else if(dp){msg.textContent="ボタンを おすと、ホームに ついかの かくにんが でるよ。";
  act.innerHTML='<button type="button" id="bpGo">ホームに ついか</button>';
  act.firstChild.onclick=function(){dp.prompt();dp=null;sel.hidden=true};
 }else{msg.textContent=ios?"画面の「共有」ボタン → 「ホーム画面に追加」を おしてね。":"ブラウザの メニュー(︙) → 「ホーム画面に追加」(または「アプリをインストール」)を おしてね。";act.textContent=""}
}
box.querySelector("#bpPin").onclick=function(){if(sel.hidden){show();sel.hidden=false}else sel.hidden=true};
function put(){(document.querySelector("footer")||document.body).parentNode===document.body&&document.querySelector("footer")?document.body.insertBefore(box,document.querySelector("footer")):document.body.appendChild(box);
 if(!inApp&&/[?&]pin=1/.test(location.search)){box.querySelector("#bpPin").click();setTimeout(function(){box.scrollIntoView({block:"center"})},600)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",put);else put();
}catch(e){}})();
