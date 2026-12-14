(function(){
"use strict";
if(window.BM_AU||window.BM_NO_AUTOUPDATE||!window.fetch||location.protocol==="file:")return;
window.BM_AU=1;
var RK="bm-auto-reload-version",TK="bm-auto-reload-time";
var busy=false,last=0,pending=0,INTERVAL=300000,MIN_CHECK_GAP=30000;
function number(v){var a=String(v||"").trim().split("-");return Number(a[a.length-1])||0}
function pageVersion(doc){var m=doc.querySelector('meta[name="bp-version"]');return number(m&&m.content)}
function getPublishedVersion(now){
 var u=new URL(location.href);u.searchParams.set("__bp_probe",String(now));
 return fetch(u.href,{cache:"no-store",credentials:"same-origin"}).then(function(r){
  if(!r.ok)throw Error("page probe failed");
  return r.text();
 }).then(function(html){
  var doc=new DOMParser().parseFromString(html,"text/html");
  return pageVersion(doc);
 });
}
function clearBonpediaCaches(){
 if(!window.caches||!caches.keys)return Promise.resolve();
 return caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(k){return k.indexOf("bonpedia-pwa-")===0||k.indexOf("bonpedia-shell-")===0;}).map(function(k){return caches.delete(k)}));
 }).catch(function(){});
}
function updateWorkers(){
 if(!navigator.serviceWorker||!navigator.serviceWorker.getRegistrations)return Promise.resolve();
 var base=new URL("./",location.href).href;
 return navigator.serviceWorker.getRegistrations().then(function(list){
  return Promise.all(list.filter(function(r){return r.scope.indexOf(base)===0;}).map(function(r){
   return r.update().then(function(){
    var w=r.installing||r.waiting;
    if(!w||w.state==="activated")return;
    return new Promise(function(resolve){var timer=setTimeout(resolve,5000);function done(){if(w.state==="activated"||w.state==="redundant"){clearTimeout(timer);w.removeEventListener("statechange",done);resolve()}}w.addEventListener("statechange",done);done()});
   }).catch(function(){});
  }));
 }).catch(function(){});
}
function active(){
 var e=document.activeElement;
 return !!(e&&(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)||e.isContentEditable))||window.BM_GAME_ACTIVE===true;
}
function showUpdating(){
 var old=document.getElementById("bm-auto-update");if(old)return Promise.resolve();
 var o=document.createElement("div");o.id="bm-auto-update";o.setAttribute("role","status");o.setAttribute("aria-live","polite");
 o.style.cssText="position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:24px;background:#F1E4CC;color:#2E241C;font:700 17px/1.7 sans-serif;text-align:center";
 var im=document.createElement("img");im.alt="にじの更新中";im.decoding="async";im.loading="eager";im.fetchPriority="high";
 im.style.cssText="display:block;width:min(360px,82vw);max-height:58vh;object-fit:contain;border-radius:12px";
 var msg=document.createElement("p");msg.textContent="新しい版が届いたぞ。ボンたちが資料を整えておる。少し待つのだ。";
 msg.style.cssText="max-width:32em;margin:0;padding:0;font:700 16px/1.8 sans-serif;color:#2E241C";
 o.appendChild(im);o.appendChild(msg);document.body.appendChild(o);
 return new Promise(function(resolve){var done=false,timer=setTimeout(finish,4500);function finish(){if(done)return;done=true;clearTimeout(timer);resolve()}im.onload=finish;im.onerror=finish;var u=new URL("./bp_updating.webp",location.href);u.searchParams.set("v",String(Date.now()));im.src=u.href;}).then(function(){return new Promise(function(resolve){setTimeout(resolve,500)})});
}
function reload(latest){
 if(busy||active()){pending=latest;return}
 busy=true;
 var now=Date.now();
 Promise.all([getPublishedVersion(now),updateWorkers()]).then(function(results){
  var published=results[0];
  if(!published||published<latest){
   busy=false;
   try{sessionStorage.removeItem(RK);sessionStorage.removeItem(TK)}catch(e){}
   return;
  }
  try{sessionStorage.setItem(RK,String(latest));sessionStorage.setItem(TK,String(now))}catch(e){}
  return Promise.all([clearBonpediaCaches(),showUpdating()]).then(function(){
   var u=new URL(location.href);u.searchParams.set("__bon_update",String(latest));u.searchParams.set("__bon_time",String(Date.now()));
   setTimeout(function(){location.replace(u.href)},350);
  });
 }).catch(function(){busy=false;});
}
function check(force){
 if(busy||document.hidden)return;
 var now=Date.now();if(!force&&now-last<MIN_CHECK_GAP)return;last=now;
 fetch("./version.txt?auto_update="+now,{cache:"no-store",credentials:"same-origin"}).then(function(r){if(!r.ok)throw Error("version check failed");return r.text()}).then(function(t){
  var latest=number(t),current=pageVersion(document);if(!latest)return;
  if(current>=latest){try{sessionStorage.removeItem(RK);sessionStorage.removeItem(TK)}catch(e){}if(pending&&!active()){var p=pending;pending=0;reload(p)}return}
  if(active()){pending=latest;return}
  var attempted="",attemptTime=0;try{attempted=sessionStorage.getItem(RK)||"";attemptTime=Number(sessionStorage.getItem(TK))||0}catch(e){}
  if(attempted===String(latest)&&now-attemptTime<10000)return;
  reload(latest);
 }).catch(function(){});
}
window.BM_CHECK_UPDATE=function(){check(true)};
window.addEventListener("load",function(){check(false)});
window.addEventListener("pageshow",function(){check(false)});
window.addEventListener("focus",function(){check(false)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)check(false)});
document.addEventListener("focusout",function(){if(pending)setTimeout(function(){check(true)},1200)});
setInterval(function(){check(false)},INTERVAL);
})();