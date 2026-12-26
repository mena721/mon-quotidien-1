import numpy as np
from scipy.ndimage import gaussian_filter as gf
def pique(s,ciel=None,cl=.30,fi=.55):
    """clarté (contraste local) puis netteté fine, sur la lumière seule ; s en 0..1 à la taille finale"""
    s=s.astype('f4');l=(s@np.array([.3,.6,.1],'f4'));m=np.ones_like(l) if ciel is None else (1-ciel)
    def fl(a,r): return gf(a*m,r)/np.maximum(gf(m,r),1e-3)
    b=l-fl(l,14);d=cl*np.tanh(b*3)/3*(1-np.abs(2*l-1)**3)          # milieu des tons surtout
    f=l-fl(l,.8);d=d+fi*np.clip(f,-.10,.10)
    d=np.where(m>.5,d,0);return np.clip(s+d[...,None],0,1)
