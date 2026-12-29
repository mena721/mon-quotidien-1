# couches9.py m|s moment... : montagne (mont5) et sapins (sap5) redéveloppés pour être lus à la taille de l'écran -> fin9/<moment>/
import sys,os;ARG=sys.argv[1:];sys.argv=['x']
from dev9 import *
import couches8 as c8
D='fin9'
I_=[0,.02,.05,.10,.18,.30,.45,1.]     # courbe neutre : de jour, l'ombre franche donne le relief
YM=dict(nuit=[0,.07,.13,.19,.26,.35,.48,1.],veille=[0,.048,.098,.155,.23,.33,.465,1.],soir=[0,.024,.056,.106,.184,.302,.45,1.],aube=[0,.03,.066,.118,.195,.31,.455,1.],matin=I_,gouter=I_,midi=I_)
def eclat(s,m):
    h={'midi':1.,'gouter':.6}.get(m)
    if not h: return s
    t=np.interp(s,[0,.3,.6,.84,1],[0,.295,.6+.03*h,.84+.085*h,1.]).astype('f4');l=t.mean(-1,keepdims=True);return np.clip(t*(1+np.array([-.004,.0,.022],'f4')*h*np.clip((l-.5)*2,0,1)),0,1)
def rs(a,w,h): return np.asarray(Image.fromarray(a.astype('f4'),'F').resize((w,h),1),'f4')
def pose(s,al,w,h,f):
    a=np.clip(rs(al,w,h),0,1);k=np.stack([rs(s[...,k],w,h) for k in range(3)],-1);k=fin_(np.clip(k,0,1),a,f=f);return Image.fromarray((np.dstack([k,a])*255+.5).astype('u1'),'RGBA')
src=open('couches6.py').read();src=src[src.index('def fait('):src.index('    for n_,w_,q_ in((')].replace('def fait(','def fait9(').replace('c,z=assemble(mo)','c,z=assemble(mo);c=ombres(c,mo)')
src+="    out_(s,al,mo)\n"
def out_(s,al,mo):
    os.makedirs(f'{D}/{mo}',exist_ok=True);s=eclat(courbe(s.astype('f4'),YM[mo],{'nuit':.6,'veille':.25}.get(mo,0)),mo);im=pose(s,al,5200,2400,(.34,.26));im.save(f'{D}/{mo}/mont5.webp',quality=92,alpha_quality=96,method=5);print('mont',mo,os.path.getsize(f'{D}/{mo}/mont5.webp')//1024,flush=True)
E=vars(c);E['ombres']=ombres;E['out_']=out_;exec(src,E)
def sapins9(mo):   # même développement que couches8, puis la courbe et le piqué ; on intercepte l'image avant l'écriture
    def p(s,al,w,h,f): return pose(courbe(np.clip(s,0,1).astype('f4'),YS[mo],.12 if mo in('nuit','veille') else 0),al,w,h,(.22,.24))
    c8.c.pose=p;os.makedirs(f'{D}/t_{mo}',exist_ok=True);c8.fait('fin8/q_'+mo,mo,f'{D}/t_{mo}',(0,1,0,.58),.42);Image.open(f'{D}/t_{mo}/{mo}/sap4.webp').size
YS=dict(nuit=[0,.055,.115,.185,.265,.36,.48,1.],veille=[0,.045,.10,.17,.25,.35,.475,1.])
for m in YM: YS.setdefault(m,[0,.028,.066,.125,.206,.32,.46,1.])     # un peu de vert dans l'ombre des sapins
for m in ARG[1:]:
    if ARG[0]=='m': E['fait9'](m)
    else: sapins9(m)
