from cadre import *
def jeu(X,Y,q):
    n=[k for k in X if k in Y and Y[k][0]==q];M=np.zeros((len(n),K),bool)
    for a,k in enumerate(n): M[a,Y[k][1]]=1
    return np.array([X[k] for k in n],'f4'),M,n
def tout():
    X=lis('oi');Y=etiquettes();V,M,nt=jeu(X,Y,'train');Vn,Mn,nn=jeu(X,Y,'note');F,MF=f101();Xf=lis('f101');F=np.array([Xf[os.path.basename(x)[:-4]] for x in json.load(open('f101.json'))]);n8=len(np.load('../ial/v8.npz')['F']);ec=np.arange(len(Vn))%2==0
    return V,M,(Vn[ec],Mn[ec],F[:n8],MF[:n8]),(Vn[~ec],Mn[~ec],F[n8:],MF[n8:]),(nt,nn)
if __name__=='__main__':
    V,M,A,Z,_=tout();print(len(V),len(A[0]),len(Z[0]))
    for n,J in(('A',A),('Z',Z)): print(n,'variées:',fmt(note(texte(J[0]),J[1])),' | resto:',fmt(note(texte(J[2]),J[3])))
