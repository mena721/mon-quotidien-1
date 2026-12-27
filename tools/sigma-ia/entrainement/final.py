# dosage choisi sur une moitié (libres A + resto v8), noté sur l'autre (libres B + resto v9)
from ent import *
X=charge();Y=etiquettes();V,M,_=jeu(X,Y,'train');Vn,Mn,_=jeu(X,Y,'note');F,MF=f101();n8=len(np.load('../ial/v8.npz')['F']);ec=np.arange(len(Vn))%2==0
A=(Vn[ec],Mn[ec],F[:n8],MF[:n8]);Z=(Vn[~ec],Mn[~ec],F[n8:],MF[n8:]);print(len(V),'photos apprises')
def sc(S,M):
    S=S.copy();S[:,VIDE]=-99;p=S.argmax(1);pl=M[:,:N].any(1);g=M[np.arange(len(M)),p][pl].mean()*100;su=np.mean([p[k]<N and niv(G[p[k]]) in {niv(G[c]) for c in np.where(M[k,:N])[0]} for k in np.where(pl&~M[:,N:].any(1))[0]])*100;return g,su,(M[np.arange(len(M)),p][~pl].mean()*100 if (~pl).any() else 0)
fmt=lambda J,H:'libres %.1f sucre %.1f hors plat %.1f | resto %.1f sucre %.1f'%(*sc(score(J[0],H),J[1]),*sc(score(J[2],H),J[3])[:2])
print('avant  choix:',fmt(A,None),'\navant  note :',fmt(Z,None),flush=True);best=None
for eq in(.5,.8):
  for reg in(3e-6,1e-5,5e-5,3e-4):
    W,b,_=apprend(V,M,reg,1.,it=130,lr=.05,eq=eq)
    for l in(.2,.3,.4,.5,.6,.8,1):
        H=(W*l,b*l,1.);a=sc(score(A[0],H),A[1]);r=sc(score(A[2],H),A[3]);v=a[0]+a[1]+r[0]+r[1]+.3*a[2]
        if best is None or v>best[0]: best=(v,eq,reg,l,H);print(eq,reg,l,'%.1f'%v,fmt(A,H),flush=True)
print('CHOISI',best[1:4],'\napres  note :',fmt(Z,best[4]));np.savez('tete.npz',W=best[4][0],b=best[4][1])
