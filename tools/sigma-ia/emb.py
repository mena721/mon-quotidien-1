# descriptions -> vecteurs (tour texte du modèle), puis mesure sur de vraies photos (Food-101, sert seulement au test)
import numpy as np,onnxruntime as ort,gzip,re,html,glob,json,sys,random
from PIL import Image
f=glob.glob('v/lib/python3*/site-packages/open_clip/bpe_simple_vocab_16e6.txt.gz')[0]
def b2u():
    bs=list(range(33,127))+list(range(161,173))+list(range(174,256));cs=bs[:];n=0
    for b in range(256):
        if b not in bs: bs.append(b);cs.append(256+n);n+=1
    return dict(zip(bs,map(chr,cs)))
BU=b2u();m=[tuple(x.split()) for x in gzip.open(f).read().decode().split('\n')[1:49152-256-2+1]];voc=list(BU.values());voc=voc+[v+'</w>' for v in voc]+[''.join(x) for x in m]+['<s>','<e>'];EN={v:i for i,v in enumerate(voc)};RK={x:i for i,x in enumerate(m)};assert len(voc)==49408
def bpe(w):
    w=list(w[:-1])+[w[-1]+'</w>']
    while len(w)>1:
        p=min(zip(w,w[1:]),key=lambda x:RK.get(x,1e9))
        if p not in RK: break
        r=[];i=0
        while i<len(w):
            if i<len(w)-1 and (w[i],w[i+1])==p: r.append(w[i]+w[i+1]);i+=2
            else: r.append(w[i]);i+=1
        w=r
    return w
def tok(t):
    ids=[49406]
    for w in re.findall(r"'s|'t|[a-z]+|[0-9]|[^\sa-z0-9]+",t.lower()): ids+=[EN[x] for x in bpe(''.join(BU[b] for b in w.encode()))]
    ids.append(49407);return np.array([ids+[0]*(77-len(ids))],'i8')
o=ort.SessionOptions();o.intra_op_num_threads=2
T=['a photo of {}.','a photo of {}, a type of food.','a close-up photo of {} on a table.']
def vec(ds,food=1):
    s=vec.s=getattr(vec,'s',None) or ort.InferenceSession('txt.onnx',o);v=[]
    for d in ds:
        d=d.removeprefix('a photo of ')
        for t in (T if food else T[:1]): e=s.run(None,{'t':tok(t.format(d))})[0][0];v.append(e/np.linalg.norm(e))
    return np.array(v)
if __name__=='__main__':
    L=[l.split('|') for l in open('base.txt').read().split('\n')];E=[];I=[]
    for i,l in enumerate(L):
        for d in filter(None,l[6].split(',')): v=vec([d]).mean(0);E.append(v/np.linalg.norm(v));I.append(i)
    for k,l in enumerate(open('signes.txt').read().split('\n')):
        for d in l.split('|')[1].split(','): v=vec([d],0).mean(0);E.append(v/np.linalg.norm(v));I.append(-1-k)
    E=np.array(E,'f4');np.savez('emb.npz',E=E,I=np.array(I));print(E.shape);S='/home/user/mon-quotidien-1/revisions/sigma/ia/';q=np.round(E/np.abs(E).max(1,keepdims=True)*127).astype('i1');open(S+'mots.bin','wb').write(q.tobytes());json.dump(dict(i=I),open(S+'mots.json','w'),separators=(',',':'))
