import re,glob,random,numpy as np,sys,onnxruntime as ort
from PIL import Image
src=open('mes.py').read();exec(src[src.index('mo,ec='):src.index('random.seed')])
o=ort.SessionOptions();o.intra_op_num_threads=4;s=ort.InferenceSession(sys.argv[1],o)
def ec_(f): i=Image.open(f).convert('RGB').resize((224,224),Image.BICUBIC);return ((np.asarray(i,'f4')/255-mo)/ec).transpose(2,0,1)[None]
F=[];random.seed(9)
for c in sorted(glob.glob('t/food-101/images/*')): l=sorted(glob.glob(c+'/*.jpg'));random.shuffle(l);F+=l[int(sys.argv[4]):int(sys.argv[4])+int(sys.argv[3])]
R=np.array([[s.run(None,{'x':g(f)})[0][0] for g in((im,ec_) )] for f in F]);np.savez(sys.argv[2],F=F,R=R);print(R.shape)
