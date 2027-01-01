(function () {
  if (document.body && document.body.classList.contains('bpw-page')) return;
  if (document.querySelector('.bp-favorite')) return;
  var article = document.querySelector('.wp-article');
  if (!article) return;
  var names = { niji: 'にじボン', oko: 'おこボン', hyoe: 'ひょえボン', niko: 'にこボン', mogu: 'もぐボン', nemu: 'ねむボン', tere: 'てれボン', none: '設定しない' };
  var colors = { oko: '#C8402F', hyoe: '#2F3B7C', niko: '#E0A21F', mogu: '#3F7B4C', nemu: '#6B5BA8', tere: '#D0708A', niji: '#8AA7C9', none: '#9A865F' };
  var order = ['niji', 'oko', 'hyoe', 'niko', 'mogu', 'nemu', 'tere', 'none'];
  var cur = '';
  try {
    var a = JSON.parse(localStorage.getItem('bm-oshis') || '[]');
    cur = (Array.isArray(a) && a[0]) || localStorage.getItem('bm-oshi') || localStorage.getItem('bp-favorite-bon') || 'none';
  } catch (e) { cur = 'none'; }
  if (!names[cur]) cur = 'none';
  var css = '.bp-oshi{margin:0 0 12px;padding:10px 12px;border:1.5px solid #9A865F;border-radius:12px;background:#FFF9ED;color:#2E241C;font-size:13px}' +
    '.bp-oshi b{font-size:15px}.bp-oshi .bp-oshi-note{margin:6px 0 0;font-size:12px;color:#665744}' +
    '.bp-oshi-opts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.bp-oshi-opts button{min-height:34px;padding:4px 10px;border:1.5px solid transparent;border-radius:9px;background:transparent;color:#2E241C;font:inherit;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px}' +
    '.bp-oshi-opts button i{display:inline-block;width:14px;height:14px;border-radius:50%;border:1.5px solid rgba(46,36,28,.25)}' +
    '.bp-oshi-opts button[aria-pressed="true"]{background:#F1E4CC;border-color:#7A6B52;font-weight:700}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var box = document.createElement('section');
  box.className = 'bp-oshi'; box.setAttribute('aria-label', '推しボン選択');
  function note() {
    return cur === 'none' ? '推しボンは設定していません。' : '推しボン：' + names[cur] + '。';
  }
  function render() {
    box.innerHTML = '<b>推しボン</b><p class="bp-oshi-note">' + note() + '</p><div class="bp-oshi-opts"><button type="button" data-oshi-diag="1">推しボン診断をする</button></div><div class="bp-diag-host"></div>';
  }
  render();
  box.addEventListener('click', function (e) {
    var d = e.target.closest('button[data-oshi-diag]'); if (d) { if (window.bpDiagStart) window.bpDiagStart(box.querySelector('.bp-diag-host')); return; }
    var b = e.target.closest('button[data-oshi]'); if (!b) return;
    cur = b.getAttribute('data-oshi');
    try {
      if (cur !== 'none') {
        var a2 = JSON.parse(localStorage.getItem('bm-oshis') || '[]');
        a2 = Array.isArray(a2) ? a2.filter(function (x) { return x !== cur; }) : [];
        a2.unshift(cur);
        localStorage.setItem('bm-oshis', JSON.stringify(a2));
        localStorage.setItem('bm-oshi', cur);
        localStorage.setItem('bp-favorite-bon', cur);
      } else {
        localStorage.setItem('bm-oshis', '[]');
        localStorage.removeItem('bm-oshi');
        localStorage.removeItem('bp-favorite-bon');
      }
    } catch (err) {}
    render();
    try { window.dispatchEvent(new Event('bm:oshi-change')); } catch (err) {}
  });
  article.parentNode.insertBefore(box, article);
})();
