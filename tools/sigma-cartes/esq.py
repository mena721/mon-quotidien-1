# esquisse d'une vue : relief à 5 m, photo aérienne, lancer de rayons. python esq.py id... (ou id lon lat champ)
import sys,os;sys.path.insert(0,'../v3')
import numpy as np,numba as nb,math,geo,concurrent.futures as cf
from PIL import Image
from prend import une,S as MNS,O as ORT,R as RGE
from lieux import L
P=5.;N=2400
def donnees(k):
    f=f'e_{k}.npz'
    if os.path.exists(f): d=np.load(f);return d['z'],d['o'],float(d['x0']),float(d['y1'])
    _,s,v,*_r=L[k];sx,sy=map(float,geo.l93(*s));vx,vy=map(float,geo.l93(*v));x0=round((sx+vx)/2-N*P/2);y1=round((sy+vy)/2+N*P/2);Z=np.full((N,N),-9999,'f4');C=np.zeros((N,N,3),'u1');J=[(i,j) for j in(0,1200) for i in(0,1200)]
    def g(ij):
        i,j=ij;b=(x0+i*P,y1-(j+1200)*P,x0+(i+1200)*P,y1-j*P,1200,1200);return i,j,une(MNS,*b,'image/x-bil;bits=32'),une(RGE,*b,'image/x-bil;bits=32'),une(ORT,*b,'image/jpeg')
    with cf.ThreadPoolExecutor(4) as ex:
        for i,j,z,r,o in ex.map(g,J):
            if z is not None: Z[j:j+1200,i:i+1200]=np.where(z>0,z,r if r is not None else z)
            if o is not None: C[j:j+1200,i:i+1200]=o
    np.savez(f,z=Z,o=C,x0=x0,y1=y1);return Z,C,x0,y1
@nb.njit(parallel=True,fastmath=True)
def tire(Z,C,cx,cy,cz,A,E,lx,ly,lz,P):
    h,w=len(E),len(A);im=np.zeros((h,w,3),np.float32);n,m=Z.shape
    for i in nb.prange(w):
        dx=math.sin(A[i]);dy=-math.cos(A[i]);j=h-1;r=15.;mx=-1e9
        while r<9000. and j>=0:
            x=cx+dx*r/P;y=cy+dy*r/P;a=int(x);b=int(y)
            if a<1 or b<1 or a>=m-2 or b>=n-2: break
            u=x-a;v=y-b;z=(Z[b,a]*(1-u)+Z[b,a+1]*u)*(1-v)+(Z[b+1,a]*(1-u)+Z[b+1,a+1]*u)*v
            t=(z-cz)/r
            if z>0 and t>mx:
                mx=t
                while j>=0 and E[j]<=t:
                    gx=(Z[b,a+1]-Z[b,a-1])/(2*P);gy=(Z[b-1,a]-Z[b+1,a])/(2*P);q=1/math.sqrt(1+gx*gx+gy*gy);l=max(0.,(-gx*lx-gy*ly+lz)*q);f=math.exp(-r/16000.)
                    sn=min(1.,max(0.,(q-.52)/.1))*min(1.,max(0.,(z-1100)/400))
                    for c in range(3):
                        k=(C[b,a,c]/255.)**2.2*1.3+.02;k=k*(1-sn)+.85*sn;im[j,i,c]=(k*(.24+1.05*l))*f+(1-f)*(.42,.55,.72)[c]
                    j-=1
            r+=max(2.5,r*.0012)
        while j>=0:
            for c in range(3): im[j,i,c]=(.10,.22,.46)[c]+(.35,.33,.26)[c]*(1-j/h*0-min(1.,E[j]*1.3))
            j-=1
    return im
def esq(k,v=None,ch=None,W=760,s2=None,ray2=None,pl=0,so2=None,nf=None):
    nom,s,v0,ray,ch0,so=L[k];s=s2 or s;ray=ray2 or ray;so=so2 or so;Z,C,x0,y1=donnees(k);v=v or v0;ch=ch or ch0;sx,sy=map(float,geo.l93(*s));vx,vy=map(float,geo.l93(*v));f=lambda x,y:((x-x0)/P,(y1-y)/P)
    a,b=map(int,f(sx,sy));w=Z[b-60:b+60,a-60:a+60];q=np.unravel_index(w.argmax(),w.shape);b+=q[0]-60;a+=q[1]-60;zs=Z[b,a]
    i,j=map(int,f(vx,vy));R=max(1,int(ray/P));w=Z[j-R:j+R,i-R:i+R];q=np.unravel_index(w.argmax(),w.shape);j+=q[0]-R;i+=q[1]-R;zc=Z[j,i]+12+pl
    az=math.degrees(math.atan2(a-i,j-b))%360;d=math.hypot(a-i,b-j)*P;el=math.degrees(math.atan2(zs-zc,d));H=int(W*.72);A=np.radians(az-ch/2+np.arange(W)/W*ch);sp=ch*.72;e1=el+sp*.24;E=np.tan(np.radians(e1-np.arange(H)/H*sp));sa,sh=map(math.radians,so)
    im=tire(Z,C,float(i),float(j),float(zc),A,E,math.sin(sa)*math.cos(sh),math.cos(sa)*math.cos(sh),math.sin(sh),P);im=np.clip(im,0,1)**(1/2.2);Image.fromarray((im*255).astype('u1')).save(nf or f'e_{k}.png');print(k,nom,'sommet',round(float(zs)),'oeil',round(float(zc)),'distance',round(d),'azimut',round(az),'hauteur',round(el,1),flush=True)
if __name__=='__main__':
    for k in(sys.argv[1:] or L): esq(k)
