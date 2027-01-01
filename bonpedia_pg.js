/* もくじ(目次)は ここ 1か所で 管理するよ。目次を 直すときは MASTER だけ 直せば、ぜんぶの ページに 反映される */
(function(){try{var nav=document.getElementById("toc");if(!nav||!/mtoc/.test(nav.className))return;var ol=nav.querySelector("ol");if(!ol)return;
var MASTER="<li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">1. ボンについて</b><div style=\"padding-left:12px\"><a href=\"bp_w1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界ってなあに?</a><a href=\"bp_w8.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">7体のボン</a><a href=\"bp_g7-oko.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ おこボンのプロフィール(詳しく)</a><a href=\"bp_g7-niko.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ にこボンのプロフィール(詳しく)</a><a href=\"bp_g7-hyoe.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ひょえボンのプロフィール(詳しく)</a><a href=\"bp_g7-mogu.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ もぐボンのプロフィール(詳しく)</a><a href=\"bp_g7-nemu.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ねむボンのプロフィール(詳しく)</a><a href=\"bp_g7-tere.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ てれボンのプロフィール(詳しく)</a><a href=\"bp_g7-niji.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ にじボンのプロフィール(詳しく)</a><a href=\"bp_g7-sakusha.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">さくしゃボン</a><a href=\"bp_g3-bon.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン(種族)</a><a href=\"bp_g3-seibetsu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">└ 性別(ボン界)</a><a href=\"bp_g3-zatsugaku.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">└ 雑学(ボン界)</a><a href=\"bp_w20.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">まわりのボンたち</a><a href=\"bp_g1-puni.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ぷに(ボン界)</a><a href=\"bp_g3-piyo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ぴよ(ボン界)</a><a href=\"bp_w20.html#g20-tagaya\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">たがやボン(農家)</a><a href=\"bp_g20-machi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">いろどり町のボンたち</a><a href=\"bp_g20-sensei.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ようちえんの先生ボン</a><a href=\"bp_g20-tomo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ひょえボンの友だち</a><a href=\"bp_g3-riri.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">└ りりボン</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">2. ボンの一生</b><div style=\"padding-left:12px\"><a href=\"bp_g2-life.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">一生のじゅんばん</a><a href=\"bp_w2.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">生まれ方(ボン界)</a><a href=\"bp_w19.html#w2-p02\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 流れ星の言い伝え</a><a href=\"bp_w2.html#w2-p03\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 生まれたあとで</a><a href=\"bp_w13.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほやほやボン</a><a href=\"bp_g3-okurumi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">└ おくるみ(ボン界)</a><a href=\"bp_w14.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">成長(ボン界)</a><a href=\"bp_g2-inkyo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">いんきょボン期</a><a href=\"bp_w14.html#w14-redrice\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ お赤飯の日</a><a href=\"bp_w14-p01.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">成長の段階</a><a href=\"bp_w14-p03.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ちびボン期</a><a href=\"bp_w14-p04.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">のびのびボン期</a><a href=\"bp_w14-p05.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">きらきらボン期</a><a href=\"bp_w14-p06.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おとなボン期</a><a href=\"bp_w14-p07.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">べてらんボン期</a><a href=\"bp_w14-p08.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おだやかボン期</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">3. からだ・本能・言葉</b><div style=\"padding-left:12px\"><a href=\"bp_g3-fureai.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ふれあい(ボン界)</a><a href=\"bp_g3-ayashi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">あやし方(ボン界)</a><a href=\"bp_g3-kushami.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">くしゃみ(ボン界)</a><a href=\"bp_w15.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">本能(ボン界)</a><a href=\"bp_g5-koe.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 声(ボン界)</a><a href=\"bp_w3.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">体と命</a><a href=\"bp_w3.html#w3-care\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 体のお手入れと寝る前の過ごし方</a><a href=\"bp_w3.html#w3-senses\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 耳・鼻・さわった感じ(かんかく)</a><a href=\"bp_w3.html#w3-appetite\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 体の感じとごはん・怖いとき</a><a href=\"bp_g4-kokoro.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 名前・姿・気持ちの分かり方</a><a href=\"bp_g4-himitsu.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ うそ・秘密・やきもち</a><a href=\"bp_g4-hanno.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 失敗・ほめられた・叱られた・ごめんね</a><a href=\"bp_g4-yume.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 夢・寝言・癖・夢中・幸せ</a><a href=\"bp_w4.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">名前と言葉</a><a href=\"bp_g3-bonword.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン(言葉)</a><a href=\"bp_g3-bonword-hyoki.html\" style=\"display:block;padding:3px 0 3px 24px;min-height:24px;color:#2E241C\">└ 表記と語源</a><a href=\"bp_g3-bonword-asobi.html\" style=\"display:block;padding:3px 0 3px 24px;min-height:24px;color:#2E241C\">└ 言葉遊びと地域</a><a href=\"bp_g3-bonword-tsukai.html\" style=\"display:block;padding:3px 0 3px 24px;min-height:24px;color:#2E241C\">└ ボン(言葉)の使い方</a><a href=\"bp_g3-moji.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 言葉・文字・記録の残し方</a><a href=\"bp_g3-negari.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">寝がえり(ボン界)</a><a href=\"bp_g3-shakkuri.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">しゃっくり(ボン界)</a><a href=\"bp_g3-aisatsu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">あいさつ(ボン界)</a><a href=\"bp_g3-hoyahoya-kaeri.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほやほや返り(ボン界)</a><a href=\"bp_g3-hoppeiro.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほっぺの色(ボン界)</a><a href=\"bp_g3-nitoushin.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">二頭身(ボン界)</a><a href=\"bp_g3-korokoro.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ころころ(ボン界)</a><a href=\"bp_g3-ashioto.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">足音としぐさ(ボン界)</a><a href=\"bp_g3-utsuru.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">うつる癖(ボン界)</a><a href=\"bp_g3-shiseikan.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">死生観(ボン界)</a><a href=\"bp_g3-karada.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">感覚・眠り方・気持ちの表し方</a><a href=\"bp_g3-hoppe.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ほっぺ(ボン界)</a><a href=\"bp_g3-hoppe-bunka.html\" style=\"display:block;padding:3px 0 3px 24px;min-height:24px;color:#2E241C\">└ ほっぺのふれあい・遊びと習わし</a><a href=\"bp_g3-hougen.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン界の方言と言葉づかい</a><a href=\"bp_g3-yobikata.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンの呼び方</a><a href=\"bp_w4-p01.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">名前(ボン界)</a><a href=\"bp_g3-moji.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 言葉・文字・記録の残し方</a><a href=\"bp_g3-bonword.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン(言葉)</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">4. 暮らしと社会</b><div style=\"padding-left:12px\"><a href=\"bp_g3-hakubutsukan.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンちゃんの小さな博物館(ボン界)</a><a href=\"bp_g3-kanzume.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">缶詰(ボン界)</a><a href=\"bp_g3-nuigurumi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ぬいぐるみ(ボン界)</a><a href=\"bp_w5.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">暮らしと仕組み</a><a href=\"bp_g2-shigoto.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 仕事(選び方・やりがい・誇り)(ボン界)</a><a href=\"bp_w10.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">7体の暮らし</a><a href=\"bp_w16.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の社会資料</a><a href=\"bp_g7-salon.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ リラクゼーションサロン(ボン界)</a><a href=\"bp_g3-bunka.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 物語・音楽・芸術・文化の施設</a><a href=\"bp_g3-kankyo.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 教育・住まい・町のインフラ・産業</a><a href=\"bp_g3-kome.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 米文化(ボン界)</a><a href=\"bp_g3-gyudon.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 牛丼（ボン界）</a><a href=\"bp_g3-goma.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ごま(ボン界)</a><a href=\"bp_g3-onigiri.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ おにぎり(ボン界)</a><a href=\"bp_g3-musubiya.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ むすびや</a><a href=\"bp_g3-buttergohan.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ バターご飯(ボン界)</a><a href=\"bp_g3-hozonshoku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 保存食（ボン界）</a><a href=\"bp_g3-hijoshoku.html\" style=\"display:block;padding:3px 0 3px 24px;min-height:24px;color:#2E241C\">└ 非常食と備蓄(ボン界)</a><a href=\"bp_g3-zosui.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ほやほや雑炊</a><a href=\"bp_g3-gyosei.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 行政・お金・医療・交通・災害</a><a href=\"bp_g3-shinkyu.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 鍼灸(ボン界)</a><a href=\"bp_g3-massage.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ マッサージ(ボン界)</a><a href=\"bp_g3-kagaku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 科学・環境・年齢と時間</a><a href=\"bp_w16.html#g16-index\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ しりょうの 10のわけかた</a><a href=\"bp_w6.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">恋と家族</a><a href=\"bp_w6.html#g7-uwaki\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 浮気と信頼・別れ</a><a href=\"bp_g7-konomi.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 好きなふれあい(個性)(ボン界)</a><a href=\"bp_w16.html#w5-tegami\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 手紙と記録の文化</a><a href=\"bp_g2-kazoku.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 家族ときょうだいの形</a><a href=\"bp_g2-gohan.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンのごはんと食卓</a><a href=\"bp_w23.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界のマナー</a><a href=\"bp_g3-hikkoshi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">引っ越し(ボン界)</a><a href=\"bp_g3-yofukashi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">夜更かし(ボン界)</a><a href=\"bp_g3-asagohan.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">朝ごはん(ボン界)</a><a href=\"bp_g3-ouchi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おうち(ボン界)</a><a href=\"bp_g20-shinryojo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">診療所(いろどり町)</a><a href=\"bp_g3-ofuro.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おふろ(ボン界)</a><a href=\"bp_g3-aruaru.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンあるある(ボン界)</a><a href=\"bp_hyo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">一覧表(ボン界)</a><a href=\"bp_tags.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">タグ一覧(Bonpedia)</a><a href=\"bp_bbs.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">掲示板(Bonpedia)</a><a href=\"bp_g3-bonchannel.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">かんづめちゃんねる</a><a href=\"bp_g3-bonchannel-juunin.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">かんづめちゃんねるの住人</a><a href=\"bp_g3-kaomoji.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">顔文字(ボン界)</a><a href=\"bp_g3-bonchango.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">かんづめちゃんねる語(ボン界)</a><a href=\"bp_g2-oshogatsu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">お正月(ボン界)</a><a href=\"bp_g2-hamburger.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ハンバーガー(ボン界)</a><a href=\"bp_g2-agemono.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">揚げもの(ボン界)</a><a href=\"bp_g22-kuubonjou.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">九梵城(ボン界)</a><a href=\"bp_g2-christmas.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">クリスマス(ボン界)</a><a href=\"bp_g2-cake.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ケーキ(ボン界)</a><a href=\"bp_g3-iryo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の医療</a><a href=\"bp_g20-yuge.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ゆげボン(いろどり町)</a><a href=\"bp_g3-ramen.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ラーメン（ボン界）</a><a href=\"bp_w5-p01.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">社会とルール</a><a href=\"bp_w5-p02.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">学校・仕事・おかね</a><a href=\"bp_w5-p04.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ごはんと行事</a><a href=\"bp_w5-p06.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">季節の行事と風習</a><a href=\"bp_w5-p09.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">遊び・ぶんか</a><a href=\"bp_w5-p10.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">暦と歴史</a><a href=\"bp_w5-p11.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン玉(お金の種類)</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">5. かがくとぎじゅつ</b><div style=\"padding-left:12px\"><a href=\"bp_w17.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の科学と技術</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">6. 地理と交通</b><div style=\"padding-left:12px\"><a href=\"bp_w9.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵本の国</a><a href=\"bp_g9-bondail.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボンダイル島</a><a href=\"bp_g9-knights.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ナイツ家(ボンダイル)</a><a href=\"bp_g9-edelritter.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ エーデルリッター(ボンダイル)</a><a href=\"bp_m1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">えちず</a><a href=\"bp_m2.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">電車の路線</a><a href=\"bp_m3.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">場所の一覧</a><a href=\"bp_a1.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">世界の地図</a><a href=\"bp_g20-korokorozaka.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ころころ坂(いろどり町)</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">7. 歴史</b><div style=\"padding-left:12px\"><a href=\"bp_w12.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵本の歴史</a><a href=\"bp_w12.html#w12-p29\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ ボン界の歴史(始まりから今まで)</a><a href=\"bp_g7-yakusha.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 歴史の人物と役者</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">8. 音楽</b><div style=\"padding-left:12px\"><a href=\"bp_g10-ongaku.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">音楽と歌(ボン界)</a><a href=\"bp_g10-minzoku.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">民族音楽(ボン界)</a><a href=\"bp_g10-charasong.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">キャラソン(ボン界)</a><a href=\"bp_song-oko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">アタシはアタシ</a><a href=\"bp_song-niko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">きらきら・ハーモニー</a><a href=\"bp_song-hyoe.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンはひょえボン</a><a href=\"bp_song-mogu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おかわり、いいよ</a><a href=\"bp_song-nemu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ゆめのなかであおう</a><a href=\"bp_song-tere.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ことばのページ</a><a href=\"bp_song-niji.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">刻め、年代記</a><a href=\"bp_song-sakusha.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ふらりと入ってください</a><a href=\"bp_song-maigo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ちいさな迷子</a><a href=\"bp_song-memoria.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">BON MEMORIA</a><a href=\"bp_song-bonlife.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンボンライフ</a><a href=\"bp_song-ourland.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">我らの大地</a><a href=\"bp_ourland.html\" style=\"display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C\">└ 歌詞と展示</a><a href=\"bp_song-genie.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">小さな冒険者</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">9. 国際関係とあいさつ</b><div style=\"padding-left:12px\"><a href=\"bp_w18.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の国際関係</a><a href=\"bp_w22.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ほかの国の詳しいページ</a><a href=\"bp_g22-bojiputo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボジプト</a><a href=\"bp_g22-bolu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボルー</a><a href=\"bp_g22-bomeriko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボメリコ</a><a href=\"bp_g22-bondo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵度</a><a href=\"bp_g22-bondoneshia.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンドネシア</a><a href=\"bp_g22-bonia.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボニア</a><a href=\"bp_g22-bonjiru.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンジル</a><a href=\"bp_g22-bonjuru.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンジュル</a><a href=\"bp_g22-bonka.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵華</a><a href=\"bp_g22-bonkan.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵韓</a><a href=\"bp_g22-bonnan.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵南</a><a href=\"bp_g22-bonstoraria.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンストラリア</a><a href=\"bp_g22-bontai.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">梵泰</a><a href=\"bp_g22-bontaria.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンタリア</a><a href=\"bp_g22-bontsu.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンツ</a><a href=\"bp_g22-bonwe.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンウェー</a><a href=\"bp_g22-bonzirando.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンジーランド</a><a href=\"bp_g22-bopein.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボペイン</a><a href=\"bp_g22-borokko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボロッコ</a><a href=\"bp_g22-borukko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボルコ</a><a href=\"bp_g22-gyoji.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">国ごとの行事</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">10. しぜん・ふしぎ</b><div style=\"padding-left:12px\"><a href=\"bp_w19.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン界の自然</a><a href=\"bp_w7.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">不思議な力</a><a href=\"bp_g8-omajinai.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おまじない(ボン界)</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">11. 娯楽</b><div style=\"padding-left:12px\"><a href=\"bp_g10-asobi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">あそび(ボン界)</a><a href=\"bp_g10-terebi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">テレビ番組(ボン界)</a><a href=\"bp_g10-omiai.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンボンのお見合い大作戦</a><a href=\"bp_g10-nonfiction.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ザ・ボンフィクション</a><a href=\"bp_g10-bonbon.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンボン</a><a href=\"bp_g10-bontopia.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボントピア連続紛失事件</a><a href=\"bp_g10-pachinko.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">パチンコ(ボン界)</a><a href=\"bp_g10-ehon.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">絵本(ボン界)</a><a href=\"bp_g10-shikohin.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">嗜好品(ボン界)</a><a href=\"bp_g10-kakegoto.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">賭け事(ボン界)</a><a href=\"bp_g7-oku.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボン奥記</a><a href=\"bp_g10-dougastage.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">段階が変わっていく動画</a><a href=\"bp_g10-bontube.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">BonTube（ボンチューブ）</a><a href=\"bp_g10-nanabon.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ななぼん！</a><a href=\"bp_g10-okebonzama.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">おけぼんざま(ボン界)</a><a href=\"bp_g10-game.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ゲームとあそび(ボン界)</a><a href=\"bp_g10-kodokunobonmeshi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">孤独のボン飯</a></div></li><li style=\"margin:6px 0 2px\"><b style=\"color:#7A2434\">12. Bonpedia</b><div style=\"padding-left:12px\"><a href=\"bp_g11-guide.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ちびボンでもわかるボンペディア</a><a href=\"bp_about.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">Bonpediaについて</a><a href=\"bp_g11-editorial.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">Bonpedia編集部</a><a href=\"bp_koushin.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">Bonpediaの更新履歴</a><a href=\"bp_g11-kentou.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">設定検討マーク(Bonpedia)</a><a href=\"bp_g11-genbun.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">原文ママ(Bonpedia)</a><a href=\"bp_g11-memo.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">設定メモ（編集部向け）</a><a href=\"bp_g11-uraseitei.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">裏設定(編集部向け)</a><a href=\"bp_g11-urabanashi.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">ボンの裏話</a><a href=\"bp_g3-hakase.html\" style=\"display:block;padding:3px 0;min-height:24px;color:#2E241C\">博士の索引</a></div></li>";
ol.innerHTML=MASTER;
var cur=(location.pathname.split("/").pop()||"bonpedia.html");
[].forEach.call(ol.querySelectorAll("a"),function(a){var h=(a.getAttribute("href")||"").split("#")[0];if(h&&h===cur){a.setAttribute("aria-current","page");a.className="cur"}})}catch(e){}})();
/* bonpedia_pg.js — Bonpedia の 個別ページ(bp_*.html)の はたらき: もくじの ひらきとじ・さがす・おまかせ */
(function(){try{
var wrap=document.querySelector(".bpw"),btn=document.querySelector(".bpw-bar .menu");
if(wrap&&btn){btn.addEventListener("click",function(){var o=wrap.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
 var side=document.querySelector(".bpw-side");if(side)side.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&innerWidth<900){wrap.classList.remove("open");btn.setAttribute("aria-expanded","false")}})}
/* 見出しを 折りたたみに(本家ふう。せまい画面では とじて おく) */
(function(){var art=document.querySelector(".wp-article");if(!art||document.body.getAttribute("data-bp-portal"))return;var wide=innerWidth>=720;
var hs=[].slice.call(art.querySelectorAll("h3,h4")).filter(function(h){return !h.closest("summary")});
hs.forEach(function(h){if(!h.parentNode)return;var L=+h.tagName.charAt(1),d=document.createElement("details"),s=document.createElement("summary");d.className="wp-fold";if(wide)d.open=true;
 h.parentNode.insertBefore(d,h);s.appendChild(h);d.appendChild(s);var n=d.nextSibling;
 while(n){var nx=n.nextSibling;if(n.nodeType===1&&/^H[1-6]$/.test(n.tagName)&&+n.tagName.charAt(1)<=L)break;d.appendChild(n);n=nx}});
var ctl=document.createElement("p");ctl.className="wp-foldctl";ctl.innerHTML='<button type="button" data-f="open">見出しを ぜんぶ ひらく</button><button type="button" data-f="close">ぜんぶ とじる</button>';
if(art.querySelector("details.wp-fold"))art.insertBefore(ctl,art.firstChild);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-f]");if(!b)return;var o=b.getAttribute("data-f")==="open";[].forEach.call(art.querySelectorAll("details.wp-fold"),function(d){d.open=o})})})();
/* ノート・修正案 タブ(項目ごとの せつめい) */
(function(){var art=document.querySelector(".wp-article"),tabs=document.querySelector(".wp-tabs");if(!art||!tabs)return;
var h1=document.querySelector("header#top h1"),title=h1?h1.textContent.trim():document.title,url=location.href.split("#")[0].split("?")[0];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function xl(txt){return "https://x.com/intent/post?text="+encodeURIComponent(txt)}
var refs=[].map.call(document.querySelectorAll(".wp-refs li a"),function(a){return '<li><a href="'+esc(a.getAttribute("href"))+'">'+esc(a.textContent)+'</a></li>'}).join("");
var rel={},relh="";[].forEach.call(art.querySelectorAll("a.wp-ai"),function(a){var k=a.getAttribute("href");if(!rel[k]){rel[k]=1;relh+='<li><a href="'+esc(k)+'">'+esc(a.textContent)+'</a></li>'}});
var heads=[].map.call(art.querySelectorAll("details.wp-fold>summary h3, details.wp-fold>summary h4"),function(h){return '<li>'+esc(h.textContent.trim())+'</li>'}).join("");
function pane(id,html){var d=document.createElement("section");d.className="wp-pane";d.id=id;d.hidden=true;d.innerHTML=html;art.parentNode.insertBefore(d,art);return d}
var noteKinds=[
 ["情報提供付箋","筆者のボンが、知っていることをにじボンへ伝えた報告","【Bonpedia 情報提供】","#DDF1D8","#315D36",""],
 ["感想メモ","読んで感じたこと、好きなところ","【Bonpedia 感想メモ】","#FFF2A8","#6A5310","ここが好き！と思ったところ："]
];
var 担当Node=art.querySelector(".speaker-bon[data-bon]");
var 担当Id=担当Node?担当Node.getAttribute("data-bon"):"";
var noteVoice={
 oko:{感想:"アタシが気に入ったところ、書いていきなさいよね。",情報提供付箋:"アタシの知ってること、教えてあげたわよ！"},
 niko:{感想:"いいなって思ったところ、いっぱい教えてね！",情報提供付箋:"わたしの知ってること、教えてきたよ！"},
 hyoe:{感想:"ひょえ…！ すきなところ、きかせてね。",情報提供付箋:"ボンの知ってること教えたよ"},
 mogu:{感想:"おいしかった話みたいに、好きなところも聞かせてな。",情報提供付箋:"うちの知ってること、伝えてきたよ〜。"},
 nemu:{感想:"好きだと思ったところを、ゆっくり書いてねぇ。",情報提供付箋:"僕の知ってること……教えておいたよ……。"},
 tere:{感想:"心にふわりと残ったところを、聞かせてくださいね。",情報提供付箋:"私の知っていることを、お伝えしました。"},
 niji:{感想:"気に入った箇所を、言葉にして残してみるがよい。",情報提供付箋:"我輩の知ることを記しておいたのである。うむ。"}
};
var noteCards=noteKinds.map(function(k){var voice=noteVoice[担当Id]||null;var kind=k[0];var hint=voice?voice[kind]:k[1];var prompt=k[5];var msg=k[2]+title+"\\n"+url+"\\n\\n"+(voice?hint+"\\n":"")+(prompt?prompt+"\\n":"")+"\\n#BONCREATIONS";var style="display:block;box-sizing:border-box;min-width:0;padding:12px 13px;border:1px solid "+k[4]+";border-left:6px solid "+k[4]+";border-radius:3px 9px 9px 3px;background:"+k[3]+";color:"+k[4]+";text-decoration:none;box-shadow:2px 3px 0 rgba(46,36,28,.12);transform:rotate("+((noteKinds.indexOf(k)%2===0)?"-0.4":"0.4")+"deg)";var body="<b style=\"display:block;font-size:15px;margin-bottom:4px\">"+k[0]+"</b><small style=\"display:block;line-height:1.5\">"+hint+"</small>"+(kind==="情報提供付箋"?"":"<span style=\"display:block;margin-top:7px;font-size:12px;font-weight:bold\">感想を届ける →</span>");if(kind==="情報提供付箋")return '<div class="wp-note-card" role="note" style="'+style+'">'+body+'</div>';return '<a class="wp-note-card" target="_blank" rel="noopener" href="'+xl(msg)+'" style="'+style+'">'+body+'</a>'}).join("");
var note=pane("wp-note",'<h2 class="wp-ph">ノート:'+esc(title)+'</h2><p class="wp-pl">情報提供付箋は、筆者のボンがにじボンへ知っていることを伝えた記録。感想メモは、記事を読んだ人の感想を届ける付箋である。</p>'
 +'<div class="wp-note-variants" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:12px;margin:14px 0 18px">'+noteCards+'</div>'
 +'<p class="wp-pbtn"><a class="wp-xb" target="_blank" rel="noopener" href="https://www.instagram.com/bon__creations/">Instagram</a></p>'
 +(refs?'<h3 class="wp-ph3">出典(小説)</h3><ul>'+refs+'</ul>':'')+(relh?'<h3 class="wp-ph3">この項目から つながる 項目</h3><ul class="wp-ul2">'+relh+'</ul>':'')+(heads?'<h3 class="wp-ph3">この項目の 見出し</h3><ul>'+heads+'</ul>':'')
 +'<p class="wp-pl small">※ 情報提供付箋は、筆者のボンがにじボンへ知っていることを伝えた記録である。感想メモから送る感想は、Xで編集部に届くぞ。</p>');
var fix=pane("wp-fix",'<h2 class="wp-ph">修正案:'+esc(title)+'</h2><p class="wp-pl">まちがい、ぬけ、わかりにくい 所を 見つけたら 教えてくれ。「ここが こうなってた」と ひとこと 書いてくれるだけで よいぞ。</p>'
 +'<p class="wp-pbtn"><a class="wp-xb" target="_blank" rel="noopener" href="'+xl("【Bonpedia 修正案】"+title+"\n"+url+"\n直してほしい所：")+'">Xで 修正案を 送る</a></p>'
 +'<h3 class="wp-ph3">この項目の 更新の 履歴</h3><div id="wp-fixlog" class="wp-fixlog">しらべて いるぞ…</div><p class="wp-pl small"><a href="koushin.html">すべての 更新の 履歴を 見る</a></p>');
var loaded=false;
function loadlog(){if(loaded)return;loaded=true;var box=document.getElementById("wp-fixlog");
 try{fetch("koushin.html").then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,"text/html"),key=title.replace(/[(（].*$/,"").trim(),hit=[];
  [].forEach.call(d.querySelectorAll("ul.sub > li"),function(li){var tx=li.textContent;if(key.length>=3&&tx.indexOf(key)>=0&&hit.length<6)hit.push(li.textContent.trim().replace(/\s+/g," ").slice(0,110))});
  box.innerHTML=hit.length?'<ul>'+hit.map(function(x){return '<li>'+esc(x)+(x.length>=110?"…":"")+'</li>'}).join("")+'</ul>':'この項目だけの 更新の 記録は まだ ないぞ。'}).catch(function(){box.textContent="いまは 読みこめなかったぞ。"})}catch(e){box.textContent="いまは 読みこめなかったぞ。"}}
function show(k){var rd=k==="read";art.hidden=!rd;note.hidden=k!=="note";fix.hidden=k!=="fix";
 [].forEach.call(tabs.querySelectorAll("[data-tab]"),function(e){var on=e.getAttribute("data-tab")===k||(k==="read"&&e.getAttribute("data-tab")==="read");e.classList.toggle("on",on)});
 if(k==="fix")loadlog()}
tabs.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-tab]");if(!a)return;e.preventDefault();show(a.getAttribute("data-tab"));try{history.replaceState(null,"",a.getAttribute("data-tab")==="read"?url:"#"+a.getAttribute("data-tab"))}catch(x){}});
if(location.hash==="#note")show("note");else if(location.hash==="#fix")show("fix")})();
/* 上の タブを 目次みたいに たたんで しまう */
(function(){var tabs=document.querySelector(".wp-tabs"),art=document.querySelector(".wp-article");if(!tabs)return;
var d=document.createElement("details"),s=document.createElement("summary");d.className="wp-menu";s.textContent="目次・ノート・修正案";
tabs.parentNode.insertBefore(d,tabs);d.appendChild(s);d.appendChild(tabs);var bb=document.createElement("p");bb.className="wp-tocl";bb.innerHTML='<a href="https://bon-creations.github.io/bon-bbs/" style="color:#7A2434;font-weight:bold">💬 かんづめちゃんねる(ボンたちの会話)</a> ／ <a href="bp_tags.html" style="color:#2E241C">タグ</a> ／ <a href="bp_hyo.html" style="color:#2E241C">一覧表</a>';d.appendChild(bb);
var hs=art?[].slice.call(art.querySelectorAll("details.wp-fold>summary h3, details.wp-fold>summary h4")):[];
if(hs.length){var ol=document.createElement("ol");ol.className="wp-toc";
 hs.forEach(function(h,i){h.id=h.id||"wp-h"+i;var li=document.createElement("li"),a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.trim();if(h.tagName==="H4")li.className="l2";
  a.addEventListener("click",function(e){e.preventDefault();for(var p=h.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}h.scrollIntoView();d.open=false});li.appendChild(a);ol.appendChild(li)});
 var b=document.createElement("p");b.className="wp-tocl";b.textContent="この ページの 見出し";d.appendChild(b);d.appendChild(ol)}
tabs.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-tab]"))d.open=false});
/* サイト共通の ボタン(リンクをコピー・走る！・設定・メインメニュー・更新…)も この中へ */
var site=document.createElement("div");site.className="wp-site";var sl=document.createElement("p");sl.className="wp-tocl";sl.textContent="サイトの メニュー";site.appendChild(sl);d.appendChild(site);
var tries=0;(function adopt(){var cl=document.getElementById("bmcopylink"),tt=document.getElementById("topTabs"),got=0;
 if(cl&&cl.parentNode!==site){var sp=cl.nextElementSibling;if(sp&&!sp.id&&sp.getAttribute("aria-hidden")==="true"&&sp.tagName==="DIV")sp.style.display="none";site.appendChild(cl);cl.classList.add("wp-moved")}if(cl)got++;
 if(tt&&tt.parentNode!==site){site.appendChild(tt);tt.classList.add("wp-moved")}if(tt)got++;
 if(got<2&&tries++<50)setTimeout(adopt,150);else{document.documentElement.classList.add("wp-site-moved");try{document.body.style.paddingTop=""}catch(e){}}})();
})();
/* 全部ひらく / 全部閉じる */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-w]");if(!b)return;var open=b.getAttribute("data-w")==="open";var root=b.closest(".wp-article")||document;[].forEach.call(root.querySelectorAll("details.wd"),function(d){d.open=open})});
/* ハッシュで とぶとき、親の details を ひらく */
function go(){var id=decodeURIComponent((location.hash||"").slice(1));if(!id)return;var t=document.getElementById(id);if(!t)return;for(var p=t.parentElement;p;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}setTimeout(function(){t.scrollIntoView()},50)}
addEventListener("hashchange",go);addEventListener("load",function(){setTimeout(go,200)});
/* ページを さがす(題名・ひとことから) */
var idx=(window.BP_INDEX||[]).slice(),q=document.getElementById("bp-pgq"),ul=document.getElementById("bp-pgl");idx.push(["bonpedia.html#about","Bonpediaについて","Bonpediaについて","設立の経緯・沿革・編集方針・記事の種類・設定検討マーク"]);
function norm(s){return String(s).toLowerCase().replace(/\s+/g,"")}
if(q&&ul){q.addEventListener("input",function(){var v=norm(q.value);ul.innerHTML="";if(!v){ul.className="";return}
 var hits=[];for(var i=0;i<idx.length&&hits.length<12;i++){var r=idx[i];if(norm(r[1]).indexOf(v)>=0)hits.push(r)}
 for(var c=0;c<idx.length&&hits.length<12;c++){var rc=idx[c];if(hits.indexOf(rc)<0&&norm(rc[2]).indexOf(v)>=0)hits.push(rc)}
 for(var j=0;j<idx.length&&hits.length<12;j++){var r2=idx[j];if(hits.indexOf(r2)<0&&norm(r2[3]).indexOf(v)>=0)hits.push(r2)}
 var tx=window.BP_TEXT;
 if(tx){var th=[];for(var k=0;k<idx.length;k++){var r3=idx[k];if(hits.indexOf(r3)<0&&tx[k]){var nt=norm(tx[k]).split(v).length-1;if(nt>0)th.push([nt/(1+tx[k].length/4000),r3])}}
  th.sort(function(a,b){return b[0]-a[0]});var seen={};hits.forEach(function(h){seen[h[1]]=1});
  for(var m=0;m<th.length&&hits.length<20;m++){if(!seen[th[m][1][1]]){seen[th[m][1][1]]=1;hits.push(th[m][1])}}}
 else if(!window.__bpTL){window.__bpTL=1;var sc=document.createElement("script");sc.src="bp_text.js";sc.onload=function(){q.dispatchEvent(new Event("input"))};document.head.appendChild(sc)}
 ul.className="on";
 if(!hits.length){ul.innerHTML='<li class="none">みつからないよ。<a href="bonpedia.html">Bonpedia 全体から さがす</a></li>';return}
 ul.innerHTML=hits.map(function(r){return '<li><a href="'+r[0]+'"><b>'+r[1].replace(/</g,"&lt;")+'</b><small>'+String(r[2]).replace(/</g,"&lt;")+'</small></a></li>'}).join("")});
 document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest("#bp-pgsearch")){ul.className="";}})}
