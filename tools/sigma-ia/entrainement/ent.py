# entraînement : une couche apprise par-dessus l'œil gelé, en partant de ce que disent les mots
import numpy as np,json,glob,collections,sys
sys.path.insert(0,'../ial')
B=[l.split('|') for l in open('../ial/base.txt').read().split('\n')];L=[b[1] for b in B];N=len(L);K=N+5  # K : plats, puis -1..-5
z=np.load('../ial/emb.npz');E,I=z['E'],z['I'];G=np.array([float(b[3] or 0) for b in B]);niv=lambda x:0 if x<1 else 1 if x<5 else 2 if x<10 else 3
col=lambda i:i if i>=0 else N-1-i
nor=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True)
PATES={m for m,(c,x) in json.load(open('map.json')).items() if x=='Pasta'}
def charge():
    X={}
    for f in glob.glob('tr/*.npz'):
        try: d=np.load(f)
        except Exception: continue
        V=nor(nor(d['R']).sum(1))
        for n,v in zip(d['N'],V): X[str(n)]=v
    return X
def texte(V):
    P=V@E.T*100;T=np.full((len(V),K),-99.,'f4')
    for k,i in enumerate(I): T[:,col(i)]=np.maximum(T[:,col(i)],P[:,k])
    T[T<-50]=0  # plats sans description : jamais proposés par les mots
    return T
VIDE=np.array([c not in {col(i) for i in I} for c in range(K)])
def etiquettes():
    Y={};C=json.load(open('choix.json'));neg={}
    for s in('train','val','test'):
        for l in open(s+'.lst'):
            i,m=l.strip().split(',')
            if m in('/m/01g317','/m/0bt9lr','/m/01yrx'): neg.setdefault(i,set()).add(-1)
            elif m in('/m/0k4j','/m/01c648','/m/04bcr3','/m/025s3q0','/m/03scnj','/m/0c_jw'): neg.setdefault(i,set()).add(-2)
            if m=='/m/01c648': neg[i].add(-3)
    for g,s,i,c in C: Y[i]=(g,[col(x) for x in (c or sorted(neg.get(i,[])))])
    # une photo « pâtes » peut être nature ou en sauce ; mêmes tolérances que pour un humain
    PT=set()
    for s in('train','val','test'):
        for l in open(s+'.lst'):
            i,m=l.strip().split(',')
            if m in PATES and i in Y: PT.add(i)
    for i in PT: Y[i]=(Y[i][0],sorted(set(Y[i][1])|{L.index('Pâtes en sauce'),L.index('Féculents')}))
    for c,n,t,k in json.load(open('emb.json')): Y[n]=('note' if int(c)%5==0 else 'train',[col(-4)] if t=='etiq' else [col(-5)]+([k] if k is not None else []))
    return {k:v for k,v in Y.items() if v[1]}
def jeu(X,Y,q):
    n=[k for k in X if k in Y and Y[k][0]==q];M=np.zeros((len(n),K),bool)
    for a,k in enumerate(n): M[a,Y[k][1]]=1
    return np.array([X[k] for k in n],'f4'),M,n
def sm(S): S=S-S.max(1,keepdims=True);S=np.exp(S);return S/S.sum(1,keepdims=True)
def apprend(V,M,reg,s=1.,it=260,lr=.03,eq=.5):
    T=texte(V)*s;T[:,VIDE]=T[:,~VIDE].min(1,keepdims=True);n=M.sum(0);w=(M/np.maximum(n,1)**eq).sum(1)/M.sum(1);w/=w.mean()
    W=np.zeros((K,512),'f4');b=np.zeros(K,'f4');m=[0,0];v=[0,0]
    for t in range(1,it+1):
        P=sm(T+V@W.T*10+b);Q=P*M;Q/=np.maximum(Q.sum(1,keepdims=True),1e-9);D=(P-Q)*w[:,None]/len(V)
        for j,(g,x) in enumerate(((D.T@V*10+reg*W,W),(D.sum(0)+reg*.1*b,b))):
            m[j]=.9*m[j]+.1*g;v[j]=.999*v[j]+.001*g*g;x-=lr*(1+np.cos(np.pi*t/it))/2*(m[j]/(1-.9**t))/(np.sqrt(v[j]/(1-.999**t))+1e-8)
    return W,b,s
def score(V,H=None):
    T=texte(V)
    if H is None: T[:,VIDE]=-99;return T
    W,b,s=H;T*=s;T[:,VIDE]=T[:,~VIDE].min(1,keepdims=True);return T+V@W.T*10+b
def note(S,M):
    o=S.argsort(1)[:,::-1];r=np.take_along_axis(M,o,1);pl=M[:,:N].any(1);su=[]
    for k in np.where(pl&~M[:,N:].any(1))[0]:
        p=o[k,0];su.append(p<N and niv(G[p]) in {niv(G[c]) for c in np.where(M[k,:N])[0]})
    return 'juste %.1f  dans 4 %.1f  sucre %.1f'%(r[pl][:,0].mean()*100,r[pl][:,:4].any(1).mean()*100,np.mean(su)*100)+'  hors plat %.1f'%(r[~pl][:,0].mean()*100 if (~pl).any() else 0)
def f101():
    src=open('../ial/mes.py').read();g={'L':L};exec(src[src.index('C=dict('):src.index("for v in C")],g);C=g['C'];VV=[];MM=[]
    for f in('v8','v9'):
        d=np.load(f'../ial/{f}.npz');VV.append(nor(nor(d['R']).sum(1)))
        for x in d['F']: m=np.zeros(K,bool);m[[L.index(y) for y in C[x.split('/')[-2]].split('/')]]=1;MM.append(m)
    return np.concatenate(VV).astype('f4'),np.array(MM)
if __name__=='__main__':
    X=charge();Y=etiquettes();V,M,_=jeu(X,Y,'train');Vn,Mn,_=jeu(X,Y,'note');F,MF=f101();print(len(V),'photos apprises,',len(Vn),'de note')
    print('avant   Open Images:',note(score(Vn),Mn));print('avant   Food-101   :',note(score(F),MF))
    rg=np.random.default_rng(0);p=rg.permutation(len(V));a,c=p[len(p)//5:],p[:len(p)//5]
    for s in(.5,1.):
        for reg in(3e-6,1e-5,3e-5,1e-4,3e-4): H=apprend(V[a],M[a],reg,s);print(s,reg,'réglage',note(score(V[c],H),M[c]),flush=True)
