from maille import *
from scipy.ndimage import map_coordinates as mc
import time
TW,TH=3584,1920
t0=time.time()
az,R=polaire(TW,TH);E,N=pos(az[:,None],R);X,Y=px(E,N);X=X.astype('f4');Y=Y.astype('f4')
# relief fin : l'image dit ce que l'altimétrie à 30 m ne voit pas, et la roche raide reprend ses arêtes
rs=np.random.default_rng(7)
def bruit(sh,l):
    a=rs.standard_normal((int(sh[0]/l)+4,int(sh[1]/l)+4)).astype('f4');from scipy.ndimage import zoom
    b=zoom(a,l,order=3)[:sh[0],:sh[1]];return b/b.std()
lum=(RGB.mean(0)/10000).clip(0,1.3);det=gf(lum,1)-gf(lum,6)
gy,gx=np.gradient(gf(Z,1.5),10);pe=np.hypot(gx,gy);ra=gf(np.clip((pe-.55)/.5,0,1),2)*np.clip((Z-1300)/700,0,1)
ar=np.zeros_like(Z)
for l,a in((26,46),(13,28),(6.5,15),(3.2,7)): ar+=a*(.8-np.abs(bruit(Z.shape,l)))
Zf=Z+det*20*np.clip((Z-1500)/600,0,1)+ra*ar+np.clip((Z-1500)/600,0,1)*(1-ra)*(bruit(Z.shape,9)*1.6+bruit(Z.shape,3)*.5)
Zf=Zf.astype('f4')
Q=mc(Zf,[Y,X],order=1,mode='nearest').astype('f4')
gy,gx=np.gradient(gf(Zf,.7),10);n=[-gx,gy,np.ones_like(gx)];l=np.sqrt(sum(a*a for a in n));n=np.stack([mc(a/l,[Y,X],order=1) for a in n]).astype('f4');rap=mc(ra,[Y,X],order=1).astype('f4')
al=np.stack([mc(RGB[k],[Y,X],order=1) for k in range(3)])/10000
np.savez('pol.npz',az=az,R=R.astype('f4'),X=X,Y=Y,Q=Q,n=n,al=al.astype('f4'),ra=rap,E=(E-E0).astype('f4'),N=(N-N0+36000).astype('f4'));print('ok',time.time()-t0,Q.min(),Q.max())
# occlusion du ciel
@nb.njit(parallel=True,fastmath=True)
def ciel(X,Y,Q,n,Z):
    o=np.zeros(X.shape,np.float32);K=14
    for i in nb.prange(X.shape[0]):
        for j in range(X.shape[1]):
            s=0.;p=0.
            for k in range(K):
                a=(k+(i*7+j*3)%5/5.)*6.28318/K;dx=math.cos(a);dy=math.sin(a);d=1.5;m=0.
                while d<260:
                    t=(bil(Z,X[i,j]+dx*d,Y[i,j]+dy*d)-Q[i,j]-3)/(d*10)
                    if t>m:m=t
                    d*=1.38
                an=math.atan(m);nh=n[0,i,j]*dx-n[1,i,j]*dy   # composante horizontale vers la direction
                c=math.cos(an);s+=max(0.,n[2,i,j]*c*c+nh*(1.5708-an-math.sin(an)*c)*.6366);p+=1
            o[i,j]=s/p
    return o
ao=ciel(X,Y,Q,n,Zf);np.save('ao.npy',ao);np.save('Zf.npy',Zf);print('ao',time.time()-t0,ao.min(),ao.mean(),ao.max())
