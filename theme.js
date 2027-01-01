window.bmIco=window.bmIco||function(n){var P={"link":"M10 14c-1.5-1.6-1.2-3.6.2-5l3-3c1.4-1.4 3.6-1.4 4.8 0 1.3 1.3 1.2 3.4-.1 4.7l-1.4 1.4M14 10c1.5 1.6 1.2 3.6-.2 5l-3 3c-1.4 1.4-3.6 1.4-4.8 0-1.3-1.3-1.2-3.4.1-4.7l1.4-1.4","gear":"M12 9a3 3 0 1 0 .1 0zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.7l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8","run":"M15.5 4.6a1.6 1.6 0 1 0 .1 0zM13 8.5l-3 2.5 2.5 2.5-1 5M10 11l-3.5.5M13 8.5l3 3 3 .5M12.5 13.5l3 2.5.5 3.5","hall":"M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18","rainbow":"M3.5 18a8.5 8.5 0 0 1 17 0M7 18a5 5 0 0 1 10 0M10.3 18a1.7 1.7 0 0 1 3.4 0","book":"M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13","game":"M6 8h12c2 0 3 2 3.2 5l.5 4c.1 1.5-1.5 2.2-2.6 1l-2.4-2.8H7.3L4.9 18c-1.1 1.2-2.7.5-2.6-1l.5-4C3 10 4 8 6 8zM8 11v3M6.5 12.5h3M15.5 11.5h.1M17.5 13.5h.1","palette":"M12 3.5c-5 0-8.5 3.4-8.5 7.8 0 4.100 3.300 6.200 6 5.700 2-.4 2.200 1.500 1.200 2.700-.7 1 .4 1.800 1.600 1.800 4.600 0 8.200-3.300 8.200-8 0-5-3.600-10-8.500-10zM7.500 11h.1M10 7.500h.1M14.500 7.500h.1M17 11h.1","shelf":"M4.5 5h4v15h-4zM9.5 8h4v12h-4zM14.5 6.5l3.800-1.200 3 14.500-3.800 1z","ticket":"M3.5 8.500h17v2.500a1.500 1.500 0 0 0 0 3v2.500h-17V14a1.500 1.500 0 0 0 0-3zM14 8.500v8","phones":"M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z","mega":"M4 10v4l3 .5 9 4.500V5l-9 4.500zM7 14.500l1 5h2.500l-1-4.500M19 9.500v5","map":"M3.500 6l5.500-2 6 2 5.500-2v14l-5.500 2-6-2-5.500 2zM9 4v14M15 6v14","check":"M4.500 12.500l5 5 10-11","search":"M10.500 4a6.500 6.500 0 1 0 .1 0zM15.500 15.500L20 20"};return P[n]?'<svg class="bmi" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.22em"><path d="'+P[n]+'"/></svg>':""};
/* いろ(ダークモード) と オフライン対応。設定はこの端末だけに保存 */
window.bmSet=window.bmSet||{items:[],add:function(f,o){this.items.push({f:f,o:o||9});this.items.sort(function(a,b){return a.o-b.o});if(this.draw)this.draw()}};
(function(){
var K="bm-theme",root=document.documentElement,mode="auto";
try{mode=localStorage.getItem(K)||"auto";var ol=localStorage.getItem("bm-oyasumi");if(ol==="on"||ol==="night"){mode=ol==="on"?"oya":"night";localStorage.setItem(K,mode)}if(ol)localStorage.removeItem("bm-oyasumi")}catch(e){}
var mq=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
var st=document.createElement("style");st.id="bmtheme";
st.textContent='button[data-bmsb]{display:none!important}'+'#bmcopylink button,#bmcopylink a{white-space:nowrap}@media(max-width:430px){#bmcopylink{gap:4px!important;padding-left:8px!important;padding-right:8px!important}#bmcopylink button:not(#bmgear){padding:0 8px!important;font-size:12px!important;white-space:nowrap}#bmcopylink>*{flex-shrink:1;min-width:0}#bmcopylink #bmgear,#bmcopylink>a{min-width:40px!important;min-height:40px!important;width:40px;flex:0 0 40px}}'+'html[data-bm-theme="dark"]{--bg:#1E1A13;--card:#2A251B;--ink:#F3E8D2;--mute:#CBBBA0;--ochre-soft:#3A3322;--khaki:#B3C070;--leaf:#9BAD52;--teal:#B3C070;--ochre:#D9A862;--vermilion:#CF5F77;--magenta:#E07C95;color-scheme:dark}'+
'html[data-bm-theme="dark"] body{background-image:none}'+'html[data-bm-oyasumi]{--bg:#14110C;--card:#1F1B14;--mute:#B5A68C}'+'html[data-bm-oyasumi] img{filter:brightness(.82)}'+
'html[data-bm-theme="dark"] #bma11yui,html[data-bm-theme="dark"] #bmthemeui{background:#2A251B!important;color:#F3E8D2!important;border-color:#B3C070!important}'+
'html[data-bm-theme="dark"] #bma11yui button,html[data-bm-theme="dark"] #bmthemeui button{background:#1E1A13!important;color:#B3C070!important;border-color:#B3C070!important}'+
'html[data-bm-theme="dark"] #bma11yui button[aria-pressed="true"],html[data-bm-theme="dark"] #bmthemeui button[aria-pressed="true"]{background:#B3C070!important;color:#1E1A13!important}'+
'html[data-bm-theme="dark"] img{filter:brightness(.92)}'+
'html[data-bm-theme="dark"] .tdbubble,html[data-bm-theme="dark"] .bm-ann,html[data-bm-theme="dark"] .bm-ticket,html[data-bm-theme="dark"] .bm-toc{background:#2A251B!important;color:#F3E8D2!important}'+
'html[data-bm-theme="dark"] .bm-toc a{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-toc b{color:#E8A0B0!important}'+'html[data-bm-theme="dark"] .bm-ticket .tk-h,html[data-bm-theme="dark"] .bm-ticket .tk-h *,html[data-bm-theme="dark"] .bm-ticket summary{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-ticket .tk-n,html[data-bm-theme="dark"] .bm-ticket p{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-ticket .tk-s{color:#CBBBA0!important}'+'html[data-bm-theme="dark"] article.sheet>h3[style*="color:#"]{color:color-mix(in srgb,var(--c,#B3C070) 40%,#fff)!important}'+'html[data-bm-theme="dark"] .jbc .s{color:#2E241C!important}'+'html[data-bm-theme="dark"] .bm-fp{background:#1E1A13!important}html[data-bm-theme="dark"] .bm-fp .rm{background:#2A251B!important;box-shadow:none!important}html[data-bm-theme="dark"] .bm-fp .rm.now{background:#3A2128!important}html[data-bm-theme="dark"] .bm-fp .fp-t,html[data-bm-theme="dark"] .bm-fp .fp-z,html[data-bm-theme="dark"] .bm-fp .rm p,html[data-bm-theme="dark"] .bm-fp .rm li span{color:#CBBBA0!important}html[data-bm-theme="dark"] .bm-fp .rm h4,html[data-bm-theme="dark"] .bm-fp .rm li a{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-fp .rm li b,html[data-bm-theme="dark"] .bm-fp .rm li.cur a{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-fp .rm .st{background:#3A4220!important;color:#D6E39A!important}html[data-bm-theme="dark"] .bm-fp .rm .st.no{background:#3A3328!important;color:#B8A98E!important}html[data-bm-theme="dark"] .bm-fp .rm .st.here{background:#B4485C!important;color:#fff!important}'+'html[data-bm-theme="dark"] .bm-route b,html[data-bm-theme="dark"] .bm-ex .eh,html[data-bm-theme="dark"] .bm-ex .cd .d{color:#CBBBA0!important}html[data-bm-theme="dark"] .bm-route a,html[data-bm-theme="dark"] .bm-ex .cd .t{color:#F3E8D2!important}html[data-bm-theme="dark"] .bm-ex .cd .n{color:#E8A0B0!important}html[data-bm-theme="dark"] .bm-ex a.cd{background:#2A251B!important;box-shadow:none!important}html[data-bm-theme="dark"] .jbc .n{color:inherit}'+'html[data-bm-theme="dark"] #bmcopylink{background:linear-gradient(180deg,#1E1A13 78%,rgba(30,26,19,0))!important}'+'html[data-bm-theme="dark"] #topTabs a{color:#F3E8D2!important}html[data-bm-theme="dark"] #topTabs a[aria-current="page"]{color:#E8A0B0!important}';
(document.head||root).appendChild(st);
function night(){var h=new Date().getHours();return h>=21||h<5}
function oyaOn(){return false} /* ナイトモードは廃止(2026-12-30) */
function dark(){return false}

function bmPc(c){var m=String(c).match(/[\d.]+/g)||[0,0,0,0];var x=m.map(Number);if(String(c).indexOf("color(")===0){x=[x[0]*255,x[1]*255,x[2]*255,x.length>3?x[3]:1]}else if(x.length===3)x.push(1);return x}
function bmLm(r,g,b){return [r,g,b].reduce(function(s,v,i){v/=255;v=v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);return s+v*[.2126,.7152,.0722][i]},0)}
var bmT=0;
function bmfxRun(){
var q=document.querySelectorAll("[data-bmfx]");
for(var i=0;i<q.length;i++){var e=q[i],o=e.getAttribute("data-bmfx").split("|");if(o[0])e.style.setProperty("color",o[0],o[1]||"");else e.style.removeProperty("color");e.removeAttribute("data-bmfx")}
if(!dark()||!document.body)return;
var all=document.body.getElementsByTagName("*"),cache=new Map(),lim=Math.min(all.length,9000);
function bgOf(el){if(cache.has(el))return cache.get(el);var L=[],e=el,res;
while(e&&e.nodeType===1){var cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=="none"){res=null;break}var c=bmPc(cs.backgroundColor);if(c[3]>0){L.push(c);if(c[3]>=1)break}e=e.parentElement}
if(res===undefined){var r=30,g=26,b=19;if(L.length&&L[L.length-1][3]>=1){var s=L.pop();r=s[0];g=s[1];b=s[2]}
while(L.length){var k=L.pop(),al=k[3];r=k[0]*al+r*(1-al);g=k[1]*al+g*(1-al);b=k[2]*al+b*(1-al)}res=[r,g,b]}
cache.set(el,res);return res}
for(var n=0;n<lim;n++){var el=all[n];if(!(el instanceof HTMLElement))continue;var tg=el.tagName;if(tg==="SCRIPT"||tg==="STYLE"||tg==="NOSCRIPT")continue;
var has=false;for(var j=0;j<el.childNodes.length;j++){var cn=el.childNodes[j];if(cn.nodeType===3&&cn.nodeValue.trim()){has=true;break}}
if(!has)continue;var cs2=getComputedStyle(el);if(cs2.visibility==="hidden"||cs2.display==="none")continue;
var bg=bgOf(el);if(!bg)continue;var f=bmPc(cs2.color),a=f[3];
var fr=f[0]*a+bg[0]*(1-a),fg=f[1]*a+bg[1]*(1-a),fb=f[2]*a+bg[2]*(1-a);
var l1=bmLm(fr,fg,fb),l2=bmLm(bg[0],bg[1],bg[2]),cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
if(cr>=3)continue;
var nc=l2>.35?"#2E241C":"#F3E8D2",nl=l2>.35?bmLm(46,36,28):bmLm(243,232,210),cr2=(Math.max(nl,l2)+.05)/(Math.min(nl,l2)+.05);
if(cr2<=cr)continue;
el.setAttribute("data-bmfx",el.style.getPropertyValue("color")+"|"+el.style.getPropertyPriority("color"));el.style.setProperty("color",nc,"important")}}
function bmfxSched(){clearTimeout(bmT);bmT=setTimeout(function(){try{bmfxRun()}catch(e){}},120)}
document.addEventListener("toggle",bmfxSched,true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bmfxSched);else bmfxSched();
window.addEventListener("load",function(){bmfxSched();setTimeout(bmfxSched,1500)});
try{new MutationObserver(bmfxSched).observe(document.documentElement,{childList:true,subtree:true,characterData:true})}catch(e){}
function ap(){if(oyaOn())root.setAttribute("data-bm-oyasumi","1");else root.removeAttribute("data-bm-oyasumi");
if(dark())root.setAttribute("data-bm-theme","dark");else root.removeAttribute("data-bm-theme");
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",dark()?"#1E1A13":"#55602A");bmfxSched()}
ap();if(mq&&mq.addEventListener)mq.addEventListener("change",ap);
function ui(){}
function toast(t){var o=document.getElementById("bmoya");if(o)o.remove();o=document.createElement("div");o.id="bmoya";o.setAttribute("role","status");o.textContent=t;
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10001;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 15px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);text-align:center";
document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},4200)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(ui,0)});else setTimeout(ui,0);
/* オフライン: 見たページを端末に覚えておく */
try{if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}catch(e){}
})();

