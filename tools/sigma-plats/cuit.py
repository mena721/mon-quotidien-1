# python cuit.py dossier_des_rendus plat... : les rendus PNG deviennent revisions/decor/plats/<plat>-<n>.webp. L'ombre s'éteint avant le bord de l'image.
import sys,os,pathlib,numpy as np
from PIL import Image
D=pathlib.Path(os.environ.get('SORTIE','/home/user/mon-quotidien-1/revisions/decor/plats'));D.mkdir(parents=True,exist_ok=True)
s=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
for p in sys.argv[2:]:
    for i in range(6):
        f=f'{sys.argv[1]}/{p}-{i}.png'
        if not os.path.exists(f): continue
        a=np.asarray(Image.open(f).convert('RGBA')).astype('f4');h,w=a.shape[:2];x=np.linspace(0,1,w)[None];y=np.linspace(0,1,h)[:,None]
        fo=s(x/.07)*s((1-x)/.07)*s(y/.07)*s((1-y)/.12);A=a[...,3]/255;ob=(a[...,:3].max(-1)<60)&(A<.97)   # l'ombre seule : noire et transparente
        k=np.where(ob,fo,1);k=np.where((A<.97)&~ob,np.maximum(fo,s((A-.5)/.4)),k);a[...,3]*=k;im=Image.fromarray(np.clip(a+.5,0,255).astype('u1'),'RGBA');im.save(D/f'{p}-{i}.webp',quality=88,alpha_quality=92,method=6);print(p,i,(D/f'{p}-{i}.webp').stat().st_size//1024)
