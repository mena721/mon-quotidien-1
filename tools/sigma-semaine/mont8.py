# python mont.py id W : relief fin (50 cm près, 1 ou 2 m loin selon la taille d'un point d'image) d'une montagne vue d'un point -> d/<id>/m.npz, m_ombre.npz, cadre.json
import sys,os,json,math,time;k_=sys.argv[1];W=int(sys.argv[2]);sys.path.insert(0,'../v3');A_=os.getcwd();os.chdir('../v3')
import numpy as np,numba as nb,geo
src=open('scene3.py').read();G_={};exec(src[:src.index('def fin(')],G_);os.chdir(A_)
from prend import une,S as MNS,T as MNT,O as ORT,R as RGE
from esq import donnees
from lieux import L
import concurrent.futures as cf
from scipy.ndimage import map_coordinates as mc,binary_dilation as bd
t0=time.time();DW=os.environ.get('DW','dw');q=json.load(open('choix.json'))[k_];P=5.;Z,C,x0,y1=donnees(k_);N=Z.shape[0];os.makedirs(f'{DW}/{k_}',exist_ok=True)
f=lambda lo,la:(lambda x,y:((x-x0)/P,(y1-y)/P))(*map(float,geo.l93(lo,la)))
def haut(i,j,R): w=Z[j-R:j+R,i-R:i+R];b,a=np.unravel_index(w.argmax(),w.shape);return i-R+a,j-R+b
si,sj=haut(*map(int,f(*(q.get('s') or L[k_][1]))),60);vi,vj=haut(*map(int,f(*q['v'])),max(1,int(q['r']/P)));zc=float(Z[vj,vi])+12+q['pl']
az=math.degrees(math.atan2(si-vi,vj-sj))%360;d=math.hypot(si-vi,vj-sj)*P;el=math.degrees(math.atan2(Z[sj,si]-zc,d));c0_=q['ch'];FI=float(os.environ.get('FI','1'));LG=float(os.environ.get('LG','1.55'));ch=c0_*LG;sp=c0_*.74;e1=el+sp*q.get('ci',.27);e0=e1-sp;a0,a1=az-ch/2,az+ch/2
cx,cy=x0+(vi+.5)*P,y1-(vj+.5)*P   # l'œil, en Lambert 93
json.dump(dict(a0=a0,a1=a1,e0=e0,e1=e1,zc=zc,d=d,nom=L[k_][0],alt=float(Z[sj,si])),open(f'{DW}/{k_}/cadre.json','w'))
G_['cam']=np.array([cx,cy,zc]);G_['cx']=G_['cy']=0
@nb.njit(parallel=False,fastmath=True)
def vis(Z,i0,j0,zc,A,P,rm,t0_,r0=40.):
    n,m=Z.shape;V=np.zeros((n,m),np.uint8)
    for a in A:
        dx=math.sin(a);dy=-math.cos(a);r=r0;mx=t0_
        while r<rm:
            x=i0+.5+dx*r/P-.5;y=j0+.5+dy*r/P-.5;i=int(x);j=int(y)
            if i<1 or j<1 or i>=m-2 or j>=n-2: break
            u=x-i;v=y-j;z=(Z[j,i]*(1-u)+Z[j,i+1]*u)*(1-v)+(Z[j+1,i]*(1-u)+Z[j+1,i+1]*u)*v-r*r*6.6e-8;t=(z-zc)/r
            if t>mx-30./r:
                V[j,i]=1;V[j,i+1]=1;V[j+1,i]=1;V[j+1,i+1]=1
            if t>mx: mx=t
            r+=P*.45
    return V
