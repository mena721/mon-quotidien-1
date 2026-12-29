# dev9.py : la montagne redéveloppée pour être lue à la taille de l'écran. Le grain du calcul s'en va (moyenne des voisins qui se ressemblent), les arêtes restent ;
# les ombres s'ouvrent, la roche garde sa matière la nuit ; piqué par étages. python dev9.py moment dossier
import sys,os,numpy as np,time
a_=sys.argv[1:];sys.argv=[sys.argv[0]]
import couches6 as c
from PIL import Image
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt
import numba as nb
src=open('dev7o.py').read();exec(src[src.index('@nb.njit'):src.index('L_=')])
import math
def net(o,ciel,h=.16,R=3):   # travaille sur le logarithme : même force dans l'ombre et au soleil
    l=np.log(np.maximum(o.mean(-1),1e-5)).astype('f4');return grain(l,o.astype('f4'),R,1,h)
# ouverture des ombres, contraste local par étages (rayon en points de la source 6500)
OUV=dict(nuit=.42,veille=.34,soir=.24,aube=.26,midi=.16,matin=.18,gouter=.18)
def ouvre(x,f):   # x lumineux linéaire ; les grandes zones sombres montent, le contraste fin à l'intérieur est gardé puis renforcé
    l=np.log(np.maximum(x.mean(-1),1e-5));b=gf(l,40);m=gf(l,9);s=gf(l,2.6);z=np.log(.18);g=-(b-z)*f*(b<z)+0;n=(m-b)*(1.-f*.35)+(s-m)*1.12+(l-s)*1.22+b+g;return x*np.exp(np.clip(n-l,-1.2,1.6))[...,None]
def ombres(o,mo='nuit'):   # le grain du calcul ne se voit que dans l'ombre : on ne nettoie que là. À l'aube, le matin et à la veille, presque toute la paroi est à l'ombre
    l=o.mean(-1);b=gf(l,6)
    if mo in('aube','matin','veille'): p=np.percentile(l[1000:2300],75);r=np.clip((2.2*p-b)/(.8*p),0,1)[...,None];h=.16
    else: md=np.median(l[l>0]);r=np.clip((md*.55-b)/(md*.4),0,1)[...,None];h=.22
    return o*(1-r)+net(o,None,h,3)*r
def matiere(s,f,g):   # s : image finie 0..1. f relève le noir de la roche, g renforce sa matière
    l=np.maximum(s@np.array([.3,.6,.1],'f4'),.004);L=np.log(l);b=gf(L,7);d=(L-b);som=np.clip((np.log(.30)-b)/1.3,0,1);n=b+som*f+d*(1+g*som)-.10*som*np.clip(d,0,None);k=np.exp(n-L);k=np.minimum(k,.97/np.maximum(s.max(-1),.01));return np.clip(s*k[...,None],0,1)
CX=np.array([0,.02,.05,.10,.18,.30,.45,1.])
def courbe(s,Y,ds=.45):   # une seule courbe pour toute l'image : la roche sort du noir, la neige ne bouge pas ; l'ombre perd son bleu trop vif
    w=np.array([.3,.6,.1],'f4');l=np.maximum(s@w,1e-4);n=np.interp(l,CX,Y).astype('f4');o=np.clip((.22-l)/.2,0,1)[...,None]*ds;t=s*(n/l)[...,None];return np.clip(t*(1-o)+(n[...,None]*np.array([.90,1.0,1.16],'f4'))*o,0,1)
def fin_(s,a=None,r=(.8,2.2),f=(.45,.30)):   # piqué à deux étages, sur la lumière seule, sans liseré au bord du ciel
    w=np.array([.3,.6,.1],'f4');l=s@w;m=np.ones_like(l) if a is None else (a>.98).astype('f4');d=0
    for ra,fo in zip(r,f): b=gf(l*m,ra)/np.maximum(gf(m,ra),1e-3);d=d+fo*np.clip(l-b,-.12,.12)
    return np.clip(s+(d*m)[...,None],0,1)
