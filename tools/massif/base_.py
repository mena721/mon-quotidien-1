import numpy as np,numba as nb,math
from scipy.ndimage import gaussian_filter as gf
E0,N0,W,H=318000,5099990,4000,3600
d=np.load('brut2.npz');Z=d['z'].astype('f4');RGB=d['rgb'].astype('f4')
from rasterio.warp import transform
def utm(lon,lat): x,y=transform('EPSG:4326','EPSG:32632',[lon],[lat]);return np.array([x[0],y[0]])
def ix(p): return (p[0]-E0)/10-.5,(N0-p[1])/10-.5
A=utm(6.8790,45.9715);B=utm(6.8375,45.9330)
P={n:utm(*q) for n,q in dict(midi=(6.8874,45.8786),mb=(6.8652,45.8326),tacul=(6.8878,45.8566),verte=(6.9700,45.9347),dru=(6.9563,45.9326),jorasses=(6.9881,45.8689),geant=(6.9517,45.8622),gouter=(6.8436,45.8428),maudit=(6.8757,45.8478)).items()}
def zmax(p,r=12):
    x,y=map(int,ix(p));s=Z[y-r:y+r+1,x-r:x+r+1];j,i=np.unravel_index(s.argmax(),s.shape);return np.array([E0+(x-r+i+.5)*10,N0-(y-r+j+.5)*10]),float(s.max())
