# relief à 50 cm sur les parois et les forêts, 1 m ailleurs, découpé en secteurs : python scene3.py az0 az1 sortie.npz
# chaque point porte sa position, sa normale, la couleur de la roche et la pente limite de la neige
import numpy as np,numba as nb,math,sys,time,os
from scipy.ndimage import gaussian_filter as gf,zoom
from dev import n3
x0,y1=None,None;p=1.
import geo;bx,by=map(float,geo.l93(6.8377,45.9340));x0,y1=bx-3000,by+5000;cam=np.load('cam.npy');cx,cy=(cam[0]-x0)-.5,(y1-cam[1])-.5
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype('f4')
@nb.njit(parallel=True,fastmath=True)
def deplace(X,Y,Z,w):   # piliers, dièdres et vires du granite, là où la pente est raide
    H,W=X.shape;D=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        for i in range(W):
            if w[j,i]<=.01: continue
            x=X[j,i];y=Y[j,i];z=Z[j,i];a=n3(x/70,y/70,z/90)*26;b=n3(x/70+9,y/70+5,z/90)*26;x+=a;y+=b
            r=abs(2*n3(x/34,y/34,z/130)-1)*5.2+abs(2*n3(x/14,y/14,z/48)-1)*2.6+abs(2*n3(x/6.5,y/6.5,z/15)-1)*1.2+(n3(x/45,y/45,z/11)-.5)*3.2+(n3(x/19,y/19,z/5)-.5)*1.5
            D[j,i]=(r-3.6)*w[j,i]
    return D
@nb.njit(parallel=True,fastmath=True)
def bru(X,Y,l,g):
    H,W=X.shape;D=np.zeros((H,W),np.float32)
    for j in nb.prange(H):
        for i in range(W): D[j,i]=(n3(X[j,i]/l,Y[j,i]/l,g)+.5*n3(X[j,i]/l*2.1,Y[j,i]/l*2.1,g+3.3)-.75)*3
    return D
def normale(P):
    a=np.gradient(P,axis=1);b=-np.gradient(P,axis=0);n=np.cross(a,b);n/=np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-6);return n.astype('f4')
