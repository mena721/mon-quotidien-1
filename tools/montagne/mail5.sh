# bash mail5.sh : maillages à 50 cm par secteurs de 17 degrés (3 à la fois) -> m5_<i>.npz
export OMP_NUM_THREADS=2
seq 0 7 | xargs -P 3 -I{} sh -c 'a=$((76+13*{})); b=$((93+13*{})); test -f m5_{}.npz || NUMBA_NUM_THREADS=2 bl/bin/python scene3.py $a $b m5_{}.npz'