/* おまかせ表示 */
var rb=document.getElementById("bp-rand");
if(rb&&idx.length)rb.addEventListener("click",function(){var r=idx[Math.floor(Math.random()*idx.length)];location.href=r[0]});
}catch(e){}})();

/* v1158: ページ上部の整理 — 帯とテーマ曲を たたんで、題名の かぶりを けす */
(function(){try{
var main=document.querySelector(".bpw-main");if(!main)return;
function norm(s){return String(s||"").replace(/\s+/g,"")}
/* 題名と おなじ 見出しを 本文の さいしょで かくす */
var h1=main.querySelector("header#top h1");
function dup(){if(!h1)return;var art=main.querySelector(".wp-article");if(!art)return;
 var d=art.querySelector(":scope > article > details.wd, :scope > details.wd");if(!d||d.dataset.wpdup)return;
 var sm=d.querySelector(":scope > summary");var hh=sm&&sm.querySelector("h3,h2");
 if(hh&&norm(hh.textContent)===norm(h1.textContent)){d.dataset.wpdup="1";d.open=true;d.classList.add("wp-dup")}}
dup();
/* 書きかけ・出典の帯 → ひとつに たたむ / テーマ曲カード → メニューの なかへ */
var tries=0;
function tidy(){tries++;
 var bw=main.querySelector(".bpa-wrap");
 if(bw&&!bw.dataset.wpn){bw.dataset.wpn="1";var dt=document.createElement("details");dt.className="wp-notes";var sm=document.createElement("summary");sm.textContent="ⓘ この ページに ついて（書きかけ・出典）";dt.appendChild(sm);bw.parentNode.insertBefore(dt,bw);dt.appendChild(bw)}
 var ft=main.querySelector("details.fold-top");var menu=main.querySelector("details.wp-menu");
 if(ft&&menu&&!ft.dataset.wpm){var host=menu.querySelector(".wp-menu-body")||menu;ft.dataset.wpm="1";ft.classList.add("wp-theme");host.appendChild(ft)}
 if(tries<30)setTimeout(tidy,200)}
tidy();
}catch(e){}})();

