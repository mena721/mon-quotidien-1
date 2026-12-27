# eclat6.py dossier_mo : neige de midi et du goûter plus éclatante (courbe sur les hautes lumières, ombres intactes)
import sys,numpy as np
from PIL import Image
for m,h in(('midi',1.),('gouter',.6)):
    for n in('mont3','mont4','sap3'):
        f=f'{sys.argv[1]}/{m}/{n}.webp';a=np.asarray(Image.open(f).convert('RGBA'),'f4')/255;c=np.interp(a[...,:3],[0,.3,.6,.84,1],[0,.295,.6+.03*h,.84+.085*h,1.]);l=c.mean(-1,keepdims=True)
        c=np.clip(c*(1+np.array([-.004,.0,.022],'f4')*h*np.clip((l-.5)*2,0,1)),0,1);Image.fromarray((np.dstack([c,a[...,3]])*255+.5).astype('u1'),'RGBA').save(f,quality=90,alpha_quality=95,method=5)