A=np.radians(np.arange(a0-1.2,a1+1.2,.022));V=vis(np.where(Z<0,0,Z),vi,vj,zc,A,P,11000.,math.tan(math.radians(e0-1.5)),float(q.get('pr',40)));V=bd(V.astype(bool),iterations=5)
R=dict(v=[],N=[],c=[],f=[],n=0);B=100;m=60;px=math.radians(ch)/W
J=[(a,b) for b in range(N//B) for a in range(N//B) if V[b*B:b*B+B,a*B:a*B+B].sum()>=8]
CAL=dict(granite=(1,1,1,.0),brun=(1.12,.98,.82,.0),calcaire=(1.75,1.72,1.66,.75),sombre=(.82,.78,.76,.3))[q['ro']]
def lot(ab):
    a,b=ab;X0=x0+a*500.;Y1=y1-b*500.;r=max(60.,math.hypot(X0+250-cx,Y1-250-cy)-300);p=r*px;h=.5 if p<.8*FI else 1. if p<2.4*FI else 2.;n=int(round((500+2*m)/h));bb=(X0-m,Y1-500-m,X0+500+m,Y1+m);nt=248
    S=une(MNS,*bb,n,n,'image/x-bil;bits=32');T=une(MNT,*bb,nt,nt,'image/x-bil;bits=32');O=une(ORT,*bb,n,n,'image/jpeg');return a,b,h,S,T,O
print(k_,L[k_][0],'carreaux',len(J),'az',round(a0),round(a1),'el',round(e0,1),round(e1,1),flush=True)
with cf.ThreadPoolExecutor(6) as ex:
    for i in range(0,len(J),18):
        for a,b,h,S,T,O in ex.map(lot,J[i:i+18]):
            if O is None: continue
            n=int(round((500+2*m)/h));X0=x0+a*500.-m;Y1=y1-b*500.+m;xs=X0+(np.arange(n)+.5)*h;ys=Y1-(np.arange(n)+.5)*h
            U=lambda M_,x_,y_,pas,o=1:mc(M_,np.meshgrid((y_-ys)/pas-.5,(xs-x_)/pas-.5,indexing='ij'),order=o,mode='nearest').astype('f4')
            z5=U(np.where(Z<0,Z[Z>0].min(),Z),x0,y1,P);S=z5 if S is None else np.where((S<-100)|~np.isfinite(S)|(np.abs(S-z5)>400),z5,S).astype('f4')
            T=S if T is None else U(np.array(T),X0,Y1,(500+2*m)/T.shape[0]);T=np.where(T<-100,S,T)
            if h<=1:   # aiguilles d'un ou deux points au bord des parois : des erreurs du relevé, pas du rocher
                from scipy.ndimage import grey_opening
                gy,gx=np.gradient(T,h);og=grey_opening(S,size=(int((7 if q['ro']=='calcaire' else 3.5)/h)|1,)*2);S=np.where(bd(np.hypot(gx,gy)>1.1,iterations=int(4/h)),np.minimum(S,og+.8),S).astype('f4')
            X=(xs-cx)[None].repeat(n,0).astype('f4');Y=(ys-cy)[:,None].repeat(n,1).astype('f4')
            # la géologie : le granite des réglages d'origine, ou un calcaire plus clair
            p,no,c=G_['bloc'](S,O,T,X,Y,int(round(1/h)) if h<=1 else 1) if h<=1 else G_['bloc'](S,O,T,X,Y,1)
            roc=c[...,3:]>-.15;gl=(c[...,2:3]>c[...,:1]*1.25)&(c[...,2:3]>.45);g=c[...,:3];gm=g.mean(-1,keepdims=True);cal=(g*(1-CAL[3])+gm*CAL[3])*np.array(CAL[:3],'f4');c[...,:3]=np.where(roc&~gl,np.clip(cal,0,.62),g)
            k0=int(round(m/h));nn=int(500/h);I=slice(k0,k0+nn+1);p,no,c=p[I,I],no[I,I],c[I,I];v=np.kron(V[b*B:b*B+B,a*B:a*B+B],np.ones((int(P/h),)*2,bool)) if h<=1 else V[b*B:b*B+B,a*B:a*B+B][np.ix_((np.arange(nn)*h/P).astype(int),(np.arange(nn)*h/P).astype(int))]
            az_=(np.degrees(np.arctan2(p[:-1,:-1,0],p[:-1,:-1,1]))-az+180)%360-180;v=v&(np.abs(az_)<ch/2+1);
            if v.any(): G_['ajoute'](R,p,no,c,v)
        print(i,len(J),R['n']//1000,'k points',round(time.time()-t0),flush=True)
# l'horizon : relief à 25 m jusqu'à 45 km
n=1200;p=25.;FX,FY=cx-n*p,cy+n*p;F=np.full((2*n,2*n),-9999,'f4')
def g(ij): i,j=ij;return i,j,une(RGE,FX+i*p,FY-(j+n)*p,FX+(i+n)*p,FY-j*p,n,n,'image/x-bil;bits=32')
with cf.ThreadPoolExecutor(4) as ex:
    for i,j,z in ex.map(g,[(0,0),(n,0),(0,n),(n,n)]):
        if z is not None: F[j:j+n,i:i+n]=z
F=np.where(F<-100,0,F);Vf=vis(F.astype('f4'),n,n,zc,A,p,29500.,math.tan(math.radians(e0)));Vf=bd(Vf.astype(bool),iterations=2)[:-1,:-1];xs=(np.arange(2*n)-n+.5)*p;X,Y=np.meshgrid(xs,-xs);r=np.hypot(X,Y);IN=(X+cx>x0+30)&(X+cx<x0+N*P-30)&(Y+cy<y1-30)&(Y+cy>y1-N*P+30);Vf&=~(IN[:-1,:-1]&(r[:-1,:-1]<10800))
def loinfin(a,b):   # l'horizon par carrés de 2,5 km, au pas de 5 m (la vraie finesse du RGE ALTI), roche rugueuse et neige posée selon la pente
    vb=Vf[b*100:b*100+100,a*100:a*100+100]
    if not vb.any(): return
    m=100;h=5.;X0=FX+a*2500.;Y1=FY-b*2500.;n=int((2500+2*m)/h);S=une(RGE,X0-m,Y1-2500-m,X0+2500+m,Y1+m,n,n,'image/x-bil;bits=32');xs=X0-m+(np.arange(n)+.5)*h-cx;ys=Y1+m-(np.arange(n)+.5)*h-cy
    z=mc(F,np.meshgrid((FY-(ys+cy))/p-.5,((xs+cx)-FX)/p-.5,indexing='ij'),order=1,mode='nearest').astype('f4');S=z if S is None else np.where((S<-100)|(np.abs(S-z)>300),z,S).astype('f4')
    X=xs[None].repeat(n,0).astype('f4');Y=ys[:,None].repeat(n,1).astype('f4');sm=G_['sm'];gf=G_['gf0'];gy,gx=np.gradient(gf(S,1.2),h);pe=np.degrees(np.arctan(np.hypot(gx,gy)));n1=G_['bru'](X,Y,70.,3.5);n2=G_['bru'](X,Y,24.,8.5);n3=G_['bru'](X,Y,11.,2.5);w=sm(pe,30,46)
    S2=S+w*(8.*(1-2*np.abs(n1))+6.*(1-2.2*np.abs(n2))+3.*n3);cr=gf(S,1.5)-gf(S,9.);lim=(50+5*n1+5*n2-np.clip(cr,-9,9)*1.4)*sm(S+60*n1,900,1500)
    P_=np.stack([X,Y,S2],-1).astype('f4');fo=(1-sm(S+80*n1,1500,1900))[...,None];co=np.array([.165,.150,.138],'f4')*CAL[:3]*(1+.22*n2[...,None]+.12*n3[...,None])*(1-fo)+np.array([.035,.045,.032],'f4')*fo
    k=slice(m//5,m//5+501);G_['ajoute'](R,P_[k,k],G_['normale'](P_)[k,k],np.concatenate([np.clip(co,.01,.6),(lim/100)[...,None]],-1).astype('f4')[k,k],np.kron(vb,np.ones((5,5),bool)))
Vf=np.pad(Vf,((0,1),(0,1)));print('horizon',int(Vf.sum()),flush=True)
for b in range(24):
    for a in range(24): loinfin(a,b)
print('horizon fait',R['n']//1000,round(time.time()-t0),flush=True)
K={k:np.concatenate(R[k]) for k in('v','N','c','f')};np.savez(f'{DW}/{k_}/m.npz',**K);print('maillage',K['v'].shape,K['f'].shape,round(time.time()-t0),flush=True)
# pour les ombres : tout le relief à 15 m, un peu plus bas
from scipy.ndimage import minimum_filter
s=minimum_filter(np.where(Z<0,Z[Z>0].min(),Z),9)[::3,::3];X,Y=np.meshgrid(x0+(np.arange(s.shape[1])*3+.5)*P-cx,y1-(np.arange(s.shape[0])*3+.5)*P-cy);v=np.stack([X,Y,s-6-(X*X+Y*Y)*6.6e-8-zc],-1).astype('f4').reshape(-1,3);h_,w_=s.shape;i=np.arange(h_*w_).reshape(h_,w_);np.savez(f'{DW}/{k_}/m_ombre.npz',v=v,f=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4).astype('i4'))