/* v1161: Bonpedia を アプリとして ホーム画面に 入れられる ように(PWA) */
(function(){try{
var m=document.querySelector('link[rel="manifest"]');if(!m){m=document.createElement("link");m.rel="manifest";document.head.appendChild(m)}
m.href="manifest-bonpedia.webmanifest";
var a=document.querySelector('link[rel="apple-touch-icon"]');if(!a){a=document.createElement("link");a.rel="apple-touch-icon";document.head.appendChild(a)}
a.href="bp_apple-touch-icon.png";
function meta(n,c){var e=document.querySelector('meta[name="'+n+'"]');if(!e){e=document.createElement("meta");e.name=n;document.head.appendChild(e)}e.content=c}
meta("apple-mobile-web-app-title","Bonpedia");meta("apple-mobile-web-app-capable","yes");meta("mobile-web-app-capable","yes");
}catch(e){}})();

/* v1163: アプリで ひらいた ときは ボンペディアの なかに とどめる */
(function(){try{var sc=document.createElement("script");sc.src="bp_app.js";document.head.appendChild(sc)}catch(e){}})();

/* もどる・すすむ ボタン(ホーム画面アプリには ブラウザの もどるが ないので、いつも 画面の したに 出す) */
(function(){try{if(window.__bpHist||!document.body)return;window.__bpHist=1;
var st=document.createElement("style");st.textContent="#bp-hist{position:fixed!important;right:12px!important;left:auto!important;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;top:auto!important;transform:none!important;margin:0!important;z-index:9999!important;width:max-content;max-width:calc(100vw - 24px);display:flex;gap:5px;padding:4px;background:#FFF8EA;border:2px solid #B07A3C;border-radius:999px;box-shadow:0 3px 12px rgba(0,0,0,.28)}#bp-hist button{display:inline-flex;align-items:center;justify-content:center;width:42px;min-width:42px;height:40px;padding:0;border:0;border-radius:50%;background:#EAD9B2;color:#2E241C;font:700 20px/1 inherit;font-family:inherit;cursor:pointer}#bp-hist button:active{background:#B07A3C;color:#fff}@media(max-width:480px){#bp-hist{right:10px!important;bottom:calc(10px + env(safe-area-inset-bottom,0px))!important}#bp-hist button{width:40px;min-width:40px;height:38px}}";document.head.appendChild(st);
var d=document.createElement("div");d.id="bp-hist";d.setAttribute("role","group");d.setAttribute("aria-label","もどる・すすむ");
var b=document.createElement("button");b.type="button";b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16.9 5.5C13.2 8 9.9 10 6.3 12C9.9 14.2 13.2 16.3 17 18.6C17.2 14.3 17 9.8 16.9 5.5Z"/></svg>';b.setAttribute("aria-label","ひとつ まえの ページへ もどる");b.title="ひとつ まえの ページへ もどる";b.onclick=function(){history.back()};
var f=document.createElement("button");f.type="button";f.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="rgba(46,36,28,.12)" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.1 5.5C10.8 8 14.1 10 17.7 12C14.1 14.2 10.8 16.3 7 18.6C6.8 14.3 7 9.8 7.1 5.5Z"/></svg>';f.setAttribute("aria-label","ひとつ さきの ページへ すすむ");f.title="ひとつ さきの ページへ すすむ";f.onclick=function(){history.forward()};
d.appendChild(b);d.appendChild(f);var rf0=document.getElementById("bp-refresh-page");var hd=document.querySelector(".bpw-main header#top")||document.querySelector("main header#top");if(rf0){rf0.insertAdjacentElement("afterend",d)}else if(hd){hd.parentNode.insertBefore(d,hd)}else{document.body.appendChild(d)}}catch(e){}})();
/* 関連項目: bp_rel.js(tools/build_related.py で作る)を読んで、ページの下に 並べる */
(function(){try{var ft=document.querySelector("footer.bpw-foot");if(!ft)return;var me=location.pathname.split("/").pop()||"";
function go(){var R=window.BP_REL&&window.BP_REL[me],I=window.BP_INDEX;if(!R||!I)return;var T={};for(var i=0;i<I.length;i++)T[I[i][0]]=I[i][1];
var s=document.createElement("section");s.className="bpw-rel";s.setAttribute("aria-label","関連項目");var h=document.createElement("b");h.textContent="関連項目";s.appendChild(h);var ul=document.createElement("ul");
for(var j=0;j<R.length;j++){if(!T[R[j]])continue;var li=document.createElement("li"),a=document.createElement("a");a.href=R[j];a.textContent=T[R[j]];li.appendChild(a);ul.appendChild(li)}
if(!ul.firstChild)return;s.appendChild(ul);ft.parentNode.insertBefore(s,ft)}
if(window.BP_REL){go();return}var sc=document.createElement("script");sc.src="bp_rel.js";sc.onload=go;document.head.appendChild(sc)}catch(e){}})();
/* 本文の自動リンク: 項目名と まったく 同じ 言葉だけ、1ページに つき 1回だけ リンクにする(国名・7体の名前・用語集) */
(function(){try{var art=document.querySelector(".wp-article");var I=window.BP_INDEX;if(!art||!I)return;var me=location.pathname.split("/").pop()||"";
var map={},i,t,f,m,k;
function add(k,f){if(!k||k.length<2||k==="殿"||/[「」…]/.test(k)||f===me)return;if(!map[k]||/^bp_g22-/.test(f))map[k]=f}
for(i=0;i<I.length;i++){f=I[i][0];t=I[i][1];
if(/^bp_g22-/.test(f)){if(!/gyoji/.test(f))add(t.replace(/（.+?がモデル）$/,""),f)}
else if(/^bp_g7-(oko|hyoe|niji)\.html$/.test(f)){m=t.match(/^(.+?ボン)のプロフィール/);if(m)add(m[1],f)}
else if(/^bp_gl/.test(f)){k=t.replace(/\((ボン界|戦国の呼び名|[^)]*期)\)$/,"").replace(/\(([^)]*)\)$/,"");if(/期$/.test(t.replace(/\([^)]*\)$/,""))||k.length>1)add(k,f);var b=t.replace(/\([^)]*\)$/,"");if(b!==k)add(b,f)}}
var base=Object.keys(map),blk={};for(i=0;i<I.length;i++){t=I[i][1].replace(/\([^)]*\)$/,"");if(map[t]||I[i][0]===me)continue;for(var q=0;q<base.length;q++)if(t.indexOf(base[q])>=0){blk[t]=1;break}}
var keys=base.concat(Object.keys(blk)).sort(function(a,b){return b.length-a.length});if(!keys.length)return;
var re=new RegExp(keys.map(function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|"));
var done={},w=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;while(p&&p!==art){if(/^(A|H1|H2|H3|H4|H5|H6|SUMMARY|ASIDE|NAV|SCRIPT|STYLE|BUTTON|FIGCAPTION)$/.test(p.nodeName)||/wp-lead|wp-pn/.test(p.className||""))return NodeFilter.FILTER_REJECT;p=p.parentNode}return NodeFilter.FILTER_ACCEPT}});
var nodes=[],n;while(n=w.nextNode())nodes.push(n);
for(i=0;i<nodes.length;i++){var node=nodes[i];while(node&&node.nodeValue){m=re.exec(node.nodeValue);if(!m)break;var key=m[0],file=map[key];
if(!file||done[file]){if(m.index+key.length>=node.nodeValue.length)break;node=node.splitText(m.index+key.length);continue}
done[file]=1;var after=node.splitText(m.index);var tail=after.splitText(key.length);var a=document.createElement("a");a.className="wp-ai";a.href=file;a.textContent=key;after.parentNode.replaceChild(a,after);node=tail}}
}catch(e){}})();

