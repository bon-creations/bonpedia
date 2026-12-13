/* Bonpedia: 全ページ共通の編集方針パネル v1497 */
(function(){try{
 function addPolicy(){
  if(!document.querySelector('link[data-bpe-policy-css="true"]')){
   var css=document.createElement("link");css.rel="stylesheet";css.href="bonpedia_wp.css";css.setAttribute("data-bpe-policy-css","true");(document.head||document.documentElement).appendChild(css);
  }
  if(!document.querySelector(".bpe-global-policy"))return;
  var main=document.querySelector("main")||document.body;
  if(!main)return;
  var panel=document.createElement("details");
  panel.className="bpe-global-policy";
  panel.style.cssText="margin:18px auto;padding:0 14px 12px;max-width:980px;border:1px solid #B9A98A;border-left:5px solid #7A2434;border-radius:7px;background:#FFF8EA;color:#2E241C;line-height:1.8;font-size:14px";
  var dark=document.createElement("style");dark.textContent='html[data-bm-oyasumi] .bpe-global-policy{background:#211D16!important;color:#EADFC8!important;border-color:#8D744C!important}html[data-bm-oyasumi] .bpe-global-policy summary{color:#E3B66E!important}';document.head.appendChild(dark);
  var summary=document.createElement("summary");
  summary.textContent="Bonpedia共通編集方針";
  summary.style.cssText="cursor:pointer;padding:11px 2px;font-weight:800;color:#7A2434";
  panel.appendChild(summary);
  var intro=document.createElement("p");
  intro.textContent="この方針は、Bonpediaのすべてのページに適用する。記事の種類や形式が異なっても、公式設定の正確さを守る。";
  panel.appendChild(intro);
  var list=document.createElement("ul");
  list.style.cssText="padding-left:1.5em;margin:8px 0";
  [
   "公式設定と冗談を混同しない。小説や館長どのが確認した資料に基づく内容と、編集上の演出を明確に分ける。",
   "小説にないボンの性格・口癖・発言を勝手に作らない。根拠が確認できない内容は、事実として断定しない。",
   "架空の制度・商品・団体などは、創作ネタだと分かる表示を付ける。",
   "注意書き・警告文、謎の脚注、ボン界の専門家コメント、記事の訂正・お詫び欄は、内容に合う場合に使う。すべてのページへ同じ冗談を貼り付けない。",
   "専門家コメントや訂正履歴を捏造しない。根拠のある見解や実際の誤りが確認できる場合に限って掲載する。"
  ].forEach(function(t){var li=document.createElement("li");li.textContent=t;list.appendChild(li)});
  panel.appendChild(list);
  var ending=document.createElement("p");
  ending.style.cssText="margin:8px 0 0;padding-top:8px;border-top:1px dotted #B9A98A;font-weight:700";
  ending.textContent="Bonpediaは「ふざけているのに、資料としては妙に丁寧」を目指す。笑いは歓迎するが、設定の扱いは慎重に。";
  panel.appendChild(ending);
  var anchor=document.querySelector(".wp-pn")||document.querySelector(".bpw-foot")||document.querySelector(".bp-history")||document.querySelector("main");
  if(anchor&&anchor!==main&&anchor.parentNode)anchor.insertAdjacentElement("beforebegin",panel);
  else main.appendChild(panel);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addPolicy);
 else addPolicy();
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia global editorial policy:",e)}})();
