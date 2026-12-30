# python dev10.py id [moments|v] : les passes de lumière de dw/<id>/p8_* deviennent les neuf heures du jour -> sortie/<id>/<moment>.webp, et le chemin -> dw/<id>/ch.json
import sys,os,json,math,heapq,time
ARG=sys.argv[1:];sys.argv=['x'];M=os.path.dirname(os.path.abspath(__file__));V3=os.path.join(M,'../v3');os.chdir(V3);sys.path.insert(0,V3)
from dev9 import *
import couches as c6,OpenEXR
DW=os.environ.get('DW','dw');os.chdir(M);n=ARG[0];MO=ARG[1:] or ['aube','matin','midi','gouter','soir','veille','nuit'];SO=os.environ.get('SO','../s10/'+n);os.makedirs(SO,exist_ok=True)
C=json.load(open(f'{DW}/{n}/cadre.json'));Q=json.load(open('regl10.json')).get(n,{})
def lis(f):
    c,z,_=c6.lit(f'{DW}/{n}/{f}');return c,z
S0,z=lis('p8_s0');S1=lis('p8_s1')[0];S2=lis('p8_s2')[0];CI=lis('p8_c')[0];H,W=z.shape;ciel=z>50000
I_=[0,.02,.05,.10,.18,.30,.45,1.];YM=dict(nuit=[0,.07,.13,.19,.26,.35,.48,1.],veille=[0,.048,.098,.155,.23,.33,.465,1.],soir=[0,.024,.056,.106,.184,.302,.45,1.],aube=[0,.03,.066,.118,.195,.31,.455,1.])
# quel soleil, hauteur (degrés) pour sa force et sa couleur, part du soleil, part du ciel
L=dict(aube=(S2,5.,1.,1.),matin=(S2,22.,1.,1.),midi=(S1,38.,1.,1.),gouter=(S0,19.,1.,1.),soir=(S0,6.5,1.,1.),veille=(S0,0,0.,1.),nuit=(S1,34.,1.,1.))
def eclat(s,m):
    h={'midi':1.,'gouter':.6}.get(m)
    if not h: return s
    t=np.interp(s,[0,.3,.6,.84,1],[0,.295,.6+.03*h,.84+.085*h,1.]).astype('f4');l=t.mean(-1,keepdims=True);return np.clip(t*(1+np.array([-.004,.0,.022],'f4')*h*np.clip((l-.5)*2,0,1)),0,1)
i_=edt(gf(ciel.astype('f4'),.8)>.02,return_distances=False,return_indices=True);al=np.clip(1-gf(ciel.astype('f4'),.6),0,1)
el=np.radians(C['e1']-(np.arange(H)+.5)/H*(C['e1']-C['e0']))[:,None];zc=z*np.sin(el)+C['zc'];m_=np.where(ciel,0,z)
def moment(mo):
    ex,sat,fb,gc=c6.R[mo];wb=np.array(c6.WB[mo],'f4');s,h,ps,pc=L[mo];cs=c6.canaux(V3+'/fin/c_'+mo);S=np.stack([cs['ViewLayer.Combined.'+a] for a in 'RGB'],-1).astype('f4');hs=S.shape[0]
    air=np.median(S[int((50-13.5)/50*hs)],0)[None,None]*np.array([.92,1.,1.10],'f4');amb=S.reshape(-1,3).mean(0);da=dict(midi=.62,gouter=.45,matin=.5,soir=.3,aube=.2).get(mo,0)*Q.get('da',1.);amb=amb+(amb.mean()-amb)*da   # l'ombre d'un beau jour est bleue, pas électrique
    if h>0: q=math.exp(-.10/math.sin(math.radians(h+1.2)));co=np.array(c6.TEINTE.get(mo,(1,.60+.40*q**.75,.24+.76*q**1.6)),'f4');en=9.5*math.exp(-.16/math.sin(math.radians(h+1.2)))/math.pi
    else: co,en=np.zeros(3,'f4'),0
    k_=Q.get('k',{}).get(mo,1.);c=s*(en*ps*co)+CI*(amb*pc*1.25)
    od=(m_/95000.)*(.6+1.9*np.exp(-(zc.clip(600)-600)/1500.))*fb*Q.get('br',1.2);tr=np.exp(-od[...,None]*np.array([.62,.95,1.55],'f4'));out=(c*tr+air*(1-tr))*wb
    nc=~ciel;nc[int(H*.80):]=False;k=ex*k_*Q.get('ex',1.)*.18/np.exp(np.log(np.maximum(out[nc].mean(-1),1e-4)).mean())
    s=c6.ton(out[i_[0],i_[1]]*k,sat*Q.get('sa',1.),1.)
    if mo=='nuit': s=s*np.array([.86,.95,1.10],'f4')
    v_=dict(midi=.42,gouter=.34,matin=.32,soir=.12).get(mo,0)*Q.get('da',1.)
    if v_: l_=(s*np.array([.3,.59,.11],'f4')).sum(-1,keepdims=True);s=s+(l_*np.array([.97,1.,1.06],'f4')-s)*v_*np.clip((s[...,2:]-s[...,:1])/np.maximum(s[...,2:],1e-3)*2.2,0,1)   # les bleus trop vifs
    s=eclat(courbe(s.astype('f4'),YM.get(mo,I_),{'nuit':.6,'veille':.25}.get(mo,0)),mo);s=fin_(np.clip(s,0,1),al,f=(.30,.24));print(mo,'k',round(float(k),2),'lum',round(float(s[nc].mean()),3),flush=True);return s
