/* Bonpedia 用語リンク: 記事本文に登場する見出し語を安全に自動リンク */
(function(){
"use strict";
function init(){
 if(!Array.isArray(window.BP_INDEX))return;
 var file=location.pathname.split("/").pop()||"",current=window.BP_INDEX.find(function(x){return String(x[0]).split("#")[0]===file;});
 if(!current)return;
 var terms=[],seen={};
 window.BP_INDEX.forEach(function(x){
  var label=String(x[1]||"").trim(),url=String(x[0]||"");
  if(label.length<4||!url||url.split("#")[0]===file||seen[label])return;
  seen[label]=true;terms.push({label:label,url:url});
 });
 terms.sort(function(a,b){return b.label.length-a.label.length});
 if(!terms.length)return;
 var root=document.querySelector("main article,main .wp-article,main .wp-entry,main");
 if(!root)return;
 var nodes=[],walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(node){
  var parent=node.parentElement;
  if(!parent||!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  if(parent.closest("a,button,script,style,textarea,code,pre,nav,footer,h1,h2,h3,h4,h5,h6,[contenteditable=true],#bp-related,#bp-term-note"))return NodeFilter.FILTER_REJECT;
  if(!/^(P|LI|DD|DT)$/.test(parent.tagName))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;
 }});
 while(walker.nextNode())nodes.push(walker.currentNode);
 var count=0,used={};
 nodes.forEach(function(node){
  if(count>=10)return;
  var text=node.nodeValue,match=null;
  for(var i=0;i<terms.length;i++){
   var term=terms[i];if(used[term.label])continue;
   var at=text.indexOf(term.label);
   if(at>=0){match={term:term,at:at};break}
  }
  if(!match)return;
  var frag=document.createDocumentFragment(),before=text.slice(0,match.at),after=text.slice(match.at+match.term.label.length);
  if(before)frag.appendChild(document.createTextNode(before));
  var a=document.createElement("a");a.href=match.term.url;a.textContent=match.term.label;a.className="bp-auto-term";a.title="「"+match.term.label+"」の記事を開く";frag.appendChild(a);
  if(after)frag.appendChild(document.createTextNode(after));
  node.parentNode.replaceChild(frag,node);used[match.term.label]=true;count++;
 });
 if(count){
  var note=document.createElement("p");note.id="bp-term-note";note.textContent="本文中の用語リンクから、関連する記事へ移動できるぞ。";note.style.cssText="margin:10px 0;color:#766d5f;font-size:.85em";
  var nav=document.querySelector("nav.wp-pn");if(nav&&nav.parentNode)nav.parentNode.insertBefore(note,nav);
  var style=document.createElement("style");style.textContent=".bp-auto-term{color:#2F6B4F;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px;font-weight:600}";document.head.appendChild(style);
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();