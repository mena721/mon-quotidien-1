# bash un9.sh id : cadre large, 5200 points -> dw/<id>/
cd /tmp/claude-0/s/258348494683/scratchpad/monts; P=$PWD/../v3/bl/bin/python; mkdir -p dw/$1
test -f dw/$1/m.npz || test -f dw/$1/ok9 || $P mont8.py $1 5200 > l9_$1 2>&1
cp -n d/anglais/soleil.py dw/$1/ 2>/dev/null
test -f dw/$1/ok9 || { cd dw/$1; V3=$PWD/../../../v3 $P -W ignore ../../passes8.py 5200 > l9 2>&1 && touch ok9 && rm -f m.npz; }
cd /tmp/claude-0/s/258348494683/scratchpad/monts
test -f dw/$1/ok9 && { SO=../s10/$1 $P dev10.py $1 > dw/$1/ldev 2>&1; echo "$1 $(date +%T)" >> ../s10/fait; }
ls dw/$1/ok9
