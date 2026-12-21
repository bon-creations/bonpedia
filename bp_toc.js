(function(){
 var art=document.querySelector('.wp-article'),head=document.getElementById('top');
 if(!art||!head||document.querySelector('.bp-toc'))return;
 var hs=[].slice.call(art.querySelectorAll('details > summary > h3, h3.wp-mh'));
 if(hs.length<3)return;
 var nav=document.createElement('nav');nav.className='bp-toc';nav.setAttribute('aria-label','目次');
 nav.style.cssText='margin:12px 0;padding:10px 14px;border:2px solid #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
 var h='<b style="color:#7A2434">目次</b><ol style="margin:4px 0 0;padding-left:1.4em">';
 hs.forEach(function(el,i){
  if(!el.id)el.id='bptoc-'+i;
  h+='<li><a href="#'+el.id+'" data-i="'+i+'" style="color:#2E241C">'+el.textContent.replace(/[&<>]/g,'')+'</a></li>';
 });
 nav.innerHTML=h+'</ol>';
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
 // みんなの声
 if(document.querySelector('.bp-voices'))return;
 var V=[
['赤いアタシ','おこってないわよ！ ほっぺは、ふくらんでるだけ！','',0],
['ハッピーアンテナ','読んでたら、いつのまにか歌ってたよ〜♪','歌|音|声|あそび|ゲーム|ごはん',0],
['ころころリス','ボン、ノートに写したいな。……ノート、どこだっけ。','ころころ|ほっぺ|ほやほや|成長|ノート',0],
['おにぎりやさん','読んだらおなかすいたよ〜。おにぎり、あるかな〜。','ごはん|おにぎり|雑炊|ラーメン|牛丼|米|ごま|食',0],
['ひなたぼっこ','僕、ここまで読んで……ふぁ……つづきは、夢で会おうね……。','眠|寝|夢|夜|ねむ|朝',0],
['そでかくし','わ、私のことも書いてあります……。あの、あまり見ないでくださいね……。','ほっぺ|恋|気持ち|あいさつ|ふれあい',0],
['副館長さん','うむ、我輩も見ておるぞ。ほどよい出来である。','歴史|博物館|言葉|記録|編集',0],
['切手あつめ','こんにちは。この記事、手紙に書いて送りたくなりました。','手紙|あいさつ|言葉|町',0],
['番台のあねご','あたしの湯のことも、ちゃんと書いとくれよ。お風呂上がりの牛乳は忘れずにね！','おふろ|湯|体|あたたか|銭湯',0],
['本のしおり','……静かに読ませていただきました。続きは、こころ文庫でも借りられますよ。','言葉|本|記録|文字|歴史',0],
['早起き駅員','おう、読んだぞ！ 駅弁でも食べながら、また来てくれよな！','電車|駅|旅|朝|町',0],
['焼きたて試食係','あらあら、いい記事ですね〜。焼きたてのパンを、ひとくちどうぞ。','ごはん|パン|ごま|朝|食',0],
['おまけ多め','おう、読んだぜ。ま、まあ、なかなか悪くねえな。コロッケ、おまけしとくぜ。','ごはん|おにぎり|町|食|名物',0],
['心配性さん','あの……読んでいて少し心配になりました。体は大丈夫でしょうか。','体|ほっぺ|診療所|ほやほや|具合',0],
['やわらか先生','ふふ、読んでいて、ほっとしました。お体をたいせつにしてくださいね。','体|ほっぺ|診療所|医療|眠',0],
['商店街のおれ','おう、いい記事だな！ 今日のかぶ、安くしとくぜ！','町|ごはん|食|名物|市場',0],
['ハンコまっすぐ','拝読いたしました。お困りごとがあれば、どうぞ窓口へお越しください。','行政|仕組み|ルール|決まり|町|権利',0],
['町の記者さん','わあ、面白い記事ですね！ 町の新聞でも取り上げたいです！','歴史|町|記録|新聞|ニュース',0],
['見まわり係','自分は、記事を読みながら、町の見まわりをしております！ 異常なし！','町|ルール|決まり|安全|災害',0],
['ななしボン','ボン。','',0],
['ななしボン','おもしろかった。','',0],
['ジニーのおじいちゃん','ほう、よくできた記事じゃな。孫に読ませてやりたいものだ。','家族|歴史|旅|あいさつ',1],
['赤ずきん','まあ、読んでいて楽しかったわ。お茶でも、いかが？','ごはん|家族|あいさつ|おふろ',1],
['金はないけどリッチだぜ','金はないけどリッチだぜ！ ……いい記事だったぜ！','お金|旅|仕事',1],
['ディガーの嫁','うちのボン、また掘りに行ったのよ。この記事、帰ったら読ませるわね。','旅|歴史|記録|家族',1],
['ディガー見習い','ぼく、まだ見習いだけど、この記事は宝物みたいだと思う！','歴史|旅|記録|冒険',1],
['鋼','ふん。悪くない。','歴史|仕組み|決まり',1],
['一人遊び','……森の中でも、読めるかな。ここ、ちょっと好きだよ。','自然|眠|夢|ひとり',1],
['酒場の歌い手','ふふ、いい記事ね。つい、口ずさみたくなっちゃった。','歌|音|声|音楽',1],
['めらめら','おう、燃えるぜ！ いい記事は、めらめらと心に火がつくな！','あそび|ゲーム|音楽|行事',1],
['置き物','…………うむ。','歴史|町|決まり',1],
['野生の勘','野生の勘だが、この記事、当たりだな。','自然|動物|ころころ',1],
['指図は受けない','ふん、指図は受けねえ。……が、まあ、悪くない記事だ。','おふろ|眠|自然|気持ち|酒|決まり',1]];
 function pick(){var t=(document.title||'')+' '+(art.textContent||'').slice(0,3000);
  var sc=V.map(function(v,i){var s=0;if(v[2]){v[2].split('|').forEach(function(k){if(t.indexOf(k)>=0)s++})}return [i,s]});
  var seed2=0;for(var i=0;i<location.pathname.length;i++)seed2=(seed2*31+location.pathname.charCodeAt(i))%9973;
  var main=sc.filter(function(p){return !V[p[0]][3]}).sort(function(a,b){return (b[1]-a[1])||(((a[0]*7+seed2)%13)-((b[0]*7+seed2)%13))});
  var out=[main[0][0],main[1][0]];
  var bd=sc.filter(function(p){return V[p[0]][3]});
  var nanashi=(seed2%3===0);
  if(nanashi){out.push(V.findIndex(function(v){return v[0]==='ななしボン'&&true}))}
  else{bd.sort(function(a,b){return (b[1]-a[1])||(((a[0]*5+seed2)%11)-((b[0]*5+seed2)%11))});out.push(bd[0][0])}
  return out}
 var ix=pick();var a=ix[0],b=ix[1],c=ix[2];
 var sec=document.createElement('section');sec.className='bp-voices';sec.setAttribute('aria-label','みんなの声');
 sec.style.cssText='margin:16px 0;padding:10px 14px;border:2px dashed #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
 function hid(n){var h=0,s=location.pathname+n;for(var i=0;i<s.length;i++)h=(h*131+s.charCodeAt(i))%1679616;var r=h.toString(36);while(r.length<4)r='0'+r;return r}
 sec.innerHTML='<b style="color:#7A2434">みんなの声</b> <small style="color:#75634D">(みる専用。書きこみはできないよ)</small><div style="margin:6px 0 0">'+[a,b,c].map(function(i,n){return '<div style="margin:0 0 6px"><b style="color:#7A2434">'+(n+1)+'：</b><b style="color:#2E7D32">'+V[i][0]+'</b><span style="color:#75634D;font-size:.85em"> 2026/12/22 ID:'+hid(V[i][0])+'</span><br><span style="padding-left:1.6em">'+V[i][1]+'</span></div>'}).join('')+'</div>';
 var pn=document.querySelector('.wp-pn');(pn?pn:art).insertAdjacentElement(pn?'beforebegin':'afterend',sec);
})();
(function(){
 var art=document.querySelector('.wp-article'),head=document.getElementById('top');
 if(!art||!head)return;
 var h1=head.querySelector('h1');if(!h1)return;
 var file=location.pathname.split('/').pop()||'';
 var DEF={'bp_g3-bon.html':'ボン(種族)とは、ボン界で暮らす住人のことである。','bp_g3-ofuro.html':'おふろとは、ボン界で毎日入るならわしである。','bp_g3-aruaru.html':'ボンあるあるとは、ボンたちの暮らしでよく見られる小さな出来事を集めたものである。','bp_g3-korokoro.html':'ころころとは、ボンが転がる動きのことである。','bp_g3-hoppeiro.html':'ほっぺの色とは、ボンの気持ちと体の様子を知る手がかりである。','bp_g3-hoppe.html':'ほっぺとは、ボンの顔のやわらかい部分で、気持ちが色や温度に出るところである。','bp_g3-onigiri.html':'おにぎりとは、ボン界でよく食べられる、ごはんを握った食べ物である。','bp_g3-zosui.html':'ほやほや雑炊とは、ボン界のやさしい雑炊である。','bp_g3-ramen.html':'ラーメンとは、ボン界で親しまれている麺料理である。','bp_g3-gyudon.html':'牛丼とは、ボン界でも親しまれているどんぶり料理である。','bp_g3-kushami.html':'くしゃみとは、ボンの体から「ボンッ」と出る反応である。','bp_g3-shakkuri.html':'しゃっくりとは、「ボン」と出る体の反応である。','bp_g3-negari.html':'寝がえりとは、ボンが眠っているあいだに体の向きを変える動きである。','bp_g3-piyo.html':'ぴよとは、ひょえボンが大切にしている、ひよこのぬいぐるみである。','bp_g3-nitoushin.html':'二頭身とは、ボンの体の割合の特徴である。','bp_g3-ashioto.html':'足音とは、ボンが走ると「ぱたぱた」と鳴る音である。','bp_g3-hozonshoku.html':'保存食とは、長く置いておける食べ物のことである。','bp_g3-goma.html':'ごまとは、ごはんなどにかけて食べる、ボン界の食材である。'};
 var after=h1;
 if(!document.querySelector('.bp-tagrow')){
  var T=[['ごはん',/ごはん|ご飯|おにぎり|雑炊|ラーメン|牛丼|米|ごま|バター|保存食|おやつ|名物|食卓|兵糧/],['ころころ・体',/ころころ|ほっぺ|体|身体|二頭身|寝がえり|くしゃみ|しゃっくり|足音|ヘアバンド/],['7体のボン',/おこボン|にこボン|ひょえボン|もぐボン|ねむボン|てれボン|にじボン|7体|7人/],['言葉・声',/言葉|声|掛け声|呼び方|あいさつ|方言|おまじない/],['暮らし・町',/暮らし|おうち|おふろ|町|引っ越し|仕事|学校|家/],['成長・本能',/ほやほや|成長|本能|一生|いんきょ|段階/],['国・歴史・戦国',/国|歴史|戦国|ボメリコ|梵/],['あそび・音楽',/あそび|ゲーム|音楽|歌|テレビ|BonTube|ぬいぐるみ|キャラソン/]];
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
