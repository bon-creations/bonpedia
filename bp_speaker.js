/* Bonpedia: 発話者ごとの文字色 */
(function(){
 "use strict";
 var ids=["oko","hyoe","niko","mogu","nemu","tere","niji"];
 var colors={oko:"#A92720",hyoe:"#263B87",niko:"#B47B08",mogu:"#28613A",nemu:"#65418E",tere:"#B83E70",niji:"#666666"};
 var boxes=".bp-home-guide,.bp-guide,.hello,.bp-history-guide,.bpk-card,#bp-about-guide";
 function current(){
  try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");var id=(a&&a[0])||localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon");if(ids.indexOf(id)>=0)return id}catch(e){}
  for(var i=0;i<ids.length;i++)if(document.body.classList.contains("bpk-font-"+ids[i]))return ids[i];
  return "niji"
 }
 function paint(){
  var id=current();
  document.querySelectorAll(boxes).forEach(function(el){if(!el.hasAttribute("data-bp-speaker"))el.setAttribute("data-bp-speaker",id)});
  document.querySelectorAll("[data-bp-speaker]").forEach(function(el){
   var who=el.getAttribute("data-bp-speaker"),color=colors[who];if(!color)return;
   el.style.setProperty("--bp-speaker-color",color);
   el.style.setProperty("color",color,"important");
   el.querySelectorAll("p,b,strong,span,small").forEach(function(child){child.style.setProperty("color",color,"important")});
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint);else paint();
 window.addEventListener("bm:oshi-change",function(){document.querySelectorAll(boxes).forEach(function(el){el.setAttribute("data-bp-speaker",current())});paint()});
 window.addEventListener("storage",function(e){if(["bm-oshis","bm-oshi","bp-favorite-bon"].indexOf(e.key)>=0){document.querySelectorAll(boxes).forEach(function(el){el.setAttribute("data-bp-speaker",current())});paint()}});
 if(window.MutationObserver&&document.body){new MutationObserver(function(){paint()}).observe(document.body,{attributes:true,attributeFilter:["class"]})}
})();