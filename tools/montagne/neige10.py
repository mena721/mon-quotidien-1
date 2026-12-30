# neige10.py : le relief fin de la neige du premier plan. Le sol est le même qu'au rendu (sapins8.py) : on retrouve le point vu par chaque pixel, on y pose
# rides de vent, congères et grain, puis on corrige la lumière reçue. Aucun bruit de calcul : chaque ride est une vraie pente éclairée par le vrai soleil du moment.
import numpy as np,math,os
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc
from soleil_ import SOL
BRU=[]
for l,h in((13,.75),(5.5,.24),(2.1,.085),(.8,.022)):
    q=np.random.default_rng(int(l*10)).standard_normal((512,512)).astype('f4');q=gf(q,1.1,mode='wrap');BRU.append((l,h,q/q.std()))
def vague(x,y):
    s=0
    for l,h,q in BRU: s=s+h*mc(q,[((x*.8+y*.6)/l)%512,((y*.8-x*.6)/(l*1.35))%512],order=3,mode='grid-wrap')
    return s
def sol(x,y):
    r=np.hypot(x,y);a=np.degrees(np.arctan2(x,y))%360;return -7.2-.135*r+1.5*np.sin(a*.115+1.)+.9*np.sin(a*.29)+vague(x,y)-np.clip(r-58,0,None)**1.35*.12
def points(W=8400,H=1948,a0=70,a1=190,e0=-22,E=48,B=.58):
    f=f'fin8/pts_{W}.npz'
    if os.path.exists(f): d=np.load(f);return d['x'],d['y']
    e1=e0+E*B;el=np.tan(np.radians(e1-(np.arange(H)+.5)/H*(e1-e0)));n=W//4;az=np.radians(a0+(np.arange(n)+.5)/n*(a1-a0));r=np.geomspace(9,150,1800);A,Q=np.meshgrid(az,r);z=sol(np.sin(A)*Q,np.cos(A)*Q)/Q;m=np.maximum.accumulate(z,0);R=np.empty((H,n),'f4')
    for i in range(n):   # premier point du sol à la hauteur de ce rang
        k=np.searchsorted(m[:,i],el);R[:,i]=np.where(k<1800,np.interp(el,m[:,i]+np.arange(1800)*1e-9,r),np.nan)
    a=np.radians(a0+(np.arange(W)+.5)/W*(a1-a0));u=(np.arange(W)+.5)/4-.5;i=np.clip(u.astype(int),0,n-2);t=np.clip(u-i,0,1).astype('f4');RR=R[:,i]*(1-t)+R[:,i+1]*t
    x,y=(RR*np.sin(a)).astype('f4'),(RR*np.cos(a)).astype('f4');np.savez(f,x=x,y=y);return x,y
N=2048
def tex(g,lx,ly,arete):   # texture périodique ; arete : crêtes franches, dos doux, comme la neige soufflée
    q=np.random.default_rng(g).standard_normal((N,N)).astype('f4');q=gf(q,(ly,lx),mode='wrap')+.45*gf(np.roll(q,777,1),(ly*.45,lx*.45),mode='wrap')/2.2;q/=q.std()
    if arete: q=1.1-np.abs(q)**.9;q=gf(q,.8,mode='wrap')
    return (q-q.mean())/q.std()
