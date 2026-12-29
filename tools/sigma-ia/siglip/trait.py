# empreintes : deux regards par photo (le milieu, puis l'image entière), en bfloat16
import torch,time,numpy as np,sys,json,os
from modele import *
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def deux(f):
    i=Image.open(f).convert('RGB');k=224/min(i.size);j=i.resize((max(224,round(i.width*k)),max(224,round(i.height*k))),3);x,y=(j.width-224)//2,(j.height-224)//2
    return np.stack([np.asarray(j.crop((x,y,x+224,y+224))),np.asarray(i.resize((224,224),3))])
def sur(f):
    try: return deux(f)
    except Exception: return None
def tout(o,F,lot=24,dit=0):
    R=[];ok=[];a=time.time()
    with ThreadPoolExecutor(3) as e,torch.no_grad(),torch.autocast('cpu',dtype=torch.bfloat16):
        for q in range(0,len(F),lot):
            D=list(e.map(sur,F[q:q+lot]));b=[k for k,d in enumerate(D) if d is not None];ok+=[q+k for k in b]
            if b: x=torch.from_numpy(np.concatenate([D[k] for k in b]).astype('f4')/127.5-1).permute(0,3,1,2).contiguous();R.append(o(x).float().numpy().reshape(len(b),2,-1).astype('f2'))
            if dit and q//lot%dit==0: print(q,round((q+lot)*2/(time.time()-a),1),'regards/s',flush=True)
    return np.concatenate(R),ok
if __name__=='__main__':
    o=charge(mots=False);torch.set_num_threads(4);sortie=sys.argv[2];F=json.load(open(sys.argv[1]));os.makedirs(sortie,exist_ok=True)
    for q in range(0,len(F),1200):
        p=f'{sortie}/{q:06d}.npz'
        if os.path.exists(p): continue
        a=time.time();L=F[q:q+1200];R,ok=tout(o,L);np.savez(p+'.t.npz',N=[os.path.basename(L[k])[:-4] for k in ok],R=R);os.replace(p+'.t.npz',p);print(q,len(ok),round(len(ok)*2/(time.time()-a),1),'regards/s',flush=True)
    print('FINI',flush=True)
