# bash pano5.sh : panorama 7800 points en 16 tranches de 6,5 degrés, sept lumières -> fin5/s<i>_<moment>.exr (reprend où il s'est arrêté)
P=bl/bin/python
for i in 10 11 8 9 7 6 5 4 12 13 14 15 3 2 1 0; do
 c=$(python3 -c "
W=7800;i=$i;x0=max(0,round(6.5*i/104*W)-16);x1=min(W,round(6.5*(i+1)/104*W)+16);print(f'@{x0/W:.7f},{x1/W:.7f}')")
 M=; for m in midi soir nuit aube matin gouter veille; do test -f fin5/s$((i+1))_$m.exr || M="$M $m"; done; test -z "$M" && continue
 AZ=$(python3 -c "print(f'{78+6.5*$i-1.7},{84.5+6.5*$i+1.7}')") GP=1 $P rendu2.py m5_$((i/2)).npz 7800 10 78 182 -22 26 fin5/s$((i+1))_ $M $c 2>&1 | grep --line-buffered "^[a-z]* [0-9]*$\|rror:"; done
echo tout > fin5/tout