/* コピーした あとの おしらせ(ボタンの文字を 1.8秒だけ 変える＋下に 読み上げつきの 表示) */
(function(){
var toast,tt;
function box(){if(toast)return toast;toast=document.createElement("div");toast.id="bp-copy-toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");
var st=document.createElement("style");st.textContent="#bp-copy-toast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 68px);transform:translateX(-50%);z-index:2147483647;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 18px;border:2px solid #55602A;border-radius:999px;background:#FFF8EA;color:#2E241C;font:700 15px/1.5 system-ui,sans-serif;text-align:center;box-shadow:0 3px 12px rgba(0,0,0,.22);pointer-events:none}#bp-copy-toast:empty{opacity:0;border:0;padding:0}";
document.head.appendChild(st);document.body.appendChild(toast);return toast}
if(document.body)box();else document.addEventListener("DOMContentLoaded",box);
window.bpCopyFlash=function(b,ok){var t=ok?"コピーしたよ！":"コピーできなかったよ";
if(!b._bpOrig)b._bpOrig={h:b.innerHTML,c:b.style.cssText};clearTimeout(b._bpTimer);
var css=[["width","auto"],["min-width","44px"],["min-height","44px"],["padding","0 12px"],["border-radius","999px"],["font-size","13px"],["font-weight","700"],["white-space","nowrap"]];
if(b.id==="bp-copy-link"){/* 上のバーは 隣のボタンが ずれないように、重ねて 出す */
b.textContent="";b.style.position="relative";var p=document.createElement("span");p.textContent=t;p.style.cssText="position:absolute;left:-2px;top:-2px;z-index:30;display:flex;align-items:center;box-sizing:border-box;height:44px;padding:0 14px;border:2px solid #2F5238;border-radius:999px;background:#FFF8EA;color:#2F5238;font:700 13px/1 sans-serif;white-space:nowrap";b.appendChild(p)}
else{b.textContent=t;css.forEach(function(p){b.style.setProperty(p[0],p[1],"important")})}
box().textContent=t;clearTimeout(tt);
b._bpTimer=setTimeout(function(){b.innerHTML=b._bpOrig.h;b.style.cssText=b._bpOrig.c;b._bpOrig=null},1800);
tt=setTimeout(function(){toast.textContent=""},1800)};
})();

