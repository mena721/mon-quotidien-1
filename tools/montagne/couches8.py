# couches8.py exr moment dossier [x0,x1,y0,y1] : développe les sapins ; la bande x0..x1, y0..y1 (du bas) est replacée dans l'image de 120 x 48 degrés
import sys,os,numpy as np;from PIL import Image
a=sys.argv[1:];sys.argv=[sys.argv[0]]
import couches6 as c
from scipy.ndimage import median_filter as mf,distance_transform_edt as edt
def fait(e,mo,D,B=(0,1,0,1),haut=0.,LW=None):
    C=c.canaux(e);f=np.stack([C['ViewLayer.Combined.'+k] for k in 'RGBA'],-1).astype('f4');ex,sat,fb,gc=c.R[mo];k=float(open('fin6/k_'+mo).read());al=np.clip(f[...,3],0,1);p=f[...,:3]
    l=p.mean(-1);m=mf(l,3);h=l>3.2*m+.05;p=np.where(h[...,None],p*(m/np.maximum(l,1e-6))[...,None],p)     # éclats isolés
    i=edt(al<.35,return_distances=False,return_indices=True);p=(p/np.maximum(al,1e-3)[...,None])[i[0],i[1]];s=c.ton(p*np.array(c.WB[mo],'f4')*k,sat,1.)
    if mo=='nuit': s=s*np.array([.86,.95,1.10],'f4')
    s=np.power(np.clip(s,0,1),.93)     # les ombres du vert gardent du détail
    # neige du sol : le grain du calcul s'efface là où rien ne dépasse ; les arbres, très contrastés, restent intacts
    from scipy.ndimage import gaussian_filter as gf
    l=s.mean(-1);u=gf(np.abs(gf(l,1.6)-gf(l,9)),4);q=(np.clip((.030-u)/.016,0,1)*(al>.98)*(gf(l,3)>.30*np.median(l[int(l.shape[0]*.93):])))[...,None];q=gf(q[...,0],2)[...,None];s=s*(1-q*.85)+np.stack([gf(s[...,k],2.0) for k in range(3)],-1)*q*.85
    # neige au soleil : plus éclatante à midi et le matin
    e={'midi':.55,'matin':.35,'gouter':.25}.get(mo,0);l=s.mean(-1,keepdims=True);s=s+(1-s)*np.clip((l-.50)/.35,0,1)*e*.75
    H,W=al.shape;im=c.pose(s,al,W if not LW else LW,H if not LW else round(H*LW/W),.25);W,H=im.size;TW=round(W/(B[1]-B[0]));TH=round(TW*.4);o=Image.new('RGBA',(TW,TH));o.paste(im,(round(B[0]*TW),TH-round(B[2]*TH)-H));o=o.crop((0,round(haut*TH),TW,TH));os.makedirs(f'{D}/{mo}',exist_ok=True);o.save(f'{D}/{mo}/sap4.webp',quality=int(os.environ.get("QW","86")),alpha_quality=94,method=5);print(mo,o.size,os.path.getsize(f'{D}/{mo}/sap4.webp')//1024)
if __name__=='__main__': fait(a[0],a[1],a[2],tuple(map(float,a[3].split(','))) if len(a)>3 else (0,1,0,1))
