# python dev2.py id... : développe d/<id>/p_<moment>.exr en photo -> d/<id>/photo.png et vignette
import sys,json,math,os,numpy as np;A_=os.getcwd();sys.path.insert(0,'../v3');os.chdir('../v3');moi=sys.argv[1:];sys.argv=['x']
from couches import *
os.chdir(A_)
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
SO=os.environ.get('SO','photo.png')
def photo(n):
    q=json.load(open('choix.json'))[n];C=json.load(open(f'd/{n}/cadre.json'));mo=q['mo'];ex,sat,fb,gc=R[mo];c,z,_=lit(f'd/{n}/p_{mo}');H,W=z.shape;ciel=z>50000;c=grain(np.log(c.mean(-1).clip(1e-5)).astype('f4'),c.astype('f4'),4,1,float(os.environ.get('GR','.16')))
    az=np.radians(C['a0']+(np.arange(W)+.5)/W*(C['a1']-C['a0']))[None];el=np.radians(C['e1']-(np.arange(H)+.5)/H*(C['e1']-C['e0']))[:,None];A,h=map(math.radians,q['so']);mu=np.cos(el)*np.cos(h)*np.cos(az-A)+np.sin(el)*np.sin(h)
    # couleur de l'air : le ciel de l'image, près de l'horizon
    l=gf(ciel.astype('f4'),2)>.98;j=np.where(l.any(0),H-1-l[::-1].argmax(0),0);b=c[np.clip(j-3,0,H-1),np.arange(W)];ref=gf(np.median(b,0)[None].repeat(W,0)*.5+gf(b,(W/20,0))*.5,(W/40,0));air=ref[None]*np.array([.92,1.,1.10],'f4')
    zc=z*np.sin(el)+C['zc'];m=np.where(ciel,0,z);od=(m/95000.)*(.6+1.9*np.exp(-(zc.clip(600)-600)/1500.))*fb*q.get('br',1.2);tr=np.exp(-od[...,None]*np.array([.62,.95,1.55],'f4'));ph=(1-.62**2)/np.power(1+.62**2-1.24*mu,1.5)*.10
    out=c*tr+air*(1-tr)*(1+ph[...,None]*.6);wb=np.array(WB[mo],'f4');nc=~ciel;nc[int(H*.86):]=False;k=ex*float(os.environ.get('EXP','1'))*q.get('ex',1)*.18/np.exp(np.log(np.maximum((out*wb)[nc].mean(-1),1e-4)).mean())
    al=1-np.clip(gf(ciel.astype('f4'),.6),0,1)[...,None];i=edt(gf(ciel.astype('f4'),.8)>.02,return_distances=False,return_indices=True);o2=out[i[0],i[1]]
    s=ton(o2*wb*k,sat*q.get('sa',1),1.);s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.2,0,1);pc=(ciel&(gf(ciel.astype('f4'),1.5)>.995)).astype('f4');sk=gf(c*pc[...,None],(9,9,0))/np.maximum(gf(pc,9),1e-4)[...,None];jj=edt(gf(pc,9)<=.02,return_distances=False,return_indices=True);sk=sk[jj[0],jj[1]];y=ton(sk*wb*k*gc*q.get('ci_',1),sat*.95,.7)
    im=np.clip(s*al+y*(1-al)+np.random.default_rng(2).normal(0,.6/255,s.shape),0,1);w_=q.get('w',2400);im=np.asarray(Image.fromarray((im*255+.5).astype('u1')).resize((w_,round(H*w_/W)),3),'f4')/255;im=pique(im,None,.22,.3);im=Image.fromarray((im*255+.5).astype('u1'));im.save(f'd/{n}/{SO}');im.resize((1400,round(1400*H/W)),3).save(f'd/{n}/vig.jpg',quality=92);print(n,W,H,'k',float(k),flush=True)
for n in moi: photo(n)
