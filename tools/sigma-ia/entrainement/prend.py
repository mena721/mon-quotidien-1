# télécharge et réduit : petit côté 288, rien d'autre n'est gardé
import json,io,os,sys,requests,threading
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
os.makedirs('im',exist_ok=True);C=json.load(open('choix.json'));T=threading.local();n=[0,0]
def f(o):
    p=f'im/{o[2]}.jpg'
    if os.path.exists(p): return
    s=getattr(T,'s',None)
    if not s: s=T.s=requests.Session()
    for e in range(3):
        try:
            r=s.get(f'https://open-images-dataset.s3.amazonaws.com/{ {"val":"validation"}.get(o[1],o[1])}/{o[2]}.jpg',timeout=30)
            if r.status_code!=200: n[1]+=1;return
            i=Image.open(io.BytesIO(r.content));i.draft('RGB',(576,576));i=i.convert('RGB');k=288/min(i.size);i=i.resize((round(i.width*k),round(i.height*k)),Image.BICUBIC) if k<1 else i;i.save(p+'.t','JPEG',quality=93);os.replace(p+'.t',p);n[0]+=1;break
        except Exception as x: er=x
    else: n[1]+=1
    if sum(n)%1000==0: print(n,flush=True)
with ThreadPoolExecutor(24) as e: list(e.map(f,C))
print('fini',n)
