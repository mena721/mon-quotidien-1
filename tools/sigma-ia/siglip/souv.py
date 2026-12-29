# les corrections de l'utilisateur avec le nouvel œil : à partir de quelle ressemblance un souvenir compte
from garde2 import *
F,MF=f101();Xf=lis('f101');V=np.array([Xf[os.path.basename(x)[:-4]] for x in json.load(open('f101.json'))],'f4');n8=len(np.load('../ial/v8.npz')['F']);src=np.array([x.split('/')[-2] for f in('v8','v9') for x in np.load(f'../ial/{f}.npz')['F']])
a=np.fromfile('passe.bin','<f4',768);w=np.fromfile('passe.bin','i1',offset=3072).reshape(768,512);VM=nor(F@(w*a[:,None]).T)
H=None
if os.path.exists('tete.npz'): d=np.load('tete.npz');H=(d['W'],d['b'])
T0=S_(V,H);T0[:,VIDE]=-99
C=V@V.T;m=src[:,None]==src[None];np.fill_diagonal(m,0);h=~(src[:,None]==src[None]);print('ressemblance : même plat',np.percentile(C[m],[10,50,90]).round(2),'autres',np.percentile(C[h],[50,90,99]).round(2),'ancien souvenir : même',np.percentile((V@VM.T)[m],[10,50,90]).round(2),'autres',np.percentile((V@VM.T)[h],[50,90,99]).round(2))
def jeux_(k0,k1,k,t,ns,mem=V,ng=12,perso=None):
    s=src[k0:k1];X=V[k0:k1];Xm=mem[k0:k1];T=T0[k0:k1];Mx=MF[k0:k1];cl=sorted(set(s));r=[]
    for g in range(ng):
        rg=np.random.default_rng(g);mes=rg.choice(cl,12,replace=False);ex=[]
        for c in mes: i=np.where(s==c)[0];rg.shuffle(i);ex+=list(i[:ns])
        ex=np.array(ex);te=np.setdiff1d(np.arange(len(X)),ex);S=T.copy()
        if perso is None:
            y=Mx[ex].argmax(1)
            for q in set(y): v=np.sort(np.clip(X@Xm[ex[y==q]].T-t,0,1),1)[:,::-1];S[:,q]+=k*(v[:,0]+(.35*v[:,1:3].sum(1) if v.shape[1]>1 else 0))
            ok=Mx[te,S[te].argmax(1)];o0=Mx[te,T[te].argmax(1)]
        else:
            # plats à toi : hors de la liste
            z=np.stack([(X@Xm[ex[s[ex]==c]].T).max(1) for c in mes],1);b=z.argmax(1);pris=z.max(1)>perso;ok=np.array([(pris[i] and mes[b[i]]==s[i]) if s[i] in mes else not pris[i] for i in te]);o0=ok
        mm=np.isin(s[te],mes);r.append((o0[mm].mean(),ok[mm].mean(),o0[~mm].mean(),ok[~mm].mean()))
    return '%.0f>%.0f | %.1f>%.1f'%tuple(np.mean(r,0)*100)
if __name__=='__main__':
    for t in (.6,.65,.7,.75): print('seuil',t,*[f'force {k}: '+jeux_(0,n8,k,t,3) for k in (14,25,40)],sep='  ',flush=True)
    for q in (.7,.75,.8,.85): print('à toi',q,jeux_(0,n8,0,0,3,perso=q),' ancien souvenir',jeux_(0,n8,0,0,3,mem=VM,perso=q))
