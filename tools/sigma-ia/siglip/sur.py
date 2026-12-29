# à partir de quand dire « je ne suis pas sûr », et quand parler d'emballage
from garde2 import *
_,_,A,Z,_=tout();d=np.load('tete.npz');H=(d['W'],d['b'])
for n,V,M in(('variées',Z[0],Z[1]),('resto',Z[2],Z[3])):
    S=S_(V,H);S[:,VIDE]=-1e4;P=sm(S);m=P.max(1);p=P.argmax(1);ok=M[np.arange(len(P)),p];pl=p<N
    print(n,*['%.2f-%.2f: %.0f%% juste %.0f'%(a,b,((m>=a)&(m<b)&pl).sum()/pl.sum()*100,ok[(m>=a)&(m<b)&pl].mean()*100) for a,b in((0,.3),(.3,.4),(.4,.5),(.5,.6),(.6,.7),(.7,.8),(.8,.9),(.9,1.01))],sep='  ')
    for s in(.4,.5,.6,.7): k=(m>=s)&pl;print('  sûr >',s,'%.0f%% des plats, juste %.0f ; pas sûr juste %.0f, parmi 4 %.0f'%(k.sum()/pl.sum()*100,ok[k].mean()*100,ok[pl&~k].mean()*100,np.take_along_axis(M,(-S).argsort(1)[:,:4],1).any(1)[pl&~k].mean()*100))
V=np.concatenate([A[0],Z[0]]);M=np.concatenate([A[1],Z[1]]);S=S_(V,H);S[:,VIDE]=-1e4;P=sm(S);p=P.argmax(1);m=P.max(1);pl=M[:,:N].any(1)
for c,n in((N+3,'étiquette -4'),(N+4,'emballage -5')):
    for s in (0,.45,.6,.75): k=(p==c)&(m>s);print(n,s,k.sum(),'vrais %d, plats pris à tort %d'%(M[k][:,[N+3,N+4]].any(1).sum(),(pl&k&~M[:,N+3]&~M[:,N+4]).sum()))
