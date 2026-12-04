"""Prepare an uploaded Kepo CPNS HTML file for hosting.

Usage: python3 tools/inject.py index.html
Adds the PWA head tags, the service worker registration and the premium module.
Safe to run more than once on the same file.
"""
import re
import sys

p = sys.argv[1]
s = open(p, encoding='utf8').read()

HEAD = '''<title>Kepo CPNS 2027</title>
<meta name="description" content="Latihan soal SKD CPNS (TWK, TIU, TKP) bergaya jalur pelajaran.">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#5A57D6">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="icon" type="image/svg+xml" href="icons/icon.svg">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Kepo CPNS">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
'''

if 'rel="manifest"' not in s:
    old = ('</style></head><body>\n<title>Kepo CPNS 2027</title>\n'
           '<meta name="claude:viewport-fit-sides" content="cover">\n')
    assert old in s, 'unexpected head layout; update tools/inject.py'
    s = s.replace(old, '</style>\n' + HEAD, 1)
    s = s.replace('<meta charset=utf8>', '<meta charset="utf-8">', 1)
    s = s.replace('<!doctype html><html>', '<!doctype html><html lang="id">', 1)
    m = re.search(r'</style>\n+<div class="app" id="app"></div>', s)
    assert m, 'app container not found'
    s = s[:m.start()] + '</style>\n</head><body>\n\n<div class="app" id="app"></div>' + s[m.end():]

if "serviceWorker.register('sw.js')" not in s:
    b = 'home();if(!S.goal)goalModal(true);'
    assert s.count(b) == 1, 'boot line not found'
    s = s.replace(b, b + "\nif('serviceWorker' in navigator&&location.protocol.startsWith('http'))"
                  "{addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}", 1)

if 'src="premium.js"' not in s:
    i = s.rfind('</body>')
    assert i >= 0
    s = s[:i] + '<script src="premium.js"></script>\n' + s[i:]

open(p, 'w', encoding='utf8').write(s)
print('ok', p)
