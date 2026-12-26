# colle les six morceaux d'un panorama : python colle.py dossier W moment...
import sys,numpy as np,OpenEXR
def colle(D,W,mo):
    H=round(W*48/104);c=np.zeros((H,W,3),'f4');z=np.zeros((H,W),'f4')
    for i,(a,b) in enumerate([(78,96),(96,113),(113,130),(130,147),(147,164),(164,182)]):
        C={};[C.update({k:v.pixels for k,v in q.channels.items()}) for q in OpenEXR.File(f'{D}/s{i+1}_{mo}.exr',separate_channels=True).parts];p=np.stack([C['ViewLayer.Combined.'+k] for k in 'RGB'],-1).astype('f4');d=C['ViewLayer.Depth.Z'].astype('f4')
        x0,x1=round((a-78)/104*W),round((b-78)/104*W);g0=max(0,x0-16);n=min(W,x1+16)-g0;assert abs(p.shape[1]-n)<=1 and p.shape[0]==H,(p.shape,n);u=0 if a==78 else 16;w=x1-x0;c[:,x0:x1]=p[:,u:u+w];z[:,x0:x1]=d[:,u:u+w]
    return c,z
if __name__=='__main__':
    D,W=sys.argv[1],int(sys.argv[2])
    for m in sys.argv[3:]: c,z=colle(D,W,m);np.savez(f'{D}/F_{m}.npz',c=c.astype('f2').clip(0,6e4),z=z);print(m,c.shape)
