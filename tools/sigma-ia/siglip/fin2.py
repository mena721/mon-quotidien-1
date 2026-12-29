# choix des réglages sur une moitié des photos-tests, note sur l'autre, puis écriture des fichiers de l'appli
from garde2 import *
if __name__=='__main__':
    V,M,A,Z,_=tout();print('photos apprises',len(V));c=[];print('mots seuls A',dit(*bilan(A)),'%.1f'%val(*bilan(A)))
    for reg,rang,eq in ((3e-4,5,.5),(1e-3,5,.5),(3e-4,8,.5),(3e-4,5,.7)):
        W,b=app(V,M,reg,rang=rang,eq=eq,it=100)
        for l in (.6,.8,1.): x=bilan(A,(W*l,b*l));c.append((val(*x),reg,rang,eq,l,W*l,b*l));print(reg,rang,eq,l,dit(*x),'%.1f'%val(*x),flush=True)
    v,reg,rang,eq,l,W,b=max(c,key=lambda x:x[0]);print('CHOISI',reg,rang,eq,l)
    W10=W*10;e=np.abs(W10).max(1)/127+1e-12;q=np.round(W10/e[:,None]).astype('i1');Wq=(q*e[:,None]).astype('f4')/10
    print('NOTE Z mots  ',dit(*bilan(Z)));print('NOTE Z entraîné',dit(*bilan(Z,(Wq,b))))
    open('tete2.bin','wb').write(e.astype('<f4').tobytes()+b.astype('<f4').tobytes()+q.tobytes());np.savez('tete.npz',W=Wq,b=b)
    f=np.abs(E).max(1,keepdims=True)/127;Eq=np.round(E/f).astype('i1');Eq.tofile('mots2.bin');json.dump({'i':[int(i) for i in I]},open('mots2.json','w'),separators=(',',':'));print('mots',Eq.shape,os.path.getsize('mots2.bin'))
