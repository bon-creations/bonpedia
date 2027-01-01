(function(){
"use strict";
var KEY="bpStyle",root=document.documentElement,volatileMode="moto",button=null;
var assetVersion=(document.currentScript&&document.currentScript.src.match(/[?&]v=(\d+)/)||[])[1]||"";
function readMode(){
  try{
    var saved=localStorage.getItem(KEY);
    if(saved==="bon")return "bon";
    if(saved==="category")localStorage.setItem(KEY,"moto");
    return "moto";
  }catch(e){return volatileMode}
}
function writeMode(value){
  volatileMode=value;
  try{localStorage.setItem(KEY,value)}catch(e){}
}
function applyMode(){
  var notebook=readMode()==="bon";
  root.classList.toggle("bonfu",notebook);
  root.classList.remove("bp-category-mode");
  root.removeAttribute("data-bp-category");
}
function renderLabel(){
  if(!button)return;
  var notebook=readMode()==="bon";
  button.textContent=notebook?"📖 百科事典風にする":"📒 てづくりノート風にする";
  button.setAttribute("aria-label",notebook?"百科事典風に切り替える":"てづくりノート風に切り替える");
  button.setAttribute("aria-pressed",notebook?"true":"false");
  button.title=notebook?"百科事典風に切り替える":"てづくりノート風に切り替える";
}
function addAssets(){
  if(!document.querySelector('link[href*="bp_bonfu.css"]')){
    var link=document.createElement("link");
    link.rel="stylesheet";
    link.href="bp_bonfu.css"+(assetVersion?"?v="+assetVersion:"");
    link.setAttribute("data-bp-mode-theme","1");
    (document.head||root).appendChild(link);
  }
  if(!document.getElementById("bp-mode-switch-fallback-css")){
    var style=document.createElement("style");
    style.id="bp-mode-switch-fallback-css";
    style.textContent=
      ".bf-switchrow{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;width:100%;box-sizing:border-box!important;padding:0 12px!important;margin:10px 0 16px!important;position:relative!important;z-index:2!important}"+
      ".bf-switch{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;max-width:calc(100% - 24px)!important;padding:9px 18px!important;border:2px solid #7B8060!important;border-radius:12px!important;background:#FFF8EA!important;color:#354A36!important;font:600 15px/1.4 system-ui,-apple-system,sans-serif!important;box-shadow:0 2px 0 rgba(46,36,28,.12)!important;cursor:pointer!important;white-space:normal!important}"+
      ".bf-switch:focus-visible{outline:3px solid #B07A3C!important;outline-offset:3px!important}"+
      "@media(max-width:560px){.bf-switchrow{padding-right:14px!important;padding-left:20px!important;margin-top:8px!important;margin-bottom:12px!important}.bf-switch{font-size:14px!important;min-height:46px!important}}";
    (document.head||root).appendChild(style);
  }
}
function init(){
  addAssets();
  var headings=document.querySelectorAll(".bpw-main h3.wp-mh");
  for(var i=0;i<headings.length;i++)headings[i].classList.add("bf"+(i%7));
  applyMode();
  var row=document.querySelector(".bf-switchrow");
  button=row&&row.querySelector(".bf-switch");
  if(!button){
    row=document.createElement("div");
    row.className="bf-switchrow";
    button=document.createElement("button");
    button.type="button";
    button.className="bf-switch";
    button.addEventListener("click",function(){
      writeMode(readMode()==="bon"?"moto":"bon");
      applyMode();
      renderLabel();
    });
    row.appendChild(button);
    var bar=document.querySelector(".bpw-bar");
    if(bar&&bar.parentNode)bar.parentNode.insertBefore(row,bar.nextSibling);
    else{
      var main=document.querySelector("main")||document.body;
      main.insertBefore(row,main.firstChild);
    }
  }else{
    button.addEventListener("click",function(){setTimeout(renderLabel,0)});
  }
  renderLabel();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,0)});
else setTimeout(init,0);
})();