# gros plans des matières où la roche domine : même scène, fissures plus fines (GP=1)
P=${P:-bl/bin/python}
S="marches,soir,114.6,124,2.2,7.84 fourier,soir,106,124,1.2,12 structures,soir,82.5,94,2.6,9.5 sport,aube,84,93,1.6,8.6 methodes,matin,139,152,4.6,12.4 anglais,gouter,148,160,4.8,12 optimisation,aube,160,174,4.6,13"
mkdir -p fin2/s
for q in $S; do IFS=, read n m a b c d <<< "$q"; x=$(python3 -c "print($a-1)"); y=$(python3 -c "print($b+1)")
  $P scene2.py $x $y m2_s.npz && GP=1 $P rendu2.py m2_s.npz 1400 40 $a $b $c $d fin2/s/${n}_ $m && echo "ok $n"
done
