# les sept lumières, l'une après l'autre ; reprend où il s'est arrêté
P=bl/bin/python
for m in midi soir matin gouter aube veille nuit; do test -f fin8/q_$m.exr || { $P sapins8.py fin8/tmp_$m $m 8400 40 70 190 -22 26 0,1,0,.58 > fin8/l_q_$m 2>&1 && mv fin8/tmp_$m.exr fin8/q_$m.exr; }; done
