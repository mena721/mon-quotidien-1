import numpy as np,sys,re
src=open('mes.py').read();L=[l.split('|')[1] for l in open('base.txt').read().split('\n')];exec(src[src.index('C=dict('):src.index("o=ort.Session")])
z=np.load('emb.npz');E,I=z['E'],z['I'];niv=lambda x:0 if x<1 else 1 if x<5 else 2 if x<10 else 3
def note(f,m):
    d=np.load(f);F=d['F'];R=d['R'];R=R/np.linalg.norm(R,axis=2,keepdims=True);V={'centre':R[:,0],'deux':R.sum(1)}[m];V=V/np.linalg.norm(V,axis=1,keepdims=True);a=b=c=s=sj=non=0;bad={}
    for f_,v in zip(F,V):
        k=f_.split('/')[-2];bon=C[k].split('/');p=E@v;o={}
        for x,i in zip(p,I): o[i]=max(o.get(i,-9),x)
        t=sorted(o.items(),key=lambda x:-x[1]);w=np.exp((np.array([x for _,x in t])-t[0][1])*100);w/=w.sum();non+=t[0][0]<0 and not(t[0][0]==-5 and w[0]<.45);tt=[i for i,_ in t if i>=0][:5];a+=L[tt[0]] in bon;b+=any(L[i] in bon for i in tt);c+=any(niv(G[L[tt[0]]])==niv(G[x]) for x in bon)
        if w[0]>.42: s+=1;sj+=L[tt[0]] in bon
        if L[tt[0]] not in bon: bad.setdefault(k,[]).append(L[tt[0]])
    n=len(F);print(f,m,n,'juste %.0f  dans les 5 %.0f  verdict %.0f  refusé %.1f | sûr de lui %.0f %% du temps, alors juste %.0f'%(100*a/n,100*b/n,100*c/n,100*non/n,100*s/n,100*sj/max(1,s)));return bad
b=note('v8.npz','centre');b=note('v8.npz','deux')
try: note('vf.npz','centre')
except Exception as e: print(e)
print({k:v for k,v in b.items() if len(v)>=3})
