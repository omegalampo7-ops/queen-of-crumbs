#!/bin/sh
# Rebuild the single-file game from the split source.
# Usage: ./build.sh > queen-of-crumbs.html
set -e
D=$(dirname "$0")
python3 - "$D" <<'EOF'
import sys
d=sys.argv[1]
h=open(d+'/index.html',encoding='utf-8').read()
g=open(d+'/game.js',encoding='utf-8').read()
a=open(d+'/audio.js',encoding='utf-8').read()
tag='<script src="audio.js"></script>\n<script src="game.js"></script>'
inline='<script>\n'+a.replace('window.SFXSRC=','const SFXSRC=',1)+'\n</script>\n<script>\n'+g+'\n</script>'
sys.stdout.write(h.replace(tag,inline))
EOF
