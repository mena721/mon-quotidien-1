import OpenEXR,numba as nb,numpy as np,sys,math
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
# brume : densité, couleur ombre, couleur vers le soleil ; exposition
SOL=dict(aube=(66,4.5),matin=(84,24),midi=(262,40),gouter=(272,20),soir=(292,6.5),veille=(300,-4.5),nuit=(250,34))
def lit(n):
    import os
    if os.path.exists(n+'.npz'): d=np.load(n+'.npz');return d['c'].astype('f4'),d['z'],0
    C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File(n+'.exr',separate_channels=True).parts]
    return np.stack([C['ViewLayer.Combined.'+a] for a in 'RGB'],-1).astype('f4'),C['ViewLayer.Depth.Z'].astype('f4'),0
def agx(x):   # courbe douce : rien ne brûle, les ombres gardent leur teinte
    M=np.array([[.842479,.0784336,.0792237],[.0423283,.878469,.0791661],[.0423757,.0784336,.879142]],'f4');I=np.linalg.inv(M).astype('f4')
    v=np.clip((np.log2(np.maximum(x@M.T,1e-10))+12.47393)/(16.5),0,1);v2=v*v;v4=v2*v2
    y=15.5*v4*v2-40.14*v4*v+31.96*v4-6.868*v2*v+.4298*v2+.1191*v-.00232;return np.clip(y,0,1),I
WB=dict(aube=(1.13,1,.88),matin=(1.12,1,.87),midi=(1.09,1,.88),gouter=(1.12,1,.86),soir=(1.14,1,.90),veille=(1,1,1),nuit=(.9,1,1.12))
TEINTE=dict(soir=(1,.50,.235),aube=(1,.53,.33),gouter=(1,.80,.56))
@nb.njit(fastmath=True)
def h3(a,b,c):
    v=(a*374761393+b*668265263+c*1440662683)&0xffffffff;v=((v^(v>>13))*1274126177)&0xffffffff;return ((v^(v>>16))&0xffff)/65535.
@nb.njit(fastmath=True)
def n3(x,y,z):
    a=int(math.floor(x));b=int(math.floor(y));c=int(math.floor(z));u=x-a;v=y-b;w=z-c;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w)
    return ((h3(a,b,c)*(1-u)+h3(a+1,b,c)*u)*(1-v)+(h3(a,b+1,c)*(1-u)+h3(a+1,b+1,c)*u)*v)*(1-w)+((h3(a,b,c+1)*(1-u)+h3(a+1,b,c+1)*u)*(1-v)+(h3(a,b+1,c+1)*(1-u)+h3(a+1,b+1,c+1)*u)*v)*w
@nb.njit(fastmath=True)
def dens(x,y,z,b,t,cv,L):   # nuage entre les altitudes b et t ; cv couverture ; L taille
    if z<b-150 or z>t+260: return 0.
    f=n3(x/L,y/L,z/L*1.6);s=f*.5;a=.25;k=2.03
    for i in range(5):
        s+=a*n3(x/L*k+i*7.1,y/L*k,z/L*1.6*k);a*=.5;k*=2.07
    h=(z-b)/(t-b);e=1.
    if h<.25: e=max(0.,(h+.6)/.85)
    elif h>.55: e=max(0.,1-(h-.55)/.75)
    v=s*e-(1-cv)
    if v<=0: return 0.
    if v<.22: v-=(.22-v)*.55*n3(x/L*19,y/L*19,z/L*24)+(.22-v)*.35*n3(x/L*47,y/L*47,z/L*60)   # bords rongés, comme de vrais cumulus
    return max(0.,v)*2.4
@nb.njit(parallel=True,fastmath=True)
def nuage(Z,az,el,lx,ly,lz,b,t,cv,L,sig,cz,mu,rmax):
    H,W=Z.shape;T=np.ones((H,W),np.float32);S=np.zeros((H,W),np.float32);D=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        se=math.sin(el[j]);ce=math.cos(el[j])
        for i in range(W):
            m=min(Z[j,i],rmax);dx=math.sin(az[i])*ce;dy=math.cos(az[i])*ce
            r0=0.;r1=m
            if abs(se)>1e-4:
                p=(b-150-cz)/se;q=(t+260-cz)/se
                if p>q: p,q=q,p
                r0=max(r0,p);r1=min(r1,q)
            elif cz<b-150 or cz>t+260: continue
            if r1<=r0: continue
            r=max(r0,350.);tr=1.;s=0.;dd=0.;r+=h3(i,j,3)*60
            while r<r1 and tr>.01:
                st=max(45.,r*.012);x=dx*r;y=dy*r;z=cz+se*r;d=dens(x,y,z,b,t,cv,L)
                if d>0:
                    o=0.;q=60.
                    for k in range(5):
                        o+=dens(x+lx*q,y+ly*q,z+lz*q,b,t,cv,L)*q*.9;q*=1.75
                    e=math.exp(-o*sig*.55)*.75+math.exp(-o*sig*.12)*.25;a=1-math.exp(-d*sig*st);s+=tr*a*e;dd+=tr*a*r;tr*=1-a
                r+=st
            T[j,i]=tr;S[j,i]=s;D[j,i]=dd/max(1-tr,1e-3)
    return T,S,D
