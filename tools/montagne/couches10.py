# couches10.py moment... : sapins et premier plan redéveloppés, avec le relief de la neige -> fin10/<moment>/sap6.webp
import sys,os;MO=sys.argv[1:];sys.argv=['x']
src=open('couches9.py').read();src=src[:src.index('for m in ARG[1:]:')].replace("ARG=sys.argv[1:]","ARG=[]").replace("import couches8 as c8","import couches8_ as c8").replace("D='fin9'","D='fin10'")
t=open('couches8.py').read();a="s=s+(1-s)*np.clip((l-.50)/.35,0,1)*e*.75\n";assert t.count(a)==1
t=t.replace(a,a+"    import neige10;s=neige10.pose_neige(s,q[...,0],mo)\n");open('couches8_.py','w').write(t)
exec(src)
from PIL import Image
for m in MO:
    os.environ['QW']='93';sapins9(m);os.makedirs(f'fin10/{m}',exist_ok=True);os.replace(f'fin10/t_{m}/{m}/sap4.webp',f'fin10/{m}/sap6.webp');print(m,Image.open(f'fin10/{m}/sap6.webp').size,os.path.getsize(f'fin10/{m}/sap6.webp')//1024)
