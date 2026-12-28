mkdir -p v6; for n in python marches eco anglais bdd fourier structures sport methodes; do test -f d/$n/ok7 && continue; test -f v6/$n.png || cp d/$n/photo.png v6/$n.png
../v3/bl/bin/python mont7.py $n 2800 > l_$n 2>&1; bash rend7.sh $n 2400 48 > r_$n 2>&1 && test d/$n/photo.png -nt l_$n && touch d/$n/ok7; rm -f d/$n/m.npz; echo "$n $(tail -1 r_$n) $(date +%T)"; done; echo fini7
