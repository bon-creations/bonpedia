/* Bonpedia: 全ページ共通の編集方針パネル v1498 */
(function(){try{
 function addPolicy(){
  if(!document.querySelector('link[data-bpe-policy-css="true"]')){
   var css=document.createElement("link");css.rel="stylesheet";css.href="bonpedia_wp.css";css.setAttribute("data-bpe-policy-css","true");(document.head||document.documentElement).appendChild(css);
  }
  if(document.querySelector(".bpe-global-policy"))return;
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
   "専門家コメントは架空のボンによる創作コメントとして掲載し、必ず創作ネタと明示する。実在の専門家や公式設定上の人物の発言であるかのように見せない。訂正欄は実際の誤りが確認できる場合に限って掲載する。"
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


/* v1498: 記事内容に応じた架空のボン専門家コメント */
(function(){try{
 function addFictionalExpert(){
  return;
  var article=document.querySelector(".wp-article");if(!article||article.querySelector(".bpe-expert-auto"))return;
  var title=(document.querySelector("header#top h1")||article.querySelector("h1,h2")||{}).textContent||document.title||"";
  if(/ひょえ/.test(title))return;
  var text=(title+" "+(article.innerText||"").slice(0,2600)).toLowerCase();
  var experts=[
   {keys:["ごはん","米","雑炊","おにぎり","牛丼","食べ","料理","食文化","食事"],name:"モチモチボン博士",role:"ボン界食文化研究所・主任研究員",quote:"食卓の問題を軽く見てはならない。何を食べるか、誰と食べるか、そしておかわりがあるか。これらはすべて重要な研究対象である。",tag:"食文化"},
   {keys:["歴史","戦国","年表","王朝","梵本","梵京"],name:"ネンピョウボン教授",role:"梵本年代考証院・特別研究員",quote:"歴史を振り返ることは大切である。ただし、年表を作り始めると、今度は年表の並び順をめぐる議論が始まる。",tag:"歴史"},
   {keys:["成長","ほやほや","ちびボン","のびのび","きらきら","おとなボン","べてらん","おだやか","隠居"],name:"スクスクボン博士",role:"ボン成長段階研究室・研究主任",quote:"成長とは、ただ大きくなることではない。ボンの場合、段階の名前を覚えるだけでも、なかなか立派な研究成果となる。",tag:"成長"},
   {keys:["言葉","一人称","口癖","文字","会話","あいさつ","ボン(言葉)"],name:"コトバボン教授",role:"梵語用例研究所・主任",quote:"言葉は使われてこそ言葉である。なお、同じ言葉を何度も説明しているうちに、説明そのものが新しい用例になることもある。",tag:"言語"},
   {keys:["科学","技術","物理","自然","環境","電気","機械","研究"],name:"ナゼナゼボン博士",role:"ボン界応用ふしぎ研究所・主席研究員",quote:"現象には理由がある。理由がまだ分からない場合は、まず観察記録を増やす。記録が増えすぎた場合は、記録を整理する研究が必要になる。",tag:"科学"},
   {keys:["暮らし","生活","家","仕事","社会","制度","交通","お金","行事","マナー"],name:"セイカツボン博士",role:"ボン界日常生活総合研究所・主任研究員",quote:"日常とは、毎日繰り返されるからこそ奥が深い。特に、毎日同じ場所に置いたはずの物が見つからない現象は、今後の重要な研究課題である。",tag:"暮らし"}
  ];
  var best=null,score=0;
  experts.forEach(function(x){var n=x.keys.reduce(function(sum,k){return sum+(text.indexOf(k.toLowerCase())>=0?1:0)},0);if(n>score){score=n;best=x}});
  if(!best||score<2)return;
  var box=document.createElement("aside");box.className="bpe-expert-comment bpe-expert-auto";box.setAttribute("data-bpe-fiction","true");box.setAttribute("aria-label","架空の専門家による創作コメント");
  box.style.cssText="margin:22px 0;padding:15px 17px;border:1px solid #B9A98A;border-left:6px solid #7A2434;border-radius:9px;background:#FFF8EA;color:#2E241C;line-height:1.85";
  var head=document.createElement("div");head.style.cssText="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px";
  var label=document.createElement("strong");label.textContent="ボン界専門家の意見";head.appendChild(label);
  var tag=document.createElement("span");tag.textContent=best.tag+"分野";tag.style.cssText="font-size:12px;padding:2px 8px;border-radius:99px;background:#EADFC8;color:#563D2A";head.appendChild(tag);
  var name=document.createElement("p");name.style.cssText="margin:4px 0;font-weight:800";name.textContent=best.name+"（"+best.role+"）";
  var quote=document.createElement("blockquote");quote.style.cssText="margin:8px 0 4px;padding:8px 12px;border-left:3px solid #B07A3C;font-family:inherit";quote.textContent="「"+best.quote+"」";
  var note=document.createElement("small");note.style.cssText="display:block;margin-top:8px;color:#75634D;font-size:12px";note.textContent="※専門家・肩書き・発言はすべて架空のボンによる創作ネタであり、公式設定や実在の研究成果ではない。";
  box.appendChild(head);box.appendChild(name);box.appendChild(quote);box.appendChild(note);
  var pager=article.querySelector(".wp-pn")||article.querySelector(".bpe-desk");
  if(pager)pager.insertAdjacentElement("beforebegin",box);else article.appendChild(box);
  var dark=document.createElement("style");dark.textContent='html[data-bm-oyasumi] .bpe-expert-auto{background:#211D16!important;color:#EADFC8!important;border-color:#8D744C!important}html[data-bm-oyasumi] .bpe-expert-auto small{color:#C5B79D!important}html[data-bm-oyasumi] .bpe-expert-auto span{background:#403326!important;color:#EADFC8!important}';document.head.appendChild(dark);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addFictionalExpert);else addFictionalExpert();
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia fictional expert:",e)}})();
