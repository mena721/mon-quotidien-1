# développe la carte Optimisation, calculée en deux moitiés (s7/a_, s7/b_)
import sys,math,os,numpy as np
from couches import *
import numba as nb
@nb.njit(parallel=True,fastmath=True)
def grain(L,c,R,P,h):   # moyenne de voisins dont le voisinage se ressemble : enleve le grain du calcul, garde les aretes
    H,W=L.shape;o=np.empty_like(c)
    for y in nb.prange(H):
        for x in range(W):
            s=0.;t0=t1=t2=0.
            for j in range(-R,R+1):
                for i in range(-R,R+1):
                    d=0.
                    for b in range(-P,P+1):
                        for a in range(-P,P+1):
                            y1=min(max(y+b,0),H-1);x1=min(max(x+a,0),W-1);y2=min(max(y+j+b,0),H-1);x2=min(max(x+i+a,0),W-1);e=L[y1,x1]-L[y2,x2];d+=e*e
                    d/=(2*P+1)**2;w=math.exp(-max(0.,d-.5*h*h)/(h*h));y2=min(max(y+j,0),H-1);x2=min(max(x+i,0),W-1);s+=w;t0+=w*c[y2,x2,0];t1+=w*c[y2,x2,1];t2+=w*c[y2,x2,2]
            o[y,x,0]=t0/s;o[y,x,1]=t1/s;o[y,x,2]=t2/s
    return o
L_="optimisation,aube,160,174,4.6,13 methodes,matin,139,152,4.6,12.4 fourier,soir,106,124,1.2,12 bdd,midi,165,178,-1.5,6.3 python,gouter,113,126,-11.5,-3.7 structures,soir,82.5,94,2.6,9.5 marches,soir,114.6,124,2.2,7.84 eco,matin,92,107,-15,-6 anglais,gouter,148,160,4.8,12 sport,aube,84,93,1.6,8.6"
Q={q.split(',')[0]:q.split(',')[1:] for q in L_.split()}
GA=dict(eco=.62,python=.5,sport=.7);WA=dict(eco=(1.5,1.06,.66),sport=(1.16,1.,.87));SA=dict(eco=.7,sport=.85);FA=dict(eco=.3,sport=.7)
def photo(n):
    mo,*g=Q[n];A0,A1,E0,E1=map(float,g);ex,sat,fb,gc=R[mo];sat*=SA.get(n,1);fb*=FA.get(n,1);ca,za,_=lit('s7/a_'+mo);cb,zb,_=lit('s7/b_'+mo);print(ca.shape,cb.shape);c=np.concatenate([ca,cb],1);z=np.concatenate([za,zb],1);H,W=z.shape;c=grain(np.log(c.mean(-1).clip(1e-5)).astype('f4'),c.astype('f4'),4,1,.13);ciel=z>50000
    az=np.radians(A0+(np.arange(W)+.5)/W*(A1-A0))[None];el=np.radians(E1-(np.arange(H)+.5)/H*(E1-E0))[:,None];A,h=SOL[mo];A=math.radians(A);h=math.radians(h);mu=np.cos(el)*np.cos(h)*np.cos(az-A)+np.sin(el)*np.sin(h)
    cs=canaux('fin/c_'+mo);S=np.stack([cs['ViewLayer.Combined.'+a] for a in 'RGB'],-1).astype('f4');hs,ws,_=S.shape
    X=(np.degrees(az[0])-78)/104*ws-.5;Y=(50-np.degrees(el[:,0]).clip(.3))/50*hs-.5
    ref=gf(S[int((50-13.5)/50*hs)],(ws/40,0));ref=np.stack([np.interp(X,np.arange(ws),ref[:,k]) for k in range(3)],-1).astype('f4');air=ref[None]*np.array([.92,1.,1.10],'f4')
    x0=X.clip(0,ws-1.01).astype(int);y0=Y.clip(0,hs-1.01).astype(int);fx=(X-x0)[None,:,None];fy=(Y-y0)[:,None,None];sk=(S[y0][:,x0]*(1-fx)+S[y0][:,x0+1]*fx)*(1-fy)+(S[y0+1][:,x0]*(1-fx)+S[y0+1][:,x0+1]*fx)*fy
    zc=z*np.sin(el)+2528;m=np.where(ciel,0,z);od=(m/95000.)*(.5+1.9*np.exp(-(zc.clip(900)-900)/1500.))*fb;tr=np.exp(-od[...,None]*np.array([.62,.95,1.55],'f4'));ph=(1-.62**2)/np.power(1+.62**2-1.24*mu,1.5)*.10
    out=c*tr+air*(1-tr)*(1+ph[...,None]*.6);wb=np.array(WB[mo],'f4')*np.array(WA.get(n,(1,1,1)),'f4');k=ex*GA.get(n,1)*.18/np.exp(np.log(np.maximum((out*wb)[~ciel].mean(-1),1e-4)).mean())
    al=1-np.clip(gf(ciel.astype('f4'),.6),0,1)[...,None]
    i=edt(gf(ciel.astype('f4'),.8)>.02,return_distances=False,return_indices=True) if ciel.any() else None
    o2=out if i is None else out[i[0],i[1]]
    s=ton(o2*wb*k,sat,1.);s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.2,0,1);y=ton(sk.astype('f4')*wb*k*gc,sat*.95,.7)
    im=np.clip(s*al+y*(1-al)+np.random.default_rng(2).normal(0,.6/255,s.shape),0,1);w_=2400;im=np.asarray(Image.fromarray((im*255+.5).astype('u1')).resize((w_,round(H*w_/W)),3),'f4')/255;im=pique(im,None,.22,.3);Image.fromarray((im*255+.5).astype('u1')).save('s7/fin.png');print(n,W,H)
photo('optimisation')
# le câble du téléphérique, mesuré comme une fine lame de rocher : remplacé par la paroi juste à côté
a=np.asarray(Image.open('s7/fin.png'),'f4').copy();ys=[918,939,985,1032,1061,1096,1130,1165,1190,1207,1225];xs=[859,857,852.2,838.7,829.5,821,811.5,801.5,799.5,789,775]
b=a.copy()
for y in range(916,1228):
    x=np.interp(y,ys,xs);X=np.arange(int(x)-8,int(x)+10);w=np.clip((5-np.abs(X-x))/2,0,1)[:,None];b[y,X]=a[y,X]*(1-w)+a[y,X+11]*w
Image.fromarray(b.round().astype('u1')).save('s7/fin.png');Image.fromarray(b.round().astype('u1')).crop((730,850,970,1250)).resize((960,1600),3).save('s7/z.png')
Image.open('s7/fin.png').save('/home/user/mon-quotidien-1/revisions/sigma/mo/s/optimisation7.webp',quality=88,method=6)
