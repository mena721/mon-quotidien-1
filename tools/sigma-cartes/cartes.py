# une carte par matière : vraies courbes de niveau, couleur d'altitude, et un chemin de moindre pente jusqu'au sommet
from carte import *
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.ndimage import maximum_filter,zoom,distance_transform_edt
import sys,os
os.makedirs('cartes2',exist_ok=True)
# lon, lat, demi-cote (m), decalage du centre vers le bas (part du rayon)
Q=dict(methodes=('Aiguille du Midi',6.8874,45.8793,1500,.38),fourier=('Grands Charmoz',6.9176,45.9065,1250,.30),bdd=('Mont Maudit',6.8755,45.8480,1500,.30),python=('Aiguille du Plan',6.9072,45.8917,1300,.36),structures=('Aiguille Verte',6.9700,45.9347,1800,.36),optimisation=('Mont Blanc',6.8652,45.8326,2300,.34),marches=('Aiguille du Grépon',6.9127,45.9010,1200,.34),eco=('Aiguille de l’M',6.9130,45.9135,1000,.30),anglais=('Mont Blanc du Tacul',6.8878,45.8566,1500,.2),sport=('Les Drus',6.9560,45.9330,1300,.3))
sys.path.insert(0,'../monts')
_=0 #
from scipy.ndimage import map_coordinates

def cop(xs,ys):
    X,Y=np.meshgrid(xs[::4],ys[::4]);u,v=_t.transform(X,Y);q=map_coordinates(_z,[(5099990-v)/10-.5,(u-318000)/10-.5],order=1,mode='nearest').astype('f4');return zoom(q,4,order=1)[:len(ys),:len(xs)]
