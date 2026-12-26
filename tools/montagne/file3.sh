# bash file3.sh W ech dossier moment...
P=bl/bin/python; W=$1; N=$2; D=$3; shift 3
i=0; for s in 78,96 96,113 113,130 130,147 147,164 164,182; do i=$((i+1)); c=$(python3 -c "
a,b=$s;W=$W;x0=max(0,round((a-78)/104*W)-16);x1=min(W,round((b-78)/104*W)+16);print(f'@{x0/W:.7f},{x1/W:.7f}')")
 $P rendu2.py m2_$i.npz $W $N 78 182 -22 26 $D/s${i}_ "$@" $c 2>&1 | grep "^[a-z]* [0-9]*$\|rror:"; done; echo tout > $D/tout
