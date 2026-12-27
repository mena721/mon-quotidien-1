# deux remèdes à l'oubli : trier les photos douteuses (rang du vrai plat selon les mots), et rester proche de ce que l'IA savait (kd)
from ent import *
def app(V,M,reg,seuil=.5,kd=0.,it=130,lr=.05,eq=.5,tau=1.,rang=0,mode='kd'):
    T=texte(V);T[:,VIDE]=T[:,~VIDE].min(1,keepdims=True)
    if rang:
        o=(-T).argsort(1).argsort(1);r=np.where(M,o,999).min(1);k=(r<rang)|(M[:,VIDE].any(1));V,M,T=V[k],M[k],T[k]
    P0=sm(T/tau);n=M.sum(0);w=(M/np.maximum(n,1)**eq).sum(1)/M.sum(1);w/=w.mean();W=np.zeros((K,512),'f4');b=np.zeros(K,'f4');m=[0,0];v=[0,0]
    if mode=='permis': M=M|((P0>=P0.max(1,keepdims=True))&(P0>seuil)&M[:,:N].any(1)[:,None])
    for t in range(1,it+1):
        P=sm(T+V@W.T*10+b);Q=P*M;Q/=np.maximum(Q.sum(1,keepdims=True),1e-9);D=((P-Q)+kd*(P-P0))*w[:,None]/len(V)/(1+kd)
        for j,(g,x) in enumerate(((D.T@V*10+reg*W,W),(D.sum(0)+reg*.1*b,b))):
            m[j]=.9*m[j]+.1*g;v[j]=.999*v[j]+.001*g*g;x-=lr*(1+np.cos(np.pi*t/it))/2*(m[j]/(1-.9**t))/(np.sqrt(v[j]/(1-.999**t))+1e-8)
    return W,b
def prep():
    X=charge();Y=etiquettes();V,M,_=jeu(X,Y,'train');Vn,Mn,_=jeu(X,Y,'note');F,MF=f101();n8=len(np.load('../ial/v8.npz')['F']);ec=np.arange(len(Vn))%2==0
    return V,M,(Vn[ec],Mn[ec],F[:n8],MF[:n8]),(Vn[~ec],Mn[~ec],F[n8:],MF[n8:])
def sc(S,M):
    S=S.copy();S[:,VIDE]=-99;p=S.argmax(1);pl=M[:,:N].any(1);g=M[np.arange(len(M)),p][pl].mean()*100;su=np.mean([p[k]<N and niv(G[p[k]]) in {niv(G[c]) for c in np.where(M[k,:N])[0]} for k in np.where(pl&~M[:,N:].any(1))[0]])*100;return g,su,(M[np.arange(len(M)),p][~pl].mean()*100 if (~pl).any() else 0)
fmt=lambda J,H:'libres %.1f sucre %.1f hors %.1f | resto %.1f sucre %.1f'%(*sc(score(J[0],H),J[1]),*sc(score(J[2],H),J[3])[:2])
if __name__=='__main__':
    V,M,A,Z=prep()
    for nom,kw in json.loads(sys.argv[1]):
        r=kw.pop('reg',1e-5)
        W,b=app(V,M,r,**kw)
        for l in(.6,.8,1.): print(nom,l,fmt(A,(W*l,b*l,1.)),flush=True)
