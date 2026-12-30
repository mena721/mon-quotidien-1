# nuages7.py moment... : refait seulement les nuages d'altitude (mo6/<moment>/nu.webp)
import sys;AR=sys.argv[1:]
from couches6 import *
from nu10 import nuage3
from PIL import Image
# éclat du soleil, éclat du ciel, couverture
Q=dict(midi=(.95,.68,.33),matin=(1.,.68,.32),gouter=(1.05,.68,.335),soir=(1.35,.68,.335),aube=(1.4,.68,.335),veille=(1.1,.8,.335),nuit=(1.9,1.2,.31))
def nua(mo,D='mo10',w2=4600,A0=78,A1=182):
    ex,sat,fb,gc=R[mo];wb=np.array(WB[mo],'f4');k=float(open('fin6/k_'+mo).read());A,h=map(math.radians,SOL[mo]);qs,qa,cv=Q[mo]
    cs=canaux('fin/c_'+mo);S=np.stack([cs['ViewLayer.Combined.'+a] for a in 'RGB'],-1).astype('f4');hs,ws,_=S.shape
    h2=round(w2*1472/4600);ov=round(w2*980/4600);a2=np.radians(A0+(np.arange(w2+ov)+.5)/w2*(A1-A0));e2=np.radians(40-(np.arange(h2)+.5)/h2*36)
    ref=np.stack([np.interp(np.linspace(0,ws*(1+ov/w2)-1,w2+ov)%ws,np.arange(ws),gf(S[int((50-13.5)/50*hs)],(ws/40,0),mode='wrap')[:,i]) for i in range(3)],-1).astype('f4')[None];amb=ref.mean((0,1))*1.35
    f=f'fin10/nu_{mo}_{w2}.npz';hl=max(h,math.radians(-1.5)) if h<=0 else h
    if os.path.exists(f): d=np.load(f);T,S3,Am,Di=(d[i].astype('f4') for i in 'tsad')
    else:
        T,S3,Am,Di,_=nuage3(a2,e2,math.sin(A)*math.cos(hl),math.cos(A)*math.cos(hl),math.sin(hl),4700.,5500.,cv,1100.,.016,2537.,45000.);np.savez(f,t=T.astype('f2'),s=S3.astype('f2'),a=Am.astype('f2'),d=Di)
    q=math.exp(-.10/math.sin(h+.021)) if h>0 else 0;so=np.array(TEINTE.get(mo,(1,.60+.40*q**.75,.24+.76*q**1.6)),'f4')*(9.5*math.exp(-.16/math.sin(h+.021)) if h>0 else 0)/math.pi*.62
    if h<=0: so=np.array([1.,.42,.36],'f4')*amb.mean()*2.2
    if mo=='nuit': so=amb*2.
    print(mo,'soleil',so,'ciel',amb,'k',k,flush=True)
    C=S3[...,None]*so*qs+Am[...,None]*amb*qa;a=1-T;fz=np.exp(-Di/60000)[...,None];C=C*fz+a[...,None]*(1-fz)*ref
    fo=np.clip((e2-np.radians(5))/np.radians(6),0,1)*np.clip((np.radians(40)-e2)/np.radians(6),0,1);C=C/np.maximum(a,1e-3)[...,None];al=a*fo[:,None];P=np.dstack([C*al[...,None],al]);g=np.linspace(0,1,ov)[None,:,None];F=P[:,:w2].copy();F[:,:ov]=P[:,:ov]*g+P[:,w2:]*(1-g);co=F[...,:3]/np.maximum(F[...,3:],1e-3)
    s=ton(co*wb*k*(gc**.5)*GN.get(mo,1.3),sat*.95,.9)
    if mo=='nuit': s=s*np.array([.8,.9,1.05])
    os.makedirs(f'{D}/{mo}',exist_ok=True)
    Image.fromarray((np.dstack([np.clip(s,0,1),np.clip(F[...,3],0,1)])*255+.5).astype('u1'),'RGBA').save(f'{D}/{mo}/nu.webp',quality=92,alpha_quality=95,method=6)
if __name__=='__main__':
    w=int(AR[0])
    for m in AR[1:]: nua(m,w2=w)
