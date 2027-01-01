/* BP Uncyclopedia layer: 本文は変えず、根拠のある余白だけを選んで添える。 */
(function(){
"use strict";
var ASSET_VERSION="3077";
var HOME_NOTES=[
 "本日の珍事件：隠し場所を秘密にするため、まず隠し場所を書いた本を隠す必要が生じた。",
 "炊きあがりの匂いは、目覚まし時計より頼りになる場合がある。少なくとも、ねむボンには。",
 "仲間に貸したお気に入りの返却期限は「あとで」。これは遅延ではなく、本人のやさしさである。",
 "ほっぺの個体差は、順位をつけるために存在するのではない。編集部は表の見出しを修正した。",
 "「スレを食べる」とは読むこと。缶切りは不要である。"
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

 var curious=makeCard("本日の珍項目");
 var c=CURIOSITIES[day%CURIOSITIES.length];
 var cr=findEntry(c.url,rows);
 if(cr){
  var ca=linkTo({url:cr[0],title:cr[1]},"bpu-curio-link");
  curious.appendChild(ca);
  curious.appendChild(el("p","",c.why));
  curious.appendChild(el("small","","選定理由：切り口の面白さと、資料としての読みごたえ。"));
 }else{
  curious.appendChild(el("p","","珍項目の選定会議は、資料不足により延期された。"));
 }
 curious.appendChild(el("span","bpu-mini-stamp","本日の寄り道候補"));
 grid.appendChild(curious);

 var featured=makeCard("秀逸な記事（編集部の自薦）");
 var fe=FEATURED[day%FEATURED.length];
 var fr=findEntry(fe.url,rows);
 if(fr){
  featured.appendChild(linkTo({url:fr[0],title:fr[1]},"bpu-curio-link"));
  featured.appendChild(el("p","",fe.why));
 }
 featured.appendChild(el("span","bpu-mini-stamp","編集部のおすすめ"));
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

 after(box,extras);
}
function articleInsight(title,category,seed){
 var t=String(title||""),c=String(category||"");
 if(/仕事\(選び方/.test(t))return {head:"おつボンの帰宅支援",copy:"もぐボンはみんなのお米、おこボンはひょえボンへのおやつ、てれボンは本、にじボンは帳面。アルバイト代の使い道には、それぞれの大切なものが表れている。さらに、疲れて帰った仲間には、ひょえボンから「おつボン」と肩トントン、おにぎり、ぴよの貸し出しまで。給与明細には載らない、なかなか手厚い帰宅支援である。"};

 if(/ちびボン期/.test(t))return {head:"おつかいの帰り道",copy:"ちびボン期の初めてのおつかいでは、頼まれた品を忘れないよう口に出して歩く。帰ってくると品物がひとつ増えていることもあるが、買い間違いではなく、おまけである。買い物メモには、予定外の一品も記録しておこう。"};
 if(/のびのびボン期/.test(t))return {head:"できることが増えても",copy:"のびのびボン期には、ほやほやボンのおくるみを直したり、子守うたを歌ったり、自分のおにぎりを分けようとしたりする。お世話が上手にできたら、頭をなでてほしい。頼もしくなっても、ほめてもらううれしさは別腹なのだ。"};
 if(/おとなボン期/.test(t))return {head:"貸出カードの一行目",copy:"図書館のしおりボンは、初めて本を借りるボンに、借りた本の名前が一行ずつ増えていく小さなカードをすすめる。最初の一冊を選ぶ時間も、返したあとにカードを見返す時間も、本を読む楽しみの一部になっている。なお、ビスケットはひそひそ声でひとつだけ。"};
 if(/べてらんボン期/.test(t))return {head:"ポケットのあめ玉",copy:"べてらんボン期のボンは、頑張った子や泣いている子に、ポケットのあめをあげることがある。自分でこっそり食べることもある。ポケットの中身が減っていても、誰へのごほうびだったのかは、本人に聞かないと分からない。"};
 if(/おだやかボン期/.test(t))return {head:"雲に名前をつける",copy:"おだやかボン期には、空の雲の形に名前をつけるのを楽しむボンもいる。雲は名づけ会議が終わるまで待ってくれないので、見つけたら早めに考えるのがよい。空の観察は、のんびりしているようで意外と忙しい。"};
 if(/りりボン/.test(t))return {head:"おそろいの髪飾り",copy:"りりの髪飾りはおにぎりの形。ひょえの目玉焼きの形のクリップと、ららボンから贈られたもの同士である。形は違っても、贈ってくれた人と大切にしている気持ちがおそろいなのだ。"};
 if(/ひょえボンの友だち/.test(t))return null;
 if(/ひょえボン/.test(t))return {head:"返却期限は「あとで」",copy:"ひょえボンはお気に入りを仲間に貸し、返すのはあとでよいと伝える。貸したものを急かさないところまで含めて、ひょえボンらしい貸し方である。"};
 if(/もぐボン/.test(t))return {head:"ごはんつぶの行方",copy:"ほっぺについたごはんつぶは、もぐボンが取ってぱくっと食べる。落とし物として届ける前に、本人のところへ帰ってしまう。"};
 if(/ねむボン/.test(t))return {head:"炊きあがりの目覚まし",copy:"ねむボンは、炊きあがりの匂いで目を覚ますことがある。目覚まし時計の音ではなく、ごはんの香りが起床の合図になるあたり、ねむボンらしい。"};
 if(/にじボン/.test(t))return {head:"秘密の保管場所",copy:"干し柿の隠し場所は「年代記の後ろ」。秘密を守ろうとして、肝心の場所を資料に残してしまった。年代記を読む者にとっては、思いがけない手がかりである。"};
 if(/おこボン/.test(t))return {head:"頼まれる前に動く",copy:"困っている仲間を見つけると、頼まれる前に動く。相談の手順を整えるより先に、本人がもう行動を始めていることがありそうだ。"};
 if(/にこボン/.test(t))return {head:"ひとつの案から、次の案へ",copy:"にこボンはひとつの企画から、新しい案をいくつも思いつく。最初の案を形にしている途中で、次の案にも芽が出ている。"};
 if(/てれボン/.test(t))return {head:"「私」の読み方",copy:"てれボンの一人称は「私」と書いて「わたくし」。文字だけで読み飛ばさず、本人の声や言葉の選び方まで確かめたいところである。"};
 if(/きらきらボン期/.test(t))return {head:"身長計では分からない成長",copy:"ボンは成長しても二頭身の姿が変わらない。そのため、身長計の前に立っても、きらきらボン期かどうかは判断できない。成長段階は、しぐさや言葉、できることから見ていく。"};
 if(/ボン.?言葉/.test(t))return {head:"名前の「ボン」は人数ではない",copy:"ひょえボンやにじボンの「ボン」は、名前の一部である。名前に「ボン」が付いていても、持ち主が二体になるわけではない。辞書には載せておきたいが、説明するほど当たり前でもある。"};
 if(/ほっぺ/.test(t))return {head:"比べるためではなく、知るために",copy:"ほっぺには色や感触の個体差がある。違いを記録することはできても、どれが上かを決める話ではない。編集部の比較表も、最後は観察の記録として使うのがよさそうだ。"};
 if(/米文化|米|ごはん/.test(t))return {head:"炊飯時刻と起床時刻",copy:"炊きあがりの匂いで起きるねむボンにとって、炊飯器は食事の準備だけでなく、目覚めの合図にもなっている。台所の予定表に、起床の目安まで書き込めそうだ。"};
 if(/かんづめちゃんねる語/.test(t))return {head:"缶切りは不要",copy:"「スレを食べる」は、スレを読むこと。読んだレスには「空き缶」の印が付く。言葉の意味を知らずに聞くと、たしかに台所の道具を探したくなる。"};
 if(/歴史の人物と役者|梵本の歴史|戦国/.test(t))return {head:"歴史上の人物と、演じる役者",copy:"のぶながボンの人物像は、記録した時代や書き手によって語られ方が異なる。舞台で演じるときも、ひとつの評判だけで人物を決めつけず、いくつもの資料を見比べたい。ひょえボンが信長役を務めた「戦国おしばい」も、その人物に出会う別の入口である。"};
 if(/民族音楽/.test(t))return {head:"旅先から持ち帰る旋律",copy:"おわけっこ会では、ある国のメロディを、別の国のボンが自分たちの楽器で弾き直すことがある。元の曲と少し違う響きになっても、それは間違いではなく、旅先で受け取った音楽が新しい土地の音色をまとった姿なのだ。"};
 if(/音楽と歌|音楽|歌/.test(t))return {head:"曲を聴いてから書く",copy:"曲の説明を書くときは、題名や歌詞だけでなく、実際の音を聴いて確かめたい。説明文を整えているうちに、もう一度聴きたい曲が増えることもある。"};
 if(/地図|交通|電車|場所/.test(t))return {head:"地図の縮尺",copy:"地図の上で近く見える場所も、実際に歩くと距離がある。縮尺を確かめてから出発すれば、紙の上だけで旅を終えずにすむ。"};
 return null;
}
function makeArticleExtras(title,category,seed){
 var insight=articleInsight(title,category,seed);
 if(!insight)return null;
 var section=el("section","bpu-article-extras");
 section.setAttribute("aria-label","記事内容に沿った編集部の余談");
 section.appendChild(el("p","bpu-article-kicker","EDITORIAL MARGINALIA / 余白のひとこと"));
 var card=makeCard(insight.head);
 card.appendChild(el("p","",insight.copy));
 card.appendChild(el("span","bpu-mini-stamp","本文から拾った余談"));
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
 var extras=makeArticleExtras(title,category,seed);
 var nav=document.querySelector("nav.wp-pn");
 if(extras&&nav&&nav.parentNode)nav.parentNode.insertBefore(extras,nav);
 else if(extras&&article.parentNode)article.parentNode.insertBefore(extras,article.nextSibling);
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
