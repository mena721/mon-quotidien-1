# descriptions -> vecteurs, avec les mots de SigLIP 2
import numpy as np,torch,sentencepiece as spm,sys
from modele import *
sp=spm.SentencePieceProcessor(model_file='gemma.model')
def tok(x): i=sp.encode(x.lower())[:63];return i+[1]*(64-len(i))
T=['a photo of {}.','a photo of {}, a type of food.','a close-up photo of {} on a table.']
def vec(t,ds,food=1):
    q=[f.format(d.removeprefix('a photo of ')) for d in ds for f in(T if food else T[:1])]
    with torch.no_grad(): V=torch.cat([t(torch.tensor([tok(x) for x in q[a:a+32]])) for a in range(0,len(q),32)]).numpy()
    V/=np.linalg.norm(V,axis=1,keepdims=True);V=V.reshape(len(ds),-1,768).mean(1);return V/np.linalg.norm(V,axis=1,keepdims=True)
if __name__=='__main__':
    _,t,s,b=charge();torch.set_num_threads(4);D=[];I=[]
    for i,l in enumerate(open(sys.argv[1]).read().split('\n')):
        for d in filter(None,l.split('|')[6].split(',')): D.append(d);I.append(i)
    n=len(D)
    for k,l in enumerate(open('../ial/signes.txt').read().split('\n')):
        for d in l.split('|')[1].split(','): D.append(d);I.append(-1-k)
    E=np.concatenate([vec(t,D[:n]),vec(t,D[n:],0)]);np.savez(sys.argv[2],E=E,I=I,D=D,s=s,b=b);print(E.shape,s,b)
