/* Bonpedia 関連記事案内: BP_INDEX のカテゴリ情報を使って自動表示 */
(function(){
"use strict";
function init(){
 var file=location.pathname.split("/").pop()||"";
 if(!/^bp_.*\.html$/.test(file)||!Array.isArray(window.BP_INDEX))return;
 var current=window.BP_INDEX.find(function(x){return String(x[0]).split("#")[0]===file;});
 if(!current)return;
 var category=current[2],seen={},items=[];
 window.BP_INDEX.forEach(function(x){var url=String(x[0]),target=url.split("#")[0];if(x[2]!==category||target===file||seen[url])return;seen[url]=true;items.push(x)});
 if(!items.length)return;
 var nav=document.querySelector("nav.wp-pn"),article=document.querySelector("main article,main .wp-article,main .wp-entry"),host=nav||article;
 if(!host||document.getElementById("bp-related"))return;
 var section=document.createElement("section");section.id="bp-related";section.setAttribute("aria-labelledby","bp-related-title");
 section.style.cssText="margin:24px 0;padding:16px;background:#fffaf0;border:2px solid #B07A3C;border-radius:14px;color:#2E241C";
 var h=document.createElement("h2");h.id="bp-related-title";h.textContent="この分野の関連記事";h.style.cssText="margin:0 0 10px;color:#2F5238;font-size:1.2em";
 var p=document.createElement("p");p.textContent="「"+category+"」の資料から、あわせて読める記事を選んだぞ。";p.style.cssText="margin:0 0 10px;line-height:1.7";
 var list=document.createElement("ul");list.style.cssText="margin:0;padding-left:1.3em;line-height:1.9";
 items.slice(0,4).forEach(function(x){var li=document.createElement("li"),a=document.createElement("a");a.href=x[0];a.textContent=x[1];a.style.cssText="color:#2F5238;font-weight:bold";li.appendChild(a);list.appendChild(li)});
 section.appendChild(h);section.appendChild(p);section.appendChild(list);
 if(nav&&nav.parentNode)nav.parentNode.insertBefore(section,nav);else host.appendChild(section);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
/* Uncyclopedia-style editor notes for every Bonpedia article page. */
(function(){
"use strict";
var file=location.pathname.split("/").pop()||"";
if(!/^bp_.*\.html$/i.test(file)||!document.querySelector(".wp-article"))return;
if(document.querySelector('script[src*="bp_uncyclopedia.js"]')||document.querySelector('script[data-bpu-loader]'))return;
var loader=document.createElement("script");
loader.src="bp_uncyclopedia.js?v=3067";
loader.async=true;
loader.setAttribute("data-bpu-loader","true");
document.head.appendChild(loader);
})();