/* 全ページの上部に「リンクをコピー」。今のページの アドレスを コピーする */
(function(){
function init(){
if(document.getElementById("bmcopylink"))return;
var row=document.createElement("div");row.id="bmcopylink";
row.style.cssText="display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:max(6px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 6px 12px;font-family:inherit;position:fixed;top:0;left:0;right:0;box-sizing:border-box;z-index:9990;background:linear-gradient(180deg,var(--bg,#F1E4CC) 78%,rgba(241,228,204,0))";
var b=document.createElement("button");b.type="button";b.innerHTML=bmIco("link")+" リンクをコピー";
b.setAttribute("aria-label","このページのリンクをコピー");
b.style.cssText="min-height:44px;padding:0 14px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 14px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25)";
function url(){var u=location.href.replace(/([?&])btn=1(&|$)/,function(m,a,c){return c?a:""}).replace(/[?&]$/,"");return u}
function done(ok){window.bpCopyFlash(b,ok)}
function fallback(t){try{var ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0;opacity:0";document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);var ok=document.execCommand("copy");document.body.removeChild(ta);done(ok)}catch(e){done(false)}}
b.addEventListener("click",function(){var t=url();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){done(true)},function(){fallback(t)})}else fallback(t)});
var gb=document.createElement("button");gb.type="button";gb.id="bmgear";gb.innerHTML=bmIco("gear");gb.setAttribute("aria-label","せってい(BGM・見やすさ・いろ)");gb.setAttribute("aria-expanded","false");
gb.style.cssText="min-width:44px;min-height:44px;padding:0;border-radius:50%;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 22px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25)";
var pn=document.createElement("div");pn.id="bmsetpanel";pn.hidden=true;pn.setAttribute("role","dialog");pn.setAttribute("aria-label","せってい");
var ps=document.createElement("style");ps.textContent="#bmsetpanel{position:fixed;top:56px;right:max(12px,env(safe-area-inset-right));width:min(92vw,340px);max-height:calc(100vh - 72px);overflow:auto;z-index:10000;padding:10px 14px 12px;border:2px solid var(--ink,#2E241C);border-radius:14px;background:var(--card,#FFF8EA);color:var(--ink,#2E241C);box-shadow:0 6px 18px rgba(0,0,0,.3);font:14px/1.8 sans-serif}#bmsetpanel[hidden]{display:none}#bmsetpanel .hd2{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:16px}#bmsetpanel .x{min-width:44px;min-height:44px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer}#bmsetpanel .sec{padding:8px 0;border-top:1.5px dashed var(--khaki,#5E7A1E)}#bmsetpanel .lb{font-weight:700;margin-bottom:2px}#bmsetpanel button.sb{font:inherit;font-size:14px;min-height:40px;padding:0 14px;margin:2px;border-radius:999px;border:2px solid var(--khaki,#5E7A1E);background:var(--card,#fff);color:var(--khaki,#5E7A1E);font-weight:700;cursor:pointer}#bmsetpanel button.sb[aria-pressed=true]{background:var(--khaki,#5E7A1E);color:var(--card,#fff)}#bmsetpanel .vol{display:flex;align-items:center;gap:8px;margin:4px 2px}#bmsetpanel .vol input{flex:1;min-width:0;accent-color:#e8a23a}";document.head.appendChild(ps);
var ph=document.createElement("div");ph.className="hd2";ph.innerHTML="<span>"+bmIco("gear")+" せってい</span>";var px=document.createElement("button");px.type="button";px.className="x";px.textContent="✕";px.setAttribute("aria-label","とじる");ph.appendChild(px);pn.appendChild(ph);
var pb=document.createElement("div");pn.appendChild(pb);
bmSet.draw=function(){pb.textContent="";bmSet.items.forEach(function(it){var s=document.createElement("div");s.className="sec";pb.appendChild(s);try{it.f(s)}catch(e){}})};bmSet.draw();
function tg(on){pn.hidden=!on;gb.setAttribute("aria-expanded",on?"true":"false")}
gb.addEventListener("click",function(e){e.stopPropagation();tg(pn.hidden)});px.addEventListener("click",function(){tg(false);gb.focus()});
document.addEventListener("pointerdown",function(e){if(!pn.hidden&&!pn.contains(e.target)&&e.target!==gb&&!(e.target.closest&&e.target.closest("[data-bmsb]")))tg(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pn.hidden){tg(false);gb.focus()}});
document.body.appendChild(pn);
var sl=document.createElement("a");sl.href="search.html";sl.setAttribute("aria-label","さがす");sl.innerHTML=bmIco("search");sl.style.cssText="min-width:44px;min-height:44px;padding:0;border-radius:50%;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 22px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25);display:inline-flex;align-items:center;justify-content:center;text-decoration:none";
var rc=document.createElement("a");rc.href="mine.html";rc.setAttribute("aria-label","じぶんの きろく");rc.innerHTML=bmIco("book");rc.style.cssText="min-width:44px;min-height:44px;padding:0;border-radius:50%;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 22px/1 sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(46,36,28,.25);display:inline-flex;align-items:center;justify-content:center;text-decoration:none";
row.appendChild(b);if(!/search\.html$/.test(location.pathname))row.appendChild(sl);if(!/mine\.html$/.test(location.pathname))row.appendChild(rc);row.appendChild(gb);
document.body.insertBefore(row,document.body.firstChild);var spc=document.createElement("div");spc.setAttribute("aria-hidden","true");row.parentNode.insertBefore(spc,row.nextSibling);
function place(){var lb=document.querySelector("[data-bmsb]"),bar=lb&&lb.parentNode,h=bar&&bar!==row?bar.offsetHeight:0;row.style.top=h+"px";spc.style.height=row.offsetHeight+"px"}
place();[200,600,1500].forEach(function(t){setTimeout(place,t)});window.addEventListener("resize",place);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* ボンたちの かくれんぼ: ページの どこかに ちいさな ボンが かくれている日がある */
(function(){
var K="bm-kakure",OFF="bm-kakure-off";
var N={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"},ID=Object.keys(N);
var off=false;try{off=localStorage.getItem(OFF)==="1"}catch(e){}
function load(){try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return {}}}
function save(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function hash(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function ymd(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function ui(){bmSet.add(function(d){
function draw(){d.textContent="";var l=document.createElement("div");l.textContent="ボンたちの かくれんぼ";l.className="lb";d.appendChild(l);
var n=document.createElement("div");n.style.cssText="font-size:13px;opacity:.85";var o=load();n.textContent="ページの どこかに、ちいさな ボンが かくれている日が あるよ。いままでに みつけた かず："+(o.total||0);d.appendChild(n);
[[false,"する"],[true,"しない"]].forEach(function(p){var b=document.createElement("button");b.type="button";b.className="sb";b.textContent=p[1];b.setAttribute("aria-pressed",off===p[0]?"true":"false");
b.onclick=function(){off=p[0];try{localStorage.setItem(OFF,off?"1":"0")}catch(e){}draw();if(off){var h=document.getElementById("bmkk");if(h)h.remove()}else place()};d.appendChild(b)})}
draw()},5)}
function toast(t){var o=document.getElementById("bmoya");if(o)o.remove();o=document.createElement("div");o.id="bmoya";o.setAttribute("role","status");o.textContent=t;
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10001;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 15px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);text-align:center";
document.body.appendChild(o);setTimeout(function(){if(o.parentNode)o.remove()},4200)}
function place(){
if(off||document.getElementById("bmkk"))return;
var path=location.pathname.replace(/^.*\//,"")||"index.html";
if(/^(search|games|mini|talk|punicare|nadenade|shiritori)/.test(path))return;
var day=ymd(),seed=hash(day+"|"+path);
if(seed%3!==0)return;
var o=load();if(o.day!==day){o.day=day;o.found={}}
if(o.found[path])return;
var host=document.querySelector("main")||document.body;
var els=[].slice.call(host.querySelectorAll("p,li,dd")).filter(function(e){return e.textContent.trim().length>20&&!e.closest("details:not([open]),summary,button,a,#bmcopylink,.news")});
if(els.length<3)return;
var who=ID[(seed>>>3)%ID.length],tgt=els[(seed>>>7)%els.length];
var b=document.createElement("button");b.id="bmkk";b.type="button";b.setAttribute("aria-label","ちいさな ボンが かくれているぞ。みつけた！");
b.style.cssText="display:inline-block;vertical-align:middle;margin:0 4px;padding:0;border:0;background:none;cursor:pointer;opacity:.9;min-width:32px;min-height:32px";
var im=document.createElement("img");im.src="icon_round_"+who+".png";im.alt="";im.width=24;im.height=24;im.style.cssText="width:24px;height:24px;border-radius:50%;pointer-events:none";b.appendChild(im);
b.onclick=function(){var q=load();if(q.day!==day){q.day=day;q.found={}}q.found[path]=1;q.total=(q.total||0)+1;save(q);b.remove();toast("みーつけた！ "+N[who]+"が かくれていたよ。(ぜんぶで "+q.total+" かい)")};
tgt.appendChild(b)}
function init(){ui();place()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,0)});else setTimeout(init,0);
})();


/* テーマ色(ボンの色)と文字の大きさ。⚙ の中で えらぶ。にじは ライト=グレー / ダーク=白。おしボンと同期もできる */
(function(){
var root=document.documentElement;
var ACC={sakusha:"#66752F",wine:"#7A2434",oko:"#C8402F",niko:"#9A6A0C",hyoe:"#2F3B7C",mogu:"#3F7B4C",nemu:"#7A4DB0",tere:"#D4527F",niji:"#7D7D7D"};
var NM=[["wine","ワインレッド"],["sakusha","さくしゃ"],["oko","おこ"],["niko","にこ"],["hyoe","ひょえ"],["mogu","もぐ"],["nemu","ねむ"],["tere","てれ"],["niji","にじ"],["random","ランダム"]];
var OK=["oko","niko","hyoe","mogu","nemu","tere","niji"];
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function sv(k,v){try{if(v===null||v===undefined||v==="")localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function oshis(){var a=[];try{a=JSON.parse(g("bm-oshis")||"[]")||[]}catch(e){}return a.filter(function(x){return OK.indexOf(x)>=0})}
var rnd=null,rnd2=null;
function key(){var k=g("bm-accent")||"wine";if(k==="random"){if(!rnd2)rnd2=OK[Math.floor(Math.random()*OK.length)];return rnd2}if(g("bm-accent-sync")==="1"){var a=oshis();if(a.length){if(!rnd||a.indexOf(rnd)<0)rnd=a[Math.floor(Math.random()*a.length)];return rnd}}return k}
function dark(){return root.getAttribute("data-bm-theme")==="dark"}
function color(k){if(k==="niji"&&dark())return"#FFFFFF";return k==="wine"?null:ACC[k]||null}
function apply(){var k=key(),c=color(k);
if(c&&k!=="wine"){root.style.setProperty("--vermilion",c);root.style.setProperty("--khaki",c)}else{root.style.removeProperty("--vermilion");root.style.removeProperty("--khaki")}
if(c==="#FFFFFF")root.setAttribute("data-bm-accwhite","1");else root.removeAttribute("data-bm-accwhite")}
window.bmAccent={apply:apply,key:key};
apply();
try{new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:["data-bm-theme"]})}catch(e){}
var st=document.createElement("style");
st.textContent='html[data-bm-theme="dark"] [style*="--c:#7D7D7D"]{--c:#FFFFFF!important}html[data-bm-theme="dark"] [style*="color:#7D7D7D"]{color:#FFFFFF!important}html[data-bm-theme="dark"] [style*="border-color:#7D7D7D"]{border-color:#FFFFFF!important}html[data-bm-theme="dark"] [style*="background:#7D7D7D"],html[data-bm-theme="dark"] [style*="background-color:#7D7D7D"]{background:#FFFFFF!important;color:#1E1A13!important}html[data-bm-theme="dark"] [fill="#7D7D7D"]{fill:#FFFFFF}html[data-bm-theme="dark"] [stroke="#7D7D7D"]{stroke:#FFFFFF}html[data-bm-accwhite] .go,html[data-bm-accwhite] .btn,html[data-bm-accwhite] button.sb[aria-pressed=true]{color:#1E1A13!important}';
(document.head||root).appendChild(st);
function ui(){
bmSet.add(function(d){
function draw(){d.textContent="";var l=document.createElement("div");l.className="lb";l.textContent="テーマ色(ボンの色)";d.appendChild(l);
var sync=g("bm-accent-sync")==="1",cur=g("bm-accent")||"wine";
NM.forEach(function(p){var on=!sync&&cur===p[0];var b=document.createElement("button");b.type="button";b.className="sb";b.textContent=p[1];b.setAttribute("aria-pressed",on?"true":"false");
b.onclick=function(){sv("bm-accent",p[0]==="wine"?null:p[0]);sv("bm-accent-sync",null);rnd=null;rnd2=null;apply();draw()};d.appendChild(b)});
d.appendChild(document.createElement("br"));
var sb=document.createElement("button");sb.type="button";sb.className="sb";sb.textContent="好きなボンと 同期: "+(sync?"オン":"オフ");sb.setAttribute("aria-pressed",sync?"true":"false");
sb.onclick=function(){sync=!sync;sv("bm-accent-sync",sync?"1":null);rnd=null;apply();draw()};d.appendChild(sb);
var h=document.createElement("div");h.style.cssText="font-size:12px;opacity:.8";
if(sync&&!oshis().length){h.innerHTML='好きなボンが まだ いないのだ。<a href="mine.html" style="color:inherit">じぶんのきろく</a>で えらんでくれ。'}
else if(sync){h.textContent="ページを ひらくたびに、好きなボンの 中から 1人の 色になるぞ。"}
else h.textContent="オンにすると、好きなボンの 色に なるぞ。";
d.appendChild(h)}
draw()},3.6)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(ui,0)});else setTimeout(ui,0);
})();


/* ホーム画面から ひらいた とき(アプリ風)の 上の バーに「進む」を足す。もどる・進む を ブラウザの ように つかえる */
(function(){
function add(){
var sb=document.querySelector("button[data-bmsb]");if(!sb)return true;
var bar=sb.parentNode;if(!bar||bar.querySelector("[data-bmfw]"))return true;
var btns=[].slice.call(bar.querySelectorAll("button"));
var bk=null;btns.forEach(function(x){if(/もどる/.test(x.textContent+" "+(x.getAttribute("aria-label")||"")))bk=x});
var css=sb.style.cssText;
function mk(t,lab,fn){var x=document.createElement("button");x.type="button";x.innerHTML=t;x.setAttribute("aria-label",lab);x.style.cssText=css;x.addEventListener("click",fn);return x}
if(!bk){bk=mk('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.2 12.4C16.2 11.7 9.2 12.3 4.5 12"/><path d="M10.3 6.1C8.1 8.4 6.1 10.4 4.4 12.1C6.5 13.9 8.3 15.7 10.5 18"/></svg>',"もどる",function(){if(history.length>1)history.back()});if(history.length<=1)bk.style.opacity=".45";bar.insertBefore(bk,bar.firstChild)}
var fw=mk('<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.8 12.3C7.8 11.6 14.8 12.4 19.5 12"/><path d="M13.7 6.1C15.9 8.5 17.9 10.4 19.6 12.1C17.5 13.9 15.7 15.7 13.5 18"/></svg>',"すすむ",function(){history.forward()});fw.setAttribute("data-bmfw","1");
bar.insertBefore(fw,bk.nextSibling);
bar.style.gap="4px";
bar.style.position="sticky";bar.style.top="0";bar.style.zIndex="9995";
[].slice.call(bar.querySelectorAll("button")).forEach(function(x){x.style.paddingLeft=x.style.paddingRight="10px";x.style.minWidth="0"});
return true}
function go(){var n=0;(function t(){if(add()&&document.querySelector("button[data-bmsb]")&&document.querySelector("[data-bmfw]"))return;if(++n<12)setTimeout(t,250)})()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

/* v642: 他ページにも メインメニュー(トップと同じ10項目) */
(function(){try{
var f=(location.pathname.split("/").pop()||"index.html").toLowerCase();
if(/^(index|talk)\.html$/.test(f)||f==="")return;
function go(){
if(document.getElementById("topTabs"))return;var m=document.querySelector("main");if(!m)return;
var L=[["トップ","index.html"],["全展示","tenji.html"],["初めてのボンへ","hajimete.html"],["ゲーム","games.html"],["Bonpedia","bonpedia.html"],["おへや","oheya.html?m=r"],["小説","novels.html"],["音楽","music.html"],["ギャラリー","gallery.html"],["おしゃべり","talk.html"],["更新","koushin.html"],["FAQ","hajimete.html#faq"],["つくった ひと","creators.html"]];
var cur="";if(/^games?/.test(f))cur="games.html";else if(/^world/.test(f))cur="bonpedia.html";else if(/^zukan/.test(f))cur="zukan.html";else if(/^novel/.test(f))cur="novels.html";else if(/^music/.test(f))cur="music.html";else if(/^gallery/.test(f))cur="gallery.html";else if(/^(news|koushin)/.test(f))cur="news.html";else if(/^search/.test(f))cur="search.html";else if(/^hajimete/.test(f))cur=(location.hash==="#faq"?"hajimete.html#faq":"hajimete.html");else if(/^tenji/.test(f))cur="tenji.html";else if(/^creators/.test(f))cur="creators.html";else if(/^(oheya|nadenade|talk)/.test(f))cur="oheya.html?m=r";
var st=document.createElement("style");st.textContent="#topTabs{position:sticky;top:56px;z-index:60;margin:0 -2px 14px;background:var(--card,#FFF8EA);border-bottom:3px solid #55602A;box-shadow:0 3px 0 rgba(85,96,42,.18)}#topTabs ul{list-style:none;margin:0;padding:0 4px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:0 2px}#topTabs ul::-webkit-scrollbar{display:none}#topTabs li{flex:1 1 auto}#topTabs li:first-child{margin-left:auto}#topTabs li:last-child{margin-right:auto}#topTabs a{display:flex;align-items:center;justify-content:center;min-height:46px;padding:2px 1px;font-size:clamp(9.5px,2.6vw,15px);line-height:1.25;text-align:center;overflow-wrap:anywhere;font-weight:700;color:#2E241C;text-decoration:none;border-bottom:4px solid transparent;margin-bottom:0}#topTabs a:hover,#topTabs a:focus-visible,#topTabs a[aria-current]{border-bottom-color:#7A2434;color:#7A2434}@media(min-width:760px){#topTabs a{font-size:17px;padding:0 6px}}@media(max-width:759px){#topTabs{position:static;margin:0 0 12px}#topTabs ul{display:flex;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;gap:0;padding:0 4px}#topTabs li{flex:none!important;margin:0!important}#topTabs a{min-height:46px;padding:2px 14px;font-size:15px;white-space:nowrap;overflow-wrap:normal}}";
document.head.appendChild(st);
var n=document.createElement("nav");n.id="topTabs";n.setAttribute("aria-label","メインメニュー");var u=document.createElement("ul");
L.forEach(function(x){var li=document.createElement("li"),a=document.createElement("a");a.href=x[1];a.textContent=x[0];if(x[1]===cur)a.setAttribute("aria-current","page");li.appendChild(a);u.appendChild(li)});
n.appendChild(u);m.insertBefore(n,m.firstChild);setTimeout(function(){try{var c=u.querySelector("[aria-current]");if(c&&u.scrollWidth>u.clientWidth)u.scrollLeft=c.offsetLeft-(u.clientWidth-c.offsetWidth)/2}catch(e){}},0)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()
}catch(e){}})();

try{if(!window.BM_AU&&!window.BM_NO_AUTOUPDATE){var _au=document.createElement("script");_au.src="autoupdate.js";(document.head||document.documentElement).appendChild(_au)}}catch(e){}

/* v1131: 年齢確認(BON UTOPIA)と、記録の保存のお知らせ */
(function(){try{
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
var st=document.createElement("style");st.textContent=".bmk-ov{position:fixed;inset:0;z-index:2147483100;background:rgba(30,24,16,.72);display:flex;align-items:center;justify-content:center;padding:16px}.bmk-card{box-sizing:border-box;width:100%;max-width:420px;background:#FFF8EA;color:#2E241C;border:2px solid #2E241C;border-radius:14px;padding:20px 18px 16px;font:16px/1.8 sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}.bmk-st{float:right;width:84px;height:auto;border-radius:12px;margin:0 0 6px 10px;background:#fff}.bmk-card h2{margin:0 0 8px;font-size:20px;color:#7A2434}.bmk-card p{margin:0 0 .8em}.bmk-b{display:flex;flex-direction:column;gap:8px;margin-top:10px}.bmk-b button{min-height:48px;border-radius:10px;border:2px solid #2E241C;font:700 16px/1.3 sans-serif;cursor:pointer;background:#fff;color:#2E241C}.bmk-b button.p{background:#7A2434;color:#fff;border-color:#7A2434}#bmNotice{position:fixed;left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));bottom:max(8px,env(safe-area-inset-bottom));z-index:9990;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#2E241C;color:#F6EBD3;border-radius:12px;padding:12px 14px;font:14px/1.7 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35)}#bmNotice img{flex:none;width:64px;height:auto;border-radius:10px;background:#fff}#bmNotice p{margin:0;flex:1 1 220px}#bmNotice button{min-height:44px;padding:0 18px;border:0;border-radius:8px;background:#F6EBD3;color:#2E241C;font:700 15px/1 sans-serif;cursor:pointer}";document.head.appendChild(st);
/* 年齢確認 */
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest('a[href*="bon-creations.github.io/pachi"]');if(!a)return;
 var ok=false;try{ok=sessionStorage.getItem("bm-age18")==="1"}catch(e){}if(ok)return;ev.preventDefault();ev.stopPropagation();
 var href=a.href,tg=a.target,o=el("div","bmk-ov");o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","bmkT");
 var c=el("div","bmk-card",'<img class="bmk-st" src="st_niji2.webp" alt="どうだ？と聞くにじボン" width="84" height="84"><h2 id="bmkT">年齢の確認</h2><p>「BON UTOPIA」は、18歳以上の方を対象としたシミュレーターです。</p><p>あなたは 18歳以上ですか？</p><div class="bmk-b"><button type="button" class="p" id="bmkY">はい、18歳以上です</button><button type="button" id="bmkN">いいえ</button></div><p id="bmkM" role="status" style="margin:10px 0 0;font-size:14px"></p>');
 o.appendChild(c);document.body.appendChild(o);var pv=document.body.style.overflow;document.body.style.overflow="hidden";
 function cl(){document.body.style.overflow=pv;o.remove();document.removeEventListener("keydown",kd)}function kd(e){if(e.key==="Escape")cl()}document.addEventListener("keydown",kd);
 document.getElementById("bmkY").addEventListener("click",function(){try{sessionStorage.setItem("bm-age18","1")}catch(e){}cl();if(tg==="_blank")window.open(href,"_blank","noopener");else location.href=href});
 document.getElementById("bmkN").addEventListener("click",function(){document.getElementById("bmkM").textContent="18歳未満の方は、ご利用いただけません。ほかの展示を ごらんください。";document.getElementById("bmkY").style.display="none";document.getElementById("bmkN").textContent="とじる";document.getElementById("bmkN").onclick=cl});
 document.getElementById("bmkY").focus()},true);
/* 保存のお知らせ */
var seen=false;try{seen=localStorage.getItem("bm-notice")==="1"}catch(e){}
if(!seen){function show(){if(document.getElementById("bmNotice"))return;var n=el("div","","");n.id="bmNotice";n.setAttribute("role","region");n.setAttribute("aria-label","記録の保存について");n.innerHTML='<img src="st_niko3.webp" alt="" width="64" height="64"><p>このサイトでは、スタンプ・お気に入り・設定などの記録を、お使いの端末のブラウザにだけ保存します。サーバーには送信されません。(動画など外部サービスの表示には、各サービスの規約が適用されます。)</p><button type="button">わかりました</button>';n.querySelector("button").addEventListener("click",function(){try{localStorage.setItem("bm-notice","1")}catch(e){}n.remove()});document.body.appendChild(n)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(show,800)});else setTimeout(show,800)}
}catch(e){}})();

/* 来館のあいさつ: セッションの はじめに 1回だけ、にじボンが ひとこと */
(function(){try{if(sessionStorage.getItem("bm-greet"))return;sessionStorage.setItem("bm-greet","1")}catch(e){return}
var p=location.pathname;if(/shinjitsu|age|gate/i.test(p))return;
var now=new Date(),h=now.getHours(),last=0;try{last=+localStorage.getItem("bm-lastvisit")||0;localStorage.setItem("bm-lastvisit",String(now.getTime()))}catch(e){}
var t=h>=5&&h<10?"出勤だぞ！ おはよう、来館者よ。ゆっくり 見ていくのだ":h>=10&&h<17?"ようこそ、小さな博物館へ。副館長の にじボンが 見守っているぞ":h>=17&&h<22?"夕方の 来館とは 感心である。ゆっくり していってくれ":"夜の 展示室へ ようこそ。しずかに 見ていってくれ";
if(last&&now.getTime()-last>3*3600000)t="また 来てくれたのか。待っていたぞ";
function go(){var o=document.createElement("div");o.id="bmgreet";o.setAttribute("role","status");o.textContent="にじボン：「"+t+"」";
o.style.cssText="position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:88vw;z-index:10000;padding:10px 18px;border-radius:999px;border:2px solid var(--ink,#2E241C);background:var(--card,#FFF8EA);color:var(--ink,#2E241C);font:700 14px/1.6 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);text-align:center;pointer-events:none;opacity:0;transition:opacity .4s";
document.body.appendChild(o);setTimeout(function(){o.style.opacity="1"},50);setTimeout(function(){o.style.opacity="0";setTimeout(function(){if(o.parentNode)o.remove()},500)},4200)}
setTimeout(go,900)})();


/* v1153: 左上に 小さな ロゴ(押すと トップへ)。バージョンも ここに 小さく */
(function(){try{
var f=(location.pathname.split("/").pop()||"index.html").toLowerCase();
var st=document.createElement("style");
st.textContent='#bmlogo{display:flex;flex-direction:column;align-items:center;justify-content:center;margin-right:auto;flex:none;text-decoration:none;color:#7a6a58;min-width:44px;min-height:44px}#bmlogo img{width:34px;height:34px;display:block;border-radius:50%}#bmlogo small{font:700 9px/1.1 sans-serif;letter-spacing:.03em;min-height:10px;margin-top:1px}'
+'@media(max-width:430px){#bmcopylink button[aria-label="このページのリンクをコピー"]:not(#bmgear):not(#bmx){font-size:0!important;width:44px;min-width:44px!important;min-height:44px!important;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center}#bmcopylink button[aria-label="このページのリンクをコピー"]:not(#bmgear):not(#bmx) svg{width:22px!important;height:22px!important}}';
document.head.appendChild(st);
var tries=0;(function add(){var row=document.getElementById("bmcopylink");if(!row){if(tries++<60)setTimeout(add,100);return}
 if(document.getElementById("bmlogo"))return;
 var a=document.createElement("a");a.id="bmlogo";a.href="index.html";a.setAttribute("aria-label","BON CREATIONS トップへもどる");
 var im=document.createElement("img");im.src="bc_logo_s.webp";im.width=34;im.height=34;im.alt="";var sm=document.createElement("small");a.appendChild(im);a.appendChild(sm);
 row.insertBefore(a,row.firstChild);
 function fm(v){v=String(v||"").trim();var p=v.split("-");var n=+p[p.length-1];return n>0?"v"+n:""}
 var m=(f==="index.html"||f==="")?document.querySelector('meta[name="site-version"]'):null;
 if(m)sm.textContent=fm(m.content);
 try{fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.text()}).then(function(t){var n=parseInt(t,10);if(n>0)sm.textContent="v"+n}).catch(function(){})}catch(e){}
 /* ひみつ: ロゴの バージョンを 1.5秒いないに 7回 押す */
 var n=0,nt=0,el=null,tm=0;
 sm.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var now=Date.now();n=(now-nt<1500)?n+1:1;nt=now;
  if(n>=7){n=0;if(!el){el=document.createElement("div");el.setAttribute("role","status");el.style.cssText="position:fixed;left:50%;top:max(70px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9999;max-width:88vw;padding:12px 18px;border:2px solid #2E241C;border-radius:16px;background:#FFF8EA;color:#2E241C;font:700 15px/1.6 sans-serif;text-align:center";document.body.appendChild(el)}
   el.textContent="ひみつ：ボンは7体。ぜんぶ数えられたかな？ボーン！";el.style.display="block";clearTimeout(tm);tm=setTimeout(function(){el.style.display="none"},3200)}})
})()}catch(e){}})();


