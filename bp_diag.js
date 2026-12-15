/* 推しボン診断（5問・4択）。結果の推しは保存して、ページを読み直す。 */
(function () {
  var Q = [
    { q: '休みの日、どう過ごす？', a: [['外でのびのび遊ぶ', 'niji'], ['ごはんを作って食べる', 'mogu'], ['友だちとおしゃべりする', 'niko'], ['昼寝でぐっすり', 'nemu']] },
    { q: 'びっくりする出来事があったら？', a: [['すぐ身がまえる', 'hyoe'], ['むっとして言い返す', 'oko'], ['照れて顔をかくす', 'tere'], ['笑ってごまかす', 'niko']] },
    { q: '大事にしたいものは？', a: [['仲間との居場所', 'mogu'], ['言葉や詩', 'tere'], ['夢の時間', 'nemu'], ['自分らしさの色', 'niji']] },
    { q: '負けたとき、どうする？', a: [['くやしくて次こそ勝つ', 'oko'], ['こわくて引っこむ', 'hyoe'], ['落ちこむけど、すぐ前を向く', 'niko'], ['気にせず、ごろんと寝る', 'nemu']] },
    { q: 'ほしいものは？', a: [['新しい服', 'niji'], ['おいしいごはん', 'mogu'], ['本や言葉の本', 'tere'], ['まくらとふとん', 'nemu']] }
  ];
  var NAME = { niji: 'にじボン', oko: 'おこボン', hyoe: 'ひょえボン', niko: 'にこボン', mogu: 'もぐボン', nemu: 'ねむボン', tere: 'てれボン' };
  var DESC = {
    niji: '白い髪と銀色の瞳を持つ、虹がモチーフのボン。副館長だ。',
    oko: '強気で負けず嫌い、でも仲間思い。',
    hyoe: 'こわがりで仲間思い。',
    niko: '明るく元気いっぱい。',
    mogu: '食べることと料理が大好き。みんなの居場所を作りたい。',
    nemu: 'マイペースで、どこでも眠れる。夢とひなたぼっこが好き。',
    tere: '照れ屋でやさしく、詩やことばを大切にする。'
  };
  function save(id) {
    try {
      var a = JSON.parse(localStorage.getItem('bm-oshis') || '[]');
      a = Array.isArray(a) ? a.filter(function (x) { return x !== id; }) : [];
      a.unshift(id);
      localStorage.setItem('bm-oshis', JSON.stringify(a));
      localStorage.setItem('bm-oshi', id);
      localStorage.setItem('bp-favorite-bon', id);
    } catch (e) {}
  }
  function result(answers) {
    var tally = {}, first = answers[0];
    answers.forEach(function (id) { tally[id] = (tally[id] || 0) + 1; });
    var best = -1, ids = [];
    Object.keys(tally).forEach(function (id) {
      if (tally[id] > best) { best = tally[id]; ids = [id]; }
      else if (tally[id] === best) ids.push(id);
    });
    return ids.length === 1 ? ids[0] : (ids.indexOf(first) >= 0 ? first : ids[0]);
  }
  function css() {
    if (document.getElementById('bp-diag-css')) return;
    var st = document.createElement('style'); st.id = 'bp-diag-css';
    st.textContent = '.bp-diag{margin-top:8px;padding:10px 12px;border:1.5px solid #9A865F;border-radius:12px;background:#FFF9ED;color:#2E241C;font-size:14px}.bp-diag-step{margin:0 0 4px;font-size:12px;color:#665744}.bp-diag-q{margin:0 0 8px}.bp-diag-desc{margin:0 0 8px;font-size:13px}.bp-diag-opts{display:flex;flex-wrap:wrap;gap:6px}.bp-diag-opts button{min-height:34px;padding:4px 10px;border:1.5px solid #7A6B52;border-radius:9px;background:#fff;color:#2E241C;font:inherit;font-size:13px;cursor:pointer}';
    document.head.appendChild(st);
  }
  function start(host) {
    if (!host) return;
    css();
    var box = host.querySelector('.bp-diag');
    if (!box) { box = document.createElement('div'); box.className = 'bp-diag'; host.appendChild(box); }
    var step = 0, answers = [];
    function show() {
      if (step < Q.length) {
        box.innerHTML = '<p class="bp-diag-step">' + (step + 1) + ' / ' + Q.length + '</p><p class="bp-diag-q"><b>' + Q[step].q + '</b></p><div class="bp-diag-opts">' +
          Q[step].a.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + x[0] + '</button>'; }).join('') + '</div>';
        box.querySelectorAll('button[data-i]').forEach(function (b) {
          b.addEventListener('click', function () {
            answers.push(Q[step].a[Number(b.getAttribute('data-i'))][1]);
            step++; show();
          });
        });
      } else {
        var id = result(answers);
        box.innerHTML = '<p class="bp-diag-q"><b>あなたの推しは、' + NAME[id] + '！</b></p><p class="bp-diag-desc">' + DESC[id] + '</p>' +
          '<div class="bp-diag-opts"><button type="button" data-set="' + id + '">このボンを推しにする</button><button type="button" data-retry="1">やり直す</button></div>';
        box.querySelector('[data-set]').addEventListener('click', function () { save(id); location.reload(); });
        box.querySelector('[data-retry]').addEventListener('click', function () { step = 0; answers = []; show(); });
      }
    }
    show();
  }
  window.bpDiagStart = start;
})();
