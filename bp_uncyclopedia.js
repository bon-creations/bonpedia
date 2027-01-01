/* BP Uncyclopedia layer: 真顔のユーモアと、編集部の寄り道を全記事へ。公式設定・本文は書き換えない。 */
(function(){
"use strict";
var ASSET_VERSION="3052";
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
function loadStylesheet(){
 var links=document.querySelectorAll('link[rel="stylesheet"]');
 for(var i=0;i<links.length;i++)if((links[i].getAttribute("href")||"").indexOf("bp_uncyclopedia.css")>=0)return;
 var link=document.createElement("link");
 link.rel="stylesheet";
 link.href="bp_uncyclopedia.css?v="+ASSET_VERSION;
 link.setAttribute("data-bpu-styles","true");
 document.head.appendChild(link);
}
function addHome(){
 if(document.querySelector(".bpu-portal"))return;
 var head=document.querySelector(".bpw-main header#top")||document.querySelector("header#top");
 if(!head)return;
 var rows=Array.isArray(window.BP_INDEX)?window.BP_INDEX.filter(function(r){return r&&r[0]&&r[1]}):[];
 if(!rows.length)return;
 var day=dayNumber();
 var item=rows[((day%rows.length)+rows.length)%rows.length];
 var box=el("section","bpu-portal");
 box.setAttribute("aria-labelledby","bpu-title");
 var kicker=el("p","bpu-kicker","BONPEDIA SIDE NOTES");
 var det=el("details","bpu-fold");
 det.open=true;
 var sm=el("summary","");
 var h=el("h2","","本日の寄り道");
 h.id="bpu-title";
 sm.appendChild(h);
 var p=el("p","bpu-lead","目的の記事を探していたはずなのに、別の記事が気になり始める。百科事典ではよくある現象である。");
 var a=el("a","bpu-item",item[1]+" を読んでみる");
 a.href=item[0];
 var note=el("p","bpu-note",HOME_NOTES[day%HOME_NOTES.length]);
 var stamps=el("div","bpu-stamps");
 stamps.appendChild(el("span","bpu-stamp","本文：資料"));
 stamps.appendChild(el("span","bpu-stamp","余談：編集部の寄り道"));
 stamps.appendChild(el("span","bpu-stamp","脱線：想定内"));
 det.append(sm,p,a,note,stamps);
 var meeting=el("details","bpu-meeting");
 var ms=el("summary","","編集部の会議録（本日の議題）");
 var mb=el("div","bpu-meeting-body");
 mb.appendChild(el("p","","議題：Bonpediaにユーモアは必要か。"));
 mb.appendChild(el("p","","結論：必要かどうかを議論するため、まずユーモアを追加した。"));
 mb.appendChild(el("p","bpu-conclusion","以上。なお、会議はまだ続いている。"));
 meeting.append(ms,mb);
 box.append(kicker,det,meeting);
 after(head,box);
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
function addArticle(){
 var file=location.pathname.split("/").pop()||"";
 if(!/^bp_.*\.html$/i.test(file))return;
 var article=document.querySelector(".wp-article");
 if(!article||article.getAttribute("data-bpu-ready")==="1")return;
 var rows=Array.isArray(window.BP_INDEX)?window.BP_INDEX:[];
 var entry=null;
 for(var i=0;i<rows.length;i++)if(String(rows[i][0]||"").split("#")[0]===file){entry=rows[i];break;}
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
 stamps.appendChild(el("span","bpu-stamp","独自研究：余談のみ"));
 stamps.appendChild(el("span","bpu-stamp","信頼度：冗談としては高い"));
 var disclaimer=el("p","bpu-disclaimer","※この欄は編集部の余談であり、本文の正式設定や記述内容を書き換えるものではない。");
 note.append(kicker,heading,copy,stamps,disclaimer);
 var intro=article.querySelector(".gl-lead.zintro")||article.querySelector(".wp-lead, .wp-leadp, .bp-lead-quote, blockquote");
 if(intro)after(intro,note);else article.insertBefore(note,article.firstChild);
 var meetingData=MEETINGS[seed%MEETINGS.length];
 var meeting=el("details","bpu-meeting");
 meeting.setAttribute("aria-label","編集部の架空の会議録");
 var summary=el("summary","","編集会議の議事録（本文とは別室）");
 var body=el("div","bpu-meeting-body");
 body.appendChild(el("p","","議題："+meetingData.agenda+"。"));
 var list=el("ul","");
 meetingData.lines.forEach(function(line){list.appendChild(el("li","",line));});
 body.appendChild(list);
 body.appendChild(el("p","bpu-conclusion",meetingData.end));
 meeting.append(summary,body);
 var nav=document.querySelector("nav.wp-pn");
 if(nav&&nav.parentNode)nav.parentNode.insertBefore(meeting,nav);
 else if(article.parentNode)article.parentNode.insertBefore(meeting,article.nextSibling);
 article.setAttribute("data-bpu-ready","1");
 document.documentElement.setAttribute("data-bpu-active","true");
}
function init(){
 loadStylesheet();
 if(document.querySelector(".wp-article")){addArticle();return;}
 addHome();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
