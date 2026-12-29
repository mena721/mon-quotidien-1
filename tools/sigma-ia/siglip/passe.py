# des 512 nombres de l'ancien œil aux 768 du nouveau, appris sur les photos vues par les deux
from cadre import *
os.chdir(R_+'oi');A=V0.charge();os.chdir(R_+'sl');X=lis('oi');n=[k for k in X if k in A];print(len(A),len(X),len(n));rg=np.random.default_rng(0);rg.shuffle(n)
Q=np.array([A[k] for k in n],'f4');Y=np.array([X[k] for k in n],'f4');t=len(n)-1500
F,MF=f101();Xf=lis('f101');Yf=np.array([Xf[os.path.basename(x)[:-4]] for x in json.load(open('f101.json'))])
for r in (.3,1,3,10):
    W=np.linalg.solve(Q[:t].T@Q[:t]+r*np.eye(512),Q[:t].T@Y[:t]).T;P=nor(Q[t:]@W.T);Pf=nor(F@W.T)
    print(r,'cos',(P*Y[t:]).sum(1).mean(),'f101',(Pf*Yf).sum(1).mean(),'entre photos',np.abs(P@P.T-Y[t:]@Y[t:].T).mean())
W=np.linalg.solve(Q.T@Q+1*np.eye(512),Q.T@Y).T;e=np.abs(W).max(1)/127;w=np.round(W/e[:,None]).astype('i1');open('passe.bin','wb').write(e.astype('<f4').tobytes()+w.tobytes());print(os.path.getsize('passe.bin'),(nor(F@(w*e[:,None]).T)*Yf).sum(1).mean())
