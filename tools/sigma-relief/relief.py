# python relief.py id... : un sommet en vraie 3D pour l'onglet Ascension. Relief laser de l'IGN, neige et roche, lumière calculée d'avance.
# -> o/<id>.bin (altitudes, 16 bits, compressées), o/<id>.webp (couleur déjà éclairée, vue de dessus), o/<id>.json (chemin, échelle)
import sys,os,json,math,time,gzip;IDS=sys.argv[1:];sys.argv=['x'];ICI=os.getcwd();sys.path[:0]=[ICI+'/../v3',ICI+'/../monts'];os.chdir('../v3')
import numpy as np,numba as nb,geo
src=open('scene3.py').read();G={'__name__':'g'};exec(src[:src.index('def fin(')],G);os.chdir(ICI)
from prend import une,S as MNS,T as MNT,O as ORT
from lieux import L
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,zoom,map_coordinates as mc,maximum_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
import concurrent.futures as cf
Image.MAX_IMAGE_PIXELS=None
# demi-côté en m, décalage du centre (est, nord) en part du demi-côté, soleil (azimut, hauteur), d'où part le chemin (azimut)
M=dict(eco=(1250,(.10,0),(250,30),235),python=(1000,(0,0),(125,28),60),anglais=(1300,(0,-.05),(250,27),290),marches=(1700,(0,.35),(285,34),10),bdd=(1350,(0,.25),(70,33),20),
 fourier=(1200,(0,0),(245,28),300),sport=(1650,(0,.25),(300,30),10),methodes=(1500,(0,.25),(290,30),330),structures=(1600,(0,.25),(85,30),30),optimisation=(2500,(0,.2),(280,30),330))
SOM=dict(marches=(0.0128,42.6897),optimisation=(6.8651,45.8326));RO=json.load(open('../monts/choix.json'))
CAL=dict(granite=(1,1,1,.0),brun=(1.12,.98,.82,.0),calcaire=(1.55,1.52,1.46,.7),sombre=(.95,.88,.82,.2))
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype('f4')
@nb.njit(parallel=True,fastmath=True)
def soleil(Z,p,az,al,mx):   # part de soleil : on marche vers lui, l'ombre s'adoucit avec la distance
    H,W=Z.shape;V=np.ones((H,W),np.float32);dx=math.sin(az);dy=-math.cos(az);t=math.tan(al)
    for j in nb.prange(H):
        for i in range(W):
            r=p*1.5;v=1.;z0=Z[j,i]+.25
            while r<6000.:
                x=i+dx*r/p;y=j+dy*r/p;a=int(x);b=int(y)
                if a<0 or b<0 or a>=W-1 or b>=H-1: break
                u=x-a;w=y-b;z=(Z[b,a]*(1-u)+Z[b,a+1]*u)*(1-w)+(Z[b+1,a]*(1-u)+Z[b+1,a+1]*u)*w;e=(z0+t*r-z)/(r*.018+.35)
                if e<v:
                    v=e
                    if v<=-1.: break
                if z0+t*r>mx: break
                r+=max(p*.8,r*.012)
            V[j,i]=min(1.,max(0.,(v+1.)*.5))
    return V
@nb.njit(parallel=True,fastmath=True)
def ciel(Z,p,n):   # part de ciel visible
    H,W=Z.shape;V=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        for i in range(W):
            s=0.
            for k in range(n):
                a=2*math.pi*(k+.37)/n;dx=math.cos(a);dy=math.sin(a);r=p;m=0.
                while r<1400.:
                    x=int(i+dx*r/p+.5);y=int(j+dy*r/p+.5)
                    if x<0 or y<0 or x>=W or y>=H: break
                    t=(Z[y,x]-Z[j,i])/r
                    if t>m: m=t
                    r*=1.28
                s+=1.-m*m/(1.+m*m)
            V[j,i]=s/n
    return V
