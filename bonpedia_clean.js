(function(){function R(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}
R(function(){setTimeout(function(){try{var vm=document.querySelector('meta[name="bp-version"]'),vd=document.querySelector(".bpw-bar .logo .bp-home-version");if(vm&&vd)vd.textContent="v"+vm.content;
var k=document.querySelector(".bpw-kifu");if(k)k.remove();
var bonIds=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var guide="niji",selectedFavorite="none";
function validBon(id){return bonIds.indexOf(id)>=0}
function saveGuide(id){
 if(id==="none"){
  try{localStorage.removeItem("bm-oshis");localStorage.removeItem("bm-oshi");localStorage.removeItem("bp-favorite-bon");localStorage.setItem("bp-logo-setting","none");localStorage.removeItem("bm-trial-guide-once")}catch(e){}
 }else{
  if(!validBon(id))return;
  try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");a=Array.isArray(a)?a.filter(function(x){return x!==id}):[];a.unshift(id);localStorage.setItem("bm-oshis",JSON.stringify(a));localStorage.setItem("bm-oshi",id);localStorage.setItem("bp-favorite-bon",id);localStorage.removeItem("bp-logo-setting");localStorage.removeItem("bm-trial-guide-once")}catch(e){}
 }
 try{window.dispatchEvent(new Event("bm:oshi-change"))}catch(e){}
}
try{
 if(localStorage.getItem("bp-logo-setting")==="none"){selectedFavorite="none";guide="niji"}
 else{
  var oa=JSON.parse(localStorage.getItem("bm-oshis")||"[]");
  var candidate=(oa&&oa[0])||localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon")||localStorage.getItem("bm-trial-guide-once")||"";
  if(validBon(candidate)){guide=candidate;selectedFavorite=candidate}
 }
 localStorage.removeItem("bm-trial-guide-once");
}catch(e){}
document.body.classList.remove("bpk-font-oko","bpk-font-niko","bpk-font-hyoe","bpk-font-mogu","bpk-font-nemu","bpk-font-tere","bpk-font-niji");
document.body.classList.add("bpk-font-"+guide);
function applyBonpediaLogo(id){
 var logo=document.querySelector(".bpw-bar .logo");if(!logo)return;
 var names={
  oko:"bonpedia_logo_oko.png",
  niko:"bonpedia_logo_niko.png",
  hyoe:"bonpedia_logo_hyoe.png",
  mogu:"bonpedia_logo_mogu.png",
  nemu:"bonpedia_logo_nemu.png",
  tere:"bonpedia_logo_tere.png",
  niji:"bonpedia_logo_niji.png"
 };
 var file=names[id]||"bonpedia-default-logo.webp";
 var img=logo.querySelector("img");
 if(!img){img=document.createElement("img");logo.insertBefore(img,logo.querySelector(".bp-home-version")||logo.firstChild)}
 logo.querySelectorAll(".bp-logo-word").forEach(function(n){n.remove()});
 Array.prototype.slice.call(logo.childNodes).forEach(function(n){if(n.nodeType===3&&n.nodeValue.trim())n.remove()});
 img.className="bp-logo-image";
 img.src=encodeURI(file)+"?v=1677";
 img.alt=id==="none"?"Bonpedia 共通ロゴ":"Bonpedia "+({oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"}[id]||"")+"のロゴ";
 img.style.cssText="display:block;width:clamp(190px,32vw,340px);height:auto;max-height:100px;object-fit:contain";
 logo.setAttribute("data-bp-logo-bon",id==="none"?"none":id);var bar=document.querySelector(".bpw-bar");if(bar)bar.setAttribute("data-bp-logo-bon",id==="none"?"none":id);
}
applyBonpediaLogo(selectedFavorite);var seen=false;try{seen=sessionStorage.getItem("bp-kifu-s-v1169")===guide||(guide==="niji"&&sessionStorage.getItem("bp-kifu-s-v1169")==="1")}catch(e){}/* えらんだ案内役ごとに、そのセッションで一度表示 */
if(!seen){var o=document.createElement("div");o.className="bpk-ov";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bpk-t");
 var copies={
 niji:{title:"ボンペディアを ごらんの 諸君へ",body:["よく来た！ 我輩は、副館長の にじボンである。いま この ページを ひらいてくれた お主に、ひとつ 頼みが あるのだ。ひらいた 瞬間に 頼むのは 少々 せっかちだが、我輩は 待つのが 苦手なのである。","ボンペディアは、ボン界の しくみを まとめた 資料室だ。寄付は 募っておらん。このバナーは 寄付を 募っていそうな 見た目を しているが、見た目だけである。ふふん、安心してよい。頼みは あるが、寄付では ない。頼みと 寄付は 別の 棚に 置いてある。","だが、「ここ まちがってるよ」「これも のせて」「この ボン、すき！」……そういう ひとことが、この 資料室にとって なによりの 栄養なのだ。栄養は 大切である。ごはんと 同じくらい 大切である。ごはんの ほうが 少し 上である。","ひとこと 送るのに かかる 時間は、おにぎりを ひとくち 食べる くらいである。感想や 修正案が うかんだら、Xや Instagramの DM、または 公式LINEで 教えてくれ。我輩が 責任をもって……いや、館長に 伝えるゆえな。","この 資料室は、これからも すこしずつ 増えて ゆく。読んでくれて、感謝するぞ。ここまで 読んだ お主は、もう 立派な 読者である。"]},
 hyoe:{title:"ひょえっ、来てくれたんだね！",body:["ひょえっ……来てくれたんだね。", "ボンは、ひょえボンだよ。ここには、ボン界のことが、たくさん集まっているんだ。知らないことを見つけると、なんだか、わくわくするよね。よかったら、いっしょに、のぞいてみよう。", "気になる記事があったら、開いて、読んでみてね。目次から選んでもいいし、検索で、ことばを探すこともできるよ。ボンも、そばで、いっしょに見ているからね。", "ここは、ずっと無料で読めるんだよ。……お金を払うのかな、って思った？ だいじょうぶ、いらないよ。", "もし、まちがいとか、気になることを見つけたら、教えてほしいな。ボンだけだと、わからないこともあるから、館長に、ちゃんと伝えるよ。", "来てくれて、ありがとう。まだまだ、知らないことが、いっぱいあるね。ゆっくり、いっしょに、読んでいこう……。"]},
 oko:{title:"ちょっと！ ボンペディアに来たなら",body:["アタシは おこボン！ よく来たわね。せっかく来たんだから、ボン界のことを ちゃんと見ていきなさいよ。べ、別に待ってたわけじゃないけど！","ここは ボン界のことをまとめた資料室よ。寄付を集めたりはしてないわ。変な心配はしなくていいから、安心して読みなさい。","「ここが間違ってる」「これも載せて」「このボンが好き！」っていう意見があったら、遠慮せずに教えなさいよね。そういう声が、この資料室には必要なんだから。","感想や修正案は、XやInstagramのDM、または公式LINEで送って。アタシが館長に伝えておくわ。ちゃんと伝えるんだから、任せなさい！","これからも資料は少しずつ増えていくわ。読んでくれてありがと。……最後まで読んだの？ ふ、ふーん。なかなかやるじゃない。"]},
 niko:{title:"ボンペディアへ ようこそ！",body:["来てくれてありがとう！ わたしは にこボンだよ。ここでは ボン界のことを、いろいろ紹介しているの。ゆっくり見ていってね！","ボンペディアは、ボン界のしくみをまとめた資料室だよ。寄付をお願いしたりはしていないから、安心してね。","「ここ、まちがってるよ」「これも載せてほしいな」「このボンが好き！」そんな声を聞かせてもらえたら、とってもうれしいな。みんなの言葉が、この資料室を育ててくれるんだよ。","感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。わたしから館長に届けるよ！","これからも資料は少しずつ増えていくよ。読んでくれてありがとう！ また遊びに来てね。"]},
 mogu:{title:"ボンペディアへ ようこそ",body:["来てくれてありがとう。うちは もぐボンだよ。ここには ボン界のことが たくさん載っているから、のんびり見ていってね。","ボンペディアは、ボン界のしくみをまとめた資料室だよ。寄付を集めたりはしていないから、安心してね。","「ここが違うよ」「これも載せてほしいな」「このボンが好き！」っていう声があったら、ぜひ聞かせてね。みんなの声が、この資料室の力になるんだ。","感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。うちから館長に伝えておくよ。","これからも少しずつ資料が増えていくよ。読んでくれてありがとう。また来てね。"]},
 nemu:{title:"ボンペディアへ……ようこそ",body:["僕は ねむボン……。ここまで来てくれて、ありがとう。ボン界のことが、ここに いろいろ まとまっているんだ。","ここは ボン界のしくみをまとめた資料室だよ。寄付を集めたりはしていないから……安心してね。","もし「ここが違うよ」とか「これも載せてほしいな」と思ったら、教えてくれるとうれしいな。「このボンが好き」っていう声も、ちゃんと届くよ……。","感想や修正案は、XやInstagramのDM、または公式LINEで送ってね。僕から館長に伝えておくよ……。","資料はこれからも少しずつ増えていくよ。読んでくれてありがとう……。また、ゆっくり見に来てね。"]},
 tere:{title:"ボンペディアへ ようこそ",body:["来てくださって、ありがとうございます。私は てれボンです。ここには、ボン界のことが たくさん まとめられています。","ボンペディアは、ボン界のしくみを紹介する資料室です。寄付をお願いしたりはしていませんので、安心してご覧くださいね。","「ここが違っています」「これも載せてほしいです」「このボンが好きです」など、気づいたことや好きなところを教えていただけたら、とてもうれしいです。","感想や修正案は、XやInstagramのDM、または公式LINEで送ってください。私から館長にお伝えしますね。","これからも資料は少しずつ増えていきます。読んでくださって、ありがとうございます。また来てくださいね。"]}
};var copy=copies[guide]||copies.niji;var picker='<div class="bpk-pick"><b>今日の案内担当</b><small>おためしバイト。次回は副館長の にじボンに戻るぞ。</small><div>'+[["oko","おこ"],["niko","にこ"],["hyoe","ひょえ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"],["niji","にじ"]].map(function(x){return '<button type="button" data-bpk-guide="'+x[0]+'" aria-label="'+x[1]+'ボンを案内担当に選ぶ"><span class="bpk-dot" aria-hidden="true"></span><span>'+x[1]+'</span></button>'}).join("")+'</div></div>';var card='<div class="bpk-card"><button type="button" class="bpk-x" aria-label="とじる">×</button><p class="bpk-k">BONPEDIA</p><h2 id="bpk-t">'+copy.title+'</h2>'+copy.body.map(function(t){return "<p>"+t+"</p>"}).join("")+'<p class="bpk-lk"><a href="https://x.com/BON_CREATIONS" target="_blank" rel="noopener">X(旧Twitter)で おくる</a><a href="https://www.instagram.com/bon__creations/" target="_blank" rel="noopener">Instagramで おくる</a><a href="https://lin.ee/yPpzqLO" target="_blank" rel="noopener">公式LINEで おくる</a></p><button type="button" class="bpk-c">あとで 読む(とじる)</button></div>';o.innerHTML=card;o.querySelector(".bpk-card").insertAdjacentHTML("beforeend",picker);o.querySelectorAll("[data-bpk-guide]").forEach(function(b){b.addEventListener("click",function(){try{saveGuide(b.getAttribute("data-bpk-guide"))}catch(e){}location.reload()})});
 document.body.appendChild(o);try{sessionStorage.setItem("bp-kifu-s-v1169",guide)}catch(e){}var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){try{sessionStorage.setItem("bp-kifu-s-v1169",guide)}catch(e){}document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}
 function kd(e){if(e.key==="Escape")cl()}
 document.addEventListener("keydown",kd);o.querySelector(".bpk-x").addEventListener("click",cl);o.querySelector(".bpk-c").addEventListener("click",cl);
 o.addEventListener("click",function(e){if(e.target===o)cl()});o.querySelector(".bpk-x").focus()}

// 推しボン選択：トップに常設し、選択を端末に保存
var favNames={oko:"おこボン",hyoe:"ひょえボン",niko:"にこボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン",none:"設定しない"};
var fav=document.createElement("section");fav.className="bp-favorite";fav.setAttribute("aria-label","推しボン選択");
var favOptions=[["niji","にじ"],["oko","おこ"],["hyoe","ひょえ"],["niko","にこ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"],["none","設定しない"]];
function updateFavoriteNote(){var n=fav.querySelector(".bp-favorite-note");if(!n)return;n.textContent=selectedFavorite==="none"?"推しボンは設定していません。共通のデフォルトロゴで表示しています。": "現在の案内担当："+favNames[guide]+"。にじボンは副館長、ほかの6人はおためしバイトなのだ。"}
fav.innerHTML='<details class="bp-favorite-fold"><summary class="bp-favorite-head"><b>推しボン</b><span>案内担当を選ぶ</span></summary><div class="bp-favorite-options"><button type="button" data-bp-diag="1">推しボン診断をする</button></div><div class="bp-diag-host"></div><p class="bp-favorite-note" aria-live="polite"></p></details>';
updateFavoriteNote();
var dgBtn=fav.querySelector("[data-bp-diag]");if(dgBtn)dgBtn.addEventListener("click",function(){if(window.bpDiagStart)window.bpDiagStart(fav.querySelector(".bp-diag-host"))});
var mainHeader=document.querySelector(".bpw-main header#top");if(mainHeader)mainHeader.parentNode.insertBefore(fav,mainHeader);
var homeGuide=document.createElement("section");homeGuide.className="bp-home-guide";homeGuide.setAttribute("aria-label","推しボンからの案内");
var homeGuideCopy={
 niji:"うむ、よく来たな！ 我輩は副館長のにじボンである。ここにはボン界の歴史、文化、暮らしを記した資料が集まっておる。気になる項目から、じっくり読み進めるがよい。",
 oko:"アタシはおこボン！ よく来たわね。ここにはボン界の歴史や暮らし、文化のことがまとめてあるわ。気になるところから読んでいきなさいよね！",
 hyoe:"ひょえっ、来てくれたんだね！ ボンはひょえボンだよ。ここにはボン界のことがいっぱい書いてあるんだ。気になるところを、ゆっくり見ていってね。",
 niko:"こんにちは！ わたしはにこボンだよ。ここにはボン界の歴史や暮らし、文化のことがたくさんまとまっているの。好きなところから、ゆっくり読んでいってね！",
 mogu:"うちはもぐボンだよ。ここにはボン界のごはんや暮らし、いろんな文化のことが載っているんだ。気になる記事を見つけたら、のんびり読んでいってね。",
 nemu:"僕はねむボン……。ここには、ボン界のことがいろいろ書かれているよ。気になる記事を、ゆっくり読んでいってね……。",
 tere:"こんにちは。私はてれボンです。ここには、ボン界の歴史や文化、日々の暮らしについて、たくさんの資料がまとめられています。どうぞ、ごゆっくりご覧くださいね。"
};
function renderHomeGuide(id){homeGuide.className="bp-home-guide bon-font-"+id;homeGuide.innerHTML='<b class="bp-home-guide-name">'+favNames[id]+'からの案内</b><p></p>';homeGuide.querySelector("p").textContent=homeGuideCopy[id]||homeGuideCopy.niji}
renderHomeGuide(guide);
if(mainHeader)mainHeader.insertAdjacentElement("afterend",homeGuide);
/* 「10分野から探す」を、推しボンのセリフの真下へ移す */
(function(){try{var t=document.querySelector(".bp-home-section-title"),cats=document.querySelector(".bp-home-categories");if(t&&homeGuide.parentNode){homeGuide.insertAdjacentElement("afterend",t);if(cats)t.insertAdjacentElement("afterend",cats)}}catch(e){}})();

function setFavorite(id){
 if(id==="none"){selectedFavorite="none";guide="niji";saveGuide("none")}
 else{if(!validBon(id))return;selectedFavorite=id;guide=id;saveGuide(id)}
 ["oko","niko","hyoe","mogu","nemu","tere","niji"].forEach(function(name){document.body.classList.remove("bpk-font-"+name)});
 document.body.classList.add("bpk-font-"+guide);
 fav.querySelectorAll("[data-bp-fav]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bp-fav")===selectedFavorite?"true":"false")});
 updateFavoriteNote();renderHomeGuide(guide);applyBonpediaLogo(selectedFavorite);
}
fav.querySelectorAll("[data-bp-fav]").forEach(function(b){b.addEventListener("click",function(){setFavorite(b.getAttribute("data-bp-fav"))})});
function syncGuideFromStorage(){
 var id="niji",none=false;
 try{
  none=localStorage.getItem("bp-logo-setting")==="none";
  if(!none){var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");var candidate=(a&&a[0])||localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon")||"";if(validBon(candidate))id=candidate}
 }catch(e){}
 guide=id;selectedFavorite=none?"none":id;
 ["oko","niko","hyoe","mogu","nemu","tere","niji"].forEach(function(name){document.body.classList.remove("bpk-font-"+name)});
 document.body.classList.add("bpk-font-"+id);
 fav.querySelectorAll("[data-bp-fav]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-bp-fav")===selectedFavorite?"true":"false")});
 updateFavoriteNote();renderHomeGuide(id);applyBonpediaLogo(selectedFavorite);
}
window.addEventListener("bm:oshi-change",syncGuideFromStorage);
window.addEventListener("storage",function(e){if(!e||["bm-oshis","bm-oshi","bp-favorite-bon","bp-logo-setting"].indexOf(e.key)>=0)syncGuideFromStorage()});

var mn=document.querySelector(".bpw-main"),hd=mn&&mn.querySelector("header#top");if(mn&&!mn.querySelector(".bpa-box")){var w=document.createElement("div");w.className="bpa-wrap";w.innerHTML='<div class="bpa-box"><span class="bpa-i" aria-hidden="true">✎</span><div><b>この項目は、書きかけです。</b> ボン界の設定は、編集部が少しずつ書き足しています。内容は今後、変わることがあります。</div></div><div class="bpa-box bpa-s"><span class="bpa-i" aria-hidden="true">☑</span><div><b>出典：</b> この項目の出典は、編集部の公式設定です。</div></div>';if(hd&&hd.nextSibling)hd.parentNode.insertBefore(w,hd.nextSibling);else mn.insertBefore(w,mn.firstChild)}
var g=document.querySelector(".bp-guide");if(g&&!g.querySelector("details.bpf-g")){var t=g.querySelector("b.t"),ol=g.querySelector("ol");if(t&&ol){var d=document.createElement("details");d.className="bpf-g";var s=document.createElement("summary");s.textContent=t.textContent;var dv=document.createElement("div");dv.appendChild(ol);d.appendChild(s);d.appendChild(dv);t.remove();g.insertBefore(d,g.firstChild)}}
}catch(e){}},300)})})();
