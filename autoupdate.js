/* Bonpedia app auto-update. Check on launch, resume, focus and periodically. */
(function(){
if(window.BM_AU||window.BM_NO_AUTOUPDATE||!window.fetch||location.protocol==="file:")return;window.BM_AU=1;
var busy=false, lastReloadKey="bp-reload-version", lastCheck=0, interval=3*60*1000;
function appVersion(){var m=document.querySelector('meta[name="bp-version"]');return m?Number(m.content)||0:0}
function keys(){return window.caches&&caches.keys?caches.keys():Promise.resolve([])}
function clearBonpediaCaches(){return keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("bonpedia-pwa-")===0||k.indexOf("bonpedia-shell-")===0}).map(function(k){return caches.delete(k)}))}).catch(function(){})}
function bustAssets(n){
 var nodes=document.querySelectorAll('script[src],link[rel="stylesheet"][href],img[src],source[src]');
 for(var i=0;i<nodes.length;i++){
  var el=nodes[i],attr=el.tagName==="LINK"?"href":"src",raw=el.getAttribute(attr);if(!raw)continue;
  try{var u=new URL(raw,location.href);if(u.origin!==location.origin)continue;u.searchParams.set("bpv",String(n));el.setAttribute(attr,u.pathname+u.search+u.hash)}catch(e){}
 }
}
function show(){
 var o=document.createElement("div");o.id="bp-update-screen";o.setAttribute("role","status");o.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:24px;background:#FFFBF0;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var p=document.createElement("p");p.textContent="Bonpediaを 最新の状態に 整えておるぞ。少し待つのだ。";o.appendChild(p);document.body.appendChild(o);return o;
}
function reloadFresh(n,manual){if(busy)return;busy=true;var overlay=show();
 Promise.resolve().then(clearBonpediaCaches).then(function(){
  if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration)return navigator.serviceWorker.getRegistration("./").then(function(reg){return reg?reg.update().catch(function(){}):null});
 }).then(function(){bustAssets(n||Date.now());
  var u=new URL(location.href);u.searchParams.set("__bpv",String(n||Date.now()));if(manual)u.searchParams.set("__bpreload",String(Date.now()));
  try{sessionStorage.setItem(lastReloadKey,String(n||"manual"))}catch(e){}
  setTimeout(function(){location.replace(u.href)},450);
 }).catch(function(){overlay.textContent="通信が不安定なようだ。画面を下へ引いて、もう一度更新してくれ。";busy=false;});
}
function check(force){if(busy||document.hidden)return;var now=Date.now();if(!force&&now-lastCheck<15000)return;lastCheck=now;
 fetch("./version.txt?check="+now,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("version unavailable");return r.text()}).then(function(t){var n=Number(String(t).trim());if(!n)return;var current=appVersion();var stored=0;try{stored=Number(localStorage.getItem("bp-app-version"))||0}catch(e){}
  if(force){reloadFresh(n,true);return;}
  if(n>current||n>stored){var done="";try{done=sessionStorage.getItem(lastReloadKey)||""}catch(e){}if(done!==String(n)){reloadFresh(n,false);return;}}
  try{localStorage.setItem("bp-app-version",String(Math.max(n,current)))}catch(e){}
 }).catch(function(){});
}
window.BP_FORCE_UPDATE=function(){check(true)};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#bp-refresh-page");if(!b)return;e.preventDefault();check(true)},true);
window.addEventListener("load",function(){check(false)});
window.addEventListener("pageshow",function(){check(false)});
window.addEventListener("focus",function(){check(false)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(true)});
setInterval(function(){check(false)},interval);
})();
