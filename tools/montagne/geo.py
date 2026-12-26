import math,numpy as np
# Lambert 93
a=6378137.0;e=0.0818191910428158;n=0.7256077650;C=11754255.426;xs=700000.0;ys=12655612.050;l0=math.radians(3)
def l93(lon,lat):
    f=np.radians(lat);L=np.log(np.tan(math.pi/4+f/2)*((1-e*np.sin(f))/(1+e*np.sin(f)))**(e/2));g=n*(np.radians(lon)-l0);R=C*np.exp(-n*L);return xs+R*np.sin(g),ys-R*np.cos(g)
