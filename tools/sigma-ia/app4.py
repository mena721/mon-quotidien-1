from app import *
V,K=lire(sys.argv[1]);T=texte(V)*100;K=np.array(K);cl=sorted(set(K));Y=[C[k].split('/') for k in K]
def jeu(k,t,ng=12,nd=12,ns=3):
    r=[]
    for g in range(ng):
        rg=np.random.default_rng(g);mes=rg.choice(cl,nd,replace=False);ex=[]
        for c in mes: i=np.where(K==c)[0];rg.shuffle(i);ex+=list(i[:ns])
        S=T.copy();y=np.array([L.index(C[K[j]].split('/')[0]) for j in ex])
        for q in set(y): v=np.sort(np.clip(V@V[np.array(ex)[y==q]].T-t,0,1),1)[:,::-1];S[:,q]+=k*(v[:,0]+.35*v[:,1:3].sum(1))
        te=np.setdiff1d(np.arange(len(K)),ex);ok=np.array([L[S[j].argmax()] in Y[j] for j in te]);ok0=np.array([L[T[j].argmax()] in Y[j] for j in te]);m=np.isin(K[te],mes);r.append((ok0[m].mean(),ok[m].mean(),ok0[~m].mean(),ok[~m].mean()))
    return np.mean(r,0)*100
if __name__=='__main__':
    if len(sys.argv)>2: print(sys.argv[1],[(ns,'ses plats %.0f -> %.0f   les autres %.0f -> %.0f'%tuple(jeu(float(sys.argv[2]),float(sys.argv[3]),20,12,ns))) for ns in(1,2,3)])
    else:
        for t in(.5,.55,.6,.65):
            for k in(8,14,20,30): print(t,k,'ses plats %.0f -> %.0f   les autres %.0f -> %.0f'%tuple(jeu(k,t)))
