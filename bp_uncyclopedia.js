/* BP Uncyclopedia layer: 全記事とトップページに、真顔のユーモアと編集部の寄り道を追加。公式設定・本文は書き換えない。 */
(function(){
"use strict";
var ASSET_VERSION="3058";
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

 var notice=makeCard("編集部からの重要ではないお知らせ");
 var bulletin=[
  "重要：資料室の付箋は食べられません。以前この注意書きが必要になった経緯について、編集部は説明を控えている。",
  "お知らせ：本日の会議は終了しました。なお、会議終了後の会議が始まっています。",
  "資料の持ち出しは自由です。ただし、持ち出した資料をどこへ置いたか忘れた場合、編集部は一緒に探します。",
  "編集部は現在、原稿の誤字を探しています。誤字を見つけた方は、誤字の場所を忘れる前にお知らせください。"
 ];
 notice.appendChild(el("p","",bulletin[day%bulletin.length]));
 notice.appendChild(el("small","bpu-smallprint","発行：編集部広報係／広報係の所在：現在確認中"));
 notice.appendChild(el("span","bpu-mini-stamp","重要度：低・態度：大"));
 grid.appendChild(notice);

 var memo=makeCard("校閲担当の机に残されていたメモ");
 var memos=[
  "・本文を読む\n・誤字を探す\n・付箋を貼る\n・付箋を探す\n・最初に戻る",
  "『このページには余計なことを書かない』と書かれたメモの下に、余計なことが十二件あった。",
  "本日の進捗：見出しを確認。見出しの数を確認。数えた数を確認。数え直す予定。",
  "『あとでやる』と書かれたメモが三枚。どれが最新かを決める会議を予定。"
 ];
 memo.appendChild(el("p","bpu-memo-copy",memos[(day+1)%memos.length]));
 memo.appendChild(el("small","bpu-smallprint","※実際の編集部員の机を撮影したものではない。机そのものも架空である。"));
 grid.appendChild(memo);

 var noticeDetails=el("details","bpu-home-details");
 noticeDetails.appendChild(el("summary","","読者への注意：この先、特に重要ではありません"));
 var nd=el("div","bpu-home-details-body");
 nd.append(el("p","","この先を読んでも、資格・免許・称号は取得できない。読了証明書も発行されない。"),el("p","","ただし、読み終えたという事実は残る。記録するかどうかは読者に委ねられる。"),el("p","bpu-conclusion","編集部より：ここまで読んだ方は、もう編集部の一員のような顔をしてよい。名札は各自で用意すること。"));
 noticeDetails.appendChild(nd);
 extras.appendChild(noticeDetails);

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
 var t=String(title||""),c=String(category||"");
 if(/ひょえボン|ひょえ/.test(t))return "ひょえボンに確認したところ、返事は「ひょえ！？」であった。編集部はこれを肯定とも驚きとも解釈できず、議事録を二冊に分けた。（編集部）";
 if(/おこボン|おこ/.test(t))return "担当者は慎重に質問を選んだ。最初の質問が終わる前に、質問の仕方について指導を受けた。（編集部）";
 if(/にこボン|にこ/.test(t))return "本項目の確認作業では、笑顔の記録欄が不足した。記録係は欄を増やし、用紙が足りなくなった。（編集部）";
 if(/もぐボン|もぐ/.test(t))return "資料の確認中、試食の必要性が議題に上がった。必要性を検討するための試食は、検討の結果、二度行われた。（編集部）";
 if(/ねむボン|ねむ/.test(t))return "校閲担当は「ここは見落とせない」と書き残した。その次の行には、きれいな寝息の記録が残っている。（編集部）";
 if(/てれボン|てれ/.test(t))return "担当者は本項目を褒める文章を三案用意した。どれも本人に見せる段階で赤面し、提出が延期された。（編集部）";
 if(/にじボン|にじ/.test(t))return "副編集長に確認を依頼したところ、説明が始まった。終了予定時刻を尋ねた記録は、なぜか脚注に移された。（編集部）";
 if(/ほやほや|おくるみ|ほっぺ/.test(t))return "ボンについて全部書こうとした担当は、途中でおなかが空いて、ぷるぷるしながら帰った。原稿は机に残された。（編集部）";
 if(/米|ごはん|料理|おにぎり|喫茶|食堂|おやつ|食文化|食べ物/.test(t))return "食文化の資料を調べた担当は、資料を食べずに確認するという難題に直面した。なお、確認後の感想欄だけ妙に充実している。（編集部）";
 if(/戦国|合戦|武将|城|歴史/.test(t)||/歴史/.test(c))return "担当者は年表を作成した。出来事の順番を確かめるため、年表を左から右へ読み、念のため右から左へも読んだ。（編集部）";
 if(/夢|寝言|睡眠|眠り/.test(t))return "夜間の資料確認は静かに進められた。最後に提出された報告書には、内容ではなく枕の感想が記されていた。（編集部）";
 if(/名前|言葉|文字|方言|会話/.test(t))return "用語の統一を目指した会議では、まず「統一」という言葉の意味を確認することになった。会議は予定より長引いた。（編集部）";
 if(/国|地理|交通|地図|島|町|地域/.test(t))return "地図担当は方角を確認した。確認のために地図を回した結果、全員が別の方向を向いた。（編集部）";
 if(/学校|幼稚園|保育|勉強|授業|教育/.test(t))return "担当者は授業の流れを図にした。矢印が増えすぎたため、図の読み方を説明する授業が追加された。（編集部）";
 if(/ゲーム|あそび|音楽|歌|番組|娯楽|芸術/.test(t)||/娯楽/.test(c))return "娯楽の調査に夢中になり、会議の開始時間を忘れた。会議は娯楽の一種として扱われた。（編集部）";
 if(/体|身体|本能|命|成長|生まれ/.test(t))return "観察記録は丁寧につけられた。記録係は最後に「記録係の観察記録」も必要だと気づき、用紙を追加した。（編集部）";
 if(/Bonpedia|編集部|原文ママ|設定検討/.test(t))return "Bonpediaについての記事を編集していると、記事を編集する記事が必要になった。こうして記事が増えた。（編集部）";
 return ARTICLE_NOTES[seed%ARTICLE_NOTES.length];
}
function inlineFor(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/ほっぺ|ほやほや|おくるみ/.test(t))return "（注：観察担当は「記録用紙に『かわいい』の欄がない」と報告した。編集部は欄を追加するか、用紙そのものを丸くするかで協議中。（編集部））";
 if(/食|米|ごはん|料理|おやつ|喫茶|食堂/.test(t))return "（注：資料を読み終えた担当者は、内容をよく理解した様子で昼食へ向かった。理解度と食欲の関係は、現在調査中。（編集部））";
 if(/ひょえ/.test(t))return "（注：ここで「ひょえ」と記録された箇所は、誤植ではなく編集部が聞き取った音声の再現である。再現の正確さについては審査中。（編集部））";
 if(/戦国|歴史|武将|合戦/.test(t))return "（注：資料担当は歴史の流れを整理した。整理した資料の束が新たな歴史を作り始めたため、棚を一段増設した。（編集部））";
 if(/夢|寝言|睡眠|眠り/.test(t))return "（注：夜間校閲の担当者は「誤字はない」と報告した。報告書に誤字が三つあったが、本人は熟睡していた。（編集部））";
 if(/国|地図|交通|町|地域/.test(t))return "（注：地図上の位置を確認するため、担当者全員が地図の周りに集まった。地図が見えなくなった。（編集部））";
 if(/言葉|名前|文字|方言/.test(t))return "（注：用語集に新しい言葉を追加した担当は、その言葉の説明を書くために、さらに三つの言葉を追加した。（編集部））";
 if(/ゲーム|音楽|娯楽|遊び|番組/.test(t)||/娯楽/.test(c))return "（注：担当者は調査のために遊び始めた。調査終了の合図を出す係も、遊びに参加していた。（編集部））";
 var pool=[
  "（注：この段落を読み終えた担当者は、深くうなずいた。何に納得したのかは、記録に残っていない。（編集部））",
  "（注：担当者は「あとで確認」と付箋を貼った。付箋のほうが先に確認され、担当者はまだ確認されていない。（編集部））",
  "（注：この箇所の校閲には三人が参加した。三人とも同じ箇所に赤字を入れ、赤字の数だけが増えた。（編集部））",
  "（注：本文を短くする案が提出された。案の説明が長かったため、今回は見送られた。（編集部））"
 ];
 return pool[seed%pool.length];
}
function addInlineAside(article,title,category,seed){
 if(article.querySelector(".bpu-inline-note"))return;
 var paragraphs=Array.prototype.slice.call(article.querySelectorAll("p")).filter(function(p){
  return !p.closest(".bpu-article-note,.bpu-meeting,.bpu-war,.bpu-inline-note")&&p.textContent.trim().length>24;
 });
 if(paragraphs.length<2)return;
 var target=paragraphs[Math.min(paragraphs.length-1,Math.max(1,Math.floor(paragraphs.length*.42)))];
 var aside=el("p","bpu-inline-note",inlineFor(title,category,seed));
 aside.setAttribute("aria-label","編集部の架空の注釈");
 after(target,aside);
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
 addInlineAside(article,title,category,seed);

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
function loadStylesheet(){
 var existing=document.querySelector('link[href*="bp_uncyclopedia.css"]');
 if(existing)return;
 var link=document.createElement("link");
 link.rel="stylesheet";
 link.href="bp_uncyclopedia.css?v="+ASSET_VERSION;
 link.setAttribute("data-bpu-style","true");
 (document.head||document.documentElement).appendChild(link);
}
function init(){
 loadStylesheet();
 var file=location.pathname.split("/").pop()||"";
 if(/^bp_.*\.html$/i.test(file)){addArticle();return;}
 if(file==="bonpedia.html"||file===""){addHome();return;}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
