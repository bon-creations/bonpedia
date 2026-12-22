(function(){
 var anchor=document.querySelector('.wp-page-updated');
 if(!anchor||!window.BP_INDEX)return;
 var SKIP=/編集部|設定メモ|Bonpediaについて|設定検討|原文ママ|博士の索引|あわせて読む/;
 var pool=window.BP_INDEX.filter(function(x){return x&&x[0]&&x[1]&&x[3]&&x[3].length>18&&!SKIP.test(x[1])&&!/^bp_(a\d|koushin)/.test(x[0])});
 if(!pool.length)return;
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function cut(s,n){s=String(s);return s.length>n?s.slice(0,n)+'…':s}
 var d=new Date(),seed=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
 var idx=seed%pool.length;
 var box=document.createElement('section');
 box.className='bp-extra';
 box.setAttribute('aria-label','今日のボン界と記事サイコロ');
 box.style.cssText='display:flex;flex-wrap:wrap;gap:12px;margin:14px 0';
 var cs='flex:1 1 280px;border:2px solid #B07A3C;border-radius:10px;background:#FFF8EA;padding:12px 14px;line-height:1.8';
 box.innerHTML='<div style="'+cs+'"><b style="color:#7A2434">今日のボン界</b><div id="bpx-today" style="margin:6px 0"></div><button type="button" id="bpx-next" style="padding:6px 12px;min-height:36px;border:1px solid #B07A3C;border-radius:8px;background:#fff;cursor:pointer">べつのネタ</button></div>'+
 '<div style="'+cs+'"><b style="color:#7A2434">記事サイコロ</b><div id="bpx-dice" aria-live="polite" style="margin:6px 0;min-height:3.6em">ふると、記事がひとつ出るよ。</div><button type="button" id="bpx-roll" style="padding:6px 12px;min-height:36px;border:1px solid #B07A3C;border-radius:8px;background:#fff;cursor:pointer">🎲 ふる</button></div>';
 var bb=document.createElement('a');bb.href='https://bon-creations.github.io/bon-bbs/';bb.setAttribute('aria-label','ぼんちゃんねる(掲示板)を読む');bb.style.cssText='flex:1 1 100%;display:block;border:2px solid #7A2434;border-radius:12px;overflow:hidden;background:#FFF8EA;text-decoration:none;color:#fff;position:relative';bb.innerHTML='<img src="assets/bonchannel-promo.webp" alt="ぼんちゃんねる ボンたちの声、あつまってます" style="display:block;width:100%;height:auto"><span style="display:block;padding:8px 12px;background:#7A2434;text-align:center;font-weight:bold">💬 ぼんちゃんねるを読む <small style="font-weight:normal">(みる専用)</small></span>';box.insertBefore(bb,box.firstChild);
 anchor.parentNode.insertBefore(box,anchor.nextSibling);
 function show(el,x){el.innerHTML='<a href="'+esc(x[0])+'" style="color:#2E241C"><b>'+esc(x[1])+'</b></a><br><span style="font-size:.92em;color:#75634D">'+esc(cut(x[3],70))+'</span>'}

 var rc=document.createElement('div');rc.style.cssText=cs;
 rc.innerHTML='<b style="color:#7A2434">最近の更新</b><ul id="bpx-recent" style="margin:6px 0;padding-left:1.2em;font-size:.92em"><li>読み込み中…</li></ul><a href="bp_koushin.html" style="color:#2E241C">更新の履歴を見る</a>';
 box.appendChild(rc);
 try{fetch('bp_koushin.html').then(function(r){return r.text()}).then(function(t){
  var doc=new DOMParser().parseFromString(t,'text/html'),es=[].slice.call(doc.querySelectorAll('article.entry')).slice(0,5),ul=document.getElementById('bpx-recent');
  ul.innerHTML=es.map(function(e){var tm=e.querySelector('time'),p=e.querySelector('p');return '<li>'+esc((tm?tm.textContent.replace(/^\d+年/,''):'')+' '+cut(p?p.textContent:'',46))+'</li>'}).join('')||'<li>まだありません</li>';
 }).catch(function(){document.getElementById('bpx-recent').innerHTML='<li>読み込めませんでした</li>'})}catch(e){}
 var t=document.getElementById('bpx-today');show(t,pool[idx]);
 document.getElementById('bpx-next').addEventListener('click',function(){idx=(idx+1+Math.floor(Math.random()*(pool.length-1)))%pool.length;show(t,pool[idx])});
 var dice=document.getElementById('bpx-dice'),busy=false;
 document.getElementById('bpx-roll').addEventListener('click',function(){
  if(busy)return;busy=true;var n=0;
  var h=setInterval(function(){dice.textContent='🎲 '+pool[Math.floor(Math.random()*pool.length)][1];n++;
   if(n>=8){clearInterval(h);show(dice,pool[Math.floor(Math.random()*pool.length)]);busy=false}},90);
 });
})();