from lieux import L as LL
T_=dict(methodes=(1500,.30),fourier=(1300,.28),bdd=(1200,-.05),python=(900,.18),structures=(1700,.2),marches=(1900,-.05),eco=(1300,.1),anglais=(1250,.2),sport=(1700,.1))
SUR=dict(marches=('Pic du Marboré',(0.0128,42.6897)))
def une(n):
    nom,so,*_=LL[n]
    if n in SUR: nom,so=SUR[n]
    t,dc=T_[n];e=np.load(f'../monts/e_{n}.npz');Z=e['z'];x,y=map(float,geo.l93(*so));i,j=int((x-e['x0'])/5),int((e['y1']-y)/5);w=Z[j-30:j+30,i-30:i+30];a_,b_=np.unravel_index(w.argmax(),w.shape);j+=a_-30;i+=b_-30;r=int(t/2.5)//2*2;R=r//2;jc=j+int(dc*R);sm=float(Z[j,i])
    ii=np.clip(np.arange(i-R,i+R),0,2399);jj=np.clip(np.arange(jc-R,jc+R),0,2399);a=np.where(Z>0,Z,Z[Z>0].min())[np.ix_(jj,ii)].astype('f4');a=zoom(a,2,order=1)
    a=gf(a,r/60);H,W=a.shape;yy,xx=np.mgrid[:H,:W];d=np.hypot(yy-H/2,xx-W/2)/(W/2);an=np.arctan2(yy-H/2,xx-W/2)
    b=a-np.clip((d-.60-.07*np.sin(3*an+len(n))-.04*np.sin(5*an+2))/.4,0,None)**2*2600
    sy,sx=2*(j-jc+R),r;best=None
    # niveau du bas : la silhouette doit couvrir environ la moitié du carré
    lo_,hi=float(np.percentile(b,1)),sm-150
    for _ in range(22):
        m=(lo_+hi)/2;L,k=label(b>m);c=L==L[sy,sx] if L[sy,sx] else np.zeros_like(b,bool)
        if c.mean()>.56: lo_=m
        else: hi=m
    seuil=round(m/10)*10;L,k=label(b>seuil);c=L==L[sy,sx];b=np.where(c,b,np.minimum(b,seuil-1))
    ys,xs=np.where(c);y0,y1,x0,x1=max(0,ys.min()-24),ys.max()+24,max(0,xs.min()-24),xs.max()+24;b=b[y0:y1,x0:x1];c=c[y0:y1,x0:x1];sy-=y0;sx-=x0
    top=float(b.max());h,w=b.shape;E_=1000/max(h,w);pas=max(30,round((top-seuil)/19/10)*10)
    t=np.clip((b-seuil)/(top-seuil),0,1);R=np.array([[0,150,176,232],[.22,126,160,232],[.45,168,170,222],[.62,240,176,140],[.8,255,140,72],[1,240,84,28]],float)
    c3=np.stack([np.interp(t**.9,R[:,0],R[:,k_]) for k_ in(1,2,3)],-1)
    # un souffle de relief : ombre douce venue du nord-ouest
    gy,gx=np.gradient(gf(b,2.5),2.5);om=np.clip((gx+gy)*-.5,-1,1)*(gf(c.astype('f4'),9)>.6);c3=c3*(1+.13*om[...,None])
    al=np.clip((gf(c.astype('f4'),7)-.12)/.75,0,1);K=2.0*E_
    im=Image.fromarray(np.dstack([gf(c3,(3,3,0)),al*255]).clip(0,255).astype('u1'),'RGBA').resize((round(w*K),round(h*K)),3);im.save(f'cartes2/{n}.webp',quality=92,method=6)
    g=contour_generator(z=b);o=[]
    for z in np.arange(seuil,top,pas):
        for l in g.lines(z):
            if len(l)<70: continue
            l=l[::max(3,int(3/E_))]*E_;o.append('M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in l)+'Z')
    # chemin : moindre effort depuis le bas de la silhouette
    f=max(1,int(max(h,w)/170));z=gf(b,f)[::f,::f];ins=c[::f,::f]&(distance_transform_edt(c)[::f,::f]>.045*max(h,w));hh,ww=z.shape;id=np.arange(hh*ww).reshape(hh,ww);I=[];J=[];V=[]
    rng=np.random.default_rng(3);bruit=gf(rng.normal(size=z.shape),5);bruit/=bruit.std()
    for dy,dx in((0,1),(1,0),(1,1),(1,-1),(1,2),(2,1),(1,-2),(2,-1)):
        A=(slice(0,hh-dy),slice(max(0,-dx),ww-max(0,dx)));B=(slice(dy,hh),slice(max(0,dx),ww+min(0,dx)));D=np.hypot(dy,dx);p=np.abs(z[A]-z[B])/(D*f*2.5);ok=ins[A]&ins[B]
        I.append(id[A][ok]);J.append(id[B][ok]);V.append((D*(1+3.2*p**2+.35*np.clip(bruit[A],0,2)))[ok])
    I,J,V=map(np.concatenate,(I,J,V));gr=coo_matrix((V,(I,J)),shape=(hh*ww,)*2).tocsr();s0=id[min(hh-1,sy//f),min(ww-1,sx//f)];dist,pr=dijkstra(gr,directed=False,indices=s0,return_predecessors=True)
    yy,xx=np.mgrid[:hh,:ww];bas=ins&(yy>hh*.62)&(xx<ww*.62)&np.isfinite(dist.reshape(hh,ww));q=np.where(bas,yy*1.0-xx*.75+z*0,-1e9);e=int(q.argmax());P=[e]
    while P[-1]!=s0 and pr[P[-1]]>=0: P.append(pr[P[-1]])
    P=np.array([[p%ww*f*E_,p//ww*f*E_] for p in P],float);
    for k_ in(0,1): P[:,k_]=gf(np.pad(P[:,k_],12,mode='reflect',reflect_type='odd'),3.2)[12:-12]
    L_=np.r_[0,np.hypot(*np.diff(P,axis=0).T).cumsum()];u=np.linspace(0,L_[-1],61);P=np.c_[np.interp(u,L_,P[:,0]),np.interp(u,L_,P[:,1])]
    v=dict(n=nom,a=int(round(sm)),w=round(w*E_),h=round(h*E_),d=''.join(o),r=[[round(float(x),1),round(float(y),1)] for x,y in P]);json.dump(v,open(f'cartes2/{n}.json','w'));print(n,nom,round(sm),(w,h),'seuil',seuil,'pas',pas,'longueur',round(L_[-1]),sum(map(len,o))//1000,'ko',os.path.getsize(f'cartes2/{n}.webp')//1000,flush=True)
for n in(sys.argv[1:] or T_): une(n)
