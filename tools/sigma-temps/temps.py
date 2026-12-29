# python temps.py : le temps qu'il fait, posé sur l'accueil de Sigma et de Mirage -> revisions/decor/temps/
# ciels couverts aux sept heures du jour, nappes de brume, flocons et pluie en carreaux qui se répètent sans raccord
import numpy as np, pathlib, math
from PIL import Image
D=pathlib.Path(__file__).resolve().parents[2]/'revisions/decor/temps';D.mkdir(parents=True,exist_ok=True)
r=np.random.default_rng(4)
def fbm(w,h,sx,sy,o=6,g=.52):
    a=np.zeros((h,w),np.float32);k=1;t=0
    for i in range(o):
        n=(max(2,int(h/(sy/2**i)))+3,max(2,int(w/(sx/2**i)))+3);b=Image.fromarray(r.random(n).astype(np.float32)).resize((w+40,h+40),Image.BICUBIC);a+=np.asarray(b)[20:20+h,20:20+w]*k;t+=k;k*=g
    return a/t
def s(x,a,b):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
W,H=1770,1240;y=np.linspace(0,1,H)[:,None]
f=fbm(W,H,930,225,8);f2=fbm(W,H,450,92,7);d=(f*.7+f2*.3-.5)*2.2
JOUR=((104,116,132),(196,205,214)),((132,142,155),(214,219,225))
C=dict(matin=JOUR,midi=JOUR,gouter=(((102,111,126),(204,203,202)),((130,138,149),(220,217,214))),
 aube=(((68,77,104),(206,180,174)),((92,100,124),(219,198,192))),soir=(((58,67,95),(209,166,146)),((84,92,117),(217,188,174))),
 veille=(((23,31,54),(78,88,116)),((34,43,68),(98,108,134))),nuit=(((11,16,31),(40,52,78)),((19,26,45),(58,70,97))))
for k,v in C.items():
    for nom,(h0,h1),c in (('sombre',v[0],1.),('clair',v[1],.7)):
        q=d*c;b=np.array(h0)[None,None]*(1-y[...,None]**.8)+np.array(h1)[None,None]*y[...,None]**.8;l=14*b.mean()/160
        e=b*(1+.55*q[...,None])+l*s(q,.1,.6)[...,None]+r.normal(0,.8,(H,W,1));Image.fromarray(np.clip(e+.5,0,255).astype(np.uint8)).save(D/f'ciel-{nom}-{k}.webp',quality=95,method=6)
T=dict(jour=((238,242,247),(222,228,235),(206,213,221)),aube=((236,216,211),(216,199,198),(176,170,182)),soir=((232,205,194),(208,186,182),(160,150,164)),nuit=((66,80,112),(54,67,97),(34,45,70)))
def nappe(nom,i,prof,sx,sy,k0,k1):
    f=fbm(W,H,sx*1.5,sy*1.32,8,.55);yy=np.linspace(0,1,H)[:,None];a=s(f+prof(yy),k0,k1);sh=fbm(W,H,sx*.9,sy*.8,6)
    # les bords s'effacent : l'image dérive sans qu'on voie sa fin
    x=np.linspace(0,1,W)[None];a=a*s(x,0,.06)*s(1-x,0,.06)
    for t,v in T.items():
        im=np.zeros((H,W,4),np.uint8);im[...,:3]=np.clip(np.array(v[i])[None,None]*(1+.10*(sh[...,None]-.5)*2),0,255);im[...,3]=(a*255).astype(np.uint8);Image.fromarray(im).save(D/f'{nom}-{t}.webp',quality=80,alpha_quality=90,method=6)
nappe('mer',0,lambda q:(q-.60)*1.9,420,130,.38,.86)
nappe('voile',1,lambda q:-np.abs(q-.42)*1.3+.12,520,110,.50,.86)
nappe('haut',2,lambda q:(.34-q)*2.2,520,150,.42,.90)
# flocons : trois distances. Carreau de 300 x 900 points d'écran, dessiné deux fois plus fin, qui boucle dans les deux sens
def carreau(w,h,L):
    a=np.zeros((h,w),np.float32)
    for x,y_,rx,ry,an,al,du in L:
        R=int(math.ceil(max(rx,ry)*1.6))+2;yy,xx=np.mgrid[-R:R+1,-R:R+1].astype(np.float32);fx=x-int(x);fy=y_-int(y_);u=xx-fx;v=yy-fy;c,s_=math.cos(an),math.sin(an);p=np.hypot((u*c+v*s_)/rx,(-u*s_+v*c)/ry);z=al*(1-s(p,du,1.35))
        Y=(np.arange(-R,R+1)+int(y_))%h;X=(np.arange(-R,R+1)+int(x))%w;a[np.ix_(Y,X)]=np.maximum(a[np.ix_(Y,X)],z)
    im=np.full((h,w,4),255,np.uint8);im[...,3]=np.clip(a*255,0,255);return Image.fromarray(im)
an=math.atan2(300,900)
for i,(n,a,b,al,du) in enumerate([(420,1.0,1.9,.95,.5),(120,2.1,3.9,.92,.3),(20,6.,11.,.5,-.4)],1):
    carreau(600,1800,[(r.random()*600,r.random()*1800,q:=a+(b-a)*r.random()**1.6,q*(1.15+.2*r.random()),an,al*(.65+.35*r.random()),du) for _ in range(n)]).save(D/f'ne{i}.webp',quality=70,alpha_quality=92,method=6)
an=math.atan2(140,900)
for i,(n,l,e,al) in enumerate([(190,26,.95,.30),(70,46,1.5,.34)],1):
    carreau(560,1800,[(r.random()*560,r.random()*1800,e,l*(.6+.7*r.random()),an,al*(.55+.45*r.random()),-.2) for _ in range(n)]).save(D/f'pl{i}.webp',quality=70,alpha_quality=92,method=6)
