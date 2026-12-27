#!/bin/sh
# Rebuild the single playable file from the split source.
# Usage: ./build.sh > queen-of-crumbs.html
set -e
D=$(dirname "$0")
python3 - "$D" <<'EOF'
import sys
d = sys.argv[1]
h = open(d + '/index.html', encoding='utf-8').read()
g = open(d + '/game.js', encoding='utf-8').read()
a = open(d + '/audio.js', encoding='utf-8').read()
tag = '<script src="audio.js"></script>\n<script src="game.js"></script>'
if tag not in h:
    sys.exit('build.sh: script tags not found in index.html')
stub = 'const SFXSRC=window.SFXSRC||{};'
if stub not in g:
    sys.exit('build.sh: SFXSRC stub not found in game.js')
if not a.startswith('window.SFXSRC='):
    sys.exit('build.sh: audio.js must start with window.SFXSRC=')
audio = a[len('window.SFXSRC='):].rstrip()
g = g if g.startswith('\n') else '\n' + g
decl = 'const SFXSRC=' + (audio if audio.endswith(';') else audio + ';')
body = g.replace(stub, decl, 1)
sys.stdout.write(h.replace(tag, '<script>' + body + '</script>'))
EOF
