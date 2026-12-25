from maille import *
import zlib
from scipy.ndimage import map_coordinates as mc
MA,MT=600,380
az,R=polaire(MA,MT);Zf=np.load('Zf.npy');E,N=pos(az[:,None],R);X,Y=px(E,N);q=mc(gf(Zf,.6),[Y,X],order=1,mode='nearest')
a=np.round(np.log(R)*4000).astype('i4');z=np.round(q*4).astype('i4')
def cod(m):   # différences en deux sens, puis octets bas et hauts séparés
    e=m.copy();e[:,1:]-=m[:,:-1];f=e.copy();f[1:]-=e[:-1];u=((f<<1)^(f>>31)).astype('u2').ravel();return (u&255).astype('u1').tobytes()+(u>>8).astype('u1').tobytes()
b=zlib.compress(cod(a)+cod(z),9);open('relief.bin','wb').write(b);print(len(b)//1000,'ko',a.max(),z.max())
import json
ref=C;loc=lambda p:[round(float(p[0]-ref[0]),1),round(float(p[1]-ref[1]),1)]
S={k:loc(zmax(p)[0])+[round(zmax(p)[1])] for k,p in P.items()}
json.dump(dict(ma=MA,mt=MT,az=[AZ0,AZ1],cam=[loc(cam(0))+[2470],loc(cam(1))+[2580]],som=S),open('relief.json','w'));print(open('relief.json').read())
