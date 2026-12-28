# garde le relief visible dans le cadre (hauteur) et le coupe en deux tranches qui se recouvrent
import numpy as np
d=np.load('m7o.npz');v=d['v'];f=d['f'];az=np.degrees(np.arctan2(v[:,0],v[:,1]))%360;el=np.degrees(np.arctan2(v[:,2],np.hypot(v[:,0],v[:,1])));N=d['N'];c=d['c']
for n,a,b in (('a',158.5,168.),('b',166.,175.5)):
    g=(az>a)&(az<b)&(el>4.)&(el<14);h=f[g[f].all(1)];k=np.zeros(len(v),bool);k[h.ravel()]=True;ix=np.cumsum(k,dtype='i4')-1
    np.savez(f'm7{n}.npz',v=v[k],N=N[k],c=c[k],f=ix[h]);print(n,len(h),flush=True)
