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
function copyText(){var source=document.querySelector(".wp-article")||document.querySelector("main")||document.body;var clone=source.cloneNode(true);[].forEach.call(clone.querySelectorAll("nav,aside,footer,button,script,style,.wp-related,.bp-pn,.bp-uti,#bp-reader-tools,#bp-resume"),function(n){n.remove()});var value=(clone.innerText||clone.textContent||"").replace(/\n{3,}/g,"\n\n").trim();if(!value)return Promise.reject(new Error("コピーする文章がありません"));if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(value);return new Promise(function(resolve,reject){var area=document.createElement("textarea");area.value=value;area.setAttribute("readonly","");area.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(area);area.select();try{var ok=document.execCommand("copy");area.remove();ok?resolve():reject(new Error("コピーできませんでした"))}catch(e){area.remove();reject(e)}})}
function toolbar(){if(document.getElementById("bp-reader-tools")||page()==="patrol.html")return;var box=document.createElement("div");box.id="bp-reader-tools";box.style.cssText="position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:99990;padding:0;background:transparent;font:14px/1.3 system-ui,sans-serif";var copy=document.createElement("button");copy.type="button";copy.textContent="📋 コピー";copy.setAttribute("aria-label","この記事の文章をコピー");copy.style.cssText="border:1.5px solid #55602A;border-radius:22px;padding:10px 15px;background:#FFF8EA;color:#2E241C;font:bold 14px/1.3 system-ui,sans-serif;box-shadow:0 3px 12px #0003";copy.addEventListener("click",function(){var label=copy.textContent;copyText().then(function(){copy.textContent="✓ コピーしました";setTimeout(function(){copy.textContent=label},1600)}).catch(function(){copy.textContent="コピーできません";setTimeout(function(){copy.textContent=label},1800)})});box.appendChild(copy);document.body.appendChild(box)}
function renderList(host,items,empty){host.textContent="";if(!items.length){var p=document.createElement("p");p.className="status";p.textContent=empty;host.appendChild(p);return}items.forEach(function(x){var row=document.createElement("div");row.className="shelf-row";var a=link(x.url,x.title||x.url);var small=document.createElement("small");small.textContent=x.time?new Date(x.time).toLocaleString("ja-JP"):"";var del=document.createElement("button");del.type="button";del.textContent="×";del.setAttribute("aria-label",(x.title||x.url)+"を削除");del.addEventListener("click",function(){var key=host.id==="bp-favs"?F:R;write(key,read(key).filter(function(y){return y.url!==x.url}));renderShelf()});row.appendChild(a);row.appendChild(small);row.appendChild(del);host.appendChild(row)})}
function renderShelf(){var f=document.getElementById("bp-favs"),r=document.getElementById("bp-recents");if(!f||!r)return;renderList(f,read(F),"お気に入りの記事はまだないぞ。記事の「お気に入りに追加」を押すのだ。");renderList(r,read(R),"まだ読んだ記事はないぞ。記事を開くとここに記録されるのだ。")}
function init(){if(/^bp_.*\.html$/.test(page()))remember();toolbar()}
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

