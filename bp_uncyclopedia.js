/* BP Uncyclopedia layer: 本家風の寄り道と、真顔のユーモアを加える。公式設定や記事本文は変更しない。 */
(function(){
"use strict";
function init(){
 if(document.querySelector(".bpu-portal"))return;
 var head=document.querySelector(".bpw-main header#top")||document.querySelector("main header#top");
 if(!head)return;
 var rows=Array.isArray(window.BP_INDEX)?window.BP_INDEX.filter(function(r){return r&&r[0]&&r[1]}):[];
 if(!rows.length)return;
 var d=new Date(),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 var item=rows[((day%rows.length)+rows.length)%rows.length];
 var notes=[
  "本項目の重要性については、読者の判断に委ねられている。判断を保留しても、百科事典は壊れない。",
  "調査は慎重に行われた。なお、調査対象が何だったかについては、本文を読んで確認されたい。",
  "この項目を読み終えたところで、ただちに何かが変わるとは限らない。少なくとも、ページの長さは変わらない。",
  "専門的な知識がなくても読める。専門的な知識があっても、別の意味で楽しめる可能性がある。",
  "本項目は本日ここに選ばれた。選定理由は日付であり、審査委員会は設置されていない。"
 ];
 var box=document.createElement("section");
 box.className="bpu-portal";
 box.setAttribute("aria-labelledby","bpu-title");
 var kicker=document.createElement("p");kicker.className="bpu-kicker";kicker.textContent="BONPEDIA SIDE NOTES";
 var h=document.createElement("h2");h.id="bpu-title";h.textContent="本日の寄り道";
 var p=document.createElement("p");p.className="bpu-lead";p.textContent="目的の記事を探していたはずなのに、別の記事が気になり始める。百科事典ではよくある現象である。";
 var a=document.createElement("a");a.className="bpu-item";a.href=item[0];a.textContent=item[1]+" を読んでみる";
 var note=document.createElement("p");note.className="bpu-note";note.textContent=notes[((day%notes.length)+notes.length)%notes.length];
 var det=document.createElement("details");det.open=true;det.className="bpu-fold";var sm=document.createElement("summary");sm.appendChild(h);det.append(sm,p,a,note);box.append(kicker,det);
 head.parentNode.insertBefore(box,head.nextSibling);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
