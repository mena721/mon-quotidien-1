# nuages en 3000 points : pas de calcul plus court, bords rongés plus finement
import numba as nb,numpy as np,math
from dev import h3,n3
@nb.njit(fastmath=True)
def dens2(x,y,z,b,t,cv,L):
    if z<b-150 or z>t+260: return 0.
    f=n3(x/L,y/L,z/L*1.6);s=f*.5;a=.25;k=2.03
    for i in range(5):
        s+=a*n3(x/L*k+i*7.1,y/L*k,z/L*1.6*k);a*=.5;k*=2.07
    h=(z-b)/(t-b);e=1.
    if h<.25: e=max(0.,(h+.6)/.85)
    elif h>.55: e=max(0.,1-(h-.55)/.75)
    v=s*e-(1-cv)
    if v<=-.03: return 0.
    # choux-fleurs : bosses arrondies à trois échelles, plus fortes vers le haut du nuage
    if v<.20:
        w=(.20-v);c=abs(2*n3(x/210.,y/210.,z/170.)-1)*.46+abs(2*n3(x/92.,y/92.,z/78.)-1)*.30+abs(2*n3(x/41.,y/41.,z/36.)-1)*.16+abs(2*n3(x/17.,y/17.,z/15.)-1)*.10
        v+=w*(.40-1.15*c)*(.55+.5*min(1.,max(0.,h)))
    return max(0.,v)*2.4
@nb.njit(parallel=True,fastmath=True)
def nuage2(az,el,lx,ly,lz,b,t,cv,L,sig,cz,rmax):
    H=len(el);W=len(az);T=np.ones((H,W),np.float32);S=np.zeros((H,W),np.float32);D=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        se=math.sin(el[j]);ce=math.cos(el[j])
        for i in range(W):
            dx=math.sin(az[i])*ce;dy=math.cos(az[i])*ce
            if se<1e-4: continue
            r=max(350.,(b-150-cz)/se);r1=min(rmax,(t+260-cz)/se);tr=1.;s=0.;dd=0.
            if r1<=r: continue
            r+=h3(i,j,3)*22
            while r<r1 and tr>.01:
                st=max(16.,r*.0032);x=dx*r;y=dy*r;z=cz+se*r;d=dens2(x,y,z,b,t,cv,L)
                if d>0:
                    o=0.;q=32.
                    for k in range(6): o+=dens2(x+lx*q,y+ly*q,z+lz*q,b,t,cv,L)*q*.9;q*=1.75
                    e=math.exp(-o*sig*.75)*.80+math.exp(-o*sig*.13)*.20;a=1-math.exp(-d*sig*1.7*st);s+=tr*a*e;dd+=tr*a*r;tr*=1-a
                else: st*=1.6
                r+=st
            T[j,i]=tr;S[j,i]=s;D[j,i]=dd/max(1-tr,1e-3)
    return T,S,D