def dehors(X0,Y1,h,N):
    import urllib.request,io
    # Lambert 93 -> longitude, latitude
    x=X0+(np.arange(0,N+15,16)+.5)*h;y=Y1-(np.arange(0,N+15,16)+.5)*h;X,Y=np.meshgrid(x,y);e=geo.e;R=np.hypot(X-geo.xs,geo.ys-Y);g=np.arctan2(X-geo.xs,geo.ys-Y);lon=g/geo.n+geo.l0;q=-np.log(R/geo.C)/geo.n;f=2*np.arctan(np.exp(q))-math.pi/2
    for _ in range(8): f=2*np.arctan(((1+e*np.sin(f))/(1-e*np.sin(f)))**(e/2)*np.exp(q))-math.pi/2
    z=14;n=2**z;u=(np.degrees(lon)+180)/360*n;v=(1-np.arcsinh(np.tan(f))/math.pi)/2*n;a,b,c,d=int(u.min()),int(u.max()),int(v.min()),int(v.max());M_=np.zeros(((d-c+1)*256,(b-a+1)*256),'f4')
    def pr(ij):
        i,j=ij;p=np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{i}/{j}.png',timeout=60).read())).convert('RGB'),'f4');return i,j,p[...,0]*256+p[...,1]+p[...,2]/256-32768
    with cf.ThreadPoolExecutor(6) as ex:
        for i,j,p in ex.map(pr,[(i,j) for i in range(a,b+1) for j in range(c,d+1)]): M_[(j-c)*256:(j-c+1)*256,(i-a)*256:(i-a+1)*256]=p
    k=M_<-500
    if k.any(): from scipy.ndimage import distance_transform_edt as edt;ii=edt(k,return_distances=False,return_indices=True);M_=M_[ii[0],ii[1]]
    M_=gf(M_,1.);U=lambda k:np.asarray(Image.fromarray(k.astype('f4')).resize((k.shape[1]*16,k.shape[0]*16),Image.BILINEAR))[:N,:N]
    r=np.empty((N,N),'f4');uu=U((u-a)*256-.5);vv=U((v-c)*256-.5)
    for k in range(0,N,500): r[k:k+500]=mc(M_,(vv[k:k+500],uu[k:k+500]),order=1,mode='nearest')
    print('   hors laser :',M_.shape,round(float(r.min())),round(float(r.max())),flush=True);return r
