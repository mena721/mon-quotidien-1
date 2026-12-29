# cadre commun : étiquettes, scores et notes, pour l'ancien œil (512) comme pour le nouveau (768)
import numpy as np,json,glob,collections,sys,os
R_=os.environ.get('ATELIER','./')
B=[l.split('|') for l in open(R_+'ial/base.txt').read().split('\n')];L=[b[1] for b in B];N=len(L);K=N+5
G=np.array([float(b[3] or 0) for b in B]);niv=lambda x:0 if x<1 else 1 if x<5 else 2 if x<10 else 3
nor=lambda a:a/np.linalg.norm(a,axis=-1,keepdims=True)
col=lambda i:i if i>=0 else N-1-i
os.chdir(R_+'oi');sys.path[:0]=[R_+'oi',R_+'ial'];import ent as V0;sys.path[:2]=[];os.chdir(R_+'sl')
def etiquettes():
    os.chdir(R_+'oi');Y=V0.etiquettes();os.chdir(R_+'sl');return Y
def f101():
    os.chdir(R_+'oi');F,M=V0.f101();os.chdir(R_+'sl');return F,M
def lis(d):
    X={}
    for f in sorted(glob.glob(d+'/*.npz')):
        if f.endswith('.t.npz'): continue
        z=np.load(f);v=nor(nor(z['R'].astype('f4')).sum(1))
        for n,x in zip(z['N'],v): X[str(n)]=x
    return X
z=np.load('emb.npz');E,I=z['E'],z['I'];VIDE=np.array([c not in {col(i) for i in I} for c in range(K)])
def texte(V,E=E,I=I,s=100.):
    P=V@E.T*s;T=np.full((len(V),K),-999.,'f4')
    for k,i in enumerate(I): T[:,col(i)]=np.maximum(T[:,col(i)],P[:,k])
    m=T>-900;T[:,~m.any(0)]=T[:,m.any(0)].min(1,keepdims=True)-1;return T
def sm(S): S=S-S.max(1,keepdims=True);S=np.exp(S);return S/S.sum(1,keepdims=True)
def note(S,M,vide=1):
    S=S.copy()
    if vide: S[:,VIDE]=-1e4
    o=S.argsort(1)[:,::-1];r=np.take_along_axis(M,o,1);pl=M[:,:N].any(1);su=[]
    for k in np.where(pl&~M[:,N:].any(1))[0]: p=o[k,0];su.append(p<N and niv(G[p]) in {niv(G[c]) for c in np.where(M[k,:N])[0]})
    return dict(juste=r[pl][:,0].mean()*100,quatre=r[pl][:,:4].any(1).mean()*100,sucre=np.mean(su)*100,hors=r[~pl][:,0].mean()*100 if (~pl).any() else 0)
fmt=lambda d:'  '.join(f'{k} {v:.1f}' for k,v in d.items())
