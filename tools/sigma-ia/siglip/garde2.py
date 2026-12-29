# apprentissage de la tête sur les traits de SigLIP 2, sans oublier ce que les mots savent déjà
from jeux import *
def app(V,M,reg,seuil=.4,rang=5,it=130,lr=.05,eq=.5,tau=1.):
    T=texte(V);T[:,VIDE]=T[:,~VIDE].min(1,keepdims=True)
    if rang:
        o=(-T).argsort(1).argsort(1);r=np.where(M,o,999).min(1);k=(r<rang)|(M[:,VIDE].any(1));V,M,T=V[k],M[k],T[k]
    P0=sm(T/tau);n=M.sum(0);w=(M/np.maximum(n,1)**eq).sum(1)/M.sum(1);w/=w.mean();W=np.zeros((K,V.shape[1]),'f4');b=np.zeros(K,'f4');m=[0,0];v=[0,0]
    M=M|((P0>=P0.max(1,keepdims=True))&(P0>seuil)&M[:,:N].any(1)[:,None])
    for t in range(1,it+1):
        P=sm(T/tau+V@W.T*10+b);Q=P*M;Q/=np.maximum(Q.sum(1,keepdims=True),1e-9);D=(P-Q)*w[:,None]/len(V)
        for j,(g,x) in enumerate(((D.T@V*10+reg*W,W),(D.sum(0)+reg*.1*b,b))):
            m[j]=.9*m[j]+.1*g;v[j]=.999*v[j]+.001*g*g;x-=lr*(1+np.cos(np.pi*t/it))/2*(m[j]/(1-.9**t))/(np.sqrt(v[j]/(1-.999**t))+1e-8)
    return W*tau,b*tau
S_=lambda V,H=None:texte(V)+(0 if H is None else V@H[0].T*10+H[1])
def bilan(J,H=None):
    a=note(S_(J[0],H),J[1]);r=note(S_(J[2],H),J[3]);return a,r
val=lambda a,r:a['juste']+a['sucre']+r['juste']+r['sucre']+.3*a['hors']+.5*(a['quatre']+r['quatre'])
dit=lambda a,r:'variées %.1f/%.1f/%.1f hors %.1f | resto %.1f/%.1f/%.1f'%(a['juste'],a['quatre'],a['sucre'],a['hors'],r['juste'],r['quatre'],r['sucre'])
if __name__=='__main__':
    import time
    V,M,A,Z,_=tout();print(len(V));print('mots',dit(*bilan(A)),'%.1f'%val(*bilan(A)))
    for reg in (1e-4,3e-4,1e-3):
        for tau in (1.,2.):
            t=time.time();W,b=app(V,M,reg,tau=tau)
            for l in (.4,.7,1.):
                x=bilan(A,(W*l,b*l));print(reg,tau,l,dit(*x),'%.1f'%val(*x),'%.0fs'%(time.time()-t),flush=True)
