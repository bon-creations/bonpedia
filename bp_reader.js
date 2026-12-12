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
function toolbar(){if(document.getElementById("bp-reader-tools")||page()==="bp_shelf.html"||page()==="patrol.html")return;var box=document.createElement("div");box.id="bp-reader-tools";box.style.cssText="position:fixed;right:10px;bottom:max(12px,env(safe-area-inset-bottom));z-index:99990;display:flex;gap:7px;align-items:center;padding:8px;background:#fff8eaf2;border:2px solid #55602A;border-radius:14px;box-shadow:0 3px 12px #0002;font:14px/1.3 system-ui,sans-serif";var fav=document.createElement("button");fav.id="bp-reader-fav";fav.type="button";fav.style.cssText="border:1px solid #55602A;border-radius:20px;padding:8px 11px;background:#fff;color:#2e241c;font:inherit";fav.addEventListener("click",toggle);var shelf=link("bp_shelf.html","📚 しおり帳");shelf.style.cssText="color:#2F5238;font-weight:bold;text-decoration:none;padding:7px 8px";box.appendChild(fav);box.appendChild(shelf);document.body.appendChild(box);paintButton()}
function renderList(host,items,empty){host.textContent="";if(!items.length){var p=document.createElement("p");p.className="status";p.textContent=empty;host.appendChild(p);return}items.forEach(function(x){var row=document.createElement("div");row.className="shelf-row";var a=link(x.url,x.title||x.url);var small=document.createElement("small");small.textContent=x.time?new Date(x.time).toLocaleString("ja-JP"):"";var del=document.createElement("button");del.type="button";del.textContent="×";del.setAttribute("aria-label",(x.title||x.url)+"を削除");del.addEventListener("click",function(){var key=host.id==="bp-favs"?F:R;write(key,read(key).filter(function(y){return y.url!==x.url}));renderShelf()});row.appendChild(a);row.appendChild(small);row.appendChild(del);host.appendChild(row)})}
function renderShelf(){var f=document.getElementById("bp-favs"),r=document.getElementById("bp-recents");if(!f||!r)return;renderList(f,read(F),"お気に入りの記事はまだないぞ。記事の「お気に入りに追加」を押すのだ。");renderList(r,read(R),"まだ読んだ記事はないぞ。記事を開くとここに記録されるのだ。")}
function init(){if(page()==="bp_shelf.html"){renderShelf();return}if(/^bp_.*\.html$/.test(page())||page()==="bonpedia.html"){remember();toolbar()}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
window.addEventListener("storage",function(e){if(e.key===F||e.key===R)renderShelf()});
})();