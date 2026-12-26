# relief et photo aérienne à 1 m, seulement là où l'on voit quelque chose depuis le Brévent
import numpy as np,sys,time,os,concurrent.futures as cf
from scipy.ndimage import binary_dilation as bd
sys.argv=['x']
from prend import une,S as MNS,O as ORT,Z
src=open('scene1.py').read();i=src.index('@nb.njit');j=src.index('def lisse');import numba as nb,math
exec(src[i:j])
t0=time.time();x0,y1,t,p=Z['loin'];cam=np.load('cam.npy');A=np.load('loin_S.npy');cx,cy=(cam[0]-x0)/p-.5,(y1-cam[1])/p-.5
V=vis(A,cx,cy,cam[2],p,74,186,12000,19500.,.0009).astype(bool);V=bd(V,iterations=2);yy,xx=np.ogrid[0:8000,0:8000];d=np.hypot(((xx-cx)*p).astype('f4'),((yy-cy)*p).astype('f4'));V&=d>2200;np.save('V.npy',V)
B=[(a,b) for b in range(40) for a in range(40) if V[b*200:b*200+200,a*200:a*200+200].sum()>40]   # blocs de 500 m
print('visibles',V.sum(),'blocs',len(B),flush=True)
M=np.lib.format.open_memmap('f_mns.npy','w+','f4',(20000,20000)) if not os.path.exists('f_mns.npy') else np.load('f_mns.npy',mmap_mode='r+')
C=np.lib.format.open_memmap('f_ort.npy','w+','u1',(20000,20000,3)) if not os.path.exists('f_ort.npy') else np.load('f_ort.npy',mmap_mode='r+')
# marge de 20 m autour de chaque bloc
def f(ab):
    a,b=ab;X0,Y0=max(0,a*500-20),max(0,b*500-20);X1,Y1=min(20000,a*500+520),min(20000,b*500+520);bb=(x0+X0,y1-Y1,x0+X1,y1-Y0,X1-X0,Y1-Y0);return X0,Y0,X1,Y1,une(MNS,*bb,'image/x-bil;bits=32'),une(ORT,*bb,'image/jpeg')
r=0
with cf.ThreadPoolExecutor(8) as ex:
    for k,(X0,Y0,X1,Y1,m,o) in enumerate(ex.map(f,B)):
        if m is not None: M[Y0:Y1,X0:X1]=m
        else: r+=1
        if o is not None: C[Y0:Y1,X0:X1]=o
        else: r+=1
        if k%50==0: print(k,round(time.time()-t0),flush=True)
M.flush();C.flush();print('fini, ratés',r,round(time.time()-t0),flush=True)
