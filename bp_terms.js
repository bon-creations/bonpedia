/* Bonpedia 用語リンク: 記事本文の複数の見出し語を自動リンク */
(function(){
"use strict";
function init(){
 if(!Array.isArray(window.BP_INDEX))return;
 var file=location.pathname.split("/").pop()||"";
 var current=window.BP_INDEX.find(function(x){return String(x[0]).split("#")[0]===file;});
 if(!current)return;
 var terms=[],seen={};
 window.BP_INDEX.forEach(function(x){
  var label=String(x[1]||"").trim(),url=String(x[0]||"");
  if(label.length<4||!url||url.split("#")[0]===file||seen[label])return;
  seen[label]=true;terms.push({label:label,url:url});
 });
 terms.sort(function(a,b){return b.label.length-a.label.length});
 var root=document.querySelector("main article,main .wp-article,main .wp-entry,main");
 if(!root||!terms.length)return;
 var nodes=[],walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(node){
  var p=node.parentElement;
  if(!p||!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  if(p.closest("a,button,script,style,textarea,code,pre,nav,footer,h1,h2,h3,h4,h5,h6,[contenteditable=true],#bp-related"))return NodeFilter.FILTER_REJECT;
  if(!/^(P|LI|DD|DT)$/.test(p.tagName))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
 }});
 while(walker.nextNode())nodes.push(walker.currentNode);
 var count=0,used={};
 nodes.forEach(function(node){
  if(count>=10)return;
  var value=node.nodeValue,candidates=[];
  terms.forEach(function(t){
   if(used[t.label])return;
   var at=value.indexOf(t.label);
   if(at>=0)candidates.push({term:t,start:at,end:at+t.label.length});
  });
  candidates.sort(function(a,b){return a.start-b.start||(b.end-b.start)-(a.end-a.start)});
  var chosen=[],end=-1;
  candidates.forEach(function(m){
   if(chosen.length>=10-count||m.start<end)return;
   chosen.push(m);end=m.end;
  });
  if(!chosen.length)return;
  var frag=document.createDocumentFragment(),pos=0;
  chosen.forEach(function(m){
   if(m.start>pos)frag.appendChild(document.createTextNode(value.slice(pos,m.start)));
   var a=document.createElement("a");a.href=m.term.url;a.textContent=m.term.label;a.className="bp-auto-term";a.title="「"+m.term.label+"」の記事を開く";frag.appendChild(a);
   pos=m.end;used[m.term.label]=true;count++;
  });
  if(pos<value.length)frag.appendChild(document.createTextNode(value.slice(pos)));
  node.parentNode.replaceChild(frag,node);
 });
 if(count){
  var style=document.createElement("style");style.textContent=".bp-auto-term{color:#2F6B4F;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;font-weight:600}";document.head.appendChild(style);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();