(function () {
  var ADS = [
    { label: "ボン界の おしらせ", title: "ぬくぬくボン湯、オープン！", body: "ボン界の 新しい 温泉が できました。湯けむりの向こうで、ボンたちが のんびり くつろげます。（この広告は ボンペディアの ネタ広告です）", cta: "くわしく見る" },
    { label: "ボンペディア 広告", title: "ボン界の 地図を ひろげよう", body: "迷ったら、まず えちず。町の場所と道のりが わかります。（この広告は ボンペディアの ネタ広告です）", cta: "えちずを見る", href: "bp_m1.html" },
    { label: "PR", title: "お手紙は ふみボンに おまかせ", body: "今日の気持ちを、ていねいに 届けます。（この広告は ボンペディアの ネタ広告です）", cta: "手紙の記事へ", href: "bp_g5-tegami.html" },
    { label: "ボン界の お店・施設", title: "おにぎりや（しょくどう）", body: "にぎりたては、ほっぺまで温かい。（この広告は ボンペディアの ネタ広告です）", cta: "おにぎりの記事へ", href: "bp_g3-onigiri.html" }
  ];
  if (document.getElementById("bp-ad-overlay")) return;
  if (Math.random() >= 1 / 10) return; // 10回に1回だけ表示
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
    '<h2 id="bp-ad-title"></h2><p class="bp-ad-body"></p>' +
    '<a class="bp-ad-cta" href="#"></a></div>';
  ov.querySelector(".bp-ad-label").textContent = ad.label;
  ov.querySelector("h2").textContent = ad.title;
  ov.querySelector(".bp-ad-body").textContent = ad.body;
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
