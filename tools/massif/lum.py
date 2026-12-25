import sys,time
from maille import *
from PIL import Image
d=np.load('pol.npz');ra,EE,NN=d['ra'],d['E'],d['N'];X,Y,Q,n,al=[d[k] for k in('X','Y','Q','n','al')];ao=np.load('ao.npy');Zf=np.load('Zf.npy')
@nb.njit(parallel=True,fastmath=True)
def ombre(X,Y,Q,n,Z,sx,sy,tz,k):   # sx,sy unité horizontale (pixels), tz pente du soleil ; ombre douce
    o=np.zeros(X.shape,np.float32)
    for i in nb.prange(X.shape[0]):
        for j in range(X.shape[1]):
            z=Q[i,j]+3;s=1.6;m=1.
            while s<1700:
                h=z+tz*s*10
                if h>4830:break
                e=(h-bil(Z,X[i,j]+sx*s,Y[i,j]+sy*s))/(s*10)*k
                if e<m:
                    m=e
                    if m<-1:break
                s+=max(.9,s*.016)
            m=min(1.,max(-1.,m));o[i,j]=.25*(1+m)*(1+m)*(2-m)
    return o
S={'matin':(98,24,(1,.87,.70),3.1,(.44,.60,.92),1.0,1.0),'midi':(218,33,(1,.955,.89),3.1,(.42,.58,.92),1.0,1.0),'gouter':(246,21,(1,.80,.55),3.2,(.42,.54,.86),.95,1.0),'soir':(258,6,(1,.43,.20),3.4,(.36,.38,.70),.80,1.05),'aube':(58,6,(1,.52,.42),2.6,(.38,.43,.74),.80,1.05),'veille':(268,14,(.62,.36,.5),.45,(.26,.34,.72),.85,.95),'nuit':(232,40,(.55,.70,1),.62,(.10,.16,.36),.55,.95)}
al=al.astype('f4');lu=al.mean(0);nei=np.clip((lu-.42)/.3,0,1);g=np.array([.985,1.0,1.02],'f4')[:,None,None]
alb=np.clip(al,0.01,1.25)*g;alb=np.where(nei>0,alb*(1-nei)+nei*np.clip(.55*alb+.42*1.0,0,1.02),alb*1.05)
# grain de la roche, calculé dans l'espace : il ne s'étire pas sur les parois
@nb.njit(parallel=True,fastmath=True)
def b3(x,y,z,f):
    o=np.empty(x.shape,np.float32)
    def h(a,b,c):
        v=(a*374761393+b*668265263+c*2147483647)&0xffffffff;v=((v^(v>>13))*1274126177)&0xffffffff;return ((v^(v>>16))&0xffff)/65535.
    for i in nb.prange(x.shape[0]):
        for j in range(x.shape[1]):
            X_=x[i,j]*f;Y_=y[i,j]*f;Z_=z[i,j]*f*1.25;a=int(math.floor(X_));b=int(math.floor(Y_));c=int(math.floor(Z_));u=X_-a;v=Y_-b;w=Z_-c;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w)
            o[i,j]=((h(a,b,c)*(1-u)+h(a+1,b,c)*u)*(1-v)+(h(a,b+1,c)*(1-u)+h(a+1,b+1,c)*u)*v)*(1-w)+((h(a,b,c+1)*(1-u)+h(a+1,b,c+1)*u)*(1-v)+(h(a,b+1,c+1)*(1-u)+h(a+1,b+1,c+1)*u)*v)*w
    return o-.5
def fb(f0,n,q=.6,sx=1.,sz=1.):
    s=np.zeros_like(EE);a=1.;f=f0
    for k in range(n): s+=a*b3(EE*sx,NN*sx,Q*sz,f);a*=q;f*=2.1
    return s
rug=fb(1/90,4);strie=1-2*np.abs(fb(1/70,3,.6,1.,.28))
# sur les parois, la neige tient dans les couloirs et sur les vires
tient=np.clip(.5+1.5*(n[2]-.60)+1.3*rug+.35*(strie-.55),0,1);tient=tient*tient*(3-2*tient)
roche=np.stack([.235+.10*rug,.215+.095*rug,.20+.085*rug])*(1+.35*(strie-.6));neige=np.stack([np.full_like(Q,.93),np.full_like(Q,.95),np.full_like(Q,.985)])*(1+.05*rug)
m=ra*np.clip((Q-2150)/500,0,1);mel=roche*(1-tient)+neige*tient;alb=alb*(1-.72*m)+mel*.72*m
# forêts : le grain des arbres
fo=np.clip((.26-lu)/.1,0,1)*np.clip((2100-Q)/250,0,1);alb*=1+fo*(b3(EE,NN,Q,1/13.)*1.3+b3(EE,NN,Q,1/29.)*.9)
nei=np.clip((alb.mean(0)-.42)/.3,0,1)
# petites bosses : on penche la normale avec le même grain
pas=9.;bz=fb(1/60,3);gx_=(b3(EE+pas,NN,Q,1/45.)-b3(EE-pas,NN,Q,1/45.));gy_=(b3(EE,NN+pas,Q,1/45.)-b3(EE,NN-pas,Q,1/45.));k_=.12+.95*ra
n=np.stack([n[0]-gx_*k_,n[1]-gy_*k_,n[2]]);n/=np.sqrt((n*n).sum(0));alb=np.clip(alb,.01,1.05).astype('f4');n=n.astype('f4')
def film(x): a,b,c,dd,e=2.51,.03,2.43,.59,.14;return np.clip((x*(a*x+b))/(x*(c*x+dd)+e),0,1)
for k in sys.argv[1:]:
    t=time.time();a,el,sc,si,kc,ki,ex=S[k];r=math.radians;sv=(math.sin(r(a))*math.cos(r(el)),math.cos(r(a))*math.cos(r(el)),math.sin(r(el)))
    nd=n[0]*sv[0]+n[1]*sv[1]+n[2]*sv[2];sh=ombre(X,Y,Q,n,Zf,math.sin(r(a)),-math.cos(r(a)),math.tan(r(el)),18. if k!='veille' else 3.)
    wr=.12*nei;dif=np.clip((nd+wr)/(1+wr),0,1)*sh
    c=np.zeros_like(alb);reb=(dif.mean()*.5+.25)
    for i in range(3): L=sc[i]*si*dif+kc[i]*ki*ao*(.75+.25*n[2])+(sc[i]*si*.10+kc[i]*ki*.18)*(1-ao)*.9;c[i]=alb[i]*L/3.0*1.02*ex
    y=film(c*.92);y=np.where(y<=.0031308,y*12.92,1.055*y**(1/2.4)-.055)
    im=Image.fromarray((y.transpose(2,1,0)*255+.5).astype('u1'))   # lignes = distance, colonnes = azimut
    from PIL import ImageFilter;im=im.filter(ImageFilter.UnsharpMask(1.6,70,0));im.save(f'l_{k}.webp',quality=74,method=5);import os;print(k,round(time.time()-t,1),os.path.getsize(f'l_{k}.webp')//1000,'ko')
