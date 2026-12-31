(function(){
 var art=document.querySelector('.wp-article'),head=document.getElementById('top');
 if(!art||!head||document.querySelector('.bp-toc'))return;
 var hs=[].slice.call(art.querySelectorAll('details > summary > h3, h3.wp-mh'));
 if(hs.length<3)return;
 var nav=document.createElement('nav');nav.className='bp-toc';nav.setAttribute('aria-label','目次');
 nav.style.cssText='margin:12px 0;padding:10px 14px;border:2px solid #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
 var h='<div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><b style="color:#7A2434">目次</b><button type="button" class="bp-toc-toggle" aria-expanded="true" style="flex:none;padding:5px 13px;border:1.5px solid #B07A3C;border-radius:999px;background:#FFFDF6;color:#2E241C;font:inherit;font-size:.85em;line-height:1.5;cursor:pointer">たたむ</button></div><ol class="bp-toc-list" style="margin:4px 0 0;padding-left:1.4em">';
 hs.forEach(function(el,i){
  if(!el.id)el.id='bptoc-'+i;
  h+='<li><a href="#'+el.id+'" data-i="'+i+'" style="color:#2E241C">'+el.textContent.replace(/[&<>]/g,'')+'</a></li>';
 });
 nav.innerHTML=h+'</ol>';
 var list=nav.querySelector('.bp-toc-list'),toggle=nav.querySelector('.bp-toc-toggle');
 toggle.addEventListener('click',function(){
  var willOpen=list.hidden;
  list.hidden=!willOpen;
  toggle.setAttribute('aria-expanded',String(willOpen));
  toggle.textContent=willOpen?'たたむ':'ひらく';
 });
 head.parentNode.insertBefore(nav,head.nextSibling);
 nav.addEventListener('click',function(e){
  var a=e.target.closest('a[data-i]');if(!a)return;
  var el=hs[+a.getAttribute('data-i')],d=el.closest('details');
  if(d)d.open=true;
  e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});
 });
})();
(function(){
 var art=document.querySelector('.wp-article'),head=document.getElementById('top');
 if(!art||!head)return;
 var h1=head.querySelector('h1'),title=h1?h1.textContent:'';
 // ページ上部のひとこと
 if(title&&!document.querySelector('.bp-onenote')){
  var rel=[].slice.call(document.querySelectorAll('.bpw-foot .cats a')).slice(0,3);
  var p=document.createElement('p');p.className='bp-onenote';
  p.style.cssText='margin:8px 0;padding:6px 10px;border-left:4px solid #B07A3C;background:#FFF8EA;line-height:1.8;font-size:.92em';
  p.innerHTML='ここは「'+title.replace(/[&<>]/g,'')+'」の項目です。'+(rel.length?'関連は '+rel.map(function(a){return '<a href="'+a.getAttribute('href')+'" style="color:#2E241C">'+a.textContent+'</a>'}).join('、')+' など。':'');
  var lead=head.querySelector('.lead');(lead||h1).insertAdjacentElement('afterend',p);
 }
 // 関連スレ
 if(document.querySelector('.bp-thread-link'))return;
 var TL=[[2,'おにぎりの具、梅と昆布で迷ってるよ〜 みんなは何派〜？',/おにぎり|ごはん|米|ごま|食/],[3,'あの……具合が悪い日の雑炊について、お話ししてもいいでしょうか',/雑炊|具合|診療所|体と命/],[4,'ボン、庭の坂で2回転がった！ 記録更新したい！',/ころころ|転が|二頭身/],[5,'あの……ほっぺが先に赤くなってしまうのですが……',/ほっぺ|恥ずか|照れ/],[6,'「にじのゆ」の牛乳、今日もよく冷えてるよ！',/銭湯|おふろ|湯|町/],[7,'【取材中】こころ文庫に新しい本が入ったそうです！',/文庫|本|言葉|記録|町/],[8,'今日はどこを掘る？ わたしは遺跡に行きたいな！',/ボンダイル|ディガー|遺跡|旅/],[9,'今日も朝から整列か。位置を決めるだけで半分が過ぎるぞ',/エーデルリッター|原作|アニマ|歴史/],[11,'ぴよのお話、読んだ！ ちょっとはずかしい！ みんなは？',/ぴよ|小説|BON STORY|第12話/],[12,'【うわさ】次の小説、どんなお話がいいですか？',/小説|物語|BON STORY/],[10,'トップに「今日のボン界」ってのが出てるぞ！ 使ってるか？',/Bonpedia|百科事典|一覧表|タグ/]];
 var tx=(title||'')+(art.textContent||'').slice(0,4000);
 var hit=TL.filter(function(t){return t[2].test(tx)}).slice(0,2);
 if(!hit.length)hit=[TL[(title.length+location.pathname.length)%8]];
 var BBS='https://bon-creations.github.io/bon-bbs/';
 function score(t){var ws=(t[1].match(/[\u3041-\u3096\u30A1-\u30FF\u4E00-\u9FFF]{2,}/g)||[]).filter(function(w){if(/^[\u3041-\u3096]+$/.test(w)&&w.length<3&&w!=='ぴよ')return false;return !/^(あの|ここ|これ|それ|どこ|なんで|ってのは|ですか)$/.test(w)&&!/^(ボン|ボンたち|ボン界|ボンペディア|お知らせ|新機能|速報|取材中|うわさ|今日|今夜|ふしぎ|仮説|会議|記事|小説|掲示板|みんな|最近|記録)$/.test(w)}),sc=0,seen={};ws.forEach(function(w){if(seen[w])return;seen[w]=1;if((title||'').indexOf(w)>=0)sc+=3;else if(tx.indexOf(w)>=0)sc+=1});return sc}
 function render(list){
  var sec=document.createElement('section');sec.className='bp-thread-link';sec.setAttribute('aria-label','関連スレ');
  sec.style.cssText='margin:16px 0;padding:10px 14px;border:2px dashed #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
  sec.innerHTML='<b style="color:#7A2434">かんづめちゃんねるで話題になっています</b><ul style="margin:6px 0 0;padding-left:1.2em">'+list.map(function(t){return '<li><a href="'+BBS+'#t'+t[0]+'" style="color:#2E241C">'+t[1]+'</a></li>'}).join('')+'</ul><a href="'+BBS+'" style="color:#7A2434;font-size:.9em">かんづめちゃんねるの一覧を見る</a><a href="'+BBS+'" style="display:block;margin-top:8px"><img src="assets/bonchannel-promo.webp" alt="かんづめちゃんねる ボンたちの声、あつまってます" loading="lazy" style="display:block;width:100%;max-width:420px;height:auto;border-radius:8px;border:1px solid #D8C7A3"></a>';
  var pn=document.querySelector('.wp-pn');(pn?pn:art).insertAdjacentElement(pn?'beforebegin':'afterend',sec);
 }
 var done=false;
 function go(list){if(done)return;done=true;render(list)}
 var tm=setTimeout(function(){go(hit)},2500);
 fetch(BBS+'bbs.js',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(js){
  var all=[],re=/\{id:(\d+),t:'((?:[^'\\]|\\.)*)',tag:'([^']*)'/g,m;
  while((m=re.exec(js)))all.push([+m[1],m[2].replace(/\\'/g,"'"),m[3]]);
  var cand=all.filter(function(t){return !/お知らせ/.test(t[2])}).map(function(t){return {t:t,s:score(t)}}).filter(function(x){return x.s>=3}).sort(function(a,b){return b.s-a.s||b.t[0]-a.t[0]}).slice(0,2).map(function(x){return x.t});
  clearTimeout(tm);go(cand.length?cand:hit);
 }).catch(function(){clearTimeout(tm);go(hit)});
 return;
 var sec=document.createElement('section');sec.className='bp-thread-link';sec.setAttribute('aria-label','関連スレ');
 sec.style.cssText='margin:16px 0;padding:10px 14px;border:2px dashed #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
 sec.innerHTML='<b style="color:#7A2434">かんづめちゃんねるで話題になっています</b><ul style="margin:6px 0 0;padding-left:1.2em">'+hit.map(function(t){return '<li><a href="https://bon-creations.github.io/bon-bbs/#t'+t[0]+'" style="color:#2E241C">'+t[1]+'</a></li>'}).join('')+'</ul><a href="https://bon-creations.github.io/bon-bbs/" style="color:#7A2434;font-size:.9em">かんづめちゃんねるの一覧を見る</a><a href="https://bon-creations.github.io/bon-bbs/" style="display:block;margin-top:8px"><img src="assets/bonchannel-promo.webp" alt="かんづめちゃんねる ボンたちの声、あつまってます" loading="lazy" style="display:block;width:100%;max-width:420px;height:auto;border-radius:8px;border:1px solid #D8C7A3"></a>';
 var pn=document.querySelector('.wp-pn');(pn?pn:art).insertAdjacentElement(pn?'beforebegin':'afterend',sec);
})();
(function(){
 var art=document.querySelector('.wp-article'),head=document.getElementById('top');
 if(!art||!head)return;
 var h1=head.querySelector('h1');if(!h1)return;
 var file=location.pathname.split('/').pop()||'';
 var DEF={'bp_g3-bon.html':'ボン(種族)とは、ボン界で暮らす住人のことである。','bp_g3-ofuro.html':'おふろとは、ボン界で毎日入るならわしである。','bp_g3-aruaru.html':'ボンあるあるとは、ボンたちの暮らしでよく見られる小さな出来事を集めたものである。','bp_g3-korokoro.html':'ころころとは、ボンが転がる動きのことである。','bp_g3-hoppeiro.html':'ほっぺの色とは、ボンの気持ちと体の様子を知る手がかりである。','bp_g3-hoppe.html':'ほっぺとは、ボンの顔のやわらかい部分で、気持ちが色や温度に出るところである。','bp_g3-onigiri.html':'おにぎりとは、ボン界でよく食べられる、ごはんを握った食べ物である。','bp_g3-zosui.html':'ほやほや雑炊とは、ボン界のやさしい雑炊である。','bp_g3-ramen.html':'ラーメンとは、ボン界で親しまれている麺料理である。','bp_g3-gyudon.html':'牛丼とは、ボン界でも親しまれているどんぶり料理である。','bp_g3-kushami.html':'くしゃみとは、ボンの体から「ボンッ」と出る反応である。','bp_g3-shakkuri.html':'しゃっくりとは、「ボン」と出る体の反応である。','bp_g3-negari.html':'寝がえりとは、ボンが眠っているあいだに体の向きを変える動きである。','bp_g3-piyo.html':'ぴよとは、ひょえボンが大切にしている、ひよこのぬいぐるみである。','bp_g3-nitoushin.html':'二頭身とは、ボンの体の割合の特徴である。','bp_g3-ashioto.html':'足音とは、ボンが走ると「ぱたぱた」と鳴る音である。','bp_g3-hozonshoku.html':'保存食とは、長く置いておける食べ物のことである。','bp_g3-goma.html':'ごまとは、ごはんなどにかけて食べる、ボン界の食材である。'};
 var after=h1;
 if(!document.querySelector('.bp-tagrow')&&!document.getElementById('bp-tagbox')){
  var T=[['ごはん',/ごはん|ご飯|おにぎり|雑炊|ラーメン|牛丼|米|ごま|バター|保存食|おやつ|名物|食卓|兵糧/],['ころころ・体',/ころころ|ほっぺ|(?<![0-9０-９])体|身体|二頭身|寝がえり|くしゃみ|しゃっくり|足音|ヘアバンド/],['7体のボン',/おこボン|にこボン|ひょえボン|もぐボン|ねむボン|てれボン|にじボン|7体/],['言葉・声',/言葉|声|掛け声|呼び方|あいさつ|方言|おまじない/],['暮らし・町',/暮らし|おうち|おふろ|町|引っ越し|仕事|学校|家/],['成長・本能',/ほやほや|成長|本能|一生|いんきょ|段階/],['国・歴史・戦国',/国|歴史|戦国|ボメリコ|梵/],['あそび・音楽',/あそび|ゲーム|音楽|歌|テレビ|BonTube|ぬいぐるみ|キャラソン/]];
  var title=h1.textContent,txt=art.textContent,tags=[];
  T.forEach(function(t,k){var m=txt.match(new RegExp(t[1].source,'g'));if(t[1].test(title)||(m&&m.length>=6))tags.push([t[0],k,m?m.length:0])});
  tags.sort(function(a,b){return b[2]-a[2]});tags=tags.slice(0,4);
  if(tags.length){var tp=document.createElement('p');tp.className='bp-tagrow';tp.style.cssText='margin:6px 0;font-size:.9em;line-height:2';
   tp.innerHTML=tags.map(function(t){return '<a href="bp_tags.html#tag-'+t[1]+'" style="display:inline-block;margin:0 6px 0 0;padding:0 10px;border:1px solid #B07A3C;border-radius:14px;color:#2E241C;text-decoration:none;background:#FFF8EA">#'+t[0]+'</a>'}).join('');
   h1.insertAdjacentElement('afterend',tp);after=tp;}
 }
 if(DEF[file]&&!document.querySelector('.bp-def')){
  var dp=document.createElement('p');dp.className='bp-def';dp.style.cssText='margin:8px 0;line-height:1.9;font-weight:bold;color:#2E241C';dp.textContent=DEF[file];
  after.insertAdjacentElement('afterend',dp);
 }
 // 自動リンク
 var L=[['おこボン','bp_g7-oko.html'],['にこボン','bp_g7-niko.html'],['ひょえボン','bp_g7-hyoe.html'],['もぐボン','bp_g7-mogu.html'],['ねむボン','bp_g7-nemu.html'],['てれボン','bp_g7-tere.html'],['にじボン','bp_g7-niji.html'],['ころころ','bp_g3-korokoro.html'],['ほっぺの色','bp_g3-hoppeiro.html'],['二頭身','bp_g3-nitoushin.html'],['寝がえり','bp_g3-negari.html'],['くしゃみ','bp_g3-kushami.html'],['しゃっくり','bp_g3-shakkuri.html'],['おふろ','bp_g3-ofuro.html'],['診療所','bp_g20-shinryojo.html'],['おにぎり','bp_g3-onigiri.html'],['雑炊','bp_g3-zosui.html'],['ラーメン','bp_g3-ramen.html'],['牛丼','bp_g3-gyudon.html'],['ぴよ','bp_g3-piyo.html']].filter(function(x){return x[1]!==file}).sort(function(a,b){return b[0].length-a[0].length});
 var done={};
 var w=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentNode;if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  if(p.closest('a,h1,h2,h3,h4,summary,script,style,.bp-voices,.bp-toc,.bp-onenote,.bp-def,.bp-tagrow,blockquote,table'))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){
  var s=n.nodeValue,hit=null;
  L.forEach(function(x){if(done[x[0]])return;var i=s.indexOf(x[0]);if(i>=0&&(!hit||i<hit.i))hit={i:i,k:x[0],u:x[1]}});
  if(!hit)return;done[hit.k]=1;
  var a=document.createElement('a');a.href=hit.u;a.textContent=hit.k;a.style.cssText='color:#7A2434;text-decoration:underline dotted';
  var rest=n.splitText(hit.i);rest.nodeValue=rest.nodeValue.slice(hit.k.length);
  n.parentNode.insertBefore(a,rest);
 });
})();