/* べんり機能: 読んだ記事の✓・読む時間・前と次の記事・目次へもどる */
(function(){try{
var file=location.pathname.split("/").pop()||"";
if(!/^(bp_.*|bonpedia)\.html$/.test(file)||file==="bp_koushin.html")return;
var K="bp-reader-read",read={};try{read=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
var isArt=file!=="bonpedia.html";
if(isArt){read[file]=1;try{localStorage.setItem(K,JSON.stringify(read))}catch(e){}}
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n}
function start(){
 var st=el("style");st.textContent="a.bp-read::after{content:' ✓';color:#2F6B4F;font-weight:bold}.bp-pn{display:flex;gap:10px;margin:18px 0}.bp-pn a{flex:1;border:2px solid #B07A3C;border-radius:12px;padding:10px 12px;background:#FFF8EA;color:#2E241C;text-decoration:none;line-height:1.5}.bp-pn small{display:block;color:#7A2434;font-weight:bold}.bp-pn a.next{text-align:right}";document.head.appendChild(st);
 [].forEach.call(document.querySelectorAll("#toc a[href],.wp-article a[href],.wp-related a[href]"),function(a){var h=a.getAttribute("href");if(h!==file&&read[h]===1&&/^bp_[^\/#?]*\.html$/.test(h))a.classList.add("bp-read")});
 var art=document.querySelector(".wp-article");if(!isArt||!art)return;
 var n=art.textContent.replace(/\s/g,"").length;
 if(n>600){var p=el("p","bp-time","⏱ 読むのに やく"+Math.max(1,Math.round(n/500))+"分");p.style.cssText="margin:4px 0;color:#6b5a48;font-size:13px";art.insertBefore(p,art.firstChild)}
 var list=[],seen={},at=-1,name={};
 [].forEach.call(document.querySelectorAll("#toc ol a[href]"),function(a){var h=a.getAttribute("href");if(!/^bp_[^\/#?]*\.html$/.test(h)||seen[h])return;seen[h]=1;if(h===file)at=list.length;list.push(h);name[h]=a.textContent.replace(/^└\s*/,"").trim()});
 if(at>=0){var nav=el("nav","bp-pn");nav.setAttribute("aria-label","前の記事と次の記事");
  [[at-1,"prev","← 前の記事"],[at+1,"next","次の記事 →"]].forEach(function(x){var h=list[x[0]];if(!h)return;var a=el("a",x[1]);a.href=h;a.appendChild(el("small","",x[2]));a.appendChild(document.createTextNode(name[h]));nav.appendChild(a)});
  var rel=document.querySelector(".wp-related");if(rel)rel.parentNode.insertBefore(nav,rel);else art.appendChild(nav)}
 var toc=document.querySelector(".bp-toc");if(!toc)return;
 var b=el("button","","↑ 目次へ");b.type="button";b.id="bp-totoc";b.style.cssText="display:none;position:fixed;left:10px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:99989;padding:9px 13px;border:2px solid #55602A;border-radius:22px;background:#fff8eaf2;color:#2F5238;font:bold 13px/1.3 system-ui,sans-serif;box-shadow:0 3px 10px #0002";
 b.addEventListener("click",function(){toc.scrollIntoView({block:"start"})});document.body.appendChild(b);
 addEventListener("scroll",function(){b.style.display=toc.getBoundingClientRect().bottom<0?"block":"none"},{passive:true});
}
var go=function(){setTimeout(start,500)};if(document.readyState==="complete")go();else addEventListener("load",go);
}catch(e){}})();

/* べんり機能2: 読み上げ・記事の中の言葉さがし・読んだ数のメーター・まだ読んでないサイコロ */
(function(){try{
var file=location.pathname.split("/").pop()||"";
if(!/^(bp_.*|bonpedia)\.html$/.test(file)||file==="bp_koushin.html")return;
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n}
function btn(x,fn){var b=el("button","bp-u",x);b.type="button";b.addEventListener("click",fn);return b}
function openAll(n){while(n){if(n.tagName==="DETAILS")n.open=true;n=n.parentElement}}
function reading(art){
 var syn=window.speechSynthesis;if(!syn||!window.SpeechSynthesisUtterance)return null;
 var on=false,list=[],i=0,cur=null;
 function mark(n){if(cur)cur.classList.remove("bp-now");cur=n;if(n){openAll(n);n.classList.add("bp-now");n.scrollIntoView({block:"center"})}}
 function stop(){on=false;syn.cancel();mark(null);b.textContent="🔊 読み上げ"}
 function next(){if(!on)return;var n=list[i++];if(!n){stop();return}
  var c=n.cloneNode(true);[].forEach.call(c.querySelectorAll("button,script,style,sup,rt"),function(x){x.remove()});
  var t=c.textContent.trim();if(!t){next();return}
  var u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";u.onend=next;u.onerror=function(){if(on)stop()};mark(n);syn.speak(u)}
 var b=btn("🔊 読み上げ",function(){if(on){stop();return}
  list=[].filter.call(art.querySelectorAll("h3,h4,p,li"),function(n){return !n.closest("nav,.bp-toc,.bp-pn,.bp-uti,p li,li li,li p")&&!n.classList.contains("bp-time")});
  i=0;on=true;b.textContent="■ とめる";syn.cancel();next()});
 addEventListener("pagehide",function(){syn.cancel()});
 return b}
function finder(art){
 var box=el("div","bp-find"),inp=el("input"),info=el("span","bp-hit"),hits=[],at=-1;
 inp.type="search";inp.placeholder="この記事の中の言葉";inp.setAttribute("aria-label","この記事の中の言葉をさがす");box.hidden=true;
 function clear(){hits.forEach(function(m){var p=m.parentNode;if(!p)return;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize()});hits=[];at=-1;info.textContent=""}
 function go(d){if(!hits.length)return;if(hits[at])hits[at].classList.remove("on");at=(at+d+hits.length)%hits.length;var m=hits[at];m.classList.add("on");openAll(m);m.scrollIntoView({block:"center"});info.textContent=(at+1)+" / "+hits.length}
 function run(){clear();var q=inp.value.trim().toLowerCase();if(!q)return;
  var w=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement.closest("nav,.bp-uti,.bp-toc,script,style,button")?2:1}}),ns=[],n;
  while((n=w.nextNode()))ns.push(n);
  ns.forEach(function(n){var k;while(n&&(k=n.nodeValue.toLowerCase().indexOf(q))>=0){var a=n.splitText(k),rest=a.splitText(q.length),m=el("mark","bp-mk");a.parentNode.insertBefore(m,a);m.appendChild(a);hits.push(m);n=rest}});
  if(hits.length)go(1);else info.textContent="見つからなかった"}
 inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.isComposing){e.preventDefault();inp.blur();run()}});
 box.appendChild(inp);box.appendChild(btn("さがす",run));box.appendChild(btn("▲",function(){go(-1)}));box.appendChild(btn("▼",function(){go(1)}));box.appendChild(info);
 var b=btn("🔍 記事の中をさがす",function(){box.hidden=!box.hidden;if(box.hidden)clear();else inp.focus()});
 return {b:b,box:box}}
function meter(){
 var read={};try{read=JSON.parse(localStorage.getItem("bp-reader-read"))||{}}catch(e){}
 try{(JSON.parse(localStorage.getItem("bp-reader-recent"))||[]).forEach(function(x){read[x.url]=1})}catch(e){}
 var all=[],seen={};[].forEach.call(document.querySelectorAll("#toc a[href]"),function(a){var h=a.getAttribute("href");if(/^bp_[^\/#?]*\.html$/.test(h)&&!seen[h]){seen[h]=1;all.push(h)}});
 if(!all.length)return null;
 var done=all.filter(function(h){return read[h]}).length,left=all.filter(function(h){return !read[h]&&h!==file});
 var box=el("div","bp-uti bp-meter"),p=el("p","","📚 読んだ記事 "+done+" / "+all.length),bar=el("progress");bar.max=all.length;bar.value=done;box.appendChild(p);box.appendChild(bar);
 if(left.length)box.appendChild(btn("🎲 まだ読んでない記事へ",function(){location.href=left[Math.floor(Math.random()*left.length)]}));
 else box.appendChild(el("p","","ぜんぶ読んだ！"));
 return box}
function start(){
 var st=el("style");st.textContent=".bp-uti{margin:8px 0}.bp-u{font:inherit;font-size:13px;margin:3px 6px 3px 0;padding:8px 13px;border:1px solid #B07A3C;border-radius:20px;background:#FFF8EA;color:#7A2434}.bp-find input{font:16px system-ui,sans-serif;padding:8px 10px;width:100%;box-sizing:border-box;border:1px solid #B07A3C;border-radius:8px;background:#fff;color:#2E241C}.bp-hit{font-size:13px}.bp-mk{background:#FFE58A;color:#2E241C}.bp-mk.on{background:#FF9F5A}.bp-now{background:#FFE58A55}.bp-meter{border:2px solid #B07A3C;border-radius:12px;padding:10px 14px;background:#FFF8EA;color:#2E241C}.bp-meter p{margin:0 0 6px;font-weight:bold}.bp-meter progress{display:block;width:100%;margin-bottom:6px;accent-color:#7A2434}";document.head.appendChild(st);
 var art=document.querySelector(".wp-article");
 if(file==="bonpedia.html"){var m=meter();var sec=document.querySelector(".bp-home-recent");if(sec&&m)sec.parentNode.insertBefore(m,sec);return}
 if(!art)return;
 var bar=el("div","bp-uti"),r=reading(art),s2=finder(art);if(r)bar.appendChild(r);bar.appendChild(s2.b);bar.appendChild(s2.box);
 var t=art.querySelector(".bp-time");art.insertBefore(bar,t?t.nextSibling:art.firstChild);
 var mt=meter(),rel=document.querySelector(".wp-related");if(mt){if(rel)rel.parentNode.insertBefore(mt,rel);else art.appendChild(mt)}
}
var go=function(){setTimeout(start,800)};if(document.readyState==="complete")go();else addEventListener("load",go);
}catch(e){}})();
