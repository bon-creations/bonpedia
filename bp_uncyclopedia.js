/* BP Uncyclopedia layer: 全記事とトップページに、真顔のユーモアと編集部の寄り道を追加。公式設定・本文は書き換えない。 */
(function(){
"use strict";
var ASSET_VERSION="3054";
var HOME_NOTES=[
 "本項目の重要性については、読者の判断に委ねられている。判断を保留しても、百科事典は壊れない。",
 "調査は慎重に行われた。なお、調査対象が何だったかについては、本文を読んで確認されたい。",
 "この項目を読み終えたところで、ただちに何かが変わるとは限らない。少なくとも、ページの長さは変わらない。",
 "専門的な知識がなくても読める。専門的な知識があっても、別の意味で楽しめる可能性がある。",
 "本項目は本日ここに選ばれた。選定理由は日付であり、審査委員会は設置されていない。"
];
var ARTICLE_NOTES=[
 "編集部は本項目を簡潔にまとめようとした。簡潔さについて議論しているうちに、議事録が長くなった。",
 "調査担当は資料を丁寧に読み返した。資料のほうも、そこまで読まれるとは思っていなかったであろう。",
 "本項目の重要性について編集部内で意見が分かれた。最後は「とりあえず載せよう」で一致した。",
 "記録係は「余計なことは書かない」と宣言した。なお、この宣言は余計なこととして記録された。",
 "校閲は慎重に行われた。最終確認の欄には「最終確認をもう一度」と書かれていた。",
 "本項目の調査中、担当者は見出しの数を数え始めた。数え終わる前に、見出しが増えた。"
];
var MEETINGS=[
 {agenda:"注釈は必要か",lines:["議長：注釈は必要だろうか。","記録係：必要です。いま必要だと思ったからです。","議長：それは理由というより感想である。"],end:"結論：注釈の必要性を記した注釈が追加された。"},
 {agenda:"本文を短くできるか",lines:["編集者：この項目は、もう少し短くできる。","校閲係：どこを削るのか。","編集者：その相談をするための会議を開こう。"],end:"結論：本文はそのまま、議事録だけが増えた。"},
 {agenda:"調査資料の整理",lines:["議長：資料を分類してほしい。","記録係：分類しました。分類名は「あとで考える」です。","議長：その箱がいちばん大きいのはなぜだ。"],end:"結論：分類名は次回の会議で検討する。"}
];
var CURIOSITIES=[
 {url:"bp_g3-kushami.html",title:"くしゃみ(ボン界)",why:"くしゃみの音まで、きちんと研究対象になっている。"},
 {url:"bp_g3-shakkuri.html",title:"しゃっくり(ボン界)",why:"止め方がボンごとに違う。統一見解はまだ遠い。"},
 {url:"bp_g3-hoppe.html",title:"ほっぺ(ボン界)",why:"ほっぺの話を一か所に集めた、たいへん重要な丸い研究。"},
 {url:"bp_g3-korokoro.html",title:"ころころ(ボン界)",why:"転がるという動きを、ここまで真面目に掘り下げる。"},
 {url:"bp_g20-korokorozaka.html",title:"ころころ坂(いろどり町)",why:"坂にも歴史とマナーがある。転がる前に読んでおきたい。"},
 {url:"bp_g3-bonchango.html",title:"かんづめちゃんねる語(ボン界)",why:"おつボンや安価など、独自の言葉が丁寧に整理されている。"},
 {url:"bp_g4-yume.html",title:"夢・寝言・癖・夢中・幸せ",why:"眠っている間の発言まで、資料として残されている。"}
];
var FEATURED=[
 {url:"bp_g3-aruaru.html",title:"ボンあるある(ボン界)",why:"日々の小さな出来事を集めた、身近で奥深い一冊。"},
 {url:"bp_g3-zatsugaku.html",title:"雑学(ボン界)",why:"知っても生活は変わらないかもしれないが、話の種にはなる。"},
 {url:"bp_g3-hoppe.html",title:"ほっぺ(ボン界)",why:"読了後、ほっぺへの敬意が少し増す可能性がある。"}
];
var RANKINGS=[
 ["机の上で行方不明になった付箋","貼った本人が、貼った場所を探している。"],
 ["『あとで読む』と言われた記事","あとで、がいつ来るかは未定。"],
 ["会議で増えた新しい議題","議題を減らす議題も追加された。"],
 ["校閲担当が見直した回数","最後の一回が、いちばん長い。"]
];
function el(tag,cls,value){
 var node=document.createElement(tag);
 if(cls)node.className=cls;
 if(value!==undefined&&value!==null)node.textContent=value;
 return node;
}
function after(node,newNode){
 if(node&&node.parentNode)node.parentNode.insertBefore(newNode,node.nextSibling);
}
function dayNumber(){
 var d=new Date();
 return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
}
function hashText(value){
 var n=0,s=String(value||"");
 for(var i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))>>>0;
 return n;
}
function indexRows(){
 return Array.isArray(window.BP_INDEX)?window.BP_INDEX.filter(function(r){return r&&r[0]&&r[1]}):[];
}
function findEntry(url,rows){
 for(var i=0;i<rows.length;i++)if(String(rows[i][0]).split("#")[0]===url)return rows[i];
 return null;
}
function makeCard(title){
 var card=el("section","bpu-home-card");
 card.appendChild(el("h3","",title));
 return card;
}
function linkTo(entry,cls){
 var a=el("a",cls||"",entry.title);
 a.href=entry.url||entry[0];
 return a;
}
function addFootnoteMaze(host){
 var d1=el("details","bpu-footnote");
 var s1=el("summary","","脚注1：ここでいう「編集部」とは？");
 var b1=el("div","bpu-footnote-body");
 b1.appendChild(el("p","","このページの余談を考えた人々の総称である。個人名を出すと、次の議題が増える。"));
 var d2=el("details","bpu-footnote");
 var s2=el("summary","","脚注2：では、議題とは？");
 var b2=el("div","bpu-footnote-body");
 b2.appendChild(el("p","","会議で話す内容である。なお、議題を決める会議の議題も存在する。"));
 var d3=el("details","bpu-footnote");
 var s3=el("summary","","脚注3：会議はいつ終わる？");
 var b3=el("div","bpu-footnote-body");
 b3.appendChild(el("p","","記録係が「以上」と書いたときである。ただし、追記が入る場合がある。"));
 var d4=el("details","bpu-footnote");
 var s4=el("summary","","脚注4：追記は誰がする？");
 var b4=el("div","bpu-footnote-body");
 b4.appendChild(el("p","bpu-footnote-end","記録係である。記録係は現在、脚注5を書いている。"));
 d4.append(s4,b4);b3.appendChild(d4);d3.append(s3,b3);b2.appendChild(d3);d2.append(s2,b2);b1.appendChild(d2);d1.append(s1,b1);host.appendChild(d1);
}
function addHome(){
 if(document.querySelector(".bpu-portal"))return;
 var head=document.querySelector("header#top");
 if(!head)return;
 var rows=indexRows();
 if(!rows.length)return;
 var day=dayNumber();
 var item=rows[((day%rows.length)+rows.length)%rows.length];
 var box=el("section","bpu-portal");
 box.setAttribute("aria-labelledby","bpu-title");
 var kicker=el("p","bpu-kicker","BONPEDIA SIDE NOTES / 編集部の寄り道");
 var det=el("details","bpu-fold");det.open=true;
 var sm=el("summary","");
 var h=el("h2","","本日の寄り道");h.id="bpu-title";sm.appendChild(h);
 var p=el("p","bpu-lead","この百科事典には、知識を得るための入口と、知識とは関係のない場所へ迷い込む入口がある。後者も、だいたい同じくらい立派に整備されている。");
 var a=linkTo({url:item[0],title:item[1]},"bpu-item");a.textContent=item[1]+" を読んでみる";
 var note=el("p","bpu-note",HOME_NOTES[day%HOME_NOTES.length]);
 var stamps=el("div","bpu-stamps");
 stamps.append(el("span","bpu-stamp","本文：資料"),el("span","bpu-stamp","余談：編集部の寄り道"),el("span","bpu-stamp","脱線：想定内"));
 det.append(sm,p,a,note,stamps);
 var meeting=el("details","bpu-meeting");
 var ms=el("summary","","編集部の会議録（本日の議題）");
 var mb=el("div","bpu-meeting-body");
 mb.append(el("p","","議題：Bonpediaにユーモアは必要か。"),el("p","","結論：必要かどうかを議論するため、まずユーモアを追加した。"),el("p","bpu-conclusion","以上。なお、会議はまだ続いている。"));
 meeting.append(ms,mb);
 box.append(kicker,det,meeting);
 after(head,box);

 var extras=el("section","bpu-home-extras");
 extras.setAttribute("aria-labelledby","bpu-home-extras-title");
 extras.appendChild(el("h2","","編集部の寄り道掲示板"));
 extras.appendChild(el("p","bpu-home-intro","ここから先は、百科事典としての必要性を編集部が十分に説明できなかった企画である。なお、説明できないことと、掲載しないことは別である。"));
 var grid=el("div","bpu-home-grid");

 var curious=makeCard("今月の珍項目");
 var c=CURIOSITIES[day%CURIOSITIES.length];
 var cr=findEntry(c.url,rows);
 if(cr){
  var ca=linkTo({url:cr[0],title:cr[1]},"bpu-curio-link");
  curious.appendChild(ca);
  curious.appendChild(el("p","",c.why));
  curious.appendChild(el("small","","選定理由：編集部が気になったため。審査委員会は不在。"));
 }else{
  curious.appendChild(el("p","","珍項目の選定会議は、資料不足により延期された。"));
 }
 curious.appendChild(el("span","bpu-mini-stamp","珍項目・自薦"));
 grid.appendChild(curious);

 var featured=makeCard("秀逸な記事（編集部の自薦）");
 var fe=FEATURED[day%FEATURED.length];
 var fr=findEntry(fe.url,rows);
 if(fr){
  featured.appendChild(linkTo({url:fr[0],title:fr[1]},"bpu-curio-link"));
  featured.appendChild(el("p","",fe.why));
 }
 featured.append(el("span","bpu-mini-stamp","秀逸認定：編集部のみ"),el("span","bpu-mini-stamp","異議申立：受理後に検討"));
 grid.appendChild(featured);

 var ranking=makeCard("本日の謎ランキング");
 ranking.appendChild(el("p","","統計の出典：編集部の机の上。標本数：だいたい。"));
 var list=el("ol","bpu-ranking");
 for(var r=0;r<3;r++){
  var rank=RANKINGS[(day+r)%RANKINGS.length];
  var li=el("li","");
  li.appendChild(el("span","",rank[0]+"。"+rank[1]));
  list.appendChild(li);
 }
 ranking.appendChild(list);
 ranking.appendChild(el("small","bpu-smallprint","※実測値ではない。順位は日替わりで変動する。"));
 grid.appendChild(ranking);

 var citations=makeCard("要出典の掲示板");
 citations.appendChild(el("p","","「編集部が会議を長引かせた」「付箋が増殖した」などの記述には、厳密な出典が必要である。"));
 citations.appendChild(el("p","","出典候補：記録係の記憶、机の上のメモ、会議後に残されたお菓子の袋。"));
 citations.appendChild(el("span","bpu-mini-stamp","要出典（冗談）"));
 citations.appendChild(el("p","bpu-smallprint","この札は編集部の冗談にのみ適用される。Bonpediaの正式設定や事実記述への出典表示ではない。"));
 grid.appendChild(citations);
 extras.appendChild(grid);

 var war=el("details","bpu-home-details");
 var ws=el("summary","","編集合戦：記事名に「ボン界」と付けるべきか");
 var wb=el("div","bpu-home-details-body");
 wb.append(el("p","","編集者A：付けたほうが検索しやすい。"),el("p","","編集者B：全部に付けると、一覧が似た名前だらけになる。"),el("p","","校閲係：まず、どちらの意見にも出典を付けてほしい。"),el("p","bpu-conclusion","結論：この記事の編集合戦は再現であり、実際の編集履歴ではない。題名は現状維持。"));
 war.append(ws,wb);extras.appendChild(war);

 var foot=el("details","bpu-home-details");
 var fs=el("summary","","脚注の迷宮：読み始める前に、出口を確認してください");
 var fb=el("div","bpu-home-details-body");
 fb.append(el("p","","脚注を読むと、別の脚注が現れることがある。これは仕様であり、故障ではない。"));
 addFootnoteMaze(fb);
 foot.append(fs,fb);extras.appendChild(foot);
 after(box,extras);
}
function noteFor(title,category,seed){
 if(/ほやほや|おくるみ|ほっぺ/.test(title))return "担当者は観察記録をつけようとしたが、記録用紙に「かわいい」の欄がなかったため、欄を増やした。（編集部）";
 if(/食|ごはん|料理|おにぎり|喫茶|食堂|おやつ/.test(title))return "食べ物の資料を調べた担当は、資料を食べずに確認するという難題を乗り越えた。おそらく。（編集部）";
 if(/ひょえ|おこ|にこ|もぐ|ねむ|てれ|にじ|プロフィール/.test(title))return "本人への聞き取りを予定したが、本人がすでに記事の中にいたため、ひとまず本人確認だけ済ませた。（編集部）";
 if(/Bonpedia|編集部|原文ママ|設定検討/.test(title))return "Bonpediaについての記事を編集していると、記事を編集する記事が必要になった。こうして記事が増えた。（編集部）";
 if(/国|地理|交通|地図|島|町/.test(title))return "地図担当は方角を確認した。確認のために地図を回した結果、全員が別の方向を向いた。（編集部）";
 if(/娯楽|ゲーム|あそび|音楽|歌|番組/.test(title)||/娯楽/.test(category))return "娯楽の調査に夢中になり、会議の開始時間を忘れた。会議は娯楽の一種として扱われた。（編集部）";
 if(/1\. ボンについて|ボンの一生/.test(category))return "資料を照合したところ、資料の数が増えた。編集部はこれを「調査の成果」と呼んでいる。（編集部）";
 return ARTICLE_NOTES[seed%ARTICLE_NOTES.length];
}
function makeArticleWar(seed){
 var choices=[
  {topic:"見出しの長さ",a:"編集者A：見出しは短いほうがよい。",b:"編集者B：何の見出しか分からなくなる。",c:"校閲係：見出しの長さを測る定規を発注します。"},
  {topic:"注釈の位置",a:"編集者A：注釈は本文の近くに。",b:"編集者B：脚注にまとめたほうが読みやすい。",c:"記録係：注釈の置き場所を決める注釈が必要です。"},
  {topic:"句読点の数",a:"編集者A：読点が多い気がする。",b:"編集者B：少ないと息継ぎができない。",c:"議長：全員、一度深呼吸してから再検討しよう。"}
 ];
 var w=choices[seed%choices.length];
 var d=el("details","bpu-war");
 var s=el("summary","","編集合戦の記録（再現・本文への影響なし）");
 var body=el("div","bpu-war-body");
 body.append(el("p","","争点："+w.topic+"。"),el("p","",w.a),el("p","",w.b),el("p","",w.c),el("p","bpu-conclusion","結論：双方が疲れたため、現状維持となった。"));
 d.append(s,body);
 return d;
}
function addArticle(){
 var file=location.pathname.split("/").pop()||"";
 if(!/^bp_.*\.html$/i.test(file))return;
 var article=document.querySelector(".wp-article");
 if(!article||article.getAttribute("data-bpu-ready")==="1")return;
 var rows=indexRows();
 var entry=findEntry(file,rows);
 var header=document.querySelector("header#top h1")||document.querySelector("h1");
 var title=entry&&entry[1]?entry[1]:(header?header.textContent.trim():file.replace(/\.html$/,""));
 var category=entry&&entry[2]?entry[2]:"";
 var seed=(hashText(title)+dayNumber())>>>0;
 var note=el("section","bpu-article-note");
 note.setAttribute("aria-label","編集部の余談");
 var kicker=el("p","bpu-article-kicker","編集部注 / SIDE NOTE");
 var heading=el("h3","","本日の余談");
 var copy=el("p","",noteFor(title,category,seed));
 var stamps=el("div","bpu-stamps");
 stamps.append(el("span","bpu-stamp","独自研究：余談のみ"),el("span","bpu-stamp","要出典：この余談のみ"),el("span","bpu-stamp","信頼度：冗談としては高い"));
 var disclaimer=el("p","bpu-disclaimer","※この欄は編集部の余談であり、本文の正式設定や記述内容を書き換えるものではない。「要出典」も余談に付けた冗談の札である。");
 note.append(kicker,heading,copy,stamps,disclaimer);
 var intro=article.querySelector(".gl-lead.zintro")||article.querySelector(".wp-lead, .wp-leadp, .bp-lead-quote, blockquote");
 if(intro)after(intro,note);else article.insertBefore(note,article.firstChild);

 var meetingData=MEETINGS[seed%MEETINGS.length];
 var meeting=el("details","bpu-meeting");
 meeting.setAttribute("aria-label","編集部の架空の会議録");
 var summary=el("summary","","編集会議の議事録（本文とは別室）");
 var body=el("div","bpu-meeting-body");
 body.append(el("p","","議題："+meetingData.agenda+"。"));
 var list=el("ul","");
 meetingData.lines.forEach(function(line){list.appendChild(el("li","",line));});
 body.append(list,el("p","bpu-conclusion",meetingData.end));
 meeting.append(summary,body);

 var nav=document.querySelector("nav.wp-pn");
 var target=nav&&nav.parentNode?nav:article;
 var war=makeArticleWar(seed);
 if(nav&&nav.parentNode){nav.parentNode.insertBefore(meeting,nav);nav.parentNode.insertBefore(war,nav);}
 else if(article.parentNode){article.parentNode.insertBefore(meeting,article.nextSibling);after(meeting,war);}
 article.setAttribute("data-bpu-ready","1");
 document.documentElement.setAttribute("data-bpu-active","true");
}
function init(){
 loadStylesheet();
 var file=location.pathname.split("/").pop()||"";
 if(/^bp_.*\.html$/i.test(file)){addArticle();return;}
 if(file==="bonpedia.html"||file===""){addHome();return;}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