def fait(n):
    t0=time.time();R,(cx_,cy_),so,dep=M[n];nom=L[n][0] if n in L else 'Mont Blanc';lo,la=SOM.get(n) or L[n][1];sx,sy=map(float,geo.l93(lo,la))
    if n=='marches': nom='Pic du Marboré'
    a=une(MNS,sx-150,sy-150,sx+150,sy+150,300,300,'image/x-bil;bits=32');j,i=np.unravel_index(a.argmax(),a.shape);sx+=i-149.5;sy-=j-149.5
    cx,cy=sx+cx_*R,sy+cy_*R;h=.5 if R<=1400 else 1.;q=int(1/h);N=int(2*R/h);B=1000;X0,Y1=cx-R,cy+R;f=f'c_{n}.npz'
    if os.path.exists(f): d=np.load(f);S,T,O=d['S'],d['T'],d['O']
    else:
        S=np.zeros((N,N),'f4');T=np.zeros((N//4,N//4),'f4');O=np.zeros((N,N,3),'u1');J=[(i,j) for j in range(0,N,B) for i in range(0,N,B)]
        def g(ij):
            i,j=ij;w,k=min(B,N-i),min(B,N-j);b=(X0+i*h,Y1-(j+k)*h,X0+(i+w)*h,Y1-j*h);return i,j,w,k,une(MNS,*b,w,k,'image/x-bil;bits=32'),une(MNT,*b,w//4,k//4,'image/x-bil;bits=32'),une(ORT,*b,w,k,'image/jpeg')
        with cf.ThreadPoolExecutor(8) as ex:
            for i,j,w,k,s,t,o in ex.map(g,J):
                if s is not None: S[j:j+k,i:i+w]=s
                if t is not None: T[j//4:(j+k)//4,i//4:(i+w)//4]=t
                if o is not None: O[j:j+k,i:i+w]=o
        np.savez(f,S=S,T=T,O=O)
    trou=(S<200)|~np.isfinite(S);print(n,nom,N,'trous',round(float(trou.mean()),4),'chargé',round(time.time()-t0),flush=True)
    if trou.any():   # hors de France : le relief mondial Terrain Tiles (10 à 30 m), raccordé au bord du laser
        from scipy.ndimage import distance_transform_edt as edt
        w=dehors(X0,Y1,h,N) if trou.mean()>.002 else np.full((N,N),np.nan,'f4');ii=edt(trou,return_distances=False,return_indices=True);de=np.where(trou,0,S-w)[ii[0],ii[1]] if np.isfinite(w).all() else None
        if de is None: S=S[ii[0],ii[1]]
        else:
            dd=edt(trou)*h;de=np.asarray(Image.fromarray(gf(de[::8,::8].astype('f4'),6)).resize((N,N),Image.BILINEAR))
            rg=np.random.default_rng(5);br=sum(np.asarray(Image.fromarray(gf(rg.normal(size=(N//s_,N//s_)).astype('f4'),1.6)*a_).resize((N,N),Image.BICUBIC)) for s_,a_ in((24,34),(10,16),(4,6)));gy,gx=np.gradient(gf(w,6),h);S=np.where(trou,w+de*np.exp(-dd/700)+br*np.clip(np.hypot(gx,gy)-.45,0,1.2),S).astype('f4')
        T=np.where(trou[::4,::4][:T.shape[0],:T.shape[1]],S[::4,::4][:T.shape[0],:T.shape[1]],T)
    vide=(O.min(2)>250)|(O.max(2)<4);vide=gf(vide[::4,::4].astype('f4'),2)>.6
    if vide.any(): v4=np.kron(vide,np.ones((4,4),bool))[:N,:N];O=O.copy();O[v4]=(np.array([112,106,102])*(1+.10*np.asarray(Image.fromarray(gf(np.random.default_rng(6).normal(size=(N//6,N//6)).astype('f4'),1.2)*4).resize((N,N),Image.BICUBIC)))[...,None]).clip(0,255).astype('u1')[v4]
    t=zoom(T,4,order=1)[:N,:N];t=np.where(t<200,S,t).astype('f4');x=((np.arange(N)+.5)*h-R).astype('f4');X=x[None].repeat(N,0);Y=-x[:,None].repeat(N,1)
    P,no,c=G['bloc'](S.astype('f4'),O,t,X,Y,q);z=P[...,2].copy();del P,X,Y,t
    ro=RO[n]['ro'] if n in RO else 'granite';C=CAL[ro];g=c[...,:3];lim=c[...,3];foret=lim<-.15;gl=(g[...,2]>g[...,0]*1.25)&(g[...,2]>.45);gm=g.mean(-1,keepdims=True);r2=np.clip((g*(1-C[3])+gm*C[3])*np.array(C[:3],'f4')*1.25,0,.62);g=np.where((foret|gl)[...,None],g,r2)
    pe=np.degrees(np.arccos(np.clip(no[...,2],0,1)))/100;ne=(1-sm(pe,lim-.045,lim+.035))*~foret
    g=g*(1-ne[...,None])+np.array([.86,.885,.92],'f4')*ne[...,None]
    # lumière
    A,E=map(math.radians,so);l=np.array([math.sin(A)*math.cos(E),math.cos(A)*math.cos(E),math.sin(E)],'f4');z1=z[::q,::q].copy();v=np.mean([soleil(z1,1.,A+da,E+de,float(z1.max())) for da,de in((0,0),(.012,.004),(-.012,-.004))],0);z4=gf(z1,1.5)[::3,::3].copy();o=ciel(z4,3.,20)
    U=lambda a:np.asarray(Image.fromarray(a.astype('f4')).resize((N,N),Image.BILINEAR));v=U(v);o=U(o)
    nl=np.clip(no@l,0,1);nl=nl*.86+.14*np.clip(l[2],0,1)*ne*nl**.5;su=nl*v;am=o*(.55+.45*no[...,2])
    D=(su[...,None]*np.array([3.55,2.75,1.95],'f4')+am[...,None]*np.array([.36,.52,.84],'f4'))
    b=np.stack([U(gf((g*D)[...,k][::4,::4],14)) for k in range(3)],-1);D=D+b*(1.05-o)[...,None]*.9   # la lumière que renvoie la neige
    e=g*D*.62;e=e*(2.51*e+.03)/(e*(2.43*e+.59)+.14);e=np.clip(e,0,1)**(1/2.2);lu=e.mean(-1,keepdims=True);e=lu+(e-lu)*1.12;TX=4096 if N>=4096 else 3072
    im=Image.fromarray((np.clip(e,0,1)*255+.5).astype('u1')).resize((TX,TX),Image.LANCZOS);a=np.asarray(im,'f4')/255;a=np.clip(a+(a-gf(a,(1.1,1.1,0)))*.55,0,1);os.makedirs('o',exist_ok=True);im=Image.fromarray((a*255+.5).astype('u1'));im.save(f'o/{n}.webp',quality=84,method=5);im.resize((900,900),3).save(f'o/{n}.png')
    # altitudes : 768 points de côté ; les arêtes gardent leur hauteur
    K=768;ii=np.linspace(0,N-1,K);w=max(1,int(2*R/K/h));zz=gf(z,w*.38);hm=mc(zz,np.meshgrid(ii,ii,indexing='ij'),order=1);mx=mc(maximum_filter(z,w),np.meshgrid(ii,ii,indexing='ij'),order=1);cr=np.clip((hm-gf(hm,3))/6,0,1);hm=hm*(1-.7*cr)+mx*.7*cr
    lo_,hi=float(hm.min()),float(hm.max());u=np.round((hm-lo_)/(hi-lo_)*65535).astype('<u2');dd=np.diff(u.astype(np.int32),axis=1,prepend=0).astype('<i4');dd=((dd+32768)%65536-32768).astype('<i2');dd=((dd.astype('i4')<<1)^(dd.astype('i4')>>31)).astype('<u2');raw=np.concatenate([(dd&255).astype('u1').ravel(),(dd>>8).astype('u1').ravel()]);open(f'o/{n}.bin','wb').write(gzip.compress(raw.tobytes(),9,mtime=0))
    # le chemin : moindre effort, du bord jusqu'au sommet
    k=192;f_=K//k;zc=gf(hm,1.6)[::f_,::f_];pas=2*R/k;id=np.arange(k*k).reshape(k,k);I,J_,V=[],[],[];yy,xx=np.mgrid[:k,:k];rr=np.hypot(xx-k/2+.5,yy-k/2+.5)/(k/2);ins=rr<.8;br=gf(np.random.default_rng(3).normal(size=zc.shape),4);br/=br.std()
    for dy,dx in((0,1),(1,0),(1,1),(1,-1),(1,2),(2,1),(1,-2),(2,-1)):
        a=(slice(0,k-dy),slice(max(0,-dx),k-max(0,dx)));b=(slice(dy,k),slice(max(0,dx),k+min(0,dx)));dst=np.hypot(dy,dx);p_=np.abs(zc[a]-zc[b])/(dst*pas);ok=ins[a]&ins[b];I.append(id[a][ok]);J_.append(id[b][ok]);V.append((dst*(1+4.5*p_**2+.3*np.clip(br[a],0,2)))[ok])
    I,J_,V=map(np.concatenate,(I,J_,V));gr=coo_matrix((V,(I,J_)),shape=(k*k,)*2).tocsr();s_=np.array([(sx-X0)/(2*R),(Y1-sy)/(2*R)]);s0=id[min(k-1,int(s_[1]*k)),min(k-1,int(s_[0]*k))];di,pr=dijkstra(gr,directed=False,indices=s0,return_predecessors=True);di=di.reshape(k,k)
    aa=np.degrees(np.arctan2(xx-k/2+.5,-(yy-k/2+.5)));da=np.abs((aa-dep+180)%360-180);co=np.where((rr>.64)&(rr<.72)&(da<55)&np.isfinite(di),di+(zc-zc.min())/pas*1.5+da*.4,1e9);e_=int(co.argmin());Q=[e_]
    while Q[-1]!=s0 and pr[Q[-1]]>=0: Q.append(pr[Q[-1]])
    Q=np.array([[(p%k+.5)/k,(p//k+.5)/k] for p in Q]);Q[-1]=s_
    for a in(0,1): Q[:,a]=gf(np.pad(Q[:,a],10,mode='reflect',reflect_type='odd'),2.)[10:-10]
    Q[-1]=s_;l_=np.r_[0,np.hypot(*np.diff(Q,axis=0).T).cumsum()];w=np.linspace(0,l_[-1],121);Q=np.c_[np.interp(w,l_,Q[:,0]),np.interp(w,l_,Q[:,1])]
    json.dump(dict(n=nom,R=R,lo=round(lo_,1),hi=round(hi,1),z=round(float(a_ := z[int(s_[1]*N),int(s_[0]*N)]),1),s=[round(float(x),5) for x in s_],az=so[0],ch=[[round(float(a),4),round(float(b),4)] for a,b in Q]),open(f'o/{n}.json','w'))
    print('   fini',round(time.time()-t0),'s',os.path.getsize(f'o/{n}.webp')//1000,'ko',os.path.getsize(f'o/{n}.bin')//1000,'ko, départ',round(float(zc[e_//k,e_%k])),'sommet',round(float(a_)),flush=True)
for n in IDS: fait(n)
