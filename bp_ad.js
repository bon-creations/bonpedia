(function () {
  var ADS = [
    { label: "PR", title: "今夜も、ひとりで。でも、ほっとする。", body: "作る気がない夜は、ほやほや雑炊をお届けします。", co: "有限会社ひとりごはん便", cta: "ごはんの記事へ", href: "bp_g10-kodokunobonmeshi.html", img: "bp_ad-kodoku.jpg" },
    { label: "PR", title: "次の出会いは、ボンの手で。", body: "ひと言が出ないあなたへ。いつもの帰り道、もう一歩だけ前へ。", co: "株式会社ボンボン縁結び", cta: "お見合いの記事へ", href: "bp_g10-omiai.html", img: "bp_ad-omiai.jpg" },
    { label: "PR", title: "島へ行く前に、地図を一枚。", body: "海と町並みを、ゆっくり歩く旅のはじまり。", co: "ボンダイル観光株式会社", cta: "島の記事へ", href: "bp_g9-bondail.html", img: "bp_ad-bondail.jpg" },
    { label: "PR", title: "その小さな落とし物、探します。", body: "ボンの小物から、大事な約束まで。受付は年中無休です。", co: "なくしもの探偵社", cta: "事件の記事へ", href: "bp_g10-bontopia.html", img: "bp_ad-bontopia.jpg" },
    { label: "PR", title: "お茶わんの上の、ひと粒から。", body: "ごはんの歴史をたどると、毎日がちょっと特別になります。", co: "株式会社こめこめ便", cta: "米文化の記事へ", href: "bp_g3-kome.html", img: "bp_ad-kome.jpg" },
    { label: "PR", title: "今日の一行を、残しておこう。", body: "書きとめるほど、思い出は深くなる。", co: "株式会社ボン奥記ノート", cta: "ボン奥記の記事へ", href: "bp_g7-oku.html", img: "bp_ad-oku.jpg" },
    { label: "PR", title: "いろどり幼稚園、入園受付中。", body: "手作りの工作と季節の行事で、毎日がにぎやか。", co: "いろどり町役場 こども課", cta: "くわしく見る", img: "bp_ad-iroodori.jpg" },
    { label: "PR", title: "夕方は、やっぱり湯どころ。", body: "地下の天然温泉と、露天風呂。いろどり町の、にじのゆ。", co: "株式会社にじのゆ", cta: "にじのゆの記事へ", href: "bp_g20-machi.html", img: "bp_ad-nijinoyu.jpg" },
    { label: "PR", title: "迷ったら、まず地図。", body: "町の場所と道のりを、一枚にまとめました。", co: "株式会社ボンマップ", cta: "地図を見る", href: "bp_m1.html", img: "bp_ad-map.jpg" },
    { label: "PR", title: "ボンボン、あそびにいこう。", body: "ルールはかんたん。ボンの手でも、すぐにはじめられる。", co: "ボンボン遊戯株式会社", cta: "ボンボンの記事へ", href: "bp_g10-bonbon.html", img: "bp_ad-bonbon.jpg" },
    { label: "PR", title: "ほんとうにあった（かもしれない）話、毎週放送。", body: "ボンの話を、ていねいに追いかけます。", co: "ボン界放送局", cta: "番組の記事へ", href: "bp_g10-nonfiction.html", img: "bp_ad-nonfiction.jpg" },
    { label: "PR", title: "幻想の歌声、ボイルランドから。", body: "聴いているうちに、心がほどけていく。", co: "bonya事務所", cta: "歌手の記事へ", href: "bp_g3-bunka.html", img: "bp_ad-bonya.jpg" }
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
