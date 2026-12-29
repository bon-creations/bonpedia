/* Bonpedia しおり・閲覧履歴 */
(function(){
"use strict";
var F="bp-reader-favorites",R="bp-reader-recent",MAX=40;
function read(k){try{var v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function page(){return location.pathname.split("/").pop()||"bonpedia.html"}
function title(){var h=document.querySelector("main h1,main h2,.wp-title,h1");return (h&&h.textContent.trim())||document.title.replace(/｜.*$/,"").replace(/\s*\|.*$/,"")}
function entry(){return {url:page(),title:title(),time:Date.now()}}
function remember(){var e=entry(),a=read(R).filter(function(x){return x.url!==e.url});a.unshift(e);write(R,a.slice(0,MAX))}
function favorite(){return read(F).some(function(x){return x.url===page()})}
function toggle(){var e=entry(),a=read(F).filter(function(x){return x.url!==e.url});if(!favorite())a.unshift(e);write(F,a.slice(0,100));paintButton()}
function link(url,text){var a=document.createElement("a");a.href=url;a.textContent=text;return a}
function paintButton(){var b=document.getElementById("bp-reader-fav");if(!b)return;b.textContent=favorite()?"★ お気に入り済み":"☆ お気に入りに追加";b.setAttribute("aria-pressed",favorite()?"true":"false")}
function toolbar(){if(document.getElementById("bp-reader-tools")||page()==="bonpedia.html"||page()==="patrol.html")return;var box=document.createElement("div");box.id="bp-reader-tools";box.style.cssText="position:fixed;right:10px;bottom:max(12px,env(safe-area-inset-bottom));z-index:99990;display:flex;gap:7px;align-items:center;padding:8px;background:#fff8eaf2;border:2px solid #55602A;border-radius:14px;box-shadow:0 3px 12px #0002;font:14px/1.3 system-ui,sans-serif";var fav=document.createElement("button");fav.id="bp-reader-fav";fav.type="button";fav.style.cssText="border:1px solid #55602A;border-radius:20px;padding:8px 11px;background:#fff;color:#2e241c;font:inherit";fav.addEventListener("click",toggle);var shelf=link("bonpedia.html","📚 しおり帳");shelf.style.cssText="color:#2F5238;font-weight:bold;text-decoration:none;padding:7px 8px";box.appendChild(fav);box.appendChild(shelf);document.body.appendChild(box);paintButton()}
function renderList(host,items,empty){host.textContent="";if(!items.length){var p=document.createElement("p");p.className="status";p.textContent=empty;host.appendChild(p);return}items.forEach(function(x){var row=document.createElement("div");row.className="shelf-row";var a=link(x.url,x.title||x.url);var small=document.createElement("small");small.textContent=x.time?new Date(x.time).toLocaleString("ja-JP"):"";var del=document.createElement("button");del.type="button";del.textContent="×";del.setAttribute("aria-label",(x.title||x.url)+"を削除");del.addEventListener("click",function(){var key=host.id==="bp-favs"?F:R;write(key,read(key).filter(function(y){return y.url!==x.url}));renderShelf()});row.appendChild(a);row.appendChild(small);row.appendChild(del);host.appendChild(row)})}
function renderShelf(){var f=document.getElementById("bp-favs"),r=document.getElementById("bp-recents");if(!f||!r)return;renderList(f,read(F),"お気に入りの記事はまだないぞ。記事の「お気に入りに追加」を押すのだ。");renderList(r,read(R),"まだ読んだ記事はないぞ。記事を開くとここに記録されるのだ。")}
function init(){if(page()==="bonpedia.html"){renderShelf();return}if(/^bp_.*\.html$/.test(page())||page()==="bonpedia.html"){remember();toolbar()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.addEventListener("storage",function(e){if(e.key===F||e.key===R)renderShelf()});
})();
/* 読みかけの 記事は、つづきから 読めるように する(この端末だけに 保存) */
(function(){try{
var file=location.pathname.split("/").pop()||"";
if(!/^bp_.*\.html$/.test(file)||file==="bp_koushin.html")return;
var K="bp-reader-pos",all={};try{all=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
var saved=all[file],timer=0,moved=false;
function max(){return document.documentElement.scrollHeight-innerHeight}
function save(){try{var m=max(),r=m>0?scrollY/m:0;try{all=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
if(r>0.12&&r<0.92)all[file]={r:r,t:Date.now()};else delete all[file];
var ks=Object.keys(all).sort(function(a,b){return all[b].t-all[a].t});ks.slice(60).forEach(function(k){delete all[k]});
localStorage.setItem(K,JSON.stringify(all))}catch(e){}}
function start(){
 addEventListener("scroll",function(){moved=true;clearTimeout(timer);timer=setTimeout(save,400)},{passive:true});
 addEventListener("pagehide",function(){if(moved)save()});
 if(!saved||location.hash||scrollY>100||document.getElementById("bmNotice"))return;
 var b=document.createElement("button");b.type="button";b.id="bp-resume";b.textContent="📖 前に読んだところから読む";
 b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:99991;white-space:nowrap;padding:11px 18px;border:2px solid #7A2434;border-radius:24px;background:#FFF8EA;color:#7A2434;font:bold 14px/1.3 system-ui,sans-serif;box-shadow:0 3px 12px #0003";
 b.addEventListener("click",function(){
  [].forEach.call(document.querySelectorAll(".wp-article details"),function(d){d.open=true});
  scrollTo(0,max()*saved.r);b.remove()});
 document.body.appendChild(b);
 setTimeout(function(){b.remove()},12000);
}
var go=function(){setTimeout(start,700)};if(document.readyState==="complete")go();else addEventListener("load",go);
}catch(e){}})();