gf0=gf
def grand(a,s_):   # grand flou : sur une image quatre fois plus petite, même résultat en bien plus court
    h,w=a.shape;H,W=-(-h//4),-(-w//4);b=np.pad(a,((0,H*4-h),(0,W*4-w)),mode='edge').reshape(H,4,W,4).mean((1,3));b=gf0(b.astype('f4'),s_/4,truncate=3.)
    y=((np.arange(h)-1.5)/4).clip(0,H-1.001);x=((np.arange(w)-1.5)/4).clip(0,W-1.001);i=y.astype(int);j=x.astype(int);u=(y-i)[:,None].astype('f4');v=(x-j)[None].astype('f4');t=b[:,j]*(1-v)+b[:,j+1]*v;return t[i]*(1-u)+t[i+1]*u
def bloc(S,O,T,X,Y,q=1):   # S altitude, O photo, T sol nu (2,5 m agrandi)
    gf=lambda a,s_:grand(a,s_*q) if s_*q>=12 else gf0(a,s_*q,truncate=3.)
    can=np.clip(S-T,0,60);can[S>2150]=0
    g=gf(S,2.);gy,gx=np.gradient(g,1/q);pe=np.degrees(np.arctan(np.hypot(gx,gy)));cr=gf(S,2.5)-gf(S,14.);cr2=gf(S,6.)-gf(S,40.) if S.shape[0]>200*q else cr
    n1=bru(X,Y,30.,1.5);n2=bru(X,Y,8.,7.5)
    L=O.astype('f4')/255;lu=L.mean(2);ch=L.max(2)-L.min(2);g2=gf(S,14.);qy,qx=np.gradient(g2,1/q);pm=np.degrees(np.arctan(np.hypot(qx,qy)));glace=np.maximum(sm(lu,.62,.82)*(1-sm(ch,.10,.22))*(S>2300)*(1-sm(pm,46,58)),sm(gf(lu,4.),.54,.66)*(1-sm(gf(ch,4.),.09,.17))*(1-sm(pm,36,47))*(S>1450))
    lim=53+3.5*n1+2.5*n2-np.clip(cr,-7,7)*1.5-np.clip(cr2,-14,14)*.75+sm(S,3500,4500)*8;lim=np.maximum(lim,glace*(72+4*n1));lim*=.55+.45*sm(S+n1*40,850,1250)
    foret=sm(can,2.5,6)
    # la neige arrondit les petits creux, sans effacer crevasses et rimayes
    dou=(1-sm(pe,26,42))*(1-foret);S2=S*(1-dou*.6)+gf(S,1.1)*dou*.6
    dl=lu/np.maximum(gf(lu,18.),.08);det=np.clip(dl,.5,1.7)*(1-sm(pe,55,70))+sm(pe,55,70);ro=np.clip((L[...,0]/np.maximum(L[...,2],.05)-1.0)/.35,0,1);ro=gf(ro.astype('f4'),6.)
    roc=np.stack([.165+.130*ro,.150+.080*ro,.138+.030*ro],-1)*det[...,None]*(1+.10*n1[...,None])
    hv=sm(S,1500,2250)[...,None];roc=roc*hv+(1-hv)*(roc*.55+np.array([.115,.085,.045],'f4')*.45)
    up=1/np.sqrt(1+gx*gx+gy*gy);gy,gx=np.gradient(gf(S,.5) if q>1 else S,1/q);u2=1/np.sqrt(1+gx*gx+gy*gy);po=sm(u2+.12*n2+sm(S,1100,1900)*.14,.40,.95)*.72
    sap=np.stack([.020+.006*n1,.032+.008*n1,.020+.004*n1],-1);sap=sap*(1-po[...,None])+np.array([.9,.915,.94],'f4')*.85*po[...,None]
    roc=roc*(1-glace[...,None])+np.array([.50,.64,.74],'f4')*glace[...,None];c=roc*(1-foret[...,None])+sap*foret[...,None];lim=lim*(1-foret)-20*foret
    w=sm(pe,40,56)*(1-foret)*(1-glace);P=np.stack([X,Y,S2],-1).astype('f4');n=normale(np.stack([X,Y,gf(S2,2.)],-1));
    if q>1:   # le relief mesuré suffit là où il est rugueux ; on n'ajoute du détail que dans les trous de la mesure
        ru=gf(np.abs(S-gf(S,1.2)),2.5);w=w*(1-.72*sm(ru,.10,.32))
    P=P+n*deplace(X,Y,S2,w.astype('f4'))[...,None]
    global PF;PF=(sm(pm,38,50)+foret*(S<2300))
    return P,normale(P),np.concatenate([c.clip(.008,.97),(lim/100)[...,None]],-1).astype('f4')
def ajoute(R,P,N,C,c):
    pt=np.zeros((c.shape[0]+1,c.shape[1]+1),bool);pt[:-1,:-1]|=c;pt[1:,:-1]|=c;pt[:-1,1:]|=c;pt[1:,1:]|=c
    id_=np.full(pt.shape,-1,np.int32);k=pt.sum();id_[pt]=np.arange(k)+R['n'];a,b=np.nonzero(c)
    v=P[pt];r2=v[:,0]**2+v[:,1]**2;v[:,2]-=r2*6.6e-8+cam[2];R['v'].append(v);R['N'].append(N[pt]);R['c'].append(C[pt]);R['f'].append(np.stack([id_[a,b],id_[a+1,b],id_[a+1,b+1],id_[a,b+1]],-1).astype(np.int32));R['n']+=k
DF=float(os.environ.get('DF',9500))
def fin(R,a,b,v,a0,a1,M,O,S25,T25,m=60,B=500):   # bloc de 500 m calculé à 50 cm, puis allégé par carreaux de 50 m là où il est lisse
    from scipy.ndimage import map_coordinates as mc,uniform_filter as uf
    X0,Y0=(a*B-m)*2,(b*B-m)*2;n=(B+2*m)*2+2;X1,Y1=X0+n,Y0+n;S=np.array(M[Y0:Y1,X0:X1]);o=np.array(O[Y0:Y1,X0:X1]);xm=(np.arange(X0,X1)+.5)/2;ym=(np.arange(Y0,Y1)+.5)/2
    jj=ym/2.5-.5;ii=xm/2.5-.5;q0,r_0=max(0,int(jj[0])-2),max(0,int(ii[0])-2);G=np.meshgrid(jj-q0,ii-r_0,indexing='ij');U=lambda A:mc(np.array(A[q0:int(jj[-1])+4,r_0:int(ii[-1])+4],'f4'),G,order=1,mode='nearest').astype('f4')
    s25=U(S25);t25=U(T25);t25=np.where(t25<-100,s25,t25);S=np.where((S<-100)|~np.isfinite(S)|(np.abs(S-s25)>400),s25,S)
    X=(xm-cx-.5)[None].repeat(n,0).astype('f4');Y=-(ym-cy-.5)[:,None].repeat(n,1).astype('f4');P,N,C=bloc(S.astype('f4'),o,t25,X,Y,2);pf=PF[m*2:m*2+1000,m*2:m*2+1000].reshape(10,100,10,100).mean((1,3))>.22
    i=slice(m*2,m*2+B*2+1);P,N,C=P[i,i],N[i,i],C[i,i];k=(np.arange(1000)/5).astype(int);cc=v[k][:,k];az=np.degrees(np.arctan2(P[:-1,:-1,0],P[:-1,:-1,1]))%360;cc=cc&(az>a0)&(az<a1);F=np.kron(pf,np.ones((100,100),bool));from scipy.ndimage import binary_dilation as bd
    f=cc&bd(F,iterations=2);R['f5']=R.get('f5',0)+f.sum()
    if f.any(): ajoute(R,P,N,C,f)
    g=(cc&~F)[::2,::2]
    if g.any(): ajoute(R,P[::2,::2],N[::2,::2],C[::2,::2],g)
def secteur(a0,a1,so,rmax=20000):
    t0=time.time();R=dict(v=[],N=[],c=[],f=[],n=0);V=np.load('V.npy',mmap_mode='r');M=np.load('f_mns.npy',mmap_mode='r');O=np.load('f_ort.npy',mmap_mode='r');M5=np.load('g_mns.npy',mmap_mode='r');O5=np.load('g_ort.npy',mmap_mode='r');S25=np.load('loin_S.npy',mmap_mode='r');T25=np.load('loin_mnt.npy',mmap_mode='r');M25=np.load('loin_mns.npy',mmap_mode='r')
    m=60;B=500
    for b in range(40):
        for a in range(40):
            v=np.array(V[b*200:b*200+200,a*200:a*200+200])
            if v.sum()<40: continue
            ax=np.degrees(np.arctan2(np.array([0,B,0,B])+a*B-cx,-(np.array([0,0,B,B])+b*B-cy)))%360
            if ax.max()<a0 or ax.min()>a1: continue
            r0=math.hypot(a*B+250-cx,b*B+250-cy)
            if r0>rmax: continue
            st=1 if r0<11500 else 2
            if r0<DF and a and b and a<39 and b<39: fin(R,a,b,v,a0,a1,M5,O5,S25,T25);continue
            X0,Y0=a*B-m,b*B-m;X1,Y1=a*B+B+m+st,b*B+B+m+st
            X0=max(0,X0);Y0=max(0,Y0);X1=min(20000,X1);Y1=min(20000,Y1)
            if X0!=a*B-m or Y0!=b*B-m or X1!=a*B+B+m+st or Y1!=b*B+B+m+st: continue
            S=np.array(M[Y0:Y1,X0:X1]);jj=(np.arange(Y0,Y1)+.5)/2.5-.5;ii=(np.arange(X0,X1)+.5)/2.5-.5
            from scipy.ndimage import map_coordinates as mc
            q0,q1,r_0,r_1=max(0,int(jj[0])-2),int(jj[-1])+4,max(0,int(ii[0])-2),int(ii[-1])+4;G=np.meshgrid(jj-q0,ii-r_0,indexing='ij');U=lambda A:mc(np.array(A[q0:q1,r_0:r_1],'f4'),G,order=1,mode='nearest').astype('f4')
            s25=U(S25);t25=U(T25);tr=(U((M25[:]<-100) if 0 else M25)<-100);t25=np.where(tr|(t25<-100),s25,t25);S=np.where((S<-100)|~np.isfinite(S)|(np.abs(S-s25)>400),s25,S);o=np.array(O[Y0:Y1,X0:X1]);X=(np.arange(X0,X1)-cx)[None].repeat(Y1-Y0,0).astype('f4');Y=-(np.arange(Y0,Y1)-cy)[:,None].repeat(X1-X0,1).astype('f4')
            P,N,C=bloc(S.astype('f4'),o,t25,X,Y);i=slice(m,m+B+st,st);P,N,C=P[i,i],N[i,i],C[i,i]
            k=P.shape[0]-1;q=((np.arange(k)*st+.5)/2.5).astype(int).clip(0,199);cc=v[q][:,q];az=np.degrees(np.arctan2(P[:-1,:-1,0],P[:-1,:-1,1]))%360;cc&=(az>a0)&(az<a1)
            if cc.any(): ajoute(R,P,N,C,cc)
    # le proche : grille à 1 m déjà faite
    Sp=np.load('pres_S.npy',mmap_mode='r');Tp=np.load('pres_mnt.npy',mmap_mode='r');Op=np.load('pres_ort.npy',mmap_mode='r');x2,y2=bx-1000,by+2500;c2,d2=(cam[0]-x2)-.5,(y2-cam[1])-.5
    if not os.path.exists('Vp.npy'):
        src=open('scene1.py').read();E=dict(np=np,nb=nb,math=math);exec(src[src.index('@nb.njit'):src.index('def lisse')],E);from scipy.ndimage import binary_dilation as bd;Q=bd(E['vis'](np.array(Sp),c2,d2,cam[2],1.,74,186,14000,2300.,.0009).astype(bool),iterations=2);np.save('Vp.npy',Q)
    Vp=np.load('Vp.npy',mmap_mode='r')
    for b in range(10):
        for a in range(10):
            X0,Y0=max(0,a*B-m),max(0,b*B-m);X1,Y1=min(5000,a*B+B+m+1),min(5000,b*B+B+m+1);X=(np.arange(X0,X1)-c2)[None].repeat(Y1-Y0,0).astype('f4');Y=-(np.arange(Y0,Y1)-d2)[:,None].repeat(X1-X0,1).astype('f4');az=np.degrees(np.arctan2(X,Y))%360;r=np.hypot(X,Y);v=np.array(Vp[Y0:Y1,X0:X1])&(az>a0)&(az<a1)&(r<2250)
            v[:a*0+(b*B-Y0)]=0;v[b*B+B-Y0:]=0;v[:,:a*B-X0]=0;v[:,a*B+B-X0:]=0
            if v.sum()<20: continue
            S=np.array(Sp[Y0:Y1,X0:X1]);T=np.array(Tp[Y0:Y1,X0:X1]);P,N,C=bloc(S,np.array(Op[Y0:Y1,X0:X1]),np.where(T<-100,S,T),X,Y);ajoute(R,P,N,C,v[:-1,:-1])
    K={k:np.concatenate(R[k]) for k in ("v","N","c","f")};np.savez(so,**K);print('fins',R.get('f5'),so,K['v'].shape,K['f'].shape,round(time.time()-t0),flush=True)
if __name__=='__main__': secteur(float(sys.argv[1]),float(sys.argv[2]),sys.argv[3])
