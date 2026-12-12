/* Bonpedia 用語リンク: 記事本文に登場する見出し語を自動リンク */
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
  var value=node.nodeValue,found=null;
  for(var i=0;i<terms.length;i++){
   var t=terms[i];if(used[t.label])continue;
   var at=value.indexOf(t.label);
   if(at>=0){found={term:t,at:at};break;}
  }
  if(!found)return;
  var frag=document.createDocumentFragment(),before=value.slice(0,found.at),after=value.slice(found.at+found.term.label.length);
  if(before)frag.appendChild(document.createTextNode(before));
  var a=document.createElement("a");a.href=found.term.url;a.textContent=found.term.label;a.className="bp-auto-term";a.title="「"+found.term.label+"」の記事を開く";frag.appendChild(a);
  if(after)frag.appendChild(document.createTextNode(after));
  node.parentNode.replaceChild(frag,node);used[found.term.label]=true;count++;
 });
 if(count){
  var style=document.createElement("style");style.textContent=".bp-auto-term{color:#2F6B4F;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;font-weight:600}";document.head.appendChild(style);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();