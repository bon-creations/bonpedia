(function () {
  var ADS = [
    { label: "PR", title: "お手紙は ふみボンに おまかせ", body: "今日の気持ちを、ていねいに 届けます。", co: "株式会社ふみボン便", cta: "手紙の記事へ", href: "bp_w16.html#w5-tegami" },
    { label: "PR", title: "おにぎりや（しょくどう）", body: "にぎりたては、ほっぺまで温かい。", co: "有限会社むすびの里", cta: "おにぎりの記事へ", href: "bp_g3-onigiri.html" },
    { label: "PR", title: "ほやほやまくら", body: "ほやほやの時期の、ねむりの友。", co: "株式会社ほやほや寝具", cta: "ほやほやの記事へ", href: "bp_w13.html" },
    { label: "PR", title: "ボン界の お手伝い募集", body: "ちいさなお手伝い、大歓迎。おやつ付き。", co: "ボン界人材センター", cta: "仕事の記事へ", href: "bp_g2-shigoto.html" },
    { label: "PR", title: "おためしバイト制度", body: "6人のボンが、日替わりで案内します。", co: "株式会社おためしワークス", cta: "ボン界の案内へ", href: "bonpedia.html" },
    { label: "PR", title: "館長より", body: "寄り道は、目的の記事より長くなる場合があります。", co: "ボン界 文化振興会", cta: "寄り道を見る", href: "bonpedia.html" },
    { label: "PR", title: "編集部からのお願い", body: "誤字を見つけたら、そっと教えてください。", co: "ボンペディア友の会", cta: "編集部について", href: "bp_g11-editorial.html" },
    { label: "PR", title: "いろどり町へ、ようこそ", body: "町の ひとびとが、いつでも あなたを待っています。", co: "いろどり町観光協会", cta: "いろどり町の記事へ", href: "bp_g20-machi.html" },
    { label: "PR", title: "今夜も、ひとりで。でも、ほっとする。", body: "作る気がない夜は、ほやほや雑炊をお届けします。", co: "有限会社ひとりごはん便", cta: "ごはんの記事へ", href: "bp_g10-kodokunobonmeshi.html", img: "bp_ad-kodoku.jpg" },
    { label: "PR", title: "次の出会いは、ボンの手で。", body: "ひと言が出ないあなたへ。いつもの帰り道、もう一歩だけ前へ。", co: "株式会社ボンボン縁結び", cta: "お見合いの記事へ", href: "bp_g10-omiai.html", img: "bp_ad-omiai.jpg" },
    { label: "PR", title: "島へ行く前に、地図を一枚。", body: "海と町並みを、ゆっくり歩く旅のはじまり。", co: "ボンダイル観光株式会社", cta: "島の記事へ", href: "bp_g9-bondail.html", img: "bp_ad-bondail.jpg" },
    { label: "PR", title: "その小さな落とし物、探します。", body: "ボンの小物から、大事な約束まで。受付は年中無休です。", co: "なくしもの探偵社", cta: "事件の記事へ", href: "bp_g10-bontopia.html", img: "bp_ad-bontopia.jpg" },
    { label: "PR", title: "お茶わんの上の、ひと粒から。", body: "ごはんの歴史をたどると、毎日がちょっと特別になります。", co: "株式会社こめこめ便", cta: "米文化の記事へ", href: "bp_g3-kome.html", img: "bp_ad-kome.jpg" },
    { label: "PR", title: "今日の一行を、残しておこう。", body: "書きとめるほど、思い出は深くなる。", co: "株式会社ボン奥記ノート", cta: "ボン奥記の記事へ", href: "bp_g7-oku.html", img: "bp_ad-oku.jpg" },
    { label: "PR", title: "湯けむりの町、ひと休み。", body: "ぬくぬく温泉、いよいよ開業。", co: "株式会社ぬくぬく温泉企画", cta: "くわしく見る" },
    { label: "PR", title: "迷ったら、まず地図。", body: "町の場所と道のりを、一枚にまとめました。", co: "株式会社ボンマップ", cta: "地図を見る" },
    { label: "PR", title: "いろどり幼稚園、入園受付中。", body: "手作りの工作と季節の行事で、毎日がにぎやか。", co: "いろどり町役場 こども課", cta: "くわしく見る", img: "bp_ad-iroodori.jpg" },
    { label: "PR", title: "ボンボン、あそびにいこう。", body: "ルールはかんたん。ボンの手でも、すぐにはじめられる。", co: "ボンボン遊戯株式会社", cta: "ボンボンの記事へ", href: "bp_g10-bonbon.html" },
    { label: "PR", title: "外あそび、はじめよう。", body: "広場でも、公園でも。走れば、もっと楽しい。", co: "株式会社そとあそび社", cta: "外あそびの記事へ", href: "bp_g10-game.html" },
    { label: "PR", title: "ほんとうにあった（かもしれない）話、毎週放送。", body: "ボンの話を、ていねいに追いかけます。", co: "ボン界放送局", cta: "番組の記事へ", href: "bp_g10-nonfiction.html" }
  ];
  if (document.getElementById("bp-ad-overlay")) return;
  if (Math.random() >= 1 / 5) return; // 5回に1回だけ表示
  var ad = ADS[Math.floor(Math.random() * ADS.length)];
  var link = document.createElement("link");
  link.rel = "stylesheet"; link.href = "bp_ad.css";
  document.head.appendChild(link);

  var ov = document.createElement("div");
  ov.id = "bp-ad-overlay";
  ov.innerHTML =
    '<div id="bp-ad-box" role="dialog" aria-modal="true" aria-labelledby="bp-ad-title">' +
    '<button id="bp-ad-close" type="button" aria-label="広告を閉じる">✖︎</button>' +
    '<span class="bp-ad-label"></span>' +
    '<h2 id="bp-ad-title"></h2><p class="bp-ad-body"></p><p class="bp-ad-note"></p>' +
    '<a class="bp-ad-cta" href="#"></a></div>';
  if (ad.img) {
    var im = document.createElement("img");
    im.src = ad.img; im.alt = ""; im.loading = "lazy";
    im.style.cssText = "display:block;width:100%;height:auto;border-radius:8px;margin:0 0 10px";
    ov.querySelector("#bp-ad-box").insertBefore(im, ov.querySelector(".bp-ad-label"));
  }
  ov.querySelector(".bp-ad-label").textContent = ad.label;
  ov.querySelector("h2").textContent = ad.title;
  ov.querySelector(".bp-ad-body").textContent = ad.body;
  var note = ov.querySelector(".bp-ad-note");
  note.textContent = (ad.co ? "提供：" + ad.co + "　" : "") + "※この広告は ボンペディアの ネタ広告です";
  note.style.fontSize = "11px";
  note.style.opacity = ".7";
  note.style.margin = "10px 0 0";
  var cta = ov.querySelector(".bp-ad-cta");
  cta.textContent = ad.cta;
  cta.href = ad.href || "#";
  if (!ad.href) cta.addEventListener("click", function (e) { e.preventDefault(); close(); });

  function close() {
    ov.remove();
    document.removeEventListener("keydown", onKey);
    document.body.style.overflow = "";
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  ov.querySelector("#bp-ad-close").addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.style.overflow = "hidden";
  document.body.appendChild(ov);
  ov.querySelector("#bp-ad-close").focus();
})();
