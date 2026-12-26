# python couches.py moment : développe les couches (mo/<moment>/ ciel nu mont bru sap .webp)
import sys,numpy as np,math,os,importlib.util
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,zoom
sys.argv,av=[sys.argv[0]],sys.argv[1:]
import dev
from dev import *
from nu2 import nuage2
from piq import pique
def canaux(n):
    C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File(n+'.exr',separate_channels=True).parts];return C
def srgb(s): s=np.clip(s,0,1);return np.where(s<=.0031308,12.92*s,1.055*np.power(np.maximum(s,1e-6),1/2.4)-.055)
def ton(x,sat,con):
    y,I=agx(x);y=np.power(np.clip(y@I.T,0,1),2.2);s=srgb(y);lu=(s@np.array([.2126,.7152,.0722],'f4'))[...,None];s=np.clip(lu+(s-lu)*sat,0,1);return s*(1-con*.55)+(s*s*(3-2*s))*con*.55
# exposition, saturation, force de la brume, gain du ciel
WB.update(veille=(1.25,1.02,.80),midi=(.99,1,1.01),matin=(1.06,1,.93),gouter=(1.08,1,.90))
R=dict(soir=(1.3,1.2,1.,1.),nuit=(.50,.78,1.,.10),aube=(1.25,1.2,1.,.9),midi=(2.7,1.22,1.,1.25),matin=(2.1,1.2,1.,1.05),gouter=(2.1,1.2,1.,1.),veille=(.50,.62,1.,.8))
GN=dict(soir=2.1,aube=1.7,veille=1.2,nuit=.9,midi=2.4,matin=1.6,gouter=1.7)
F_='fin5/F_'
def fait(mo,A0=78,A1=182,E0=-22,E1=26,D='mo'):
    ex,sat,fb,gc=R[mo];os.makedirs(f'{D}/{mo}',exist_ok=True);c,z,_=lit(F_+mo);H,W=z.shape;ciel=z>50000
    az=np.radians(A0+(np.arange(W)+.5)/W*(A1-A0))[None];el=np.radians(E1-(np.arange(H)+.5)/H*(E1-E0))[:,None];A,h=SOL[mo];A=math.radians(A);h=math.radians(h);mu=np.cos(el)*np.cos(h)*np.cos(az-A)+np.sin(el)*np.sin(h)
    cs=canaux('fin/c_'+mo);S=np.stack([cs['ViewLayer.Combined.'+a] for a in 'RGB'],-1).astype('f4');hs,ws,_=S.shape
    ref=gf(S[int((50-13.5)/50*hs)],(ws/40,0));ref=np.stack([np.interp(np.linspace(0,ws-1,W),np.arange(ws),ref[:,k]) for k in range(3)],-1).astype('f4');air=ref[None]*np.array([.92,1.,1.10],'f4')
    zc=z*np.sin(el)+2528;m=np.where(ciel,0,z);od=(m/95000.)*(.5+1.9*np.exp(-(zc.clip(900)-900)/1500.))*fb;tr=np.exp(-od[...,None]*np.array([.62,.95,1.55],'f4'));g=.62;ph=(1-g*g)/np.power(1+g*g-2*g*mu,1.5)*.10
    out=c*tr+air*(1-tr)*(1+ph[...,None]*.6)
    # brouillard de vallée, pris dans le relief
    b,to,cv,L,sig,rm=1150,1800,.78,1000,.02,24000.;l=(math.sin(A)*math.cos(h),math.cos(A)*math.cos(h),math.sin(h));T_,S_,D_=nuage(np.where(ciel,1e6,z).astype('f4'),az[0].astype('f8'),el[:,0].astype('f8'),*l,b,to,cv,L,sig,2537.,0.,rm);T_,S_,D_=[gf(q,.6) for q in(T_,S_,D_)]
    q=math.exp(-.10/math.sin(h+.021)) if h>0 else 0;so=np.array(TEINTE.get(mo,(1,.60+.40*q**.75,.24+.76*q**1.6)),'f4')*(9.5*math.exp(-.16/math.sin(h+.021)) if h>0 else 0)/math.pi*.62;amb=air.mean((0,1))*1.15
    if h<=0:   # soleil couché : la lueur du couchant modèle les nuages
        h2=math.radians(24);l2=(math.sin(A)*math.cos(h2),math.cos(A)*math.cos(h2),math.sin(h2));S_=gf(nuage(np.where(ciel,1e6,z).astype('f4'),az[0].astype('f8'),el[:,0].astype('f8'),*l2,b,to,cv,L,sig,2537.,0.,rm)[1],.6)
        r_=S_/np.maximum(1-T_,1e-3);p_=np.percentile(r_[T_<.2],[3,97]);S_=np.clip((r_-p_[0])/(p_[1]-p_[0]),0,1.1)*(1-T_);print('veille',p_);so=amb*np.array([1.30,.92,.80],'f4')*.62;amb=amb*np.array([.86,.80,.80],'f4')*.52
    def cou(S_,T_,D_,mu,air):
        ph2=(1+.9*np.clip(mu,0,1)**6)[...,None];co=S_[...,None]*so*ph2+(1-T_)[...,None]*amb;td=np.exp(-(D_/95000.*1.1)[...,None]*np.array([.62,.95,1.55],'f4'));return co*td+air*(1-td)*(1-T_)[...,None]
    out=out*T_[...,None]+cou(S_,T_,D_,mu,air);wb=np.array(WB[mo],'f4');out=out*wb
    # même exposition pour toutes les couches
    k=ex*.18/np.exp(np.log(np.maximum(out[~ciel].mean(-1),1e-4)).mean())
    # bords : la couleur de la montagne déborde sous le détourage
    i=edt(gf(ciel.astype('f4'),.8)>.02,return_distances=False,return_indices=True);o2=out[i[0],i[1]];s=ton(o2*k,sat,1.);s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.35,0,1)
    al=np.clip((1-gf(ciel.astype('f4'),.7)),0,1)
    if mo=='nuit': s=s*np.array([.86,.95,1.10],'f4')
    for n_,w_,q_ in(('mont2',5200,83),('mont',3984,84)): pose(s,al,w_,round(w_*48/104),1.).save(f'{D}/{mo}/{n_}.webp',quality=q_,alpha_quality=95,method=6)
    # ciel
    x=S*wb*k*gc;y=ton(x,sat*.95,.7)
    if mo=='nuit': y=etoiles(y)
    y=np.array(Image.fromarray((np.clip(y,0,1)*255).astype('u1')).resize((1800,865),3)).astype('f4')/255 if mo!='nuit' else y
    y=y+np.random.default_rng(3).normal(0,.6/255,y.shape);Image.fromarray((np.clip(y,0,1)*255+.5).astype('u1')).save(f'{D}/{mo}/ciel.webp',quality=97,method=6)
    # nuages d'altitude, raccordés sur les bords : ils dérivent sans fin
    w2,h2=3000,960;ov=640;a2=np.radians(A0+(np.arange(w2+ov)+.5)/w2*(A1-A0));e2=np.radians(40-(np.arange(h2)+.5)/h2*36);cv2=dict(midi=.445,matin=.425,gouter=.465,soir=.475,aube=.465,veille=.465,nuit=.40)[mo]
    T2,S2,D2=nuage2(a2,e2,*l,4700.,5300.,cv2,1150.,.0075,2537.,60000.);T2,S2,D2=[gf(q,.45) for q in(T2,S2,D2)]
    mu2=np.cos(e2[:,None])*np.cos(h)*np.cos(a2[None]-A)+np.sin(e2[:,None])*np.sin(h);r2=np.stack([np.interp(np.linspace(0,ws*(1+ov/w2)-1,w2+ov)%ws,np.arange(ws),gf(S[int((50-13.5)/50*hs)],(ws/40,0),mode='wrap')[:,k_]) for k_ in range(3)],-1).astype('f4')[None]
    if h<=0: so=np.array([.9,.42,.40],'f4')*.02*(mo=='veille')
    C2=cou(S2,T2,D2,mu2,r2);fo=np.clip((e2-np.radians(5))/np.radians(9),0,1)*np.clip((np.radians(40)-e2)/np.radians(6),0,1);a=(1-T2);al2=a*fo[:,None];C2=C2/np.maximum(a,1e-3)[...,None];al2=np.dstack([C2*al2[...,None],al2]);f=np.linspace(0,1,ov)[None,:,None];F=al2[:,:w2].copy();F[:,:ov]=al2[:,:ov]*f+al2[:,w2:]*(1-f);co=F[...,:3]/np.maximum(F[...,3:],1e-3)
    s2=ton(co*wb*k*(gc**.5)*GN.get(mo,1.3),sat*.95,.8);s2*= (np.array([.8,.9,1.05]) if mo=='nuit' else 1);Image.fromarray((np.dstack([np.clip(s2,0,1),np.clip(F[...,3]*.96,0,1)])*255+.5).astype('u1'),'RGBA').save(f'{D}/{mo}/nu.webp',quality=74,alpha_quality=80,method=6)
    open('fin5/k_'+mo,'w').write(repr(float(k)));sapins(mo,D)
    print(mo,k,flush=True)
