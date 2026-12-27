# empreinte de chaque photo, exactement comme dans l'appli (deux regards : le milieu, et l'image entière)
import sys,json,os,numpy as np,onnxruntime as ort
from PIL import Image
a,n=int(sys.argv[1]),int(sys.argv[2]);o=ort.SessionOptions();o.intra_op_num_threads=1;o.inter_op_num_threads=1;s=ort.InferenceSession('../ial/img8.onnx',o)
mo,ec=np.array([.48145466,.4578275,.40821073],'f4'),np.array([.26862954,.26130258,.27577711],'f4');nx=lambda i:((np.asarray(i,'f4')/255-mo)/ec).transpose(2,0,1)[None]
def vues(i):
    k=224/min(i.size);j=i.resize((max(224,round(i.width*k)),max(224,round(i.height*k))),Image.BICUBIC);x,y=(j.width-224)//2,(j.height-224)//2;return j.crop((x,y,x+224,y+224)),i.resize((224,224),Image.BICUBIC)
F=json.load(open('ordre.json'))[a::n];os.makedirs('tr',exist_ok=True);B=[];N=[]
q=0
def vide():
    global B,N,q
    if B: np.savez(f'tr/{a}_{q:04d}.npz',N=N,R=np.array(B,'f4'));B=[];N=[];q+=1
fait={x for g in os.listdir('tr') if g.startswith(f'{a}_') for x in np.load('tr/'+g)['N'].tolist()};q=len([g for g in os.listdir('tr') if g.startswith(f'{a}_')])
for k in F:
    if k in fait: continue
    try: i=Image.open(f'im/{k}.jpg').convert('RGB')
    except Exception: continue
    B.append([s.run(None,{'x':nx(v)})[0][0] for v in vues(i)]);N.append(k)
    if len(B)==100: vide()
vide();print('fini',a,flush=True)
