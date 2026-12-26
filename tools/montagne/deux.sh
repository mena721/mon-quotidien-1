# bash deux.sh : les deux gros plans trop lourds pour la mémoire, en deux moitiés recollées
P=bl/bin/python
for q in optimisation,aube,160,174,4.6,13 bdd,midi,165,178,-1.5,6.3; do IFS=, read n m a b c d <<< "$q"; h=$(python3 -c "print(($a+$b)/2)")
test -f fin5/s/${n}g_$m.exr || AZ=$(python3 -c "print(f'{$a-1},{$h+1.7}')") GP=1 $P rendu2.py m6_$n.npz 2400 12 $a $b $c $d fin5/s/${n}g_ $m @0,0.5066667 > fin5/s/l_${n}g 2>&1
test -f fin5/s/${n}d_$m.exr || AZ=$(python3 -c "print(f'{$h-1.7},{$b+1}')") GP=1 $P rendu2.py m6_$n.npz 2400 12 $a $b $c $d fin5/s/${n}d_ $m @0.4933333,1 > fin5/s/l_${n}d 2>&1
$P - $n $m <<'F'
import sys,numpy as np,OpenEXR
n,m=sys.argv[1:]
def L(f): C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File(f,separate_channels=True).parts];return C
g,d=[L(f'fin5/s/{n}{s}_{m}.exr') for s in 'gd'];K=['ViewLayer.Combined.'+c for c in 'RGBA']+['ViewLayer.Depth.Z'];w=g[K[0]].shape[1],d[K[0]].shape[1];print(n,w);assert w[0]>=1200 and w[1]>=1200
O={k:np.ascontiguousarray(np.hstack([g[k][:,:1200],d[k][:,-1200:]])) for k in K if k in g}
j=np.abs(np.log((g[K[1]][:,1186:1214]+1e-4)/(d[K[1]][:,w[1]-1200-14:w[1]-1200+14]+1e-4)));print('écart au raccord',float(np.median(j)))
OpenEXR.File({'type':OpenEXR.scanlineimage,'compression':OpenEXR.ZIP_COMPRESSION},O).write(f'fin5/s/{n}_{m}.exr')
F
done; echo fini
