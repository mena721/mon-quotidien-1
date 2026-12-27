from garde import *
V,M,A,Z=prep();c=[]
for r in(1e-4,3e-4):
    W,b=app(V,M,r,mode='permis',rang=5,seuil=.4)
    for l in(.8,1.):
        x=(W*l,b*l,1.);a=sc(score(A[0],x),A[1]);q=sc(score(A[2],x),A[3]);v=a[0]+a[1]+q[0]+q[1]+.3*a[2];c.append((v,r,l,x));print('choix',r,l,'%.1f'%v,fmt(A,x),flush=True)
v,r,l,(W,b,_)=max(c,key=lambda x:x[0]);print('CHOISI',r,l)
# en entiers sur 8 bits, comme dans l'appli
W10=W*10;e=np.abs(W10).max(1)/127+1e-12;q=np.round(W10/e[:,None]).astype('i1');Wq=(q*e[:,None]).astype('f4')/10;H=(Wq,b,1.)
print('NOTE avant',fmt(Z,None));print('NOTE apres',fmt(Z,H));print('dans 4 : libres',note(score(Z[0]),Z[1]),'->',note(score(Z[0],H),Z[1]));print('dans 4 : resto',note(score(Z[2]),Z[3])[:24],'->',note(score(Z[2],H),Z[3])[:24])
open('tete1.bin','wb').write(e.astype('<f4').tobytes()+b.astype('<f4').tobytes()+q.tobytes());np.savez('tete.npz',W=Wq,b=b)
for n,(X_,M_) in(('libres',Z[:2]),('resto',Z[2:])):
    for nm,S in(('avant',score(X_)),('apres',score(X_,H))):
        P=sm(np.where(VIDE,-99,S));m=P.max(1);ok=M_[np.arange(len(P)),P.argmax(1)];print(n,nm,'sûr > .42 : %.0f %% des photos, juste %.0f %% ; pas sûr : juste %.0f %%'%((m>.42).mean()*100,ok[m>.42].mean()*100,ok[m<=.42].mean()*100))
print('personne/pièce prises pour un plat, plats refusés :',*[('%.1f %.1f'%((S[~Z[1][:,:N].any(1)&Z[1][:,N:N+3].any(1)].argmax(1)<N).mean()*100 if 0 else 0,0)) for S in()])
for nm,H_ in(('avant',None),('apres',H)):
    S=score(Z[0],H_);S[:,VIDE]=-99;p=S.argmax(1);h=Z[1][:,N:N+3].any(1)&~Z[1][:,:N].any(1);pl=Z[1][:,:N].any(1)&~Z[1][:,N:].any(1);R=score(Z[2],H_);R[:,VIDE]=-99;print(nm,'sans nourriture pris pour un plat %.1f %%, plats refusés %.1f %%, resto refusés %.1f %%'%((p[h]<N).mean()*100,(p[pl]>=N).mean()*100,(R.argmax(1)>=N).mean()*100))
