P=bl/bin/python; mkdir -p s7
test -f m7a.npz -a -f m7b.npz || { $P scene3.py 157 177 m7o.npz && $P coupe7.py; rm -f m7o.npz; }
test -f s7/a_aube.exr || GP=1 ROC=1 SEUIL=.015 $P rendu7.py m7a.npz 2800 48 160 174 4.6 13 s7/a_ aube @0,.5
test -f s7/b_aube.exr || GP=1 ROC=1 SEUIL=.015 $P rendu7.py m7b.npz 2800 48 160 174 4.6 13 s7/b_ aube @.5,1
ls -la s7; echo finopt
