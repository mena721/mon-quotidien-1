# nuages nets : cumulus denses, bords francs en choux-fleurs, éclairés par le soleil et par le ciel
import numba as nb,numpy as np,math
from dev import h3,n3
@nb.njit(fastmath=True)
def fb(x,y,z,L,n):
    s=0.;a=.5;k=1.
    for i in range(n): s+=a*n3(x/L*k+i*7.1,y/L*k,z/L*k);a*=.5;k*=2.07
    return s
@nb.njit(fastmath=True)
def dens3(x,y,z,b,t,cv,L,fin):
    h=(z-b)/(t-b)
    if h<-.02 or h>1.25: return 0.
    # forme générale : grands amas, base plate, sommets bombés
    g=n3(x/(L*2.6)+3.3,y/(L*2.6),.5);m=fb(x,y,z*1.15,L,3)/.875
    e=min(1.,(h+.02)/.10) if h<.08 else 1.
    v=m*.72+g*.42-(1-cv)-.62*max(0.,h-.12)**1.35-(1-e)*.25
    if v<=-.10: return 0.
    if fin==0: return v+.10   # enveloppe : jamais plus petite que le vrai nuage
    # billows : bosses rondes creusées à cinq échelles
    c=0.;a=.46;l=L*.42;q=0.
    for i in range(5 if fin==1 else 2):
        c+=a*abs(2*n3(x/l+i*3.7,y/l,z/l*1.1)-1);q+=a;a*=.60;l*=.47
    v+=.105-.40*(c/q)*(.55+.45*min(1.,max(0.,h*2)))
    return min(1.,max(0.,v)*9.)
@nb.njit(parallel=True,fastmath=True)
def nuage3(az,el,lx,ly,lz,b,t,cv,L,sig,cz,rmax):
    H=len(el);W=len(az);T=np.ones((H,W),np.float32);S=np.zeros((H,W),np.float32);A=np.zeros((H,W),np.float32);D=np.zeros((H,W),np.float32);N=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        se=math.sin(el[j]);ce=math.cos(el[j])
        for i in range(W):
            dx=math.sin(az[i])*ce;dy=math.cos(az[i])*ce
            if se<1e-4: continue
            r=(b-cz)/se;r1=min(rmax,(t*1.25-b*.25-cz)/se);tr=1.;s=0.;am=0.;dd=0.
            if r1<=r: continue
            st0=max(9.,r*.0016);r+=h3(i,j,3)*st0*3;gros=1;rv=r;nn=0
            while r<r1 and tr>.012 and nn<4000:
                nn+=1
                x=dx*r;y=dy*r;z=cz+se*r
                if gros:   # on avance à grands pas dans le vide
                    if dens3(x,y,z,b,t,cv,L,0)>0: gros=0;r=max(rv,r-st0*2.);continue
                    rv=r+st0;r+=st0*3.;continue
                d=dens3(x,y,z,b,t,cv,L,1)
                if d>0:
                    o=0.;q=14.;qq=8.
                    for k in range(6): o+=dens3(x+lx*qq,y+ly*qq,z+lz*qq,b,t,cv,L,1 if k<3 else 2)*q;qq+=q;q*=1.8
                    e=math.exp(-o*sig*.55)*.72+math.exp(-o*sig*.10)*.28;po=1-.5*math.exp(-d*3.);a=1-math.exp(-d*sig*st0);h=min(1.,max(0.,(z-b)/(t-b)))
                    s+=tr*a*e*po*1.25;am+=tr*a*(.35+.65*h**.6);dd+=tr*a*r;tr*=1-a;v0=0
                else:
                    if dens3(x,y,z,b,t,cv,L,0)<=0: gros=1
                r+=st0;rv=r
            T[j,i]=tr;S[j,i]=s;A[j,i]=am;N[j,i]=nn;D[j,i]=dd/max(1-tr,1e-3)
    return T,S,A,D,N
