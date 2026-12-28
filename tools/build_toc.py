#!/usr/bin/env python3
"""bonpedia.html のカテゴリ一覧を元データにして、件数・上部目次・bonpedia_pg.js の目次を作り直す。
使い方: python3 tools/build_toc.py (記事を足したら bonpedia.html の一覧に <li> を足してから実行)"""
import re, json
s = open('bonpedia.html', encoding='utf-8').read()
a = s.index('<div class="bp-home-categories">'); b = s.index('id="about-title"')
cats = re.findall(r'<details class="wp-portal-card bp-home-cat".*?</details>', s[a:b], re.S)
nav = []
for c in cats:
    name = re.search(r'<span class="bp-home-cat-title"><b>([^<]+)</b>', c).group(1)
    items = re.findall(r'<li( class="[^"]*")?><a href="([^"]+)"[^>]*><b>(.*?)</b>', c)
    n = len({h for _, h, _ in items if '#' not in h})
    s = s.replace(c, re.sub(r'(<b>%s</b><small>)\(\d+\)' % re.escape(name), r'\g<1>(%d)' % n, c))
    links = ''
    for cls, h, t in items:
        sub = 'sub' in cls or 'sec' in cls
        links += '<a href="%s" style="display:block;padding:3px 0%s;min-height:24px;color:#2E241C">%s%s</a>' % (
            h, ' 3px 12px' if sub else '', '└ ' if sub else '', t)
    nav.append('<li style="margin:6px 0 2px"><b style="color:#7A2434">%s</b><div style="padding-left:12px">%s</div></li>' % (name, links))
html = ''.join(nav)
i = s.index('class="mtoc"'); i = s.index('<ol', i); i = s.index('>', i) + 1; j = s.index('</ol>', i)
s = s[:i] + html + s[j:]
open('bonpedia.html', 'w', encoding='utf-8').write(s)
js = open('bonpedia_pg.js', encoding='utf-8').read()
js, k = re.subn(r'(?m)^var MASTER=.*;$', lambda m: 'var MASTER=' + json.dumps(html, ensure_ascii=False) + ';', js)
assert k == 1
open('bonpedia_pg.js', 'w', encoding='utf-8').write(js)
