# relief visible depuis le Brévent + couleurs de neige, roche, forêt
import numpy as np,numba as nb,math,geo,time
from scipy.ndimage import gaussian_filter as gf,map_coordinates as mc,binary_dilation as bd,zoom
from pyproj import Transformer
t0=time.time()
bx,by=map(float,geo.l93(6.8377,45.9340))
Z={'loin':(bx-3000,by+5000,20000,2.5),'pres':(bx-1000,by+2500,5000,1.0)}
P=np.load('pres_mns.npy');x0,y1,_,p=Z['pres'];r=60;ci,cj=int((bx-x0)/p),int((y1-by)/p);s=P[cj-r:cj+r,ci-r:ci+r];j,i=np.unravel_index(s.argmax(),s.shape)
cam=np.array([x0+(ci-r+i+.5)*p,y1-(cj-r+j+.5)*p,0.]);cam[2]=float(s.max())
print('cam',cam)
# regard : on se tient sur le bord sud-est de la crête, 12 m au-dessus
cam[0]+=18;cam[1]-=18;cam[2]+=9
np.save('cam.npy',cam)
AZ=(74,186)
@nb.njit(parallel=True,fastmath=True)
def vis(Z,cx,cy,cz,p,a0,a1,na,rmax,tol):
    H,W=Z.shape;V=np.zeros((H,W),np.uint8)
    for k in nb.prange(na):
        a=(a0+(a1-a0)*k/(na-1))*math.pi/180;sx=math.sin(a)/p;sy=-math.cos(a)/p;m=-9.;r=6.
        while r<rmax:
            x=cx+sx*r;y=cy+sy*r
            if x<1 or y<1 or x>W-2 or y>H-2: break
            i=int(x);j=int(y);e=(Z[j,i]-cz-r*r*6.6e-8)/r
            if e>=m-tol: V[j,i]=1
            if e>m: m=e
            r+=p*.7
    return V
def lisse(z,s): return gf(z,s)
def bruit(sh,l,g):
    a=np.random.default_rng(g).standard_normal((int(sh[0]/l)+4,int(sh[1]/l)+4)).astype('f4');b=zoom(a,l,order=1 if l>64 else 3)[:sh[0],:sh[1]];return (b/b.std()).astype('f4')
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def comble(z):
    x0,y1,t,p=Z[z];S=np.load(z+'_mns.npy');H=S.shape[0];trou=S<-100
    if trou.any():
        d=np.load('../mb/brut2.npz');C=d['z'].astype('f4');yy,xx=np.mgrid[0:H:8,0:H:8];tr=Transformer.from_crs(2154,32632,always_xy=True)
        E,N=tr.transform(x0+(xx+.5)*p,y1-(yy+.5)*p);q=mc(C,[(5099990-N)/10-.5,(E-318000)/10-.5],order=1,mode='nearest').astype('f4')
        q=zoom(q,8,order=1)[:H,:H]
        # raccord : écart moyen étalé depuis le bord
        ok=(~trou)[::8,::8];df=np.where(ok,(S-q)[::8,::8],0);w=gf(ok.astype('f4'),12);e=zoom(np.where(w>1e-4,gf(df.astype('f4'),12)/np.maximum(w,1e-4),0),8,order=1)[:H,:H]
        S=np.where(trou,q+e,S).astype('f4');del q,e
    np.save(z+'_S.npy',S.astype('f4'));k=p/2.5;np.save(z+'_n1.npy',bruit(S.shape,12/k,1));np.save(z+'_n2.npy',bruit(S.shape,4/k,2))
def fait(z,a,b):
    x0,y1,t,p=Z[z];o=lambda q:np.array(np.load(z+q,mmap_mode='r')[a:b]);S=o('_S.npy');M=o('_mns.npy');T=o('_mnt.npy');O=o('_ort.npy');trou=M<-100;T=np.where(trou,S,T);del M
    S=S.astype('f4');can=np.clip(S-T,0,60);can[S>2150]=0;del T
    k=p/2.5
    g=lisse(S,2/k);gy,gx=np.gradient(g,p);pe=np.degrees(np.arctan(np.hypot(gx,gy)));del gx,gy
    cr=lisse(S,2/k)-lisse(S,9/k)                          # + arête, - couloir
    n1=o('_n1.npy');n2=o('_n2.npy')
    L=O.astype('f4')/255;lu=L.mean(2);ch=L.max(2)-L.min(2);glace=sm(lu,.70,.86)*(1-sm(ch,.10,.22))*(S>2300)
    lim=54+4*n1+2.5*n2-np.clip(cr,-6,6)*2.2+sm(S,3400,4400)*7
    ne=1-sm(pe,lim-5,lim+5);ne=np.maximum(ne,glace*.9*(1-sm(pe,66,76)))
    ne*=sm(S+n1*40,850,1250)*.5+.5
    foret=sm(can,2.5,6)*(1-trou)
    # la neige comble les creux
    dou=ne*(1-sm(pe,30,44))*(1-foret);S2=S*(1-dou)+lisse(S,1.6/k)*dou
    # roche : granite, nuance tirée de la photo aérienne sans ses ombres
    dl=lu/np.maximum(lisse(lu,14/k),.08);det=np.clip(dl,.55,1.6);ro=np.clip((L[...,0]/np.maximum(L[...,2],.05)-1.02)/.35,0,1);ro=lisse(ro.astype('f4'),5/k)
    base=np.stack([.20+.115*ro,.187+.075*ro,.178+.030*ro],-1);roc=base*(det**.9)[...,None]*(1+.10*n1[...,None]+.05*n2[...,None])
    hv=sm(S,1500,2250)[...,None];herbe=np.array([.115,.085,.045],'f4');roc=roc*hv+(1-hv)*(roc*.55+herbe*.45)
    nei=np.array([.90,.915,.94],'f4')*(1+.02*n2[...,None])
    A=roc*(1-ne[...,None])+nei*ne[...,None]
    gy,gx=np.gradient(S,p);up=1/np.sqrt(1+gx*gx+gy*gy);po=sm(up+.10*n2+sm(S,1100,1900)*.12,.50,.95)*.62
    sap=np.stack([.022+.006*n1,.036+.008*n1,.021+.004*n1],-1);sap=sap*(1-po[...,None])+nei*.85*po[...,None]
    A=(A*(1-foret[...,None])+sap*foret[...,None]).clip(.008,.97).astype('f4')
    return S2.astype('f4'),A,ne.astype('f4'),foret.astype('f4')