def dev(n,mo,a0,a1,e0,e1,ex=1.,sat=1.18,con=1.0,nu=None,pp=None):
    c,z,k=lit(n);H,W=z.shape;az=np.radians(a0+(np.arange(W)+.5)/W*(a1-a0))[None];el=np.radians(e1-(np.arange(H)+.5)/H*(e1-e0))[:,None];A,h=SOL[mo];A=math.radians(A);h=math.radians(h)
    mu=np.cos(el)*np.cos(h)*np.cos(az-A)+np.sin(el)*np.sin(h);ciel=z>50000
    # couleur de l'air = ciel juste au-dessus de l'horizon, à cet azimut
    ref=c[int((e1-13.5)/(e1-e0)*H)];ref=gf(ref,(W/40,0));air=ref[None]*np.array([.92,1.0,1.10],'f4')
    zc=z*np.sin(el)+2528;ho=1500.;m=np.where(ciel,0,z);t=np.exp(-(zc.clip(900)-900)/ho)
    od=(m/95000.)*(.5+1.9*t);tr=np.exp(-od[...,None]*np.array([.62,.95,1.55],'f4'));g=.62;ph=(1-g*g)/np.power(1+g*g-2*g*mu,1.5)*.10
    out=c*tr+air*(1-tr)*(1+ph[...,None]*.6)
    if nu:
        b,to,cv,L,sig,rm=nu;T_,S_,D_=nuage(np.where(ciel,1e6,z).astype('f4'),az[0].astype('f8'),el[:,0].astype('f8'),math.sin(A)*math.cos(h),math.cos(A)*math.cos(h),math.sin(h),b,to,cv,L,sig,2537.,0.,rm)
        T_,S_,D_=[gf(q,.6) for q in(T_,S_,D_)];q=math.exp(-.10/math.sin(h+.021)) if h>0 else 0;so=np.array(TEINTE.get(mo,(1,.60+.40*q**.75,.24+.76*q**1.6)),'f4')*(9.5*math.exp(-.16/math.sin(h+.021)) if h>0 else 0)/math.pi*.62
        amb=air.mean((0,1))*1.15;ph2=(1+.9*np.clip(mu,0,1)**6)[...,None];co=S_[...,None]*so*ph2+(1-T_)[...,None]*amb;td=np.exp(-(D_/95000.*1.1)[...,None]*np.array([.62,.95,1.55],'f4'));co=co*td+air*(1-td)*(1-T_)[...,None];out=out*T_[...,None]+co
    if pp:
        C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File(pp+'.exr',separate_channels=True).parts];f=np.stack([C['ViewLayer.Combined.'+a] for a in 'RGBA'],-1).astype('f4');PP=f
        if f.shape[:2]==out.shape[:2]: out=out*(1-f[...,3:])+f[...,:3]
    out=out*np.array(WB[mo],'f4')
    e=ex*.18/np.exp(np.log(np.maximum(out[~ciel].mean(-1),1e-4)).mean());x=out*e
    y,I=agx(x);y=np.clip(y@I.T,0,1);y=np.power(y,2.2)
    s=np.clip(y,0,1);s=np.where(s<=.0031308,12.92*s,1.055*np.power(np.maximum(s,1e-6),1/2.4)-.055);lu=(s@np.array([.2126,.7152,.0722],'f4'))[...,None]
    s=lu+(s-lu)*sat;s=np.clip(s,0,1);s=s*(1-con*.55)+(s*s*(3-2*s))*con*.55;s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.35,0,1);return s,out,z
if __name__=='__main__':
    n,mo=sys.argv[1:3];q=list(map(float,sys.argv[3:7]));ex=float(sys.argv[7]) if len(sys.argv)>7 else 1.;nu=tuple(map(float,sys.argv[8].split(','))) if len(sys.argv)>8 and sys.argv[8]!='-' else None
    s,_,z=dev(n,mo,*q,ex=ex,nu=nu,pp=sys.argv[9] if len(sys.argv)>9 else None);Image.fromarray((s*255+.5).astype('u1')).save(n+'.png');print(z.min(),z.max(),s.mean((0,1)))