/* 推しボンの全ページ共通テーマ。案内役の変更を全ページへ即時反映 */
(function(){
var IDS=["oko","niko","hyoe","mogu","nemu","tere","niji"];
var CFG={
 oko:{font:"'Mochiy Pop One','Yomogi',sans-serif",color:"#C8402F",shadow:""},
 niko:{font:"'M PLUS Rounded 1c','Yomogi',sans-serif",color:"#B98516",shadow:""},
 hyoe:{font:"'Yomogi',sans-serif",color:"#263B87",shadow:"text-shadow:.45px .35px 0 #8BA8DC,-.35px .2px 0 #A8B9E6,.25px -.35px 0 #6D86C7"},
 mogu:{font:"'Kiwi Maru','Yomogi',sans-serif",color:"#3F7B4C",shadow:""},
 nemu:{font:"'Zen Kurenaido','Yomogi',sans-serif",color:"#7A4DB0",shadow:""},
 tere:{font:"'Klee One','Yomogi',sans-serif",color:"#D4527F",shadow:""},
 niji:{font:"'Shippori Mincho','Yomogi',serif",color:"#6F6F6F",shadow:""}
};
function selected(){
 try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");if(a&&a.length&&IDS.indexOf(a[0])>=0)return a[0]}catch(e){}
 try{var v=localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon");if(IDS.indexOf(v)>=0)return v}catch(e){}
 return "niji";
}
var font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Mochiy+Pop+One&family=Klee+One&family=Kiwi+Maru&family=M+PLUS+Rounded+1c:wght@500;700&family=Shippori+Mincho:wght@500;600;700&family=Yomogi&family=Zen+Kurenaido&display=swap";font.id="bmOshiFonts";if(!document.getElementById(font.id))document.head.appendChild(font);
var st=document.createElement("style");st.id="bmOshiAllStyle";
st.textContent=IDS.map(function(id){
 var c=CFG[id];
 return "html.bm-oshi-"+id+" body,html.bm-oshi-"+id+" body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,button,a,small,strong,em,span,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){font-family:"+c.font+"!important}"+
 "html.bm-oshi-"+id+" body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,small,strong,em,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){color:"+c.color+"!important;"+c.shadow+"}";
}).join("");
document.head.appendChild(st);
function apply(){
 var id=selected();
 IDS.forEach(function(x){document.documentElement.classList.toggle("bm-oshi-"+x,x===id)});
 document.documentElement.setAttribute("data-bm-oshi",id);
}
apply();
window.addEventListener("bm:oshi-change",apply);
window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bp-favorite-bon")apply()});
})();
/* ダークテーマでは各ボンの色を明るくして読みやすさを保つ */
(function(){var C={oko:"#F08C7E",niko:"#F3CB68",hyoe:"#AFC4FF",mogu:"#9AD8A4",nemu:"#CBB0F3",tere:"#F3A5C1",niji:"#D7CBB5"};var st=document.createElement("style");st.id="bmOshiDarkContrast";st.textContent=Object.keys(C).map(function(k){return 'html[data-bm-theme="dark"].bm-oshi-'+k+' body :is(h1,h2,h3,h4,h5,p,li,dd,dt,summary,label,blockquote,figcaption,td,th,small,strong,em,.wp-leadp,.wp-article,.wd-body,.hc-voice,.njg,.njg2){color:'+C[k]+'!important}'}).join("");document.head.appendChild(st)})();

/* Bonpedia内の案内枠も推しボンの口調へ切り替える */
(function(){var N={oko:["おこボン","ここはBonpediaのページよ。アタシが案内するわ！"],niko:["にこボン","ここはBonpediaのページだよ！ いっしょに見ていこうね♪"],hyoe:["ひょえボン","ここはBonpediaのページだよ……ボンといっしょに見ていこうね……"],mogu:["もぐボン","ここはBonpediaのページだよ〜。のんびり見ていってね〜"],nemu:["ねむボン","ここはBonpediaのページ……僕とゆっくり読んでいこう……"],tere:["てれボン","ここはBonpediaのページです。私がご案内しますね。"],niji:["にじボン","うむ、ここはBonpediaのページである。我輩が案内しよう。"]};function paint(){var id="niji";try{var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");id=(a&&a[0])||localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon")||"niji"}catch(e){}if(!N[id])id="niji";var n=N[id],expected=n[0]+"「"+n[1]+"」";[].forEach.call(document.querySelectorAll(".njg2"),function(el){if(el.dataset.bmOshiVoice===id&&el.textContent===expected)return;el.textContent=expected;el.dataset.bmOshiVoice=id})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",paint,{once:true});else paint();window.addEventListener("bm:oshi-change",paint);window.addEventListener("storage",function(e){if(!e||e.key==="bm-oshis"||e.key==="bm-oshi"||e.key==="bp-favorite-bon")paint()});var mo=new MutationObserver(function(records){var added=false;records.forEach(function(r){[].forEach.call(r.addedNodes,function(n){if(n.nodeType!==1)return;if((n.matches&&n.matches(".njg2"))||(n.querySelector&&n.querySelector(".njg2")))added=true})});if(added)paint()});if(document.body)mo.observe(document.body,{childList:true,subtree:true});else document.addEventListener("DOMContentLoaded",function(){mo.observe(document.body,{childList:true,subtree:true})},{once:true})})();

/* Bonpedia: 博物館のページへのリンク。ウェブでは博物館へ飛び、アプリの中では出られないようにする */
;(function(){try{
var MUSEUM="https://bon-creations.github.io/museum/";
var LOCAL=["bonpedia.html", "bp_a0.html#a0-p01", "bp_a0.html#a0-p02", "bp_a0.html", "bp_a1.html", "bp_w22.html#w22-aisatsu", "bp_about.html", "bp_g1-rekishi.html", "bp_g10-bonbon.html", "bp_g10-bontopia.html", "bp_g10-kodokunobonmeshi.html", "bp_g10-nonfiction.html", "bp_g10-omiai.html", "bp_g10-shikohin.html", "bp_w15.html#w15-instinct", "bp_g2-kazoku.html", "bp_g2-life.html", "bp_g2-shigoto.html", "bp_g20-machi.html", "bp_g20-sensei.html", "bp_g20-tomo.html", "bp_g22-bojiputo.html", "bp_g22-bolu.html", "bp_g22-bomeriko.html", "bp_g22-bondo.html", "bp_g22-bondoneshia.html", "bp_g22-bonia.html", "bp_g22-bonjiru.html", "bp_g22-bonjuru.html", "bp_g22-bonka.html", "bp_g22-bonkan.html", "bp_g22-bonnan.html", "bp_g22-bonstoraria.html", "bp_g22-bontai.html", "bp_g22-bontaria.html", "bp_g22-bontsu.html", "bp_g22-bonwe.html", "bp_g22-bonzirando.html", "bp_g22-bopein.html", "bp_g22-borokko.html", "bp_g22-borukko.html", "bp_g22-gyoji.html", "bp_g3-bon.html", "bp_g3-bonword.html", "bp_g3-bunka.html", "bp_w3.html#w3-movement", "bp_w3.html#w3-senses", "bp_g3-goma.html", "bp_g3-gyosei.html", "bp_g3-gyudon.html", "bp_g3-hoppe.html", "bp_g3-hozonshoku.html", "bp_g3-kagaku.html", "bp_g3-kankyo.html", "bp_w3.html#w3-feelings-body", "bp_g3-kome.html", "bp_g3-moji.html", "bp_g3-onigiri.html", "bp_w3.html#w3-appetite", "bp_g3-zosui.html", "bp_g4-hanno.html", "bp_g4-himitsu.html", "bp_w3.html#w3-senses", "bp_w3.html#w3-appetite", "bp_g4-kokoro.html", "bp_g4-yume.html", "bp_w15.html#w15-instinct", "bp_w15.html#w15-instinct", "bp_w3.html#w3-body", "bp_g5-koe.html", "bp_w14.html#w14-summary", "bp_g7-hyoe.html", "bp_w6.html", "bp_g7-konomi.html", "bp_g7-mogu.html", "bp_g7-nemu.html", "bp_g7-niji.html", "bp_g7-niko.html", "bp_g7-oko.html", "bp_g7-oku.html", "bp_g7-salon.html", "bp_w6.html", "bp_w3.html#w3-care", "bp_g7-tere.html", "bp_w6.html#g7-uwaki", "bp_g9-bondail.html", "bp_koushin.html", "bp_m1.html", "bp_m2.html", "bp_m3-p01.html", "bp_m3-p02.html", "bp_m3.html", "bp_ourland.html", "bonpedia.html", "bp_w1.html", "bp_w10.html#w10-house", "bp_w10.html#w10-rooms", "bp_w10.html#w10-letters", "bp_w10.html#w10-neighbors", "bp_w10.html", "bp_w12.html#w12-p28", "bp_w12-p29.html", "bp_w12.html", "bp_w13.html#w13-basic", "bp_w13.html#w13-hyoe", "bp_w13.html#w13-appearance", "bp_w13.html#w13-behavior", "bp_w13.html#w13-abilities", "bp_w13.html#w13-feelings", "bp_w13.html#w13-food-sleep", "bp_w13.html#w13-language", "bp_w13.html", "bp_w14-p01.html", "bp_w14.html#w14-overview", "bp_w14-p03.html", "bp_w14-p04.html", "bp_w14-p05.html", "bp_w14-p06.html", "bp_w14-p07.html", "bp_w14-p08.html", "bp_w14.html", "bp_w14.html#w14-redrice", "bp_w15.html#w15-instinct", "bp_w15.html#w15-instinct", "bp_w15.html#w15-instinct", "bp_w15.html#w15-instinct", "bp_w15.html#w15-instinct", "bp_w15.html#w15-body", "bp_w15.html#w15-body", "bp_w15.html#w15-body", "bp_w15.html#w15-habits", "bp_w15.html#w15-habits", "bp_w15.html#w15-stages", "bp_w15.html#w15-stages", "bp_w15.html#w15-body", "bp_w15.html#w15-differences", "bp_w15.html#w15-differences", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html#g-hoya", "bp_w15.html", "bp_w16.html#w16-rights", "bp_w16.html#w16-children", "bp_w16.html#w16-trouble", "bp_w16.html#w16-privacy", "bp_w16.html#w16-move", "bp_w16.html#w16-support", "bp_w16.html#w16-housing", "bp_w16.html#w16-living", "bp_w16.html#w16-rent", "bp_w16.html#w16-furniture", "bp_w16.html#w16-family", "bp_w16.html#w16-school", "bp_w16.html#w16-day", "bp_g7-salon.html", "bp_g3-bunka.html", "bp_g3-kankyo.html", "bp_g3-gyosei.html", "bp_g3-kagaku.html", "bp_w16.html", "bp_w17.html", "bp_w18.html", "bp_w19.html", "bp_w2-p01.html", "bp_w19.html#w2-p02", "bp_w2-p03.html", "bp_w2.html", "bp_w20.html", "bp_w22.html", "bp_w23.html", "bp_w3.html#w3-body", "bp_w3.html#w3-life", "bp_w3.html#w3-clothes", "bp_w3.html#w3-immortal", "bp_w3.html#w3-manners", "bp_w3.html#w3-feelings", "bp_w3.html#w3-species", "bp_w3.html#w3-care", "bp_w3.html#w3-senses", "bp_w3.html#w3-appetite", "bp_g4-kokoro.html", "bp_g4-himitsu.html", "bp_g4-hanno.html", "bp_g4-yume.html", "bp_w3.html", "bp_w4-p01.html", "bp_w4.html#w4-language", "bp_g3-moji.html", "bp_w4.html", "bp_w5-p01.html", "bp_w5-p02.html", "bp_w5-p04.html", "bp_g2-gohan.html#w5-p05", "bp_w5-p06.html", "bp_w5-p09.html", "bp_w5-p10.html", "bp_w5-p11.html", "bp_g2-shigoto.html", "bp_w5.html", "bp_w6.html", "bp_w6.html", "bp_w6.html#g7-uwaki", "bp_g7-konomi.html", "bp_w16.html#w5-tegami", "bp_g2-kazoku.html", "bp_w6.html", "bp_w7.html", "bp_g7-niji.html", "bp_g7-oko.html", "bp_w8.html", "bp_w9.html#w9-town", "bp_w9.html#w9-food", "bp_w9.html#w9-town-system", "bp_w9.html#w9-food", "bp_w9.html#w9-bathhouse", "bp_w9.html#w9-lost", "bp_w9.html#w9-sengoku", "bp_w9.html#w9-sengoku", "bp_w9.html#w9-rations", "bp_w9.html#w9-weapons", "bp_w9.html#w9-countries", "bp_w9.html#w9-language", "bp_w9.html", "koushin.html", "patrol.html"];
var SET={};LOCAL.forEach(function(f){SET[f]=1});
function inApp(){try{if(window.top!==window.self)return true}catch(e){return true}
 try{if(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)return true}catch(e){}
 return navigator.standalone===true||/[?&]app=1(&|$)/.test(location.search)}
var APP=inApp();
function fix(a){
 if(a.dataset.bmMuseum)return;
 var h=a.getAttribute("href");if(!h||/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(h))return;
 var p=h.split("#")[0].split("?")[0];if(!/\.html$/.test(p))return;
 var base=p.split("/").pop();if(base!=="index.html"&&(SET[base]||/^bp_/.test(base)))return;
 a.dataset.bmMuseum="1";
 if(APP){a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.setAttribute("title","アプリの中では、博物館のページは ひらけないよ");a.style.opacity=".5";a.style.cursor="default";a.addEventListener("click",function(e){e.preventDefault()})}
 else{a.setAttribute("href",MUSEUM+h.replace(/^\.\//,""))}
}
function run(){[].slice.call(document.querySelectorAll("a[href]")).forEach(fix)}
var t=0;function later(){clearTimeout(t);t=setTimeout(run,120)}
function start(){run();try{new MutationObserver(later).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
}catch(e){}})();

;(function(){var IC={"dice": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3.5\" fill=\"#FFF8EA\"/><circle cx=\"9\" cy=\"9\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"15\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"15\" cy=\"9\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"9\" cy=\"15\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"/>", "menu": "<path d=\"M4.5 7h15M4.5 12h15M4.5 17h15\"/>", "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"5.8\" fill=\"#FFF8EA\"/><path d=\"M15 15l5.2 5.2\"/>", "books": "<rect x=\"3.5\" y=\"5\" width=\"4.5\" height=\"14\" rx=\"1\" fill=\"#F4A6B2\"/><rect x=\"9\" y=\"3.5\" width=\"4.5\" height=\"15.5\" rx=\"1\" fill=\"#F7DC84\"/><path d=\"M15.5 6.5l4.2-1 3 12.5-4.2 1z\" fill=\"#A8D4EE\"/>", "gbook": "<rect x=\"5.5\" y=\"3.5\" width=\"13\" height=\"17\" rx=\"2\" fill=\"#BFE3B4\"/><path d=\"M9 8h6M9 12h6\"/>", "heart": "<path d=\"M12 19.5C5 14.8 3.5 11.5 3.5 8.8A4 4 0 0 1 12 7a4 4 0 0 1 8.5 1.8c0 2.7-1.5 6-8.5 10.7z\" fill=\"#F7DC84\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"#FFF1D0\"/><path d=\"M12 7v5l3.2 2\"/>", "chat": "<path d=\"M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 3.5V16.5a2 2 0 0 1-2-2z\" fill=\"#FFF1D0\"/>", "key": "<circle cx=\"8\" cy=\"12\" r=\"3.8\" fill=\"#F7DC84\"/><path d=\"M11.8 12H20M17 12v3M20 12v2.5\"/>", "phone": "<rect x=\"7\" y=\"3.5\" width=\"10\" height=\"17\" rx=\"2.5\" fill=\"#FFF8EA\"/><path d=\"M11 17.5h2\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#FFF8EA\"/><path d=\"M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.7 1.7M16.3 16.3L18 18M18 6l-1.7 1.7M7.7 16.3L6 18\"/>","note": "<path d=\"M9 17V5.5l10-2V15\"/><circle cx=\"6.5\" cy=\"17.5\" r=\"2.7\" fill=\"#F4A6B2\"/><circle cx=\"16.5\" cy=\"15.5\" r=\"2.7\" fill=\"#F4A6B2\"/>","rainbow": "<path d=\"M3.5 18a8.5 8.5 0 0 1 17 0\" stroke=\"#E9707F\"/><path d=\"M6.5 18a5.5 5.5 0 0 1 11 0\" stroke=\"#F7C948\"/><path d=\"M9.5 18a2.5 2.5 0 0 1 5 0\" stroke=\"#5FA8D3\"/>","swords": "<path d=\"M5 19L17 7M17 7h3.500V3.500L17 7M19 19L7 7M7 7H3.500V3.500L7 7M4 20l2-2M20 20l-2-2\"/>","tree": "<path d=\"M12 21v-6\"/><path d=\"M12 3.500c4 0 6.500 2.500 6.500 5.500 1.500.8 2 2.500 1.500 4-.6 1.800-2.500 2.500-4 2.200H8c-1.500.3-3.400-.4-4-2.200-.5-1.500 0-3.200 1.500-4C5.500 6 8 3.500 12 3.500z\" fill=\"#B7DCA0\"/>","mic": "<rect x=\"9\" y=\"3.500\" width=\"6\" height=\"10\" rx=\"3\" fill=\"#EDE3D0\"/><path d=\"M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6\"/>","onsen": "<path d=\"M7 4.500c-1.500 2 1.500 3 0 5.500M12 3.500c-1.500 2 1.500 3 0 5.500M17 4.500c-1.500 2 1.500 3 0 5.500\"/><path d=\"M4 13h16a8 6 0 0 1-16 0z\" fill=\"#9BD0EA\"/>","star": "<path d=\"M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z\" fill=\"#F7C948\"/>","starO": "<path d=\"M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z\" fill=\"#FFF8EA\"/>","heartR": "<path d=\"M12 19.500C5 14.800 3.500 11.500 3.500 8.800A4 4 0 0 1 12 7a4 4 0 0 1 8.500 1.800c0 2.700-1.500 6-8.500 10.700z\" fill=\"#F4A6B2\"/>","heartO": "<path d=\"M12 19.500C5 14.800 3.500 11.500 3.500 8.800A4 4 0 0 1 12 7a4 4 0 0 1 8.500 1.800c0 2.700-1.500 6-8.500 10.700z\" fill=\"#FFF8EA\"/>","x": "<path d=\"M6 6l12 12M18 6L6 18\"/>","check": "<path d=\"M4.800 12.600l4.600 4.600L19.400 6.800\"/>","pen": "<path d=\"M4.500 19.500l1-4.500L16 4.500a2 2 0 0 1 3 3L8.500 18z\" fill=\"#F7DC84\"/><path d=\"M14.500 6l3.500 3.500\"/>","okbox": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#CDEBC5\"/><path d=\"M8 12.500l3 3 5-6\"/>","spark": "<path d=\"M12 3.500l2 6.500 6.500 2-6.500 2-2 6.500-2-6.500-6.500-2 6.500-2z\" fill=\"#F7DC84\"/>"},MP={"🎲": "dice", "☰": "menu", "🔍": "search", "📚": "books", "📗": "gbook", "💛": "heart", "🕑": "clock", "💬": "chat", "🔑": "key", "📱": "phone", "⚙": "gear","🎵": "note","🌈": "rainbow","⚔": "swords","🌳": "tree","🎤": "mic","♨": "onsen","★": "star","☆": "starO","♥": "heartR","♡": "heartO","✕": "x","✖": "x","✓": "check","✔": "check","✎": "pen","☑": "okbox","✦": "spark"};
var RX=new RegExp('('+Object.keys(MP).join('|')+')\uFE0F?','g'),T=new RegExp('('+Object.keys(MP).join('|')+')');
function svg(k){return '<svg class="bmi bmemo" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-.2em;display:inline-block">'+IC[k]+'</svg>'}
function conv(root){if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){if(!T.test(n.nodeValue))return NodeFilter.FILTER_REJECT;var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|OPTION)$/.test(p.nodeName)||(p.closest&&p.closest('.wd-body,.bmemo')))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}}),L=[],n;while(n=w.nextNode())L.push(n);L.forEach(function(t){var sp=document.createElement('span');sp.innerHTML=t.nodeValue.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(RX,function(m){return svg(MP[m.replace(/\uFE0F/,'')])});t.parentNode.replaceChild(sp,t)})}
var q=false;function run(){if(q)return;q=true;setTimeout(function(){q=false;conv(document.body)},60)}
function init(){conv(document.body);try{new MutationObserver(run).observe(document.body,{childList:true,subtree:true})}catch(e){}}
if(document.readyState!=='loading')init();else document.addEventListener('DOMContentLoaded',init)})();

/* ボン風(図鑑ノート)と元ネタ風(百科事典)の切りかえ。最初は元ネタ風 */
(function(){var K="bpStyle",R=document.documentElement,on=false;try{on=localStorage.getItem(K)==="bon"}catch(e){}
if(on)R.classList.add("bonfu");
var l=document.getElementById("bp-notebook-theme");if(!l){l=document.createElement("link");l.id="bp-notebook-theme";l.rel="stylesheet";(document.head||R).appendChild(l)}l.href="bp_bonfu.css?v=3045";
function ready(){var h=document.querySelectorAll(".bpw-main h3.wp-mh");for(var i=0;i<h.length;i++)h[i].classList.add("bf"+(i%7));
/* 付箋「知ってること、おしえたよ」(口調は担当ごと)。ガタリさんが選んだ記事だけ(ファイル名:担当)。
   分類の担当: ボンについて・一生=ひょえ/からだ・自然=ねむ/暮らし=もぐ/地理・娯楽=おこ/音楽・国際=にこ/歴史=てれ/科学・Bonpedia=にじ */
var MEMO={"bp_g7-sakusha.html":"にじ","bp_g3-kankyo.html":"みんな","bp_w14-p01.html":"みんな","bp_w14-p03.html":"みんな","bp_w14-p04.html":"みんな","bp_w14-p05.html":"みんな","bp_w14-p06.html":"みんな","bp_w14-p07.html":"みんな","bp_w14-p08.html":"みんな","bp_g2-inkyo.html":"みんな","bp_g3-fureai.html":"みんな","bp_g3-ayashi.html":"みんな","bp_g3-kushami.html":"みんな","bp_g3-shakkuri.html":"みんな","bp_g3-negari.html":"みんな","bp_g4-kokoro.html":"みんな","bp_g4-himitsu.html":"みんな","bp_g4-hanno.html":"みんな","bp_g4-yume.html":"みんな","bp_g3-hoppeiro.html":"みんな","bp_g3-ashioto.html":"みんな","bp_g3-karada.html":"みんな","bp_g3-shiseikan.html":"みんな","bp_g3-hoyahoya-kaeri.html":"ひょえ","bp_g3-aisatsu.html":"てれ","bp_g3-hougen.html":"てれ","bp_g3-yobikata.html":"てれ","bp_w4-p01.html":"てれ","bp_g3-moji.html":"てれ","bp_g3-bonword.html":"てれ","bp_g11-guide.html":"にじ","bp_about.html":"にじ","bp_g11-editorial.html":"にじ","bp_koushin.html":"にじ","bp_g11-kentou.html":"にじ","bp_g11-genbun.html":"にじ","bp_g11-memo.html":"にじ","bp_g11-uraseitei.html":"にじ","bp_g11-urabanashi.html":"にじ","bp_g3-hakase.html":"にじ","bp_g7-oko.html":"おこ","bp_g7-niko.html":"にこ","bp_g7-hyoe.html":"ひょえ","bp_g7-mogu.html":"もぐ","bp_g7-nemu.html":"ねむ","bp_g7-tere.html":"てれ","bp_g7-niji.html":"にじ","bp_g20-machi.html":"ひょえ","bp_g20-sensei.html":"ひょえ","bp_g20-tomo.html":"ひょえ","bp_g3-riri.html":"ひょえ","bp_g10-ehon.html":"ひょえ","bp_g10-pachinko.html":"にじ","bp_g10-shikohin.html":"にじ","bp_g10-kakegoto.html":"にじ","bp_g10-okebonzama.html":"にじ","bp_g10-kodokunobonmeshi.html":"もぐ","bp_w7.html":"てれ・にじ","bp_g8-omajinai.html":"てれ・にじ","bp_g10-asobi.html":"みんな","bp_g10-game.html":"みんな","bp_g10-ongaku.html":"にこ","bp_g10-minzoku.html":"にこ・にじ","bp_g10-charasong.html":"みんな","bp_song-oko.html":"おこ","bp_song-niko.html":"にこ","bp_song-hyoe.html":"ひょえ","bp_song-mogu.html":"もぐ","bp_song-nemu.html":"ねむ","bp_song-tere.html":"てれ","bp_song-niji.html":"にじ","bp_song-maigo.html":"ひょえ","bp_song-memoria.html":"みんな","bp_song-bonlife.html":"みんな","bp_song-ourland.html":"みんな","bp_ourland.html":"みんな","bp_a1.html":"にじ・ひょえ","bp_g20-korokorozaka.html":"ひょえ","bp_w12.html":"にじ","bp_g9-edelritter.html":"みんな","bp_m1.html":"ひょえ","bp_w9.html":"みんな","bp_w5-p06.html":"みんな","bp_w5-p09.html":"おこ・にこ","bp_w5-p10.html":"にじ","bp_w5-p11.html":"もぐ・にじ","bp_g20-yuge.html":"みんな","bp_w5-p01.html":"おこ・にじ","bp_w5-p02.html":"にじ","bp_w5-p04.html":"もぐ","bp_g2-christmas.html":"みんな","bp_g2-cake.html":"みんな","bp_g3-ramen.html":"おこ","bp_g3-bonchango.html":"にじ","bp_g2-hamburger.html":"みんな","bp_g2-agemono.html":"もぐ","bp_bbs.html":"みんな","bp_g3-bonchannel-juunin.html":"みんな","bp_g3-kaomoji.html":"にこ","bp_g3-yofukashi.html":"ねむ","bp_g20-shinryojo.html":"ひょえ","bp_g3-aruaru.html":"みんな","bp_g7-konomi.html":"みんな","bp_g2-kazoku.html":"みんな","bp_w23.html":"おこ","bp_g3-shinkyu.html":"ねむ","bp_g3-massage.html":"ねむ","bp_g3-kagaku.html":"にじ","bp_w6.html":"みんな","bp_g3-gyudon.html":"もぐ","bp_g3-goma.html":"ひょえ","bp_g3-zosui.html":"ひょえ・もぐ","bp_g3-gyosei.html":"にじ","bp_w16.html":"にじ","bp_g3-hakubutsukan.html":"にじ","bp_g7-salon.html":"ねむ","bp_g3-bunka.html":"にじ","bp_g3-kome.html":"もぐ","bp_g3-nuigurumi.html":"ひょえ","bp_w5.html":"もぐ","bp_g2-shigoto.html":"もぐ","bp_w10.html":"みんな","bp_g3-ouchi.html":"みんな","bp_g3-ofuro.html":"みんな","bp_g2-oshogatsu.html":"みんな","bp_g3-asagohan.html":"みんな","bp_g3-buttergohan.html":"もぐ","bp_g3-hozonshoku.html":"もぐ","bp_g3-bonchannel.html":"みんな","bp_g2-gohan.html":"もぐ","bp_g3-onigiri.html":"もぐ","bp_g3-kanzume.html":"もぐ","bp_g3-musubiya.html":"もぐ","bp_g3-hoppe.html":"ねむ","bp_g3-nitoushin.html":"ねむ","bp_g3-korokoro.html":"ねむ","bp_w4.html":"ねむ","bp_w14.html":"ひょえ","bp_w15.html":"ねむ","bp_g5-koe.html":"ねむ","bp_w3.html":"ねむ","bp_g2-life.html":"ひょえ","bp_w2.html":"ひょえ","bp_w13.html":"ひょえ","bp_g3-okurumi.html":"ひょえ","bp_w1.html":"ひょえ","bp_w8.html":"ひょえ","bp_w20.html":"ひょえ","bp_g1-puni.html":"ひょえ","bp_g3-bon.html":"ひょえ","bp_g3-piyo.html":"ひょえ"},who=MEMO[location.pathname.split("/").pop()];
var at0=h.length?(h[0].closest("details")||h[0]):((document.querySelector(".wp-article")||{}).firstChild||document.querySelector(".bpw-main h2,.bpw-main h3")||document.querySelector("body>h2"));
if(who&&at0){var at=at0,f=document.createElement("div"),C={"ひょえ":"#CFE1FA","おこ":"#FFD0C8","にこ":"#FFF0A0","もぐ":"#D5F0C8","ねむ":"#E5D8F8","てれ":"#FFD6E8","にじ":"#E5E0F8","みんな":"#FFF3D6"};f.className="bf-fusen";var ws=who.split("・");f.style.background=ws.length>1?"linear-gradient(100deg,"+ws.map(function(w){return C[w]}).join(",")+")":C[who];var T={"おこ":"知ってること、おしえたわよ","もぐ":"知ってること、おしえたよ〜","てれ":"知ってること、おしえました……","にじ":"知ってること、おしえたのである"};f.innerHTML="<b>"+who+"の メモ</b>"+(T[who]||"知ってること、おしえたよ");at.parentNode.insertBefore(f,at);var out=function(){var d;while((d=f.parentNode&&f.parentNode.closest("details")))d.parentNode.insertBefore(f,d)};out();setTimeout(out,400);window.addEventListener("load",out)}
var b=document.createElement("button");b.type="button";b.className="bf-switch";
function mode(){try{var m=localStorage.getItem(K);if(m==="bon")return "bon";if(m==="category"){localStorage.setItem(K,"moto");return "moto"}return "moto"}catch(e){return "moto"}}
function apply(){var m=mode();R.classList.toggle("bonfu",m==="bon");R.classList.remove("bp-category-mode");R.removeAttribute("data-bp-category")}
function label(){b.textContent=mode()==="bon"?"📖 百科事典風にする":"📒 てづくりノート風にする"}
b.addEventListener("click",function(){var n=mode()==="bon"?"moto":"bon";try{localStorage.setItem(K,n)}catch(e){}apply();label()});apply();label();
[].slice.call(document.querySelectorAll(".bf-switchrow")).forEach(function(x){x.remove()});var row=document.createElement("div");row.className="bf-switchrow";row.appendChild(b);
var bar=document.querySelector(".bpw-bar"),m=document.querySelector("main")||document.body;
if(bar&&bar.parentNode)bar.parentNode.insertBefore(row,bar.nextSibling);else m.insertBefore(row,m.firstChild)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(ready,0)});else setTimeout(ready,0)})();
/* ボンごとの付箋(てづくりノート風だけ)。ページ名:[書いたボン,セリフ,リンク先]。専用付箋の内容は書いたボン本人のものだけにする */
(function(){var P={
"bp_g7-oko.html":["oko","アタシは口より行動で示すの。そこは譲らないわよ！"],
"bp_g7-hyoe.html":["hyoe","ボンの名前の「ひょえ」は、びっくりした声なんだよ"],
"bp_g7-niko.html":["niko","わたし、面白そうなものを見つけると先に足が動くの♪"],
"bp_g7-mogu.html":["mogu","うち、ごまはなんにでも合うと思うんだ〜"],
"bp_g7-nemu.html":["nemu","僕の夢は……ねぼけても持ち運べるふとんを作ること……"],
"bp_g7-tere.html":["tere","……実は私、作詞もできるんですよ"],
"bp_g7-niji.html":["niji","書き間違えた跡も、記録のうちと我輩は考えるのである"],
"bp_g3-okurumi.html":["hyoe","ボンは白い無地が好き。じぶんのおくるみと同じなんだよ"],
"bp_g3-hoppe.html":["nemu","僕が日なたを好きなのは、ほっぺがぽかぽかするからなんだ……"],
"bp_g3-goma.html":["hyoe","おにぎりの記事も読んでみてね","bp_g3-onigiri.html"],
"bp_g3-ramen.html":["oko","アタシはラーメンなら、辛い味噌よ！"],
"bp_g3-buttergohan.html":["mogu","うち、バターご飯が好きなんだ〜"],
"bp_g10-ongaku.html":["niko","わたし、歌とダンスが大好き！行事のたびに歌っちゃうの♪"],
"bp_g3-kanzume.html":["mogu","あまい缶詰は、ひょえがもも、にこっちがパイナップル、てれっちがみかん、ねむっちがあんこなんだって〜"]};
var d=P[location.pathname.split("/").pop()];if(!d)return;
var I={oko:'<path d="M22 3l6 12 13 2-9 9 2 14-12-7-12 7 2-14-9-9 13-2z" fill="#B93A2B"/>',hyoe:'<path d="M22 2l4 13 12-7-7 12 12 4-13 3 6 13-12-8-4 12-2-13-13 5 9-11-11-7 13 1z" fill="#4D78B8"/>',niko:[0,72,144,216,288].map(function(a){return '<ellipse cx="22" cy="10" rx="7" ry="10" fill="#E8A800" transform="rotate('+a+' 22 22)"/>'}).join("")+'<circle cx="22" cy="22" r="6" fill="#fff"/>',mogu:'<path d="M22 4Q30 4 41 32Q43 40 32 40H12Q1 40 3 32Q14 4 22 4z" fill="#fff" stroke="#4c6a2a" stroke-width="3"/><rect x="15" y="27" width="14" height="13" fill="#2f3b22"/>',nemu:'<path d="M28 4a19 19 0 1 0 13 29A16 16 0 0 1 28 4z" fill="#6D55B0"/><circle cx="37" cy="11" r="3" fill="#6D55B0"/>',tere:'<rect x="4" y="10" width="36" height="26" rx="4" fill="#fff" stroke="#C2507F" stroke-width="3"/><path d="M5 12l17 13 17-13" fill="none" stroke="#C2507F" stroke-width="3"/>',niji:'<circle cx="19" cy="19" r="13" fill="#fff" stroke="#574A93" stroke-width="5"/><path d="M29 29l12 12" stroke="#574A93" stroke-width="7" stroke-linecap="round"/>'};
function make(){var e=document.createElement("div");e.className="bf-tsuki bf-tsuki-"+d[0];e.setAttribute("role","note");e.innerHTML='<svg width="30" height="30" viewBox="0 0 44 44" aria-hidden="true">'+I[d[0]]+'</svg><p></p>';e.lastChild.textContent=d[1];if(d[2]){var a=document.createElement("a");a.href=d[2];a.textContent=d[1];e.lastChild.textContent="";e.lastChild.appendChild(a)}return e}
function go(){var art=document.querySelector(".wp-article");if(!art)return;
var old=document.querySelector(".bf-fusen"),f=make();
if(old)old.parentNode.insertBefore(f,old.nextSibling);else art.insertBefore(f,art.firstChild);
var out=function(){var x;while((x=f.parentNode&&f.parentNode.closest("details")))x.parentNode.insertBefore(f,x)};out();setTimeout(out,400);window.addEventListener("load",out);
var note=document.getElementById("wp-note");if(note)note.insertBefore(make(),note.querySelector(".wp-note-variants"))}
if(document.readyState==="complete")setTimeout(go,50);else window.addEventListener("load",function(){setTimeout(go,50)})})();
