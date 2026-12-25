from base_ import *
u=(B-A)/np.hypot(*(B-A));nn=np.array([-u[1],u[0]]);nn=nn if nn[0]>0 else -nn
C=(A+B)/2-nn*700
def cam(t): p=A+(B-A)*t-nn*60; return np.array([p[0],p[1],2470+110*t])
@nb.njit(fastmath=True)
def bil(Z,x,y):
    H,W=Z.shape
    if x<0:x=0.
    if y<0:y=0.
    if x>W-1.001:x=W-1.001
    if y>H-1.001:y=H-1.001
    i=int(x);j=int(y);a=x-i;b=y-j
    return (Z[j,i]*(1-a)+Z[j,i+1]*a)*(1-b)+(Z[j+1,i]*(1-a)+Z[j+1,i+1]*a)*b
@nb.njit(parallel=True,fastmath=True)
def visi(X,Y,Q,Z,cx,cy,cz):   # X,Y en pixels ; 1 si vu depuis la caméra
    o=np.zeros(X.shape,np.float32)
    for i in nb.prange(X.shape[0]):
        for j in range(X.shape[1]):
            dx=cx-X[i,j];dy=cy-Y[i,j];L=math.hypot(dx,dy);z=Q[i,j]+4;dz=(cz-z)/L;dx/=L;dy/=L;s=2.;v=1.
            while s<L:
                h=z+dz*s
                if h>4850:break
                if bil(Z,X[i,j]+dx*s,Y[i,j]+dy*s)>h+2+s*.02: v=0.;break
                s+=max(1.2,s*.02)
            o[i,j]=v
    return o
AZ0,AZ1,R0,R1=62.,232.,520.,17500.
NA,NR=850,2200
def pos(az,r): a=np.radians(az);return C[0]+np.sin(a)*r,C[1]+np.cos(a)*r
def px(E,N): return (E-E0)/10-.5,(N0-N)/10-.5
def polaire(naz,nt):
    az=np.linspace(AZ0,AZ1,NA);r=R0*(R1/R0)**np.linspace(0,1,NR);g=np.meshgrid(az,r,indexing='ij');E,N=pos(*g);X,Y=px(E,N);X=X.astype('f4');Y=Y.astype('f4')
    from scipy.ndimage import map_coordinates as mc
    Q=mc(Z,[Y,X],order=1,mode='nearest').astype('f4');w=np.zeros_like(Q)
    for t in np.linspace(0,1,6):
        c=cam(t);x,y=px(c[0],c[1]);v=visi(X,Y,Q,Z,x,y,c[2]);D=np.hypot(E-c[0],N-c[1]);e=np.arctan2(Q-c[2],D);de=np.abs(np.gradient(e,axis=1));w=np.maximum(w,v*np.minimum(de,.004))
    vis=w>0;w=gf(w,(14,5));w/=w.sum(1,keepdims=True);w=.9*w+.1/NR;cu=np.cumsum(w,1);cu=(cu-cu[:,:1])/(cu[:,-1:]-cu[:,:1])
    T=np.linspace(0,1,nt);lr=np.log(r);R=np.stack([np.interp(T,cu[i],lr) for i in range(NA)])
    ia=np.linspace(0,NA-1,naz);from scipy.ndimage import map_coordinates
    return np.linspace(AZ0,AZ1,naz),np.exp(map_coordinates(R,np.meshgrid(ia,np.arange(nt),indexing='ij'),order=1))   # [az,t]
