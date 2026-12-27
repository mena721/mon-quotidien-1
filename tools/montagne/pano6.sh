# bash pano6.sh : panorama net, 6500 points, 16 tranches de 6,5 degres, sept lumieres, sans nettoyage -> fin6/s<i>_<moment>.exr (reprend ou il s'est arrete)
P=bl/bin/python
for i in 9 10 11 12 8 7 13 14 6 5 15 4 3 2 1 0; do
 k=$((i/2)); M=; for m in midi matin gouter aube soir veille nuit; do test -f fin6/s${i}_$m.exr || M="$M $m"; done; test -z "$M" && continue
 test -f m6_$k.npz || OMP_NUM_THREADS=4 NUMBA_NUM_THREADS=4 $P scene3.py $((76+13*k)) $((93+13*k)) m6_$k.npz
 c=$(python3 -c "
W=6500;i=$i;x0=max(0,round(6.5*i/104*W)-16);x1=min(W,round(6.5*(i+1)/104*W)+16);print(f'@{x0/W:.7f},{x1/W:.7f},{11/48:.7f},{35/48:.7f}')")
 echo "tranche $i"; AZ=$(python3 -c "print(f'{78+6.5*$i-1.7},{84.5+6.5*$i+1.7}')") GP=1 ROC=1 $P rendu6.py m6_$k.npz 6500 ${ECH:-16} 78 182 -22 26 fin6/s${i}_ $M $c 2>&1 | grep --line-buffered "^[a-z]* [0-9]*$\|rror:"
done; echo tout > fin6/tout
