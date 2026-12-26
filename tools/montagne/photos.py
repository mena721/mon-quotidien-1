# python photos.py id... : développe les téléphotos des matières (fin/s_<id>.exr) -> mo/s/<id>.webp
import sys,math,os,numpy as np
from couches import *
L_="optimisation,aube,160,174,4.6,13 methodes,matin,139,152,4.6,12.4 fourier,soir,106,124,1.2,12 bdd,midi,165,178,-1.5,6.3 python,gouter,113,126,-11.5,-3.7 structures,soir,82.5,94,2.6,9.5 marches,soir,114.6,124,2.2,7.84 eco,matin,92,107,-15,-6 anglais,gouter,148,160,4.8,12 sport,aube,84,93,1.6,8.6"
Q={q.split(',')[0]:q.split(',')[1:] for q in L_.split()}
GA=dict(eco=.62,python=.5,sport=.7);WA=dict(eco=(1.5,1.06,.66),sport=(1.16,1.,.87));SA=dict(eco=.7,sport=.85);FA=dict(eco=.3,sport=.7)
def photo(n):
    mo,*g=Q[n];A0,A1,E0,E1=map(float,g);ex,sat,fb,gc=R[mo];sat*=SA.get(n,1);fb*=FA.get(n,1);c,z,_=lit('fin5/s/'+n+'_'+mo);H,W=z.shape;ciel=z>50000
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
    s=ton(o2*wb*k,sat,1.);s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.35,0,1);y=ton(sk.astype('f4')*wb*k*gc,sat*.95,.7)
    im=np.clip(s*al+y*(1-al)+np.random.default_rng(2).normal(0,.6/255,s.shape),0,1);os.makedirs('mo/s',exist_ok=True);w_=2000;im=np.asarray(Image.fromarray((im*255+.5).astype('u1')).resize((w_,round(H*w_/W)),3),'f4')/255;im=pique(im,None,.22,.45);Image.fromarray((im*255+.5).astype('u1')).save(f'mo/s/{n}.webp',quality=80,method=6);print(n,W,H,os.path.getsize(f'mo/s/{n}.webp')//1024,flush=True)
if __name__=='__main__':
    for n in av: photo(n)
