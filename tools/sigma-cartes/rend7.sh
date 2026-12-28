# bash rend.sh id largeur echantillons [suffixe] : lumière propre à cette montagne, rendu, développement
P=$PWD/../v3/bl/bin/python; n=$1; cd d/$n
read mo a h a0 a1 e0 e1 <<< $(python3 -c "
import json;q=json.load(open('../../choix.json'))['$n'];c=json.load(open('cadre.json'));print(q['mo'],*q['so'],c['a0'],c['a1'],c['e0'],c['e1'])")
{ cat ../../../v3/soleil.py; echo; echo "SOL['$mo']=($a,$h)"; } > soleil.py
ROC=1 GP=1 SEUIL=.015 $P ../../../v3/rendu7.py m.npz $2 $3 $a0 $a1 $e0 $e1 p_ $mo > l_r 2>&1; tail -1 l_r; cd ../..; $P dev2.py $n 2>&1 | tail -3
