# bash suite5.sh : sapins aux sept lumières, puis gros plans des matières (relief à 50 cm)
P=bl/bin/python; mkdir -p fin5/s
for m in midi soir nuit aube matin gouter veille; do test -f fin5/q_$m.exr || $P sapins2.py fin5/q_$m $m 6000 14 70 190 -22 26 > fin5/l_q_$m 2>&1; done; echo sapins
S="marches,soir,114.6,124,2.2,7.84 fourier,soir,106,124,1.2,12 structures,soir,82.5,94,2.6,9.5 sport,aube,84,93,1.6,8.6 methodes,matin,139,152,4.6,12.4 anglais,gouter,148,160,4.8,12 optimisation,aube,160,174,4.6,13 bdd,midi,165,178,-1.5,6.3 python,gouter,113,126,-11.5,-3.7 eco,matin,92,107,-15,-6"
for q in $S; do echo $q; done | OMP_NUM_THREADS=2 xargs -P 3 -I{} sh -c 'IFS=, ; v={}; set -- $v; test -f m6_$1.npz || NUMBA_NUM_THREADS=2 bl/bin/python scene3.py $(python3 -c "print($3-1)") $(python3 -c "print($4+1)") m6_$1.npz' > fin5/l_m6 2>&1; echo maillages
for q in $S; do IFS=, read n m a b c d <<< "$q"; test -f fin5/s/${n}_$m.exr || GP=1 $P rendu2.py m6_$n.npz 2400 12 $a $b $c $d fin5/s/${n}_ $m > fin5/s/l_$n 2>&1; echo $n; done
echo suite > fin5/suite