# taille d'un point de texture en mètres, amplitude en mètres, longueur et largeur (en points), arêtes
C=[(.040,.0100,9,7,1),(.016,.0030,6,6,0),(.0065,.0011,2.6,2.4,0),(.10,.044,12,10,0),(.05,.014,7,7,0)]
VENT=math.radians(118)
def micro(mo,W=8400,H=1948,X=None):
    x,y=points(W,H)
    if X: x,y=x[:,X[0]:X[1]],y[:,X[0]:X[1]]
    ok=np.isfinite(x);x=np.where(ok,x,0);y=np.where(ok,y,0);c,s=math.cos(VENT),math.sin(VENT);gx=np.zeros_like(x);gy=np.zeros_like(x);r=np.hypot(x,y)
    zone=np.clip(.25+.75*mc(BRU[0][2],[(x/5.)%512,(y/5.)%512],order=1,mode='grid-wrap'),0,1)   # ici soufflée, là poudreuse
    e=.25;zx=(sol(x+e,y)-sol(x-e,y))/(2*e);zy=(sol(x,y+e)-sol(x,y-e))/(2*e);n0=1/np.sqrt(1+zx*zx+zy*zy)
    zz=sol(x,y);dd=np.sqrt(x*x+y*y+zz*zz)+1e-6;biais=np.clip((-(-zx*x-zy*y+zz)*n0/dd-.10)/.42,0,1);biais=biais*biais*(3-2*biais)
    for i,(p,am,lx,ly,ar) in enumerate(C):
        t=tex(50+i,lx,ly,ar)*am;du=(np.roll(t,-1,1)-np.roll(t,1,1))/(2*p);dv=(np.roll(t,-1,0)-np.roll(t,1,0))/(2*p);u=(x*c+y*s)/p%N;v=(-x*s+y*c)/p%N
        a=mc(du,[v,u],order=1,mode='grid-wrap');b=mc(dv,[v,u],order=1,mode='grid-wrap');k=np.clip(1.5-r*.00025*1.2/(p*ly*.5),0,1)*(zone if ar else 1.)*biais   # plus fin qu'un pixel : on l'efface
        gx+=(a*c-b*s)*k;gy+=(a*s+b*c)*k
    n1=1/np.sqrt(1+(zx+gx)**2+(zy+gy)**2)
    A,h=map(math.radians,SOL[mo]);h=max(h,math.radians(7));l=(math.sin(A)*math.cos(h),math.cos(A)*math.cos(h),math.sin(h));f=lambda n,X,Y:np.clip((-X*l[0]-Y*l[1]+l[2])*n,0,None)
    d0,d1=f(n0,zx,zy),f(n1,zx+gx,zy+gy);am=.16+.10*(h<math.radians(12));so=(d1+am)/(d0+am);ci=(1+n1*.9-.35*(gx*l[0]+gy*l[1]))/(1+n0*.9);return np.where(ok,np.clip(so,.5,1.7),1).astype('f4'),np.where(ok,np.clip(ci,.8,1.2),1).astype('f4'),x,y
def propre(s,mo):   # le grain du calcul dans l'ombre : la neige bleue devient lisse, les aiguilles restent
    import cv2
    m={'nuit':.6,'veille':.7}.get(mo,1.);w3=np.array([.3,.6,.1],'f4');u=(np.clip(s,0,1)*255+.5).astype('u1')[...,::-1].copy();f=lambda h:cv2.fastNlMeansDenoisingColored(u,None,h*m,h*1.6*m,5,15)[...,::-1].astype('f4')/255
    l=gf(s@w3,2);w=np.clip((.62-l)/.2,0,1)[...,None];r,b=gf(s[...,0],2.5),gf(s[...,2],2.5);v=gf(s[...,1],2.5);bl=np.clip(((b-np.maximum(r,v*.96))/np.maximum(b,.02)-.10)/.12,0,1)*np.clip((l-.05)/.05,0,1);bl=gf(bl,1.2)[...,None]
    n=f(4)*(1-bl)+f(15)*bl;s=s*(1-w)+n*w;g=(s@w3)[...,None]*np.array([.93,1.,1.10],'f4');return s*(1-bl*w*.28)+g*(bl*w*.28)
def pose_neige(s,q,mo,X=None):   # s image finie, q masque de la neige nue
    s=propre(s,mo)
    so,ci,x,y=micro(mo,*((8400,s.shape[0]) if X else (s.shape[1],s.shape[0])),X);l=s@np.array([.3,.6,.1],'f4');b=gf(l*q,3)/np.maximum(gf(q,3),1e-3);ha=np.percentile(b[q>.8],88);w=np.clip((b/ha-.52)/.26,0,1);w=gf(w*w*(3-2*w),1.)
    k=(so*w+(1+(ci-1)*1.6)*(1-w));k=np.power(k,.72);gr=np.random.default_rng(5).standard_normal(l.shape).astype('f4');gr=gf(gr,.55)*1.9*.5+gf(gr,1.5)*5*.5;k=k*(1+.011*gr)   # grain de la poudreuse, de la même taille partout
    t=np.clip(s*(.97*k)[...,None]*(1+np.array([.010,0,-.016],'f4')*(k[...,None]-1)*4),0,1)
    g=np.random.default_rng(9).random(l.shape);e=(g>1-.0011)*np.random.default_rng(8).random(l.shape)**2*w*np.clip(k,0,1.2);e=(gf(e,.62)*2.2)[...,None]   # cristaux au soleil
    if mo in('nuit','veille'): e=e*.35
    t=t+(1-t)*({'midi':.30,'matin':.22,'gouter':.18}.get(mo,0)*w*np.clip(k,.6,1))[...,None]
    t=np.clip(t+e*(1-t),0,1);return s*(1-q[...,None])+t*q[...,None]
