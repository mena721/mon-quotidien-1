while ! grep -q fini7 ../monts/cartes7.log; do sleep 10; done
P=bl/bin/python; mkdir -p s7
$P scene3.py 157 177 m7o.npz && AZ=158.5,175.5 GP=1 ROC=1 SEUIL=.015 $P rendu7.py m7o.npz 2800 48 160 174 4.6 13 s7/optimisation_ aube
rm -f m7o.npz; ls -la s7; echo finopt
