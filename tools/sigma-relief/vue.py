# l'azimut d'où l'on voit le mieux le chemin et des faces au soleil -> vues.json
import json,gzip,glob,numpy as np,os,math
from PIL import Image
K=768;V={}
for f in sorted(glob.glob('o/*.json')):
    n=os.path.basename(f)[:-5];d=json.load(open(f));H=(d['hi']-d['lo'])/d['R']
    if d['lo']<0: continue
    r=np.frombuffer(gzip.decompress(open(f'o/{n}.bin','rb').read()),'u1').astype('i4');x=(r[:K*K]|r[K*K:]<<8).reshape(K,K);z=((np.cumsum((x>>1)^-(x&1),1))&65535)/65535*H
    im=np.asarray(Image.open(f'o/{n}.png').convert('L').resize((K,K)),'f4')/255
    g=lambda X,Y:z[np.clip(((1-Y)/2*(K-1)),0,K-1).astype(int),np.clip((X+1)/2*(K-1),0,K-1).astype(int)]
    c=np.array(d['ch'])[::3];px,py=c[:,0]*2-1,1-c[:,1]*2;pz=g(px,py)+.012;q=np.random.default_rng(1).uniform(-.6,.6,(900,2));qx,qy=q.T;qz=g(qx,qy)+.01;lu=im[((1-qy)/2*(K-1)).astype(int),((qx+1)/2*(K-1)).astype(int)]
    def vis(X,Y,Z,a,e=19,D=3.45):
        o=np.array([math.sin(a)*math.cos(math.radians(e))*D,math.cos(a)*math.cos(math.radians(e))*D,H*.45+math.sin(math.radians(e))*D]);v=np.ones(len(X),bool)
        for t in np.linspace(.006,.45,90): A,B,C=X+(o[0]-X)*t,Y+(o[1]-Y)*t,Z+(o[2]-Z)*t;v&=~((np.abs(A)<1)&(np.abs(B)<1)&(g(A,B)>C))
        return v
    S=[]
    for a in range(0,360,6):
        w=vis(px,py,pz,math.radians(a));u=vis(qx,qy,qz,math.radians(a));S.append((w.mean()*1.0+w[-8:].mean()*.35+(lu[u].mean() if u.any() else 0)*.9+u.mean()*.25,a,round(float(w.mean()),2)))
    s,a,w=max(S);V[n]={'v':a};print(n,a,'chemin visible',w,flush=True)
V['bdd']={'v':325};V['marches']={'v':338}   # plus de relief sous cet angle
json.dump(V,open('vues.json','w'))