LUM=np.array([.3,.59,.11],'f4')
def foyer(k,c):
    l=(c@LUM)[...,None]
    if k=='fa': c=(l+(c-l)*.60)*.80;return c*(1+.35*(c@LUM)[...,None])
    t=np.array;q=np.clip((l-.06)/.80,0,1);e=t([.040,.028,.034])*(1-q)+t([.70,.45,.34])*q;h=q*q*(3-2*q);return (e*(.35+.65*h))*.82+c*t([.62,.44,.38])*.18
def sauve(s,mo):
    im=Image.fromarray((np.dstack([np.clip(s,0,1),al])*255+.5).astype('u1'),'RGBA');w=int(os.environ.get('LA','5200'))
    if w!=W: im=im.resize((w,round(H*w/W)),1)
    im.save(f'{SO}/{mo}.webp',quality=int(os.environ.get('QU','90')),alpha_quality=95,method=4);print(mo,os.path.getsize(f'{SO}/{mo}.webp')//1024,'ko',flush=True)
if 'v' not in ARG:
    for mo in MO:
        s=moment(mo);sauve(s,mo)
        if mo=='nuit': sauve(foyer('fa',s),'fa')
        if mo=='soir': sauve(foyer('fb',s),'fb')
# ---------- le chemin : du bas à gauche au sommet, par la neige quand il y en a, sans sauter d'une crête à l'autre ----------
g=max(1,W//650);zz=z[::g,::g];cc=CI.mean(-1)[::g,::g];h,w=zz.shape;sk=zz>50000
def som():
    if 'so' in Q: return round(Q['so'][1]*h),round(Q['so'][0]*w)
    pr=(~sk)&(zz<C['d']*1.6);pr[:,:int(w*.22)]=False;pr[:,int(w*.78):]=False;y=np.where(pr.any(1))[0][0];return y+1,int(np.median(np.where(pr[y])[0]))
sy,sx=som();by,bx=Q.get('dep',[None,None])[::-1] if 'dep' in Q else (sy/h+.35,sx/w-.10);by,bx=round(by*h),round(bx*w)
while sk[by,max(0,bx-9)]: bx+=1
nz=gf(np.random.default_rng(5).random((h,w)),6);nz=(nz-nz.min())/np.ptp(nz);lc=np.log(np.maximum(gf(cc,1),1e-3));ne=np.clip((lc-np.percentile(lc[~sk],15))/(np.percentile(lc[~sk],85)-np.percentile(lc[~sk],15)),0,1)
b_=edt(~sk);co=1+2.2*(1-ne)+1.6*nz+3*np.exp(-b_/2.2);D=np.full((h,w),1e18);P=np.full((h,w),-1);D[by,bx]=0;T=[(0,by,bx)]
while T:
    d,y,x=heapq.heappop(T)
    if d>D[y,x]: continue
    if (y,x)==(sy,sx): break
    for j in(-1,0,1):
        for i in(-1,0,1):
            Y,X=y+j,x+i
            if (i or j) and 0<=Y<h and 0<=X<w and (not sk[Y,X] or (Y,X)==(sy,sx)):
                e=math.hypot(i,j)*(co[Y,X]+(1.5 if j>0 else 0))+min(60,120*abs(zz[Y,X]-zz[y,x])/zz[y,x])
                if d+e<D[Y,X]: D[Y,X]=d+e;P[Y,X]=y*w+x;heapq.heappush(T,(d+e,Y,X))
q=[(sx,sy)];y,x=sy,sx
while P[y,x]>=0: y,x=divmod(int(P[y,x]),w);q.append((x,y))
q=np.array(q[::-1],float);l=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];a=np.stack([gf(np.interp(np.linspace(0,l[-1],200),l,q[:,i]),2.6,mode='nearest') for i in(0,1)],1);a=a[np.linspace(0,199,30).round().astype(int)];a[-1]=(sx,sy-.5)
zd=C['zc']+float(zz[by,bx])*math.sin(math.radians(C['e1']-(by+.5)/h*(C['e1']-C['e0'])))
json.dump({'r':round(H/W,4),'sx':round((sx+.5)/w,4),'sy':round((sy-.5)/h,4),'b':round(zd/10)*10,'ch':[[round((x+.5)/w,4),round((y+.5)/h,4)] for x,y in a]},open(f'{DW}/{n}/ch.json','w'));print('chemin',(sx/w,sy/h),'depart',zd,flush=True)