/* v1246: Bonpedia の記事目次・更新記録・記事種別・設定マーク */
(function(){try{
var ol=document.querySelector("#toc.mtoc ol");
if(document.getElementById("about")&&ol&&!ol.querySelector('a[href="#about"]')){var li=document.createElement("li");li.style.cssText="margin:6px 0 2px";var b=document.createElement("b");b.style.color="#7A2434";b.textContent="Bonpediaについて";var a=document.createElement("a");a.href="#about";a.textContent="Bonpediaの概要・設立経緯・編集方針";a.style.cssText="display:block;padding:3px 0 3px 12px;min-height:24px;color:#2E241C";li.appendChild(b);li.appendChild(a);ol.appendChild(li)}
var art=document.querySelector(".bpw-main .wp-article"),main=document.querySelector(".bpw-main"),file=location.pathname.split("/").pop()||"";
if(art&&main&&file!=="bonpedia.html"){
 var title=(main.querySelector("header#top h1")||{}).textContent||document.title;title=title.replace(/\s+/g," ").trim();
 var type=document.body.getAttribute("data-bp-type");
 if(type==="disambiguation")type="曖昧さ回避ページ";else if(type==="portal")type="ポータルページ";else if(/^bp_gl\d+\.html$/.test(file))type="用語項目";else if(/一覧|用語集|地図/.test(title))type="一覧記事";else type="通常記事";
 var header=main.querySelector("header#top");if(header&&!header.querySelector(".bp-article-type")){var chip=document.createElement("p");chip.className="bp-article-type";chip.textContent="記事の種類："+type;header.appendChild(chip)}
 var headings=[].slice.call(art.querySelectorAll("h2,h3,h4")).filter(function(h){if(h.closest(".wp-article-toc")||h.closest("summary"))return false;if(!h.textContent.trim())return false;if(h.tagName==="H3"&&h.closest(".wp-box"))return false;return h.textContent.trim().replace(/\s+/g," ")!==title});
 if(headings.length>=2&&!art.querySelector(".wp-article-toc")){var toc=document.createElement("details");toc.className="wp-article-toc";toc.open=true;var sum=document.createElement("summary");sum.textContent="目次";toc.appendChild(sum);var list=document.createElement("ol");toc.appendChild(list);headings.forEach(function(h,i){if(!h.id)h.id="bp-auto-section-"+(i+1);var li=document.createElement("li");li.className="level-"+h.tagName.toLowerCase();var a=document.createElement("a");a.href="#"+h.id;a.textContent=h.textContent.replace(/\s+/g," ").trim();li.appendChild(a);list.appendChild(li)});var lead=art.querySelector(".wp-leadp,.wp-lead");if(lead)lead.insertAdjacentElement("afterend",toc);else art.insertBefore(toc,art.firstChild)}
 var foot=main.querySelector(".bpw-foot");
 if(foot&&!foot.querySelector(".cats")){var entry=(window.BP_INDEX||[]).filter(function(x){return x[0]===file})[0];var cats=document.createElement("div");cats.className="cats";var cb=document.createElement("b");cb.textContent="カテゴリ:";cats.appendChild(cb);cats.appendChild(document.createTextNode(" "+(entry?entry[2]:"分類未設定")));foot.insertBefore(cats,foot.firstChild)}
 if(foot&&!foot.querySelector(".wp-refs")){var refs=[],seen={};[].forEach.call(art.querySelectorAll('a[href^="novel"]'),function(a){var href=(a.getAttribute("href")||"").split("#")[0],label=(a.textContent||"").trim();if(href&&!seen[href]){seen[href]=1;refs.push([href,label||href])}});if(refs.length){var box=document.createElement("div");box.className="wp-refs bp-generated-refs";var b=document.createElement("b");b.textContent="参考資料（関連する小説）";box.appendChild(b);var list=document.createElement("ol");refs.forEach(function(r){var li=document.createElement("li"),a=document.createElement("a");a.href=r[0];a.textContent=r[1];li.appendChild(a);list.appendChild(li)});box.appendChild(list);foot.insertBefore(box,foot.firstChild)}}
 function addMarkedGroup(selector,label){var found=[].slice.call(art.querySelectorAll(selector));if(!found.length||!foot)return;var box=document.createElement("div");box.className="wp-refs bp-generated-refs";var b=document.createElement("b");b.textContent=label;box.appendChild(b);var list=document.createElement("ol");found.forEach(function(a){var li=document.createElement("li");li.appendChild(a.cloneNode(true));list.appendChild(li)});box.appendChild(list);foot.insertBefore(box,foot.firstChild)}
 addMarkedGroup("a.bp-source, a[data-bp-source]","出典");addMarkedGroup("a.bp-reference, a[data-bp-reference]","参考資料");
 function renderUpdated(dateText,dateISO,summary,matches){
  if(!art.querySelector(".bp-article-meta")){
   var meta=document.createElement("div");meta.className="bp-article-meta";
   var p=document.createElement("p"),strong=document.createElement("b");strong.textContent="最終更新日：";p.appendChild(strong);
   var time=document.createElement("time");if(dateISO)time.dateTime=dateISO;time.textContent=dateText||"更新記録なし";p.appendChild(time);meta.appendChild(p);
   if(summary){var d=document.createElement("p");d.textContent=summary;meta.appendChild(d)}
   var link=document.createElement("a");link.href="bp_koushin.html";link.textContent="この記事の更新履歴";meta.appendChild(link);
   var lead=art.querySelector(".wp-leadp,.wp-lead");if(lead)lead.insertAdjacentElement("afterend",meta);else art.insertBefore(meta,art.firstChild);
  }
  if(matches&&matches.length&&foot&&!foot.querySelector(".bp-article-history")){
   var details=document.createElement("details");details.className="bp-article-history";var sm=document.createElement("summary");sm.textContent="この記事の更新記録";details.appendChild(sm);
   var ul=document.createElement("ul");matches.forEach(function(e){var li=document.createElement("li"),t=e.querySelector("time");if(t){var st=document.createElement("b");st.textContent=t.textContent.trim()+"：";li.appendChild(st)}var desc=e.querySelector("p");if(desc)li.appendChild(document.createTextNode(desc.textContent.trim()));ul.appendChild(li)});
   details.appendChild(ul);foot.insertBefore(details,foot.firstChild);
  }
 }
 function dateParts(iso){
  var d=new Date(iso);if(isNaN(d.getTime()))return {text:"",iso:""};
  var y=d.getFullYear(),m=d.getMonth()+1,day=d.getDate();
  return {text:y+"年"+m+"月"+day+"日",iso:y+"-"+String(m).padStart(2,"0")+"-"+String(day).padStart(2,"0")};
 }
 var historyPromise=fetch("bp_koushin.html",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("history unavailable");return r.text()}).then(function(html){
  var doc=new DOMParser().parseFromString(html,"text/html"),entries=[].slice.call(doc.querySelectorAll(".bp-history .entry"));
  var matches=entries.filter(function(e){return [].some.call(e.querySelectorAll("a[href]"),function(a){var href=(a.getAttribute("href")||"").split("#")[0].split("?")[0];return href===file})});
  var latest=matches[0],tm=latest&&latest.querySelector("time"),ps=latest?[].slice.call(latest.querySelectorAll("p")):[];
  return {matches:matches,date:tm?dateParts(tm.getAttribute("datetime")||tm.textContent):null,summary:ps.length?ps[0].textContent.trim():""};
 });
 fetch("https://api.github.com/repos/bon-creations/bonpedia/commits?path="+encodeURIComponent(file)+"&per_page=1",{headers:{"Accept":"application/vnd.github+json"}})
  .then(function(r){if(!r.ok)throw new Error("commit date unavailable");return r.json()})
  .then(function(data){
   var commit=data&&data[0],iso=commit&&commit.commit&&commit.commit.committer&&commit.commit.committer.date;
   if(!iso&&commit&&commit.commit&&commit.commit.author)iso=commit.commit.author.date;
   var dp=iso?dateParts(iso):null;
   return historyPromise.then(function(h){renderUpdated(dp&&dp.text||h.date&&h.date.text||"更新記録なし",dp&&dp.iso||h.date&&h.date.iso||"",h.summary,h.matches)});
  })
  .catch(function(){historyPromise.then(function(h){renderUpdated(h.date&&h.date.text||"更新記録なし",h.date&&h.date.iso||"",h.summary,h.matches)}).catch(function(){renderUpdated("更新記録なし","","",[])})});
}
var pop=null,owner=null;function closeMark(){if(pop){pop.remove();pop=null}if(owner){owner.setAttribute("aria-expanded","false");owner=null}}
document.addEventListener("click",function(e){var mark=e.target.closest&&e.target.closest(".bp-mark");if(!mark){if(pop&&!e.target.closest(".bp-mark-popover"))closeMark();return}e.preventDefault();e.stopPropagation();if(owner===mark){closeMark();return}closeMark();owner=mark;pop=document.createElement("div");pop.className="bp-mark-popover";pop.setAttribute("role","tooltip");pop.textContent=mark.getAttribute("data-bp-tip")||"このマークの説明は、Bonpediaの「Bonpediaについて」で確認できる。";document.body.appendChild(pop);mark.setAttribute("aria-expanded","true");var r=mark.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,left=Math.max(12,Math.min(r.left,innerWidth-w-12)),top=r.bottom+8;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-8);pop.style.left=left+"px";pop.style.top=top+"px"});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMark()});
}catch(e){}})();

