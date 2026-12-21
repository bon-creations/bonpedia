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
 var V=[['おこボン','おこってないわよ！ ほっぺは、ふくらんでるだけ！'],['にこボン','読んでたら、いつのまにか歌ってたよ〜♪'],['ひょえボン','ボン、ノートに写したいな。……ノート、どこだっけ。ふにゃ。'],['もぐボン','読んだらおなかすいたよ〜。おにぎり、あるかな〜。'],['ねむボン','僕、ここまで読んで……ふぁ……つづきは、夢で会おうね……。'],['てれボン','わ、私のことも書いてあります……。あの、あまり見ないでくださいね……。'],['にじボン','うむ、我輩も見ておるぞ。ほどよい出来である。']];
 var s=0;for(var i=0;i<location.pathname.length;i++)s=(s*31+location.pathname.charCodeAt(i))%9973;
 var a=s%7,b=(a+2+s%3)%7,c=(b+2)%7;if(c===a)c=(c+1)%7;
 var sec=document.createElement('section');sec.className='bp-voices';sec.setAttribute('aria-label','みんなの声');
 sec.style.cssText='margin:16px 0;padding:10px 14px;border:2px dashed #B07A3C;border-radius:10px;background:#FFF8EA;line-height:1.9;font-size:.95em';
 sec.innerHTML='<b style="color:#7A2434">みんなの声</b> <small style="color:#75634D">(ボンたちの一言。書きこみはできないよ)</small><ul style="margin:6px 0 0;padding-left:1.2em">'+[a,b,c].map(function(i){return '<li><b>'+V[i][0]+'</b>：'+V[i][1]+'</li>'}).join('')+'</ul>';
 var pn=document.querySelector('.wp-pn');(pn?pn:art).insertAdjacentElement(pn?'beforebegin':'afterend',sec);
})();
