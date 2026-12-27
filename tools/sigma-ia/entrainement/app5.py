# les corrections de l'utilisateur par-dessus la nouvelle tête ; et à partir de quand dire « pas sûr »
from garde import *
d=np.load('tete.npz');H=(d['W'],d['b'],1.);F,MF=f101();n8=len(np.load('../ial/v8.npz')['F']);src=[x.split('/')[-2] for f in('v8','v9') for x in np.load(f'../ial/{f}.npz')['F']]
def jeux(V,M,Kc,k,t,ns,ng=12):
    T=score(V,H);T[:,VIDE]=-99;r=[];Kc=np.array(Kc);cl=sorted(set(Kc))
    for g in range(ng):
        rg=np.random.default_rng(g);mes=rg.choice(cl,12,replace=False);ex=[]
        for c in mes: i=np.where(Kc==c)[0];rg.shuffle(i);ex+=list(i[:ns])
        S=T.copy();y=M[ex].argmax(1)
        for q in set(y): v=np.sort(np.clip(V@V[np.array(ex)[y==q]].T-t,0,1),1)[:,::-1];S[:,q]+=k*(v[:,0]+.35*v[:,1:3].sum(1))
        te=np.setdiff1d(np.arange(len(V)),ex);ok=M[te,S[te].argmax(1)];o0=M[te,T[te].argmax(1)];m=np.isin(Kc[te],mes);r.append((o0[m].mean(),ok[m].mean(),o0[~m].mean(),ok[~m].mean()))
    return 'ses plats %.0f -> %.0f   les autres %.0f -> %.0f'%tuple(np.mean(r,0)*100)
for k,t in((8,.55),(14,.55),(20,.55),(14,.5),(20,.6)): print('v8',k,t,jeux(F[:n8],MF[:n8],src[:n8],k,t,3))
print('v9 14 .55',[jeux(F[n8:],MF[n8:],src[n8:],14,.55,n) for n in(1,2,3)])
X=charge();Y=etiquettes();Vn,Mn,_=jeu(X,Y,'note');V=np.concatenate([Vn,F]);M=np.concatenate([Mn,MF]);S=score(V,H);S[:,VIDE]=-99;P=sm(S);m=P.max(1);ok=M[np.arange(len(P)),P.argmax(1)]
for a,b in((0,.42),(.42,.5),(.5,.6),(.6,.7),(.7,.8),(.8,.9),(.9,1.01)): k=(m>=a)&(m<b);print('sûreté %.2f-%.2f : %.0f %% des photos, juste %.0f %%'%(a,b,k.mean()*100,ok[k].mean()*100))
# quelques empreintes pour vérifier que l'appli calcule pareil