/* Bonpedia共通ツール：トップ・個別記事の全ページにコピー／更新アイコンを表示 */
(function(){try{
var bar=document.querySelector(".bpw-bar"),logo=bar&&bar.querySelector("a.logo");if(!bar||!logo)return;
function makeButton(id,label,title,path){var b=document.createElement("button");b.type="button";b.id=id;b.setAttribute("aria-label",label);b.title=title;b.style.cssText="flex:none;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-left:-7px;padding:0;border:1.8px solid var(--bp-green,#2F5238);border-radius:50%;background:#FFF8EA;color:var(--bp-green,#2F5238);cursor:pointer";
if(path==="copy")b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7"/></svg>';
else b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v5h-5"/><path d="M4.9 9A8 8 0 0 1 19 6.5L20 12M4 17v-5h5"/><path d="M19.1 15A8 8 0 0 1 5 17.5L4 12"/></svg>';
return b}
var status=document.getElementById("bp-copy-status");if(!status){status=document.createElement("span");status.id="bp-copy-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");status.style.cssText="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";}
var copy=document.getElementById("bp-copy-link");if(!copy){copy=makeButton("bp-copy-link","Bonpediaのページリンクをコピー","リンクをコピー","copy");logo.insertAdjacentElement("afterend",copy);}
var refresh=document.getElementById("bp-refresh-page");if(!refresh){refresh=makeButton("bp-refresh-page","ページを更新","ページを更新","refresh");copy.insertAdjacentElement("afterend",refresh);}
if(!status.isConnected)refresh.insertAdjacentElement("afterend",status);var hist0=document.getElementById("bp-hist");if(hist0&&hist0.previousElementSibling!==refresh&&refresh.parentNode)refresh.insertAdjacentElement("afterend",hist0);
if(!copy.dataset.bpBound){copy.dataset.bpBound="1";copy.addEventListener("click",function(){var u=location.href;function done(ok){if(window.bpCopyFlash)window.bpCopyFlash(copy,ok);else{status.textContent=ok?"コピーしたよ！":"コピーできなかったよ";setTimeout(function(){status.textContent=""},1800)}}function fallback(){var t=document.createElement("textarea");t.value=u;t.setAttribute("readonly","");t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}t.remove();return ok}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){done(true)},function(){done(fallback())});else done(fallback())})}
if(!refresh.dataset.bpBound){refresh.dataset.bpBound="1";refresh.addEventListener("click",async function(){if(refresh.disabled)return;refresh.disabled=true;var toast=document.getElementById("bp-refresh-toast");if(!toast){toast=document.createElement("div");toast.id="bp-refresh-toast";toast.setAttribute("role","status");toast.setAttribute("aria-live","polite");toast.style.cssText="position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 12px);transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 24px);padding:10px 16px;border:2px solid #55602A;border-radius:12px;background:#FFF8EA;color:#2E241C;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.22);text-align:center";document.body.appendChild(toast)}toast.textContent="最新のBonpediaを確認しています…";try{if("serviceWorker" in navigator){var reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.update()}}}catch(e){}toast.textContent="最新のページを読み込みます";var current=new URL(location.href);var fallback=function(){current.searchParams.set("v","1487");current.searchParams.set("refresh",String(Date.now()));location.replace(current.toString())};try{var reg=("serviceWorker" in navigator)?await navigator.serviceWorker.getRegistration():null;if(reg)await reg.update()}catch(e){}fetch("version.txt?refresh="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("version");return r.text()}).then(function(v){v=v.trim();if(!/^[0-9]+$/.test(v))throw new Error("version");current.searchParams.set("v",v);current.searchParams.set("refresh",String(Date.now()));location.replace(current.toString())}).catch(fallback)})}
}catch(e){}})();


