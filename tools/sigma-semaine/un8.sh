# bash un8.sh id largeur
cd /tmp/claude-0/s/258348494683/scratchpad/monts; P=$PWD/../v3/bl/bin/python
test -f d/$1/m.npz || test -f d/$1/ok8 || $P mont7.py $1 $2 > l8_$1 2>&1
test -f d/$1/ok8 || { cd d/$1; V3=$PWD/../../../v3 $P -W ignore ../../passes8.py $2 > l8 2>&1 && touch ok8 && rm -f m.npz; }
echo "$1 $(date +%T)" >> ../../s8/fait 2>/dev/null
