# la vraie ligne de crête, de l'Aiguille du Midi au Mont Blanc, simplifiée : tracé du logo (crete.txt) et icônes de l'appli
import OpenEXR,numpy as np
from PIL import Image,ImageDraw,ImageFilter
C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File('fin/f_soir.exr',separate_channels=True).parts]
z=C['ViewLayer.Depth.Z'];H,W=z.shape;p=W/104;a0,a1=137.5,175.5;x=np.arange(int((a0-78)*p),int((a1-78)*p));y=(z[:,x]<50000).argmax(0)
P=np.stack([(x-x[0])/p,(26-y/p)],1)   # degrés
def rdp(P,e):
    a,b=P[0],P[-1];d=b-a;n=np.hypot(*d);k=np.abs(d[0]*(P[:,1]-a[1])-d[1]*(P[:,0]-a[0]))/n;i=int(k.argmax())
    return np.vstack([rdp(P[:i+1],e)[:-1],rdp(P[i:],e)]) if k[i]>e else np.vstack([a,b])
Q=rdp(P,.34);print(len(Q),Q[:,1].min(),Q[:,1].max())
# relief accentué deux fois, pour rester lisible en petit
S=200/(a1-a0);X=Q[:,0]*S;m=Q[:,1].max();Y=34+(m-Q[:,1])*S*1.75
d='M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in zip(X,Y));print(d,Y.max());open('crete.txt','w').write(d)
def icone(n,plein):
    k=4;N=n*k;im=Image.new('RGB',(N,N));px=np.array(im).astype('f4');t=np.linspace(0,1,N)[:,None]
    c0,c1,c2=[np.array(c,'f4') for c in((18,44,84),(74,112,158),(255,176,118))];g=np.where(t<.45,c0+(c1-c0)*t/.45,c1+(c2-c1)*np.clip((t-.45)/.27,0,1));px[:]=g[:,None,:];im=Image.fromarray(px.astype('u1'));D=ImageDraw.Draw(im)
    s=N/200*(1.18 if not plein else 1.18);ox=-N*.10;oy=N*.30;q=[(ox+a*s,oy+b*s) for a,b in zip(X,Y)]
    R=N*.115;cx,cy=N*.355,N*.40;D.ellipse([cx-R,cy-R,cx+R,cy+R],fill=(255,138,61))
    D.polygon(q+[(N*1.2,N*1.1),(-N*.2,N*1.1)],fill=(255,255,255))
    # ombre bleue : le versant gauche de chaque arête
    for (a,b),(c,e) in zip(q,q[1:]):
        if e<b: D.polygon([(a,b),(c,e),(c+(c-a)*.15,b+(b-e)*1.5)],fill=(186,205,228))
    D.polygon([(-N*.2,N*.86),(N*.25,N*.80),(N*.6,N*.88),(N*1.2,N*.79),(N*1.2,N*1.2),(-N*.2,N*1.2)],fill=(12,27,48))
    return im.resize((n,n),Image.LANCZOS)
for n in(180,192,512): icone(n,1).save(f'icon-{n}.png')
