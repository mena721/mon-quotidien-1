# relief et photo aérienne à 50 cm (résolution d'origine du LiDAR HD), seulement dans les zones visibles à moins de 11,5 km
import sys,numpy as np,time,math,concurrent.futures as cf;sys.argv=['x']
from prend import une,S as MNS,O as ORT,Z
t0=time.time();x0,y1,_,_=Z['loin'];cam=np.load('cam.npy');cx,cy=cam[0]-x0,y1-cam[1];V=np.load('V.npy',mmap_mode='r')
B=[(a,b) for b in range(40) for a in range(40) if V[b*200:b*200+200,a*200:a*200+200].sum()>=40 and math.hypot(a*500+250-cx,b*500+250-cy)<11500]
M=np.lib.format.open_memmap('g_mns.npy','w+','f4',(40000,40000));C=np.lib.format.open_memmap('g_ort.npy','w+','u1',(40000,40000,3))
def f(ab):
    a,b=ab;X0,Y0=max(0,a*500-64),max(0,b*500-64);X1,Y1=min(20000,a*500+564),min(20000,b*500+564);bb=(x0+X0,y1-Y1,x0+X1,y1-Y0,(X1-X0)*2,(Y1-Y0)*2);return X0*2,Y0*2,X1*2,Y1*2,une(MNS,*bb,'image/x-bil;bits=32'),une(ORT,*bb,'image/jpeg')
r=0
with cf.ThreadPoolExecutor(6) as ex:
    for k,(X0,Y0,X1,Y1,m,o) in enumerate(ex.map(f,B)):
        if m is None or o is None: r+=1
        if m is not None: M[Y0:Y1,X0:X1]=m
        if o is not None: C[Y0:Y1,X0:X1]=o
        if k%60==0: print(k,len(B),round(time.time()-t0),flush=True)
M.flush();C.flush();print('fini, ratés',r,round(time.time()-t0),flush=True)
