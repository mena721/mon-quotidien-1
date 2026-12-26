import urllib.request,geo,numpy as np,concurrent.futures as cf,sys,time,io,os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
S='IGNF_LIDAR-HD_MNS_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93';T='IGNF_LIDAR-HD_MNT_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93';R='RGEALTI-MNT_PYR-ZIP_FXX_LAMB93_WMS';O='HR.ORTHOIMAGERY.ORTHOPHOTOS'
bx,by=map(float,geo.l93(6.8377,45.9340))
# nom: x0,y1 (coin haut gauche), taille en m, pas
Z={'loin':(bx-3000,by+5000,20000,2.5),'pres':(bx-1000,by+2500,5000,1.0)}
def une(l,x0,y0,x1,y1,w,h,f):
    u=f'https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154&LAYERS={l}&BBOX={x0},{y0},{x1},{y1}&WIDTH={w}&HEIGHT={h}&FORMAT={f}'
    for k in range(4):
        try:
            d=urllib.request.urlopen(u,timeout=80).read()
            if 'bil' in f and len(d)==w*h*4: return np.frombuffer(d,'<f4').reshape(h,w)
            if 'jpeg' in f and d[:2]==b'\xff\xd8': return np.asarray(Image.open(io.BytesIO(d)).convert('RGB'))
            er=d[:150]
        except Exception as e: er=e
        time.sleep(2*k+1)
    print('rate',l[:12],x0,y0,er,flush=True);return None
if __name__=='__main__':
    z,q=sys.argv[1],sys.argv[2];l={'mns':S,'mnt':T,'rge':R,'ort':O}[q];x0,y1,t,p=Z[z];n=int(t/p);b=1000;J=[(i,j) for j in range(0,n,b) for i in range(0,n,b)]
    A=np.full((n,n)+((3,) if q=='ort' else ()),0 if q=='ort' else -9999,'u1' if q=='ort' else 'f4')
    def f(ij):
        i,j=ij;return ij,une(l,x0+i*p,y1-(j+b)*p,x0+(i+b)*p,y1-j*p,b,b,'image/jpeg' if q=='ort' else 'image/x-bil;bits=32')
    with cf.ThreadPoolExecutor(6) as ex:
        for (i,j),d in ex.map(f,J):
            if d is not None: A[j:j+b,i:i+b]=d
    np.save(f'{z}_{q}.npy',A);print(z,q,A.shape,(A>-100).mean() if q!='ort' else A.mean())
