# apprendre des corrections : quelques photos notées par l'utilisateur suffisent-elles ? réglé sur v8, vérifié sur v9
import numpy as np,sys,itertools
src=open('mes.py').read();L=[l.split('|')[1] for l in open('base.txt').read().split('\n')];exec(src[src.index('C=dict('):src.index("o=ort.Session")])
z=np.load('emb.npz');E,I=z['E'],z['I'];N=len(L);niv=lambda x:0 if x<1 else 1 if x<5 else 2 if x<10 else 3
def lire(f):
    d=np.load(f);R=d['R'];R=R/np.linalg.norm(R,axis=2,keepdims=True);V=R.sum(1);return V/np.linalg.norm(V,axis=1,keepdims=True),[x.split('/')[-2] for x in d['F']]
def texte(V): P=V@E.T;T=np.full((len(V),N),-9.);[np.maximum.at(T,(slice(None),i),P[:,k]) if 0 else T.__setitem__((slice(None),i),np.maximum(T[:,i],P[:,k])) for k,i in enumerate(I) if i>=0];return T
def essai(V,K,n,a,t,gr=0):
    T=texte(V)*100;cl=sorted(set(K));rg=np.random.default_rng(gr);ex=[];te=[]
    for c in cl:
        i=[j for j,k in enumerate(K) if k==c];rg.shuffle(i);ex+=i[:n];te+=i[n:]
    y=np.array([L.index(C[K[j]].split('/')[0]) for j in ex],int);S=T[te].copy()
    if n:
        s=V[te]@V[ex].T
        for q in range(len(ex)): S[:,y[q]]=np.maximum(S[:,y[q]],T[te][:,y[q]]+a*np.clip(s[:,q]-t,0,1)*100)
    p=S.argmax(1);b=[C[K[j]].split('/') for j in te];return np.mean([L[x] in y_ for x,y_ in zip(p,b)])*100,np.mean([any(niv(G[L[x]])==niv(G[w]) for w in y_) for x,y_ in zip(p,b)])*100
if __name__=='__main__':
    V,K=lire('v8.npz');print('sans rien apprendre',essai(V,K,0,0,0));R=[]
    for a,t in itertools.product((.1,.15,.2,.3,.4,.6),(.45,.55,.6,.65,.7,.75)): R.append((np.mean([essai(V,K,1,a,t,g)[0] for g in range(3)]),a,t))
    R.sort(reverse=True);print(R[:5]);_,a,t=R[0]
    for n in(0,1,2,3): print(n,'photo(s) par plat :',np.round(np.mean([essai(V,K,n,a,t,g) for g in range(4)],0),1))
    s=V@V.T;k=np.array(K);m=k[:,None]==k[None];np.fill_diagonal(s,np.nan);print('ressemblance : même plat',np.nanpercentile(s[m],(10,50,90)).round(2),'autre plat',np.nanpercentile(s[~m],(50,99,99.9)).round(2))
