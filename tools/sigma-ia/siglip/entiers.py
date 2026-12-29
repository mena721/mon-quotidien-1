# la note du modèle réduit (entiers), tel que l'appli l'utilise. entiers.py k : un quart du travail ; entiers.py note
import onnxruntime as ort,glob
from trait import sur
from garde2 import *
src=json.load(open('f101.json'));n8=len(np.load('../ial/v8.npz')['F']);X=lis('oi');Y=etiquettes();nn=[k for k in X if k in Y and Y[k][0]=='note'];oi=dict((os.path.basename(p)[:-4],p) for p in json.load(open('oi.json')))
F=[oi[k] for k in nn[1::2]]+src[n8:]
if sys.argv[1]!='note':
    k=int(sys.argv[1]);o=ort.SessionOptions();o.intra_op_num_threads=1;s=ort.InferenceSession('img8c.onnx',o);r=[]
    for p in F[k::4]: v=sur(p).astype('f4')/127.5-1;r.append(nor(sum(nor(s.run(None,{'x':x.transpose(2,0,1)[None]})[0][0]) for x in v)))
    np.save(f'ent{k}.npy',r)
else:
    V=np.zeros((len(F),768),'f4')
    for k in range(4): V[k::4]=np.load(f'ent{k}.npy')
    _,_,_,Z,_=tout();n=len(Z[0]);assert n+len(Z[2])==len(F);print('cos',(V[:n]*Z[0]).sum(1).mean(),(V[n:]*Z[2]).sum(1).mean())
    d=np.load('tete.npz');H=(d['W'],d['b']);f=np.abs(E).max(1,keepdims=True)/127;Eq=nor(np.round(E/f).astype('f4'));T=lambda V:texte(V,Eq)+V@H[0].T*10+H[1]
    print('entiers',dit(note(T(V[:n]),Z[1]),note(T(V[n:]),Z[3])))
