# développe les sept moments : python couches8.py, image recadrée à 58 %
for m in "$@"; do bl/bin/python - $m <<'P'
import sys;m=sys.argv[1];sys.argv=['x']
import couches8 as c
c.fait('fin8/q_'+m,m,'fin8/fin',(0,1,0,.58),.42)
P
done