// Bonpedia編集方針：独立した「にじボンの余談」を本文の流れへ溶け込ませる
(function(){try{
 function mergeInlineHumor(){
  var art=document.querySelector(".wp-article");
  if(!art)return;
  [].forEach.call(art.querySelectorAll("p.wp-humor"),function(p){
   var small=p.querySelector("small");
   if(!small)return;
   var m=(small.textContent||"").trim().match(/^にじボンの余談[：:]\\s*(.+)$/);
   if(!m)return;
   var target=null,n=p.nextElementSibling;
   while(n&&!target){
    if(/^H[1-6]$/.test(n.tagName))break;
    if(n.tagName==="P")target=n;
    else if(n.querySelector)target=n.querySelector("p");
    n=n.nextElementSibling;
   }
   if(!target){
    n=p.previousElementSibling;
    while(n&&!target){
     if(/^H[1-6]$/.test(n.tagName))break;
     if(n.tagName==="P")target=n;
     n=n.previousElementSibling;
    }
   }
   if(target){
    target.appendChild(document.createTextNode(" "+m[1]));
    p.remove();
   }else{
    p.textContent=m[1];
    p.classList.remove("wp-humor");
    p.removeAttribute("style");
   }
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mergeInlineHumor);
 else mergeInlineHumor();
}catch(e){}})();

/* v1179: 分類階層と記事ごとの編集履歴 */
(function(){try{
var rows=Array.isArray(window.BP_INDEX)?window.BP_INDEX:[];
var topNames=["1. ボンについて","2. ボンの一生","3. からだ・本能・言葉","4. 暮らしと社会","5. かがくとぎじゅつ","6. 地理と交通","7. 歴史","9. 国際関係とあいさつ","10. しぜん・ふしぎ","11. 娯楽"];
var children={
"1. ボンについて":["まわりのボンたち","博士の索引","ぷに(ボン界)"],
"2. ボンの一生":["生まれ方(ボン界)","ほやほやボン","成長(ボン界)"],
"3. からだ・本能・言葉":["本能(ボン界)","体と命","名前と言葉","くしゃみ(ボン界)","ふれあい(ボン界)","あやし方(ボン界)","しゃっくり(ボン界)","あいさつ(ボン界)"],
"4. 暮らしと社会":["暮らしと仕組み","7体の暮らし","ボン界の社会資料","ぬいぐるみ(ボン界)","ボンちゃんの小さな博物館(ボン界)","朝ごはん(ボン界)"],
"6. 地理と交通":["梵本の国","場所の一覧"],
"7. 歴史":["梵本の歴史"],
"9. 国際関係とあいさつ":["ほかの国の詳しいページ","ひょえボンの世界のノート"]
};
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function link(row){var a=document.createElement("a");a.href=row[0];a.textContent=row[1];return a}
function buildDirectory(){
 var host=document.querySelector(".wp-main");if(!host||host.querySelector(".bpc-directory"))return;
 var box=el("section","bpc-directory");box.setAttribute("aria-labelledby","bpc-title");
 box.appendChild(el("h3","bpc-title","カテゴリ階層"));
 box.appendChild(el("p","bpc-intro","分野を選ぶと、その下の分類と記事をたどれる。大きな棚の中に、小さな棚を設けたのである。"));
 var grid=el("div","bpc-grid");
 topNames.forEach(function(parent){
  var section=el("details","bpc-parent");section.open=false;
  var sum=el("summary","",parent);section.appendChild(sum);
  var direct=rows.filter(function(r){return r[2]===parent});
  direct.forEach(function(r){var p=el("p","bpc-direct");p.appendChild(link(r));section.appendChild(p)});
  (children[parent]||[]).forEach(function(child){
   var subset=rows.filter(function(r){return r[2]===child});
   if(!subset.length)return;
   var sub=el("details","bpc-child");
   sub.appendChild(el("summary","",child+"（"+subset.length+"）"));
   var ul=el("ul","bpc-links");
   subset.forEach(function(r){var li=document.createElement("li");li.appendChild(link(r));ul.appendChild(li)});
   sub.appendChild(ul);section.appendChild(sub);
  });
  grid.appendChild(section);
 });
 box.appendChild(grid);host.appendChild(box);
}
function addArticleTools(){
 var file=decodeURIComponent((location.pathname.split("/").pop()||"").split("?")[0]);
 if(!/^bp_[a-z0-9-]+\.html$/i.test(file))return;
 var row=rows.find(function(r){return r[0]===file});if(!row)return;
 var footer=document.querySelector(".bpw-foot .cats");
 var parent=footer&&footer.querySelector("a")?footer.querySelector("a").textContent.trim():"Bonpedia";
 var category=row[2]||"";
 var article=document.querySelector(".wp-article");
 if(!article)return;
 if(!document.querySelector(".bpc-crumb")&&!document.querySelector(".wp-bc")){
  var nav=el("nav","bpc-crumb");nav.setAttribute("aria-label","カテゴリ階層");
  var home=document.createElement("a");home.href="bonpedia.html#toc";home.textContent="Bonpedia";nav.appendChild(home);
  nav.appendChild(document.createTextNode(" › "));
  var top=document.createElement("a");top.href="bonpedia.html#toc";top.textContent=parent;nav.appendChild(top);
  if(category&&category!==parent){nav.appendChild(document.createTextNode(" › "));nav.appendChild(el("span","",category))}
  nav.appendChild(document.createTextNode(" › "));nav.appendChild(el("strong","",row[1]));
  article.parentNode.insertBefore(nav,article);
 }
 if(category){
  var siblings=rows.filter(function(r){return r[2]===category&&r[0]!==file});
  if(siblings.length&&!document.querySelector(".bpc-related")){
   var rel=el("section","bpc-related");rel.appendChild(el("h3","","同じ分類の記事"));
   var ul=el("ul","bpc-links");siblings.forEach(function(r){var li=document.createElement("li");li.appendChild(link(r));ul.appendChild(li)});rel.appendChild(ul);
   var pn=document.querySelector(".wp-pn");if(pn)pn.insertAdjacentElement("afterend",rel);else article.insertAdjacentElement("afterend",rel);
  }
 }
 if(!document.querySelector(".bpc-history")){
  var history=el("section","bpc-history");history.appendChild(el("h3","","この記事の編集履歴"));
  history.appendChild(el("p","","変更履歴はGitHubのファイル履歴に保存される。各コミットを開くと、変更前後の差分も確認できるぞ。"));
  var a=document.createElement("a");a.href="https://github.com/bon-creations/bonpedia/commits/main/"+file;a.target="_blank";a.rel="noopener noreferrer";a.textContent="この記事の変更履歴・差分を見る →";history.appendChild(a);
  var pn=document.querySelector(".wp-pn");if(pn)pn.insertAdjacentElement("afterend",history);else article.insertAdjacentElement("afterend",history);
 }
}
function run(){buildDirectory();addArticleTools()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia category/history layer:",e)}})();


/* Bonpedia編集部：Sボン（館長）・Nボン（副館長）の共通案内 */
(function(){try{
 function addEditorDesk(){
  var article=document.querySelector(".wp-article");
  if(!article||document.querySelector(".bpe-desk"))return;
  var desk=document.createElement("section");
  desk.className="bpe-desk";
  desk.setAttribute("aria-labelledby","bpe-desk-title");
  var details=document.createElement("details");
  details.className="bpe-details";
  var summary=document.createElement("summary");
  summary.id="bpe-desk-title";
  summary.textContent="Bonpedia編集部";
  details.appendChild(summary);
  var intro=document.createElement("p");
  intro.className="bpe-intro";
  intro.textContent="この記事を支える、二体の編集部。";
  details.appendChild(intro);
  var team=document.createElement("div");
  team.className="bpe-team";
  var editors=[
   {name:"Sボン",role:"館長",task:"記事全体の方針と内容を確認する。"},
   {name:"Nボン",role:"副館長",task:"注釈・脚注・関連記事など、読み進めるための補助を整える。"}
  ];
  editors.forEach(function(item){
   var card=document.createElement("div");card.className="bpe-member";
   var name=document.createElement("b");name.className="bpe-name";name.textContent=item.name;
   var role=document.createElement("span");role.className="bpe-role";role.textContent=item.role;
   var task=document.createElement("p");task.textContent=item.task;
   card.appendChild(name);card.appendChild(role);card.appendChild(task);team.appendChild(card);
  });
  details.appendChild(team);
  var note=document.createElement("p");note.className="bpe-policy";
  note.textContent="編集部の小ネタ・注釈・訂正は、記事の内容に合う場合だけ掲載する。冗談や創作上の演出は、公式設定と混同しないよう区別する。";
  details.appendChild(note);
  desk.appendChild(details);
  var pager=document.querySelector(".wp-pn");
  if(pager) pager.insertAdjacentElement("beforebegin",desk);
  else article.insertAdjacentElement("afterend",desk);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addEditorDesk);
 else addEditorDesk();
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia editorial desk:",e)}})();


/* Bonpedia編集部：記事ごとの注意書き・脚注・専門家コメント・訂正欄 */
(function(){try{
 function decorateEditorialBlocks(){
  var article=document.querySelector(".wp-article")||document.querySelector("main");if(!article)return;
  var labels={
   "bpe-warning":"注意書き",
   "bpe-footnote":"脚注",
   "bpe-expert-comment":"ボン界の専門家コメント",
   "bpe-correction":"記事の訂正・お詫び"
  };
  Object.keys(labels).forEach(function(cls){
   article.querySelectorAll("."+cls).forEach(function(node){
    if(!node.querySelector(":scope > .bpe-label")){
     var label=document.createElement("span");label.className="bpe-label";
     label.textContent=node.getAttribute("data-bpe-label")||labels[cls];
     node.insertBefore(label,node.firstChild);
    }
    if(node.getAttribute("data-bpe-fiction")==="true"&&!node.querySelector(":scope > .bpe-fiction-label")){
     var fiction=document.createElement("span");fiction.className="bpe-fiction-label";
     fiction.textContent="創作ネタ・編集上の冗談";
     node.insertBefore(fiction,node.children[1]||null);
    }
   });
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",decorateEditorialBlocks);
 else decorateEditorialBlocks();
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia editorial blocks:",e)}})();


/* v1497: 全ページ共通のBonpedia編集方針パネル */
(function(){try{
 if(document.querySelector('script[data-bpe-policy-loader="true"]'))return;
 var s=document.createElement("script");s.src="bp_editorial.js?v=1755";s.setAttribute("data-bpe-policy-loader","true");
 (document.head||document.body).appendChild(s);
}catch(e){if(window.console&&console.warn)console.warn("Bonpedia editorial policy loader:",e)}})();


/* v1514: 記事ページのロゴをトップページと統一 */
(function(){
 try{
  var ids=["oko","niko","hyoe","mogu","nemu","tere","niji"];
  var files={
   oko:"bonpedia_logo_oko.png",niko:"bonpedia_logo_niko.png",
   hyoe:"bonpedia_logo_hyoe.png",mogu:"bonpedia_logo_mogu.png",
   nemu:"bonpedia_logo_nemu.png",tere:"bonpedia_logo_tere.png",
   niji:"bonpedia_logo_niji.png"
  };
  var labels={oko:"おこボン",niko:"にこボン",hyoe:"ひょえボン",mogu:"もぐボン",nemu:"ねむボン",tere:"てれボン",niji:"にじボン"};
  var version="1514";
  function selected(){
   try{
    if(localStorage.getItem("bp-logo-setting")==="none")return "none";
    var a=JSON.parse(localStorage.getItem("bm-oshis")||"[]");
    var id=(Array.isArray(a)&&a[0])||localStorage.getItem("bm-oshi")||localStorage.getItem("bp-favorite-bon")||"none";
    return ids.indexOf(id)>=0?id:"none";
   }catch(e){return "none"}
  }
  function installStyle(){
   if(document.getElementById("bp-article-logo-style"))return;
   var s=document.createElement("style");s.id="bp-article-logo-style";
   s.textContent=
    "body.bpw-article-logo-ready .bpw-bar{transition:background-color .18s ease;background:#55602A}" +
    "body.bpw-article-logo-ready .bpw-bar a.logo{gap:7px;min-width:0;font-size:0;letter-spacing:0}" +
    "body.bpw-article-logo-ready .bpw-bar .bp-logo-image{display:block;width:clamp(112px,22vw,170px);height:auto;max-height:58px;object-fit:contain;background:#fff;padding:4px;border:3px solid var(--bp-logo-frame,#B07A3C);box-sizing:border-box;border-radius:3px;flex:none}" +
    "body.bpw-article-logo-ready .bpw-bar .bp-home-version{display:inline-flex;align-items:center;padding:2px 5px;border:1px solid currentColor;border-radius:5px;color:inherit;font:700 9px/1.2 system-ui,sans-serif;white-space:nowrap;opacity:.9}" +
    ".bpw-bar[data-bp-logo-bon=oko]{background:#C8402F!important;--bp-logo-frame:#C8402F}" +
    ".bpw-bar[data-bp-logo-bon=niko]{background:#E0A21F!important;--bp-logo-frame:#E0A21F}" +
    ".bpw-bar[data-bp-logo-bon=hyoe]{background:#2F6FCB!important;--bp-logo-frame:#2F6FCB}" +
    ".bpw-bar[data-bp-logo-bon=mogu]{background:#3F7B4C!important;--bp-logo-frame:#3F7B4C}" +
    ".bpw-bar[data-bp-logo-bon=nemu]{background:#7A4DB0!important;--bp-logo-frame:#7A4DB0}" +
    ".bpw-bar[data-bp-logo-bon=tere]{background:#D4527F!important;--bp-logo-frame:#D4527F}" +
    ".bpw-bar[data-bp-logo-bon=niji]{background:linear-gradient(90deg,#E94B4B,#E99B36,#E6CF43,#55A86B,#428BCB,#8662B8)!important;--bp-logo-frame:#8A8A8A}" +
    ".bpw-bar[data-bp-logo-bon=none]{background:#55602A!important;--bp-logo-frame:#B07A3C}" +
    "@media(max-width:520px){body.bpw-article-logo-ready .bpw-bar .bp-logo-image{width:clamp(96px,25vw,145px);max-height:54px;padding:3px;border-width:3px}body.bpw-article-logo-ready .bpw-bar .bp-home-version{font-size:8px;padding:2px 3px}}";
   document.head.appendChild(s);
  }
  function apply(){
   var bar=document.querySelector(".bpw-bar"),logo=bar&&bar.querySelector("a.logo");
   if(!bar||!logo)return;
   var id=selected();
   bar.setAttribute("data-bp-logo-bon",id);
   logo.setAttribute("data-bp-logo-bon",id);
   var img=logo.querySelector("img.bp-logo-image");
   if(!img){
    installStyle();
    document.body.classList.add("bpw-article-logo-ready");
    logo.textContent="";
    img=document.createElement("img");
    img.className="bp-logo-image";
    img.decoding="async";
    logo.appendChild(img);
   }else if(!document.body.classList.contains("bpw-article-logo-ready")){
    return;
   }
   img.src=(files[id]||"bonpedia-default-logo.webp")+"?v="+version;
   img.alt=id==="none"?"Bonpedia 共通ロゴ":"Bonpedia "+labels[id]+"のロゴ";
   var ver=logo.querySelector(".bp-home-version");
   if(!ver){ver=document.createElement("span");ver.className="bp-home-version";logo.appendChild(ver)}
   ver.textContent="v"+version;
   logo.setAttribute("aria-label","Bonpedia トップページへ");
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply);
  else apply();
  window.addEventListener("storage",function(e){if(!e||["bm-oshis","bm-oshi","bp-favorite-bon","bp-logo-setting"].indexOf(e.key)>=0)apply()});
  window.addEventListener("bm:oshi-change",apply);
 }catch(e){if(window.console&&console.warn)console.warn("Bonpedia article logo:",e)}
})();

;(function(){try{fetch("version.txt?label="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""}).then(function(t){var n=String(t||"").trim();if(!/^[0-9]+$/.test(n))return;document.querySelectorAll(".bp-home-version").forEach(function(el){el.textContent="v"+n})}).catch(function(){})}catch(e){}})();
