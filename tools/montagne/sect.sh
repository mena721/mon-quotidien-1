P=bl/bin/python
i=0; for s in "76 100" "93 117" "110 134" "127 151" "144 168" "161 185"; do set -- $s; i=$((i+1)); $P scene2.py $1 $2 m2_$i.npz; done