def maille(z,V,nom,nb_):
    x0,y1,t,p=Z[z];c=V[:-1,:-1]&V[1:,:-1]&V[:-1,1:]&V[1:,1:];pt=np.zeros(V.shape,bool);pt[:-1,:-1]|=c;pt[1:,:-1]|=c;pt[:-1,1:]|=c;pt[1:,1:]|=c
    j,i=np.nonzero(pt);id_=np.full(V.shape,-1,np.int32);id_[j,i]=np.arange(j.size);H=V.shape[0];s=np.empty(j.size,'f4');A=np.empty((j.size,3),'f4');N=np.empty(j.size,'f4');F=np.empty(j.size,'f4')
    for b in range(nb_):
        a0,a1=H*b//nb_,H*(b+1)//nb_;q=(j>=a0)&(j<a1)
        if not q.any(): continue
        m0,m1=max(0,a0-60),min(H,a1+60);S_,A_,n_,f_=fait(z,m0,m1);jj,ii=j[q]-m0,i[q];s[q]=S_[jj,ii];A[q]=A_[jj,ii];N[q]=n_[jj,ii];F[q]=f_[jj,ii];del S_,A_,n_,f_;print(z,b,round(time.time()-t0),flush=True)
    X=x0+(i+.5)*p-cam[0];Y=y1-(j+.5)*p-cam[1];R2=X*X+Y*Y;v=np.stack([X,Y,s-R2*6.6e-8-cam[2]],-1).astype('f4');cj,ci=np.nonzero(c)
    f=np.stack([id_[cj,ci],id_[cj+1,ci],id_[cj+1,ci+1],id_[cj,ci+1]],-1).astype(np.int32);np.savez(nom,v=v,f=f,c=A,n=N,a=F);print(nom,v.shape,f.shape,round(time.time()-t0),flush=True)
import sys
for z,na in ((q,14000 if q=='pres' else 12000) for q in sys.argv[1:]):
    x0,y1,t,p=Z[z];comble(z);S=np.load(z+'_S.npy');cx,cy=(cam[0]-x0)/p-.5,(y1-cam[1])/p-.5;print(z,'comblé',round(time.time()-t0),flush=True)
    V=vis(S,cx,cy,cam[2],p,*AZ,na,2300. if z=='pres' else 19500.,.0009).astype(bool);V=bd(V,iterations=2)
    yy,xx=np.ogrid[0:S.shape[0],0:S.shape[1]];d=np.hypot(((xx-cx)*p).astype('f4'),((yy-cy)*p).astype('f4'));V&=(d<2250) if z=='pres' else (d>2200);del d;print('visibles',V.sum())
    if z=='loin':   # ce qu'on ne voit pas mais qui fait de l'ombre
        from scipy.ndimage import minimum_filter
        q=minimum_filter(S,9)[4::8,4::8];Q=q.shape[0];x=x0+(np.arange(Q)*8+4.5)*p-cam[0];y=y1-(np.arange(Q)*8+4.5)*p-cam[1];X,Y=np.meshgrid(x,y);v=np.stack([X,Y,q-(X*X+Y*Y)*6.6e-8-cam[2]-6],-1).reshape(-1,3).astype('f4');k=np.arange(Q*Q).reshape(Q,Q);f=np.stack([k[:-1,:-1],k[1:,:-1],k[1:,1:],k[:-1,1:]],-1).reshape(-1,4).astype(np.int32);np.savez('m_ombre.npz',v=v,f=f)
        # sommets
        for n,(lo,la) in dict(midi=(6.8874,45.8786),mb=(6.8652,45.8326),tacul=(6.8878,45.8566),verte=(6.9700,45.9347),dru=(6.9563,45.9326),jorasses=(6.9881,45.8689),geant=(6.9517,45.8622)).items():
            a,b=map(float,geo.l93(lo,la));i,j=int((a-x0)/p),int((y1-b)/p)
            if 60<i<7940 and 60<j<7940:
                s=S[j-50:j+50,i-50:i+50];jj,ii=np.unravel_index(s.argmax(),s.shape);X=x0+(i-50+ii)*p-cam[0];Y=y1-(j-50+jj)*p-cam[1];h=math.hypot(X,Y);print(n,round(float(s.max())),'az',round(math.degrees(math.atan2(X,Y)),1),'el',round(math.degrees(math.atan((s.max()-cam[2])/h)),2),round(h))
    del S;maille(z,V,'m_'+z+'.npz',1 if z=='pres' else 6)
