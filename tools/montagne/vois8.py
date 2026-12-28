# vois8.py exr moment sortie.png : développement rapide sur ciel uni
import sys,numpy as np;from PIL import Image
a=sys.argv[1:];sys.argv=[sys.argv[0]]
import couches6 as c
def png(e,mo,s):
    C=c.canaux(e);f=np.stack([C['ViewLayer.Combined.'+k] for k in 'RGBA'],-1).astype('f4');ex,sat,fb,gc=c.R[mo];k=float(open('fin6/k_'+mo).read());al=np.clip(f[...,3:],0,1);p=f[...,:3]/np.maximum(al,1e-3);x=c.ton(p*np.array(c.WB[mo],'f4')*k,sat,1.);x=x*al+(1-al)*np.array([.47,.59,.73]);Image.fromarray((np.clip(x,0,1)*255).astype('u1')).save(s)
png(*a)
