/* Bonpedia 記事検索: BP_INDEX を使った即時検索 */
(function(){
"use strict";
function init(){
 var input=document.getElementById("bp-pgq"),list=document.getElementById("bp-pgl");
 if(!input||!list||!Array.isArray(window.BP_INDEX))return;
 var results=[],active=-1;
 function norm(s){var v=String(s||"").toLowerCase();try{return v.normalize("NFKC")}catch(e){return v}}
 function clear(){list.textContent="";results=[];active=-1;input.removeAttribute("aria-activedescendant");input.setAttribute("aria-expanded","false")}
 function select(i){if(!results.length)return;active=(i+results.length)%results.length;[].forEach.call(list.children,function(el,n){el.setAttribute("aria-selected",n===active?"true":"false")});var row=list.children[active];if(row){input.setAttribute("aria-activedescendant",row.id);row.scrollIntoView({block:"nearest"})}}
 function render(){
  var q=norm(input.value).trim();clear();if(!q)return;
  var words=q.split(/\s+/),ranked=[];
  window.BP_INDEX.forEach(function(x,i){
   if(!x||!x[0]||!x[1])return;
   var title=norm(x[1]),category=norm(x[2]),desc=norm(x[3]),all=title+" "+category+" "+desc;
   if(!words.every(function(w){return all.indexOf(w)>=0}))return;
   var score=0;words.forEach(function(w){if(title===w)score+=100;if(title.indexOf(w)===0)score+=35;else if(title.indexOf(w)>=0)score+=25;if(category.indexOf(w)>=0)score+=10;if(desc.indexOf(w)>=0)score+=3});
   ranked.push({item:x,score:score,index:i});
  });
  ranked.sort(function(a,b){return b.score-a.score||a.index-b.index});
  results=ranked.slice(0,8).map(function(x){return x.item});
  if(!results.length){var empty=document.createElement("li");empty.className="bp-search-empty";empty.textContent="見つからなかったぞ。別の言葉でも探してみるのだ。";list.appendChild(empty);input.setAttribute("aria-expanded","true");return}
  results.forEach(function(x,i){var li=document.createElement("li");li.id="bp-search-result-"+i;li.setAttribute("role","option");li.setAttribute("aria-selected","false");var a=document.createElement("a");a.href=x[0];a.className="bp-search-title";a.textContent=x[1];var meta=document.createElement("small");meta.textContent=x[2]||"分野未分類";var desc=document.createElement("span");desc.className="bp-search-desc";desc.textContent=x[3]||"";li.appendChild(a);li.appendChild(meta);if(desc.textContent)li.appendChild(desc);list.appendChild(li)});
  input.setAttribute("aria-expanded","true");
 }
 input.setAttribute("role","combobox");input.setAttribute("aria-autocomplete","list");input.setAttribute("aria-controls","bp-pgl");input.setAttribute("aria-expanded","false");list.setAttribute("role","listbox");
 input.addEventListener("input",render);
 input.addEventListener("keydown",function(e){if(e.key==="ArrowDown"&&results.length){e.preventDefault();select(active+1)}else if(e.key==="ArrowUp"&&results.length){e.preventDefault();select(active<0?results.length-1:active-1)}else if(e.key==="Enter"&&active>=0&&results[active]){e.preventDefault();location.href=results[active][0]}else if(e.key==="Escape")clear()});
 document.addEventListener("click",function(e){if(!e.target.closest("#bp-pgsearch"))clear()});
 var style=document.createElement("style");style.textContent="#bp-pgsearch{position:relative}#bp-pgl{list-style:none;margin:4px 0 0;padding:0;max-height:65vh;overflow:auto;position:absolute;z-index:10000;left:0;right:0;background:#fffaf0;border:1px solid #B07A3C;border-radius:10px;box-shadow:0 5px 18px #0002}#bp-pgl:empty{display:none}#bp-pgl li{padding:9px 12px;border-bottom:1px solid #e8dcc8}#bp-pgl li:last-child{border-bottom:0}#bp-pgl a{display:block;color:#2F5238;font-weight:700;text-decoration:none}#bp-pgl small,#bp-pgl .bp-search-desc{display:block;color:#766d5f;font-size:.82em;margin-top:3px}#bp-pgl li[aria-selected=true]{background:#efe3ca}#bp-pgl .bp-search-empty{color:#766d5f}";document.head.appendChild(style);
 var random=document.getElementById("bp-rand");if(random)random.addEventListener("click",function(){var pool=window.BP_INDEX.filter(function(x){return x&&x[0]&&x[1]});if(pool.length){var x=pool[Math.floor(Math.random()*pool.length)];location.href=x[0]}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();