def sapins(mo,D='mo'):
    # sapins et neige du premier plan (rejouable seul : couches.py -s moment)
    ex,sat,fb,gc=R[mo];wb=np.array(WB[mo],'f4');k=float(open('fin5/k_'+mo).read())
    if os.path.exists('fin5/q_'+mo+'.exr'):
        C=canaux('fin5/q_'+mo);f=np.stack([C['ViewLayer.Combined.'+a] for a in 'RGBA'],-1).astype('f4');a=np.clip(f[...,3],0,1);i=edt(a<.35,return_distances=False,return_indices=True);p=(f[...,:3]/np.maximum(a,1e-3)[...,None])[i[0],i[1]];s=ton(p*wb*k,sat,1.);s=np.clip(s+(s-gf(s,(1.1,1.1,0)))*.3,0,1)
        if mo=='nuit': s=s*np.array([.86,.95,1.10],'f4')
        pose(s,a,4640,1856,.6).save(f'{D}/{mo}/sap.webp',quality=76,alpha_quality=88,method=6)
    print(mo,{f:os.path.getsize(f'{D}/{mo}/{f}')//1024 for f in os.listdir(f'{D}/{mo}')},flush=True)
def pose(s,al,w,h,f):   # réduit couleur et détourage séparément, puis rend le piqué à la taille finale
    rs=lambda a:np.asarray(Image.fromarray(a.astype('f4'),'F').resize((w,h),3),'f4')
    a=np.clip(rs(al),0,1);c=np.stack([rs(s[...,k]) for k in range(3)],-1);c=pique(np.clip(c,0,1),1-a,.30*f,.55*f);return Image.fromarray((np.dstack([c,a])*255+.5).astype('u1'),'RGBA')
def etoiles(y):   # étoiles rondes, dessinées à la finesse de l'écran ; mêmes positions que dans la 0.4
    e=1.75;H0,W0=1080,2246;H,W=round(H0*e),round(W0*e);q=np.linspace(1,0,H)[:,None,None]**.62
    y=np.broadcast_to(np.array([.128,.215,.375])*(1-q)+np.array([.022,.05,.125])*q,(H,W,3)).astype('f4');r=np.random.default_rng(11);n=5200;X=r.random(n)*W0;g=50*(1-np.sqrt(1-r.random(n)*.98));Y=(50-g)/50*H0;v=np.minimum(1.,.045*(1-r.random(n))**-.62)
    X2=np.arange(W0)[None];Y2=np.arange(H0)[:,None];band=np.exp(-((Y2-(H0*.62-(X2-W0*.5)*.62))/150.)**2);nz=gf(r.random((H0,W0)),18);nz=(nz-nz.min())/np.ptp(nz);n2=gf(r.random((H0,W0)),5);n2=(n2-n2.min())/np.ptp(n2)
    y=y+zoom(band*(.25+.75*nz)*(.6+.4*n2)*.075,(H/H0,W/W0),order=1)[:H,:W,None]*np.array([.86,.92,1.1]);k=r.random(9000);bx=r.random(9000)*W0;by=H0*.62-(bx-W0*.5)*.62+r.normal(0,85,9000);S=np.zeros((H,W,3),'f4');yy,xx=np.mgrid[-5:6,-5:6]
    for x_,y_,v_ in list(zip(X,Y,v))+[(a,b,.02+.05*c**4) for a,b,c in zip(bx,by,k)]:
        x_*=e;y_*=e;i,j=int(y_),int(x_)
        if 5<=i<H-6 and 5<=j<W-6:
            t=r.random();c=np.array([1,.93,.84]) if t<.25 else np.array([.84,.91,1]) if t>.6 else np.ones(3);d=(yy+.5-(y_-i))**2+(xx+.5-(x_-j))**2;sg=.62+.45*v_
            S[i-5:i+6,j-5:j+6]+=(np.exp(-d/(2*sg*sg))*v_*1.35+np.exp(-d/9.)*max(v_-.3,0)*.16)[...,None]*c
    ex=np.clip((H-np.arange(H))/H/.16,0,1)[:,None,None];return y+S*ex
if __name__=='__main__':
    if av[0]=='-s': [sapins(m) for m in av[1:]]
    else: [fait(m) for m in av]
