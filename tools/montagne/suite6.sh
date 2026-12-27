P=bl/bin/python
while pgrep -f "[p]ano6.sh" >/dev/null; do sleep 10; done
for t in 1 2 3; do rm -f fin6/tout; bash pano6.sh; done
rm -f m6_*.npz
for t in 1 2; do for m in midi matin gouter aube soir veille nuit; do test -f fin6/q_$m.exr || $P sapins6.py fin6/q_$m $m 4800 40 70 190 -22 26 > fin6/l_q_$m 2>&1; echo sap $m; done; done
echo calculs finis
