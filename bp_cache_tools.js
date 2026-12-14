(function(){
"use strict";
var button=document.getElementById("bp-clear-cache");
if(!button)return;
button.addEventListener("click",function(){
 if(!navigator.onLine){window.alert("キャッシュ削除後に最新データを取得するため、インターネット接続が必要です。接続してからお試しください。");return}
 if(!window.confirm("Bonpediaの古いキャッシュとService Workerを削除して、最新のページを読み込みます。推しボンや保存データは削除しません。よろしいですか？"))return;
 button.disabled=true;button.setAttribute("aria-busy","true");button.title="キャッシュを整理しています";
 var base=new URL("./",location.href).href;
 var clearCaches=window.caches&&caches.keys?caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(key){return key.indexOf("bonpedia-pwa-")===0||key.indexOf("bonpedia-shell-")===0}).map(function(key){return caches.delete(key)}));
 }):Promise.resolve([]);
 var removeWorkers=navigator.serviceWorker&&navigator.serviceWorker.getRegistrations?navigator.serviceWorker.getRegistrations().then(function(list){
  return Promise.all(list.filter(function(reg){return reg.scope.indexOf(base)===0}).map(function(reg){return reg.unregister()}));
 }):Promise.resolve([]);
 Promise.all([clearCaches,removeWorkers]).then(function(){
  var url=new URL(location.href);
  url.searchParams.set("__bonpedia_cache_clear","1505");
  url.searchParams.set("__bonpedia_cache_time",String(Date.now()));
  location.replace(url.toString());
 }).catch(function(){
  button.disabled=false;button.removeAttribute("aria-busy");button.title="キャッシュ削除＆更新";
  window.alert("キャッシュの整理を完了できませんでした。通常の更新をお試しください。");
 });
});
})();