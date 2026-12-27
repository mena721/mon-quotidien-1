# photos d'emballages (Open Food Facts, CC BY-SA) : devant du paquet, étiquette, et le plat quand le nom le dit
import json,re,unicodedata,io,os,threading,random,collections,requests
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
net=lambda t:' '+re.sub(r'[^a-z0-9%]+',' ',unicodedata.normalize('NFKD',t.replace('œ','oe')).encode('ascii','ignore').decode().lower()).strip()+' '
B=[l.split('|') for l in open('../ial/base.txt').read().split('\n')];L=[b[1] for b in B];AL=sorted(((net(a),i) for i,b in enumerate(B) for a in b[0].split(',')),key=lambda x:-len(x[0]))
P=json.load(open('/home/user/mon-quotidien-1/revisions/sigma/ia/produits.json'))['p'];T=threading.local();os.makedirs('im',exist_ok=True)
sess=lambda:getattr(T,'s',None) or T.__dict__.setdefault('s',requests.Session())
def cl(n,b):
    q=net(b+' '+n)
    if re.search(r' (zero|light|max|sans sucres?) ',q) and re.search(r' (coca|pepsi|cola|fanta|sprite|soda|ice tea|7up) ',q): return L.index('Soda sans sucre')
    if ' monster ' in q: return L.index('Monster')
    for a,i in AL:
        if a in q: return i
    return None
import gzip
U='https://openfoodfacts-images.s3.eu-west-3.amazonaws.com/'
def f(c):
    d=c.zfill(13);p=f'data/{d[:3]}/{d[3:6]}/{d[6:9]}/{d[9:]}/';r=[];v=P[c];k=cl(v[0],v[1]);nb={'front_fr':0,'etiq':0}
    for j in range(1,9):
        if nb['front_fr']>1 and nb['etiq']>0: break
        try:
            g=sess().get(U+p+f'{j}.json.gz',timeout=30)
            if g.status_code!=200: continue
            z=json.loads(gzip.decompress(g.content) if g.content[:2]==b'\x1f\x8b' else g.content);x=json.dumps(z,ensure_ascii=False);x=z.get('responses',[z])[0].get('textAnnotations') or [{}];x=net(x[0].get('description',''))
            t='etiq' if re.search(r' (nutrition\w*|kcal|ingredients?|glucides|energie|zutaten) ',x) else 'front_fr' if 2<len(x)<260 else None
            if not t or nb[t]>(t=='front_fr'): continue
            i=Image.open(io.BytesIO(sess().get(U+p+f'{j}.400.jpg',timeout=30).content)).convert('RGB');n=f'off_{c}_{j}'
            if min(i.size)<90: continue
            i.save(f'im/{n}.jpg',quality=93);nb[t]+=1;r.append((c,n,t,k))
        except Exception as e: ERR.append(repr(e)[:90])
    return r
ERR=[]
with ThreadPoolExecutor(16) as e: R=[x for l in e.map(f,list(P)) for x in l]
json.dump(R,open('emb.json','w'));print(len(R),collections.Counter(x[2] for x in R),sorted(collections.Counter(L[x[3]] for x in R if x[2]=='front_fr' and x[3] is not None).items(),key=lambda x:-x[1]))
print(len(ERR),ERR[:3])
