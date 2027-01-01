/* BP Uncyclopedia layer: 全記事とトップページに、真顔のユーモアと編集部の寄り道を追加。公式設定・本文は書き換えない。 */
(function(){
"use strict";
var ASSET_VERSION="3065";
var HOME_NOTES=[
 "本日の珍事件：隠し場所を秘密にするため、まず隠し場所を書いた本を隠す必要が生じた。",
 "炊きあがりの匂いは、目覚まし時計より頼りになる場合がある。少なくとも、ねむボンには。",
 "仲間に貸したお気に入りの返却期限は「あとで」。これは遅延ではなく、本人のやさしさである。",
 "ほっぺの個体差は、順位をつけるために存在するのではない。編集部は表の見出しを修正した。",
 "「スレを食べる」とは読むこと。缶切りは不要である。"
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
 var ms=el("summary","","副編集長のひとこと");
 var mb=el("div","bpu-meeting-body");
 mb.append(
  el("p","","うむ、干し柿は隠しておくもの。だが、隠し場所を年代記に書いてしまっては、読者に見つけてくれと言っているようなものだ。"),
  el("p","bpu-conclusion","次からは、我輩の記憶の中にしまっておくことにする。")
 );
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

 var incidents=makeCard("ボン界・小事件簿");
 var incidentRows=[
  {url:"bp_g7-niji.html",title:"干し柿の隠し場所",copy:"にじボンは、隠し場所を「年代記の後ろ」と自分で明かしてしまった。秘密を守るため、まず発言を記録から隠す必要が生じた。"},
  {url:"bp_g3-kome.html",title:"炊きあがりの目覚まし",copy:"ねむボンは炊きあがりの匂いで起きる。目覚まし時計より先に炊飯器が仕事をしている。"},
  {url:"bp_g7-mogu.html",title:"米粒の帰還",copy:"もぐボンはほっぺについたごはんつぶを取って、ぱくっと食べる。落とし物として届ける前に解決してしまう。"},
  {url:"bp_g7-hyoe.html",title:"返却期限は「あとで」",copy:"ひょえボンはお気に入りを仲間に貸してあげる。返すのはあとでいいそうだ。貸出帳の返却期限欄だけが、いつまでも空欄である。"},
  {url:"bp_g3-bonchango.html",title:"「ことん」と「ラベルよし」",copy:"ねむボンの「ことん」と、にじボンの「ラベルよし」。短い言葉ほど、説明文が長くなることがある。"},
  {url:"bp_g7-niko.html",title:"企画が企画を呼ぶ",copy:"にこボンはひとつの企画から三つほど新しい案を思いつく。編集部は最初の企画を忘れないため、企画書に番号を振り始めた。"}
 ];
 incidentRows.forEach(function(item){
  var row=el("p","bpu-incident-row");
  row.appendChild(el("b","",item.title+"："));
  row.appendChild(document.createTextNode(item.copy+" "));
  var source=findEntry(item.url,rows);
  if(source)row.appendChild(linkTo({url:source[0],title:"資料を見る"},"bpu-incident-source"));
  incidents.appendChild(row);
 });
 incidents.appendChild(el("small","bpu-smallprint","※既存記事の記述をもとにした編集部の架空の再現である。"));
 grid.appendChild(incidents);

 var glossary=makeCard("かんづめちゃんねる語・初見の人のための誤解");
 glossary.appendChild(el("p","","「スレを食べる」と聞いた編集者は、缶切りを探し始めた。ここでいう「食べる」はスレを読むこと。食べたレスには「空き缶」の印がつく。"));
 glossary.appendChild(el("p","","説明を聞いた編集者は缶切りをしまった。空き缶の印を見て、今度は資源ごみの回収日を調べ始めた。"));
 var glossaryLink=findEntry("bp_g3-bonchango.html",rows);
 if(glossaryLink)glossary.appendChild(linkTo({url:glossaryLink[0],title:"用語の記事へ"},"bpu-incident-source"));
 glossary.appendChild(el("small","bpu-smallprint","用語の定義は記事本文に従う。ここは初見編集者の架空の反応である。"));
 grid.appendChild(glossary);
 extras.appendChild(grid);
 extras.appendChild(grid);

 var verdict=makeCard("ボン界の小さな審理");
 var cases=[
  ["争点：干し柿は秘密か","本人が保管場所を明かした時点で、秘密としての効力は失われた。ただし、本人が場所を移す可能性は残る。"],
  ["争点：炊飯器は目覚ましか","ねむボンが匂いで起きる事例がある。時計ではないが、起床に寄与していることは否定できない。"],
  ["争点：ごはんつぶは落とし物か","もぐボンが自ら回収して食べる場合、落とし物として届け出る前に案件が終了する。"]
 ];
 var selected=cases[(day+1)%cases.length];
 verdict.appendChild(el("b","",""+selected[0]));
 verdict.appendChild(el("p","",selected[1]));
 verdict.appendChild(el("span","bpu-mini-stamp","架空の審理・公式設定の追加ではない"));
 grid.appendChild(verdict);

 var scene=makeCard("編集部が見たことにした一場面");
 var scenes=[
  "もぐボンが食卓を見回し、「おかわり、いる？」と尋ねた。編集部は全員が手を挙げたため、記録係まで席を立った。",
  "ねむボンが炊きあがりの匂いで目を開けた。編集部は「起床」と記録したが、本人はまだ布団から出ていなかった。",
  "ひょえボンが「あとでいいよ」と言った。編集部は返却期限を「あとで」と記入した。期限欄として正しいかは別の話である。",
  "てれボンは「私」と書いて「わたくし」と読む。校閲係は読みを確認してから、原稿をそっと閉じた。"
 ];
 scene.appendChild(el("p","",scenes[(day+2)%scenes.length]));
 scene.appendChild(el("small","bpu-smallprint","※既存記事の要素を使った架空の場面。実際の発言記録ではない。"));
 grid.appendChild(scene);

 var noticeDetails=el("details","bpu-home-details");
 noticeDetails.appendChild(el("summary","","「食べる」の説明を聞いた編集者の、その後"));
 var nd=el("div","bpu-home-details-body");
 nd.append(
  el("p","","編集者は缶切りをしまい、スレを最初から読んだ。"),
  el("p","","途中で「空き缶」の印を見つけ、今度こそ缶が空になったのだと理解した。"),
  el("p","bpu-conclusion","用語の意味は理解した。缶切りの置き場所は、まだ分からない。")
 );
 noticeDetails.appendChild(nd);
 extras.appendChild(noticeDetails);

 var foot=el("details","bpu-home-details");
 var fs=el("summary","","にじボンの小さな追記");
 var fb=el("div","bpu-home-details-body");
 fb.append(
  el("p","","柿はよい。干し柿はさらによい。だが、隠し場所を年代記に書いてしまった件については、我輩にも反省の余地がある。"),
  el("p","","なお、年代記のどの巻かは、ここには書かぬ。前回の反省を踏まえた措置である。"),
  el("p","bpu-conclusion","この追記はにじボンの架空の余談であり、公式設定の追加ではない。")
 );
 foot.append(fs,fb);extras.appendChild(foot);
 after(box,extras);
}
function noteFor(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/ひょえボン/.test(t))return "ひょえボンは、お気に入りを仲間に貸してあげる。返却は急がなくてよいそうだ。貸出帳を作った編集部は、返却期限の欄に「あとで」と書いてよいのか悩んでいる。（編集部）";
 if(/もぐボン/.test(t))return "もぐボンは、ほっぺについたごはんつぶを取ってぱくっと食べる。編集部が落とし物の受付票を作る前に、落とし物は本人のもとへ戻った。（編集部）";
 if(/ねむボン/.test(t))return "ねむボンは、食べながら眠ってしまうこともある。編集部は食事中の校閲を避けることにした。原稿にホットミルクをこぼす危険があるためである。（編集部）";
 if(/にじボン/.test(t))return "にじボンは干し柿の隠し場所を「年代記の後ろ」と明かしている。秘密の保管場所を百科事典に載せるという、たいへん大胆な管理方法である。（編集部）";
 if(/おこボン/.test(t))return "おこボンは、困っている仲間を見つけると頼まれる前に動く。編集部が相談窓口の案内文を書き終えるころには、本人がもう解決に向かっていた。（編集部）";
 if(/にこボン/.test(t))return "にこボンは一つの企画から新しい案をいくつも思いつく。編集部は企画書に番号を振ったが、番号の付け方を改善する企画が新たに提案された。（編集部）";
 if(/てれボン/.test(t))return "てれボンの一人称は「私」と書いて「わたくし」。読みを確認せずに原稿を音読した校閲係は、二度目からは最初にふりがなを確認するようになった。（編集部）";
 if(/ほっぺ/.test(t))return "ほっぺには個体差がある。編集部は比較表を作ったが、順位をつける表ではないと三度も注記することになった。（編集部）";
 if(/米文化|米|ごはん/.test(t))return "新米の日、ねむボンは手伝いには間に合わなくても、炊きあがりの匂いで起きる。編集部はこれを「炊飯時刻に強い」と記録した。（編集部）";
 if(/かんづめちゃんねる語/.test(t))return "「スレを食べる」はスレを読むこと。初見の編集者は缶切りを用意したが、必要だったのは読む時間であった。（編集部）";
 if(/梵本の歴史|戦国/.test(t))return "ひょえボンが信長役をつとめた「戦国おしばい」の記録がある。編集部は配役表を確認したあと、台詞の欄に「ひょえ」と書き足したくなる衝動を抑えた。（編集部）";
 if(/夢|寝言|睡眠/.test(t))return "夢の記録は、目が覚めてから書く必要がある。編集部は記録用の紙を枕元に置いたが、朝には紙が枕の下へ移動していた。（編集部）";
 if(/ゲーム|遊び|娯楽/.test(t)||/娯楽/.test(c))return "遊びのルールを説明する資料は、遊び始める前に読むものとされる。編集部は説明を読み終えたところで、遊び方を忘れて最初に戻った。（編集部）";
 if(/音楽|歌|芸術/.test(t))return "曲の説明文を整えるため、編集部は何度も聴き直した。最後には説明文よりも、もう一度聴きたい曲の候補が増えていた。（編集部）";
 if(/地図|交通|電車|場所/.test(t))return "地図の縮尺を確かめた担当者は、紙面上の距離と実際の距離を混同しないよう、定規をしまってから出発した。（編集部）";
 if(/ボン玉|お金|仕事|買い物/.test(t))return "価格表は数字だけを見ても分からない。編集部は単位を確かめ、最後に「ボン」と書き忘れないよう赤丸をつけた。（編集部）";
 if(/おうち|家|住まい/.test(t))return "住まいの記事を読んだ編集部員は、間取り図の中に自分の机を描き足した。そこは資料室ではない。（編集部）";
 if(/自然|植物|動物/.test(t))return "自然を観察する担当者は、観察対象を驚かせないよう静かに近づいた。記録用紙の「観察者の声が大きい」という欄は空白のままである。（編集部）";
 return "本文に書かれた内容をひとつ選んで、別の角度から眺めるための余談である。公式設定を増やすものではない。（編集部）";
}
function inlineFor(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/ひょえボン/.test(t))return "（注：貸出帳の返却期限には「あとで」と記入された。期限を守る気がないのではなく、急がせるつもりがないのである。編集部は期限の欄を二つに分ける案を検討した。（編集部））";
 if(/もぐボン/.test(t))return "（注：ほっぺについたごはんつぶは、落とし物として届けられる前に本人が回収した。受付係は、届出のない解決事例として記録した。（編集部））";
 if(/ねむボン/.test(t))return "（注：食べながら眠ることがあるため、食事の感想は起きてから聞くことにした。回答は翌日になったが、本人は急いでいない。（編集部））";
 if(/にじボン/.test(t))return "（注：干し柿の隠し場所は「年代記の後ろ」と記録されている。年代記の担当者は、今日から本を開く前に干し柿の有無を確認することになった。（編集部））";
 if(/おこボン/.test(t))return "（注：相談を受ける前に解決へ向かうことがあるため、編集部は相談票に「本人がすでに動いている」の欄を追加した。（編集部））";
 if(/にこボン/.test(t))return "（注：企画案が三つに増えた。最初の企画を探している間に、四つ目が生まれた。（編集部））";
 if(/てれボン/.test(t))return "（注：「私」の読みは「わたくし」。校閲係はルビを確認してから、声に出さずに読み進めた。（編集部））";
 if(/ほっぺ/.test(t))return "（注：ほっぺの個体差を示す表に、優劣を示す欄はない。編集部が勝手に作ろうとしたため、表ごと差し戻された。（編集部））";
 if(/米文化|米|ごはん/.test(t))return "（注：炊きあがりの匂いで起きるねむボンのため、炊飯の開始時刻は食卓の予定だけでなく、起床の目安にもなっている。（編集部））";
 if(/かんづめちゃんねる語/.test(t))return "（注：「食べる」は読むこと。缶詰を開ける道具は不要である。空き缶の印を見た編集者は、今度は分別方法を調べ始めた。（編集部））";
 if(/梵本の歴史|戦国/.test(t))return "（注：信長役のひょえボンの写真を見た編集者は、配役表を二度確認した。役名よりも本人の表情のほうが印象に残ったらしい。（編集部））";
 if(/音楽|歌/.test(t))return "（注：曲名の表記を確かめるため、編集部は歌詞カードではなく、先に曲そのものを聴くことにした。（編集部））";
 if(/買い物|ボン玉|お金/.test(t))return "（注：合計金額には単位「ボン」を忘れずに付けること。無単位の数字は、編集部では価格なのか人数なのか分からない。（編集部））";
 return "（注：この項目の説明を一言でまとめる案が出た。内容を正確にするため、結局いつもの長さに戻った。（編集部））";
}
function inlineSecondFor(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/ひょえボン/.test(t))return "（注：お気に入りの貸出記録には「借りたボン：仲間」「返却予定：本人の気持ち次第」とある。これは編集部の架空の帳簿であり、実際の貸し借りを管理するものではない。（編集部））";
 if(/もぐボン/.test(t))return "（注：おにぎりの具を多めにする行為は、編集部の会計上「具材の増量」ではなく「仲間への気持ち」として記録された。会計係は困っている。（編集部））";
 if(/ねむボン/.test(t))return "（注：ホットミルクの温度を測る担当者は、温度計を見つめているうちに眠くなった。ねむボンのせいではない。（編集部））";
 if(/にじボン/.test(t))return "（注：本人は干し柿の場所を移すことを検討している。移動先を記録すると、また秘密ではなくなるため、編集部は筆を止めた。（編集部））";
 if(/おこボン/.test(t))return "（注：おこボンが怒っているとき、編集部はまず理由を聞く。理由を聞く前に勝手な解釈を載せることは、差し戻しの対象である。（編集部））";
 if(/にこボン/.test(t))return "（注：企画の数を数える担当者は、企画を数えるための一覧表を作成した。一覧表を作る企画が追加された。（編集部））";
 if(/てれボン/.test(t))return "（注：詩は急いで読まなくても逃げない。編集部はその言葉を受け、締切の確認だけは急ぐことにした。（編集部））";
 if(/ほっぺ/.test(t))return "（注：比較表の最後に「どのほっぺも本人のもの」と記された。編集部はその一文を太字にした。（編集部））";
 if(/米文化|米|ごはん/.test(t))return "（注：米の話を読んだ編集者は、昼食の献立を変更した。資料の影響としては、かなり分かりやすい部類である。（編集部））";
 if(/かんづめちゃんねる語/.test(t))return "（注：「空き缶」の印を見た人が、実際の缶を回収しようとした。用語集は、缶の分別方法を説明するページではない。（編集部））";
 if(/梵本の歴史|戦国/.test(t))return "（注：歴史の資料は、読む順番を守ると分かりやすい。編集部は年表を逆さに持っていた担当者に、まず向きを直してもらった。（編集部））";
 if(/音楽|歌/.test(t))return "（注：曲を聴くときは、再生ボタンを押す。編集部はこの基本を説明するために、説明書を一枚作った。（編集部））";
 return "（注：この項目の余談は、本文を読んだあとに読むと意味が通じる。本文を読まずに読むと、ただの余談である。（編集部））";
}
function addInlineAside(article,title,category,seed){
 if(article.querySelector(".bpu-inline-note"))return;
 var paragraphs=Array.prototype.slice.call(article.querySelectorAll("p")).filter(function(p){
  return !p.closest(".bpu-article-note,.bpu-meeting,.bpu-war,.bpu-inline-note,.bpu-article-extras")&&p.textContent.trim().length>24;
 });
 if(paragraphs.length<2)return;
 var positions=paragraphs.length>=7?[Math.floor(paragraphs.length*.27),Math.floor(paragraphs.length*.69)]:[Math.min(paragraphs.length-1,Math.max(1,Math.floor(paragraphs.length*.48)))];
 var used={};
 positions.forEach(function(pos,i){
  if(used[pos])return;used[pos]=true;
  var target=paragraphs[Math.min(paragraphs.length-1,Math.max(0,pos))];
  var copy=i===0?inlineFor(title,category,seed):inlineSecondFor(title,category,seed);
  var aside=el("p","bpu-inline-note",copy);
  aside.setAttribute("aria-label","編集部の架空の注釈");
  after(target,aside);
 });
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
function articleInsight(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/ひょえボン/.test(t))return {head:"貸出帳の返却期限",copy:"ひょえボンはお気に入りを仲間に貸してあげる。返すのはあとでいいそうだ。貸出帳の返却期限欄は「あとで」と書くしかない。しかも、その「あとで」を急かさないことが肝心である。"};
 if(/もぐボン/.test(t))return {head:"ごはんつぶの行方",copy:"ほっぺについたごはんつぶは、もぐボンが取ってぱくっと食べる。編集部が落とし物届を作る前に、本人の手で事件は解決している。"};
 if(/ねむボン/.test(t))return {head:"起床のきっかけ",copy:"炊きあがりの匂いで起きることがある。編集部は目覚まし時計の比較記事を書こうとしたが、炊飯器がすでに実績を出していた。"};
 if(/にじボン/.test(t))return {head:"秘密の保管場所",copy:"干し柿の隠し場所は「年代記の後ろ」。秘密を守るために隠したものを、本人が資料として公開してしまった。年代記の担当者は、ページをめくる前に確認することになった。"};
 if(/おこボン/.test(t))return {head:"相談窓口より先に",copy:"困っている仲間を見つけると、頼まれる前に動く。編集部が相談窓口の案内を作るころには、相談そのものが解決へ向かっている。案内板だけが取り残された。"};
 if(/にこボン/.test(t))return {head:"企画書の増殖",copy:"ひとつの企画から、次の案がいくつも生まれる。編集部は企画書に番号を付けたが、番号の付け方を改善する企画が新たに提案された。"};
 if(/てれボン/.test(t))return {head:"読み方の確認",copy:"一人称は「私」と書いて「わたくし」。詩は急いで読まなくても逃げない。編集部はその言葉を読み返し、校閲の速度を少し落とした。"};
 if(/ほっぺ/.test(t))return {head:"比較表の注意書き",copy:"ほっぺには色や感触の個体差がある。編集部が比較表を作ると、すぐに順位をつけたがる担当者が現れた。表の最初に「優劣を示すものではない」と大きく記した。"};
 if(/米文化|米|ごはん/.test(t))return {head:"炊飯時刻と起床時刻",copy:"新米の日、ねむボンは手伝いには間に合わなくても、炊きあがりの匂いで起きる。編集部は当日の作業分担表に「炊きあがりの確認」を加えた。"};
 if(/かんづめちゃんねる語/.test(t))return {head:"缶切りは不要",copy:"「スレを食べる」はスレを読むこと。食べたレスには「空き缶」の印が付く。初見の編集者は缶切りを探したが、必要だったのは読む時間であった。"};
 if(/梵本の歴史|戦国/.test(t))return {head:"配役表の確認",copy:"ひょえボンが信長役をつとめた「戦国おしばい」。配役表を確認した編集者は、歴史上の人物名と役者名を別の欄に書き分けた。混ぜると、台本の説明がややこしくなる。"};
 if(/夢|寝言|睡眠/.test(t))return {head:"夢の記録方法",copy:"夢の記録は目が覚めてから書く。編集部は枕元に帳面を置いたが、朝になると帳面が枕の下に移動していた。記録係は夢の内容より先に、帳面の移動経路を調べた。"};
 if(/音楽|歌/.test(t))return {head:"試聴と校閲",copy:"曲の説明文を整えるために何度も聴き直した結果、説明文の修正箇所より、もう一度聴きたい曲の候補が増えた。校閲係は再生リストを提出した。"};
 if(/地図|交通|電車|場所/.test(t))return {head:"地図の縮尺",copy:"地図の縮尺を確かめる担当者は、紙面上の距離と実際の距離を混同しないよう定規をしまった。現地へ向かうときは、地図を持って出た。"};
 if(/学校|幼稚園|保育/.test(t))return {head:"授業の準備",copy:"授業の流れを説明する図を作ったところ、図の読み方を説明する必要が生じた。編集部は図の横に、図の読み方の図を置いた。"};
 if(/ボン玉|お金|仕事|買い物/.test(t))return {head:"単位の確認",copy:"金額の数字には「ボン」を付ける。単位を書き忘れると、編集部では価格なのか人数なのか、ただの数字なのか分からなくなる。"};
 if(/自然|植物|動物/.test(t))return {head:"観察者の存在",copy:"自然を観察するときは、観察する側も環境の一部である。担当者はその事実を記録するため、観察対象に気づかれないよう自分の足音を記録した。"};
 return {head:"この記事の読みどころ",copy:"本文に書かれた内容をひとつ選び、別の角度から眺めるための編集部余談である。公式設定を勝手に増やすものではない。"};
}
function makeArticleExtras(title,category,seed){
 var section=el("section","bpu-article-extras");
 section.setAttribute("aria-label","記事内容に沿った架空の編集部余談");
 section.appendChild(el("p","bpu-article-kicker","EDITORIAL MARGINALIA / 余白のひとこと"));
 var insight=articleInsight(title,category,seed);
 var card=makeCard(insight.head);
 card.appendChild(el("p","",insight.copy));
 card.appendChild(el("span","bpu-mini-stamp","編集部余談・公式設定ではありません"));
 section.appendChild(card);
 return section;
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

 var extras=makeArticleExtras(title,category,seed);
 var nav=document.querySelector("nav.wp-pn");
 if(nav&&nav.parentNode){nav.parentNode.insertBefore(extras,nav);}
 else if(article.parentNode){article.parentNode.insertBefore(extras,article.nextSibling);}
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
