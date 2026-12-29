# python plats.py plat sortie_prefixe niveaux(ex 0,3,5) [échantillons] [largeur]
# Les assiettes de Zéro sucre. Tout est calculé ici (aucun modèle ni photo venus d'ailleurs). Six tailles par plat ; chaque taille contient la précédente, la portion grandit donc sans sauter.
import bpy,sys,math,numpy as np,cv2,time
from mathutils import Vector
from mathutils.bvhtree import BVHTree
PL,OUT=sys.argv[1],sys.argv[2];NIV=[int(x) for x in sys.argv[3].split(',')];SP=int(sys.argv[4]) if len(sys.argv)>4 else 40;W=int(sys.argv[5]) if len(sys.argv)>5 else 900
rg=np.random.default_rng(11);t0=time.time()
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=S.collection
# ---------- bruit ----------
_T=np.random.default_rng(5).random((8,48,48,48)).astype('f4')
def vn(P,s,g=0):
    P=np.asarray(P,'f8')*s;i=np.floor(P).astype(int);f=P-i;f=f*f*(3-2*f);T=_T[g%8];r=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):r=r+T[(i[...,0]+a)%48,(i[...,1]+b)%48,(i[...,2]+c)%48]*(f[...,0] if a else 1-f[...,0])*(f[...,1] if b else 1-f[...,1])*(f[...,2] if c else 1-f[...,2])
    return r
def fb(P,s,o=4,g=0,k=.5):
    r=0;a=1;t=0
    for i in range(o):r=r+a*vn(P,s*2**i,g+i);t+=a;a*=k
    return r/t-.5
def P3(x,y,z=0):x,y=np.broadcast_arrays(x,y);return np.stack([x,y,np.broadcast_to(z,x.shape)],-1)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mel=lambda a,b,t:np.asarray(a,'f4')*(1-np.asarray(t)[...,None])+np.asarray(b,'f4')*np.asarray(t)[...,None]
# ---------- matières et maillages ----------
def mat(nm,ro=.4,sss=0,ray=(1,.5,.25),ech=.3,coat=0,cr=.1,bump=(),col=None,spec=.5,trans=0,attr_ro=True):
    m=bpy.data.materials.new(nm);m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];I=b.inputs
    if col is None:
        a=n.nodes.new('ShaderNodeAttribute');a.attribute_name='col';n.links.new(a.outputs['Color'],I['Base Color'])
        if attr_ro:n.links.new(a.outputs['Alpha'],I['Roughness'])
    else:I['Base Color'].default_value=(*col,1);attr_ro=False
    if not attr_ro:I['Roughness'].default_value=ro
    I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=ray;I['Subsurface Scale'].default_value=ech;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=cr;I['Specular IOR Level'].default_value=spec;I['Transmission Weight'].default_value=trans
    pr=None
    for e,f in bump:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=e;t.inputs['Detail'].default_value=5;g=n.nodes.new('ShaderNodeTexCoord');n.links.new(g.outputs['Object'],t.inputs['Vector']);u=n.nodes.new('ShaderNodeBump');u.inputs['Distance'].default_value=f;n.links.new(t.outputs[0],u.inputs['Height'])
        if pr:n.links.new(pr.outputs[0],u.inputs['Normal'])
        n.links.new(u.outputs[0],I['Normal']);pr=u
    return m
def mesh(V,F,m,col=None,lisse=True,sub=0):
    V=np.asarray(V,'f4').reshape(-1,3);me=bpy.data.meshes.new('m')
    if isinstance(F,np.ndarray):
        k=F.shape[1];me.vertices.add(len(V));me.vertices.foreach_set('co',V.ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.astype('i4').ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype='i4'));me.update(calc_edges=True)
    else:me.from_pydata(V.tolist(),[],F);me.update()
    if lisse:me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if col is not None:
        c=np.asarray(col,'f4');c=np.broadcast_to(c,(len(V),4)) if c.ndim<2 else c.reshape(-1,4);a=me.attributes.new('col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.ascontiguousarray(c).ravel())
    me.materials.append(m);o=bpy.data.objects.new('o',me);C.objects.link(o)
    if sub:x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    return o
def gf(n,m,bu=False,bv=False):   # faces d'une grille n×m
    i=np.arange(n*m).reshape(n,m);a=np.arange(n if bu else n-1);b=np.arange(m if bv else m-1);a,b=np.meshgrid(a,b,indexing='ij');A=(a+1)%n;B=(b+1)%m;return np.stack([i[a,b],i[A,b],i[A,B],i[a,B]],-1).reshape(-1,4)
RGBA=lambda c,r:np.concatenate([np.asarray(c,'f4'),np.broadcast_to(np.asarray(r,'f4'),np.shape(c)[:-1])[...,None]],-1)
# ---------- la vaisselle ----------
PRO=[(0,.55),(7.6,.55),(8.6,.72),(9.4,1.15),(10.1,1.75),(11.0,2.15),(12.6,2.45),(13.25,2.52),(13.45,2.42),(13.3,2.25),(12.4,2.08),(11.0,1.78),(10.0,1.25),(9.2,.62),(8.2,.25),(7.6,0),(7.0,0),(6.8,.22),(0,.22)]
fond=lambda r:np.interp(r,[p[0] for p in PRO[:8]],[p[1] for p in PRO[:8]])
def tour(P,m,k=160,sub=1,col=None):
    P=np.array(P);a=np.linspace(0,2*np.pi,k,endpoint=False)[:,None];V=np.stack([P[:,0]*np.cos(a),P[:,0]*np.sin(a),np.broadcast_to(P[:,1],(k,len(P)))],-1);return mesh(V,gf(k,len(P),True),m,col,sub=sub)
def assiette(c=(.055,.095,.15)):tour(PRO,mat('gres',.24,col=c,coat=.7,cr=.04,bump=((.9,.03),)))
def planche():
    m=mat('bois',.5,coat=.08,cr=.3,bump=((3,.02),));r=np.concatenate([np.linspace(0,14.3,90),[14.6,14.75,14.75,14.6,14.2,0]]);z=np.concatenate([np.full(90,1.5),[1.46,1.3,.3,.08,0,0]]);k=360;a=np.linspace(0,2*np.pi,k,endpoint=False)[:,None];X=r*np.cos(a);Y=r*np.sin(a);Z=np.broadcast_to(z,X.shape)
    q=fb(P3(X*.16,Y*1.,Z*.5),.55,5);an=np.sin((Y*1.0+q*7+fb(P3(X*.05,Y*.3),1,3,2)*9)*3.0);fi=fb(P3(X*.35,Y*9,Z*9),1.,3,4);t=np.clip(.5+.32*an+.9*fi,0,1);c=mel((.17,.075,.030),(.42,.225,.105),t);mesh(np.stack([X,Y,Z],-1),gf(k,len(r),True),m,RGBA(c,.46+.1*fi))
# ---------- entasser ----------
class Tas:   # chaque grain se pose sur ce qui est déjà là, penché comme le tas
    def __init__(s,base=None,e=.07,R=13.4):
        s.e=e;s.R=R;s.n=int(2*R/e);x=(np.arange(s.n)+.5)*e-R;s.X,s.Y=np.meshgrid(x,x);s.r=np.hypot(s.X,s.Y);s.h=fond(s.r) if base is None else base(s.X,s.Y)
    def ix(s,x,y):return np.clip(((np.asarray(x)+s.R)/s.e).astype(int),0,s.n-1),np.clip(((np.asarray(y)+s.R)/s.e).astype(int),0,s.n-1)
    def pose(s,x,y,a,L,r,sol=.8,pen=1.1):   # renvoie centre et direction
        d=np.array([math.cos(a),math.sin(a)]);t=np.linspace(-.5,.5,5)*L;i,j=s.ix(x+t*d[0],y+t*d[1]);h=s.h[j,i]
        p=np.clip((h[3:].mean()-h[:2].mean())/(.75*L),-pen,pen);z0=(h-p*t).max()*sol+(h-p*t).mean()*(1-sol);n=math.hypot(1,p);z=z0+r
        m=max(3,int(L/r)+1);K=int(r/s.e)+1
        for q in np.linspace(-.5,.5,m)*(L-r)/n if L>2*r else [0]:
            i,j=s.ix(x+q*d[0],y+q*d[1]);A=slice(max(0,j-K),j+K+1),slice(max(0,i-K),i+K+1);D=(s.X[A]-x-q*d[0])**2+(s.Y[A]-y-q*d[1])**2;s.h[A]=np.maximum(s.h[A],np.where(D<r*r,z+p*q+np.sqrt(np.maximum(r*r-D,0)),-9))
        return (x,y,z),(d[0]/n,d[1]/n,p/n)
def rot(D,roll):   # x suit D
    D=np.asarray(D,'f8');D/=np.linalg.norm(D,axis=-1,keepdims=True);u=np.where(np.abs(D[:,2:])>.9,[[1.,0,0]],[[0,0,1.]]);y=np.cross(u,D);y/=np.linalg.norm(y,axis=-1,keepdims=True);z=np.cross(D,y);c,s=np.cos(roll)[:,None],np.sin(roll)[:,None];return np.stack([D,y*c+z*s,z*c-y*s],-1)
def semer(V,F,pos,di,m,col,roll=None,ech=None,vcol=None):
    n=len(pos)
    if not n:return
    V=np.asarray(V,'f8');R=rot(di,rg.uniform(0,6.28,n) if roll is None else np.asarray(roll));E=np.ones((n,1,3)) if ech is None else np.asarray(ech).reshape(n,1,-1);X=np.einsum('nij,nvj->nvi',R,V[None]*E)+np.asarray(pos)[:,None];col=np.asarray(col,'f4')
    c=np.broadcast_to(col[:,None],(n,len(V),4)).copy()
    if vcol is not None:c[...,:3]*=vcol[None,...,None] if np.ndim(vcol)==1 else vcol[None]
    Fa=(np.asarray(F)[None]+np.arange(n)[:,None,None]*len(V)).reshape(-1,np.shape(F)[1]);return mesh(X,Fa,m,c)
def grain(L,r,nu=12,nv=9,poi=2.):   # un grain allongé, axe x
    u=np.linspace(0,np.pi,nu)[:,None];v=np.linspace(0,2*np.pi,nv,endpoint=False)[None];x=-np.cos(u)*L/2;q=np.sin(u)**(2/poi)*r;V=np.stack([np.broadcast_to(x,(nu,nv)),q*np.cos(v),q*np.sin(v)],-1).reshape(-1,3);return V,gf(nu,nv,False,True)
def tube(L,R,ep,k=20,m=5,biais=0.,strie=0,ns=16,courbe=0.):
    v=np.linspace(0,2*np.pi,k,endpoint=False)[None];t=np.linspace(-.5,.5,m)[:,None];A=[]
    for r in(R,R-ep):
        q=r+(strie*np.cos(v*ns) if r==R else 0);y=q*np.cos(v);z=q*np.sin(v);y,z=np.broadcast_to(y,(m,k)),np.broadcast_to(z,(m,k));x=t*L+biais*y
        if courbe:a=x*courbe;x,z=np.sin(a)*(1/courbe-z),1/courbe-np.cos(a)*(1/courbe-z)
        A.append(np.stack([x,y,z],-1))
    V=np.concatenate(A).reshape(-1,3);F=gf(m,k,False,True);b=m*k;i=np.arange(k);j=(i+1)%k;u=(m-1)*k;return V,np.concatenate([F[:,::-1],F+b,np.stack([i,j,b+j,b+i],-1),np.stack([u+i,b+u+i,b+u+j,u+j],-1)])
def var(c,n,v=.12,ro=.4,t=.05):   # couleur par grain
    k=1+rg.normal(0,v,(n,1));return RGBA(np.clip(np.asarray(c)*k*(1+rg.normal(0,t,(n,3))),0,1),np.full(n,ro))
def dome(T,Rb,H,s=.55,x=0,y=0):   # hauteur voulue du tas
    d=np.hypot(T.X-x,T.Y-y)/(Rb*(1+.10*fb(P3(T.X,T.Y),.22,3,3)*2));return fond(T.r)+H*np.clip(1-d**2,0,None)**s*(1+.25*fb(P3(T.X,T.Y),.35,3,6)),d<1
def remplir(T,cible,ok,sortes,N=99999,rate=900):   # sortes : (poids, L, r, liste)
    p=np.array([s[0] for s in sortes],float);p/=p.sum();q=0;n=0;ys,xs=np.where(ok);
    while q<rate and n<N:
        k=rg.integers(len(xs));x,y=T.X[0,xs[k]],T.Y[ys[k],0]
        if T.h[ys[k],xs[k]]>cible[ys[k],xs[k]]-.08:q+=1;continue
        s=sortes[rg.choice(len(sortes),p=p)];s[3].append(T.pose(x,y,rg.uniform(0,6.28),s[1],s[2]));q=0;n+=1
def noyau(T,cible,ok,m,col,e=.9):   # l'intérieur du tas, qu'on ne voit pas
    h=np.where(ok,np.maximum(cible-e,T.h-.02),T.h-.02);f=4;Z=h[::f,::f];g=gf(*Z.shape);g=g[ok[::f,::f].ravel()[g].any(1)];mesh(np.stack([T.X[::f,::f],T.Y[::f,::f],Z-.03],-1),g,m,(*col,.6));T.h=np.maximum(T.h,np.where(ok,h,0))
def dessus():   # ce qui dépasse, vu d'en haut
    dg=bpy.context.evaluated_depsgraph_get();Vs=[];Fs=[];b=0
    for o in list(C.objects):
        if o.type!='MESH':continue
        me=o.evaluated_get(dg).data;v=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',v);me.calc_loop_triangles();f=np.empty(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('vertices',f);Vs.append(v.reshape(-1,3));Fs.append(f.reshape(-1,3)+b);b+=len(v)//3
    return BVHTree.FromPolygons(np.concatenate(Vs).tolist(),np.concatenate(Fs).tolist())
def hauteur(X,Y,B=None):
    B=B or dessus();D=Vector((0,0,-1));o=np.zeros(X.shape,'f4')
    for i in np.ndindex(X.shape):
        h=B.ray_cast(Vector((float(X[i]),float(Y[i]),30)),D)[0];o[i]=h.z if h else 0
    return o
def nappe(champ,ep,m,cou,flou=.8,e=.09,R=12.5,H=None,bord=.7,rel=None):
    """une sauce ou un fromage fondu : champ(X,Y) > 0 là où il y en a (en cm depuis le bord), posé sur ce qui dépasse"""
    n=int(2*R/e);x=(np.arange(n)+.5)*e-R;X,Y=np.meshgrid(x,x);d=champ(X,Y);j,i=np.where(d>-.4);j0,j1,i0,i1=max(0,j.min()-2),j.max()+3,max(0,i.min()-2),i.max()+3;X,Y,d=[a[j0:j1,i0:i1] for a in(X,Y,d)];h=hauteur(X,Y) if H is None else H(X,Y);h=h.astype('f4')
    k=int(3*flou/e)|1;hm=cv2.dilate(h,np.ones((int(flou/e)|1,)*2));hb=cv2.GaussianBlur(np.maximum(h,hm*.55+h*.45),(k,k),flou/e/1.6);t=np.clip(d/bord,0,1);t=np.sqrt(1-(1-t)**2)
    q=rel(X,Y) if rel else 0;z=np.maximum(h*(1-t)+np.maximum(hb,h-.3)*t+ep*t*(1+q),h*(t>.35)+.05*t-9*(t<=.35));z=cv2.GaussianBlur(z,(0,0),.12/e)+0;z=np.where(d<0,h-.12+np.maximum(d,-.4)*.4,z);g=gf(*X.shape);g=g[(d.ravel()[g]>-.35).all(1)]
    c=cou(X,Y,z,d);return mesh(np.stack([X,Y,z],-1),g,m,c)
def taches(l,k=2.2):   # réunion douce de disques (x,y,r)
    l=np.array(l,float)
    def f(X,Y):
        s=0
        for x,y,r in l:s=s+np.exp(-k*((np.hypot(X-x,Y-y)/r)**2-1))
        return np.log(np.maximum(s,1e-9))/k*np.mean(l[:,2])*.5+.35*fb(P3(X,Y),.7,3,1)
    return f
BAS=None
def basilic(l):
    m=mat('basilic',.36,sss=.15,ray=(.3,.6,.1),coat=.35,cr=.15);p,q=26,17;u=np.linspace(0,1,p)[:,None];v=np.linspace(-1,1,q)[None];w=np.sin(np.pi*u**.8)*.62*(1-.12*u);nv=np.sin(u*24-np.abs(v)*7)
    for x,y,z,a,t,i in l:
        X=u*2.1+0*v;Y=v*w;Z=.40*np.sin(u*2.6)+.42*v*v*w+.035*nv*(1-np.abs(v)*.3)*np.minimum(1,np.abs(v)*5);c=mel((.035,.15,.022),(.10,.30,.05),np.clip(.35+.25*nv*np.minimum(1,np.abs(v)*4)+(np.abs(v)<.06)*.6,0,1)*np.ones_like(X));o=mesh(np.stack([X,Y,Z],-1),gf(p,q),m,RGBA(c,.36));o.scale=(t,)*3;o.rotation_euler=(0,-i,a);o.location=(x,y,z);k=o.modifiers.new('e','SOLIDIFY');k.thickness=.03
def citron(x,y,z,a,r=2.3):   # un quartier
    m=mat('pulpe',.2,sss=.4,ray=(1,.8,.2),coat=.6,cr=.08,bump=((9,.03),));n,k=26,22;th=np.linspace(-.52,.52,n)[:,None];rr=np.linspace(0,1,k)[None];V=[];
    # deux faces coupées et l'écorce, dans le repère du quartier (axe y)
    def face(s):
        y=np.linspace(-1,1,n)[:,None];R=np.sqrt(np.maximum(1-y**2,0))**.8;q=rr*R;b=q*r;X=b*math.cos(s*.55);Z=b*math.sin(s*.55);Y=y*r*1.18*np.ones_like(rr);bl=ss(rr,.80,.86)*(1-ss(rr,.93,.96));ec=ss(rr,.94,.97);c=mel((.86,.68,.10),(.93,.90,.72),bl);c=mel(c,(.90,.62,.02),ec);c=c*(1-.18*np.abs(np.sin(y*9+rr*3))[...,None]*(1-bl[...,None]));return np.stack([X,Y,Z],-1),c
    for s in(-1,1):
        v,c=face(s);o=mesh(v,gf(n,k),m,RGBA(c,.2));o.location=(x,y,z);o.rotation_euler=(0,-math.pi/2+.25,a)
    y_=np.linspace(-1,1,n)[:,None];t=np.linspace(-.55,.55,k)[None];R=np.sqrt(np.maximum(1-y_**2,0))**.8*r;v=np.stack([R*np.cos(t),y_*r*1.18*np.ones_like(t),R*np.sin(t)],-1);o=mesh(v,gf(n,k),mat('ecorce',.35,sss=.2,coat=.3,cr=.2,bump=((14,.02),)),(.88,.60,.02,.35));o.location=(x,y,z);o.rotation_euler=(0,-math.pi/2+.25,a)
# ---------- les plats : n de 0 (petite) à 5 (énorme) ----------
def cumul(t,l):return l[t]
CH=[]
def pates(n):
    N=[24,46,74,106,144,188];m=mat('pate',.34,sss=.3,ray=(1,.55,.2),ech=.3,coat=.4,cr=.16);V,F=tube(3.7,.52,.12,k=72,m=9,biais=.8,strie=.026);v2,f2=tube(3.7,.52,.12,k=14,m=2,biais=.8)
    from mathutils import Matrix
    q=np.random.default_rng(5)
    for e in range(n+1):
        if len(CH)>=N[e]:continue
        me=bpy.data.meshes.new('pc');me.from_pydata(v2.tolist(),[],f2.tolist());me.update();P=np.array(PRO);a=np.linspace(0,2*np.pi,64,endpoint=False)[:,None];pv=np.stack([P[:,0]*np.cos(a),P[:,0]*np.sin(a),np.broadcast_to(P[:,1],(64,len(P)))],-1);pl=mesh(pv,gf(64,len(P),True),m,(0,0,0,1))
        bpy.ops.rigidbody.world_add();W_=S.rigidbody_world;W_.collection=bpy.data.collections.new('rb');W_.substeps_per_frame=14;W_.solver_iterations=24;S.gravity=(0,0,-300);O=[]
        def rb(o,t,f,h):W_.collection.objects.link(o);r=o.rigid_body;r.type=t;r.friction=f;r.restitution=0;r.collision_shape=h;r.use_margin=True;r.collision_margin=.02;return r
        rb(pl,'PASSIVE',.95,'MESH');nou=N[e]-len(CH);haut_=max([M.translation.z for M in CH],default=1)
        for i in range(N[e]):
            o=bpy.data.objects.new('p',me);C.objects.link(o)
            if i<len(CH):o.matrix_world=CH[i]
            else:j=i-len(CH);r=min(5.5,2.0+.35*math.sqrt(i))*math.sqrt(q.random());a=q.uniform(0,6.28);o.matrix_world=Matrix.Translation((r*math.cos(a),r*math.sin(a),haut_+2.5+j*.55))@Matrix.Rotation(q.uniform(0,6.28),4,'Z')@Matrix.Rotation(q.normal(0,.5),4,'Y')@Matrix.Rotation(q.uniform(0,6.28),4,'X')
            O.append(o)
        bpy.context.view_layer.update()
        for o in O:r=rb(o,'ACTIVE',.95,'CONVEX_HULL');r.mass=.004;r.linear_damping=.35;r.angular_damping=.9
        fin=100+int(nou*.9);S.frame_end=fin;W_.point_cache.frame_end=fin
        for f in range(1,fin+1):S.frame_set(f)
        d=bpy.context.evaluated_depsgraph_get();CH[:]=[o.evaluated_get(d).matrix_world.copy() for o in O];bpy.ops.rigidbody.world_remove()
        for o in O+[pl]:bpy.data.objects.remove(o)
        S.frame_set(1)
        CH[:]=[M if M.translation.z>.4 and M.translation.xy.length<12 else Matrix.Translation((q.uniform(-2,2),q.uniform(-2,2),6)) for M in CH]
    assiette();K=[M for M in CH[:N[n]] if M.translation.z<5.9];X=np.concatenate([V@np.array(M.to_3x3()).T+np.array(M.translation) for M in K]);c=np.repeat(var((.83,.45,.09),len(K),.07,.33,.03),len(V),0);mesh(X,(F[None]+np.arange(len(K))[:,None,None]*len(V)).reshape(-1,4),m,c)
    z=hauteur(np.array([[0.,.4,-.4]]),np.array([[0.,.3,-.3]])).max();basilic([(.25*math.cos(a),.25*math.sin(a),z+.02,a,t,i) for a,t,i in((.4,1.15,.35),(2.4,1.05,.3),(4.4,.9,.5))])
def riz_sur(T,cible,ok,sortes,coul,ro=.35,sss=.45,L=.72,r=.145,nom='riz',poids=1):
    l=[];S_=[(poids,L,r,l)]+sortes;noyau(T,cible,ok,mat('fond',.6,sss=.2),coul);remplir(T,cible,ok,S_);V,F=grain(L,r);semer(V,F,[p[0] for p in l],[p[1] for p in l],mat(nom,ro,sss=sss,ray=(.8,.6,.35),ech=.12,coat=.25,cr=.2),var(coul,len(l),.06,ro,.03));return len(l)
def koshari(n):
    assiette();T=Tas();R=[4.6,5.8,6.9,7.8,8.6,9.4][n];H=[1.3,1.8,2.4,3.0,3.7,4.5][n];ci,ok=dome(T,R,H);le,ma,sp=[],[],[];riz_sur(T,ci,ok,[(.34,.46,.13,le),(.10,1.35,.27,ma),(.035,2.4,.10,sp)],(.74,.47,.20),.38,.4)
    V,F=grain(.5,.24,10,12);V=V*[1,1,.52];semer(V,F,[p[0] for p in le],[p[1] for p in le],mat('lentille',.42,sss=.15,coat=.25,cr=.25),var((.165,.085,.035),len(le),.2,.42))
    V,F=tube(1.5,.28,.085,k=22,m=9,courbe=.75);semer(V,F,[p[0] for p in ma],[p[1] for p in ma],mat('coude',.33,sss=.35,ech=.2,coat=.4,cr=.15),var((.80,.52,.20),len(ma),.06,.33,.02))
    V,F=grain(2.5,.10,14,8,6.);V[:,2]+=.16*V[:,0]**2*.5;semer(V,F,[p[0] for p in sp],[p[1] for p in sp],mat('spag',.33,sss=.35,ech=.2,coat=.4),var((.80,.52,.20),len(sp),.05,.33,.02))
    f=taches([(0,0,R*.42),(R*.28,-R*.20,R*.30),(-R*.30,-.14*R,R*.30),(.05*R,.24*R,R*.30),(0,-R*.42,R*.22)])
    def cs(X,Y,z,d):q=fb(P3(X,Y),1.8,4,2);c=mel((.30,.022,.008),(.50,.065,.014),np.clip(.5+1.4*q,0,1));return RGBA(c,.24+.1*np.abs(q))
    nappe(f,.22,mat('tomate',.25,sss=.25,ray=(1,.2,.08),ech=.2,coat=.6,cr=.08,bump=((4,.09),(13,.03))),cs,flou=.45,e=.07,rel=lambda X,Y:1.1*fb(P3(X,Y),1.9,4,5),H=lambda X,Y:T.h[T.ix(X,Y)[1],T.ix(X,Y)[0]])
    B=dessus();U=Tas(lambda X,Y:np.zeros_like(X));f_=4;h=hauteur(U.X[::f_,::f_],U.Y[::f_,::f_],B);U.h=cv2.resize(h,(U.n,U.n),interpolation=cv2.INTER_LINEAR)
    k=[5,8,12,17,23,30][n];po=[]
    for i in range(k):r=R*.62*math.sqrt(rg.random());a=rg.uniform(0,6.28);po.append(U.pose(r*math.cos(a),r*math.sin(a),a,.5,.46,sol=.6))
    V,F=grain(1.0,.47,16,16,2.2);V[:,2]*=.93;V[:,1]*=1+.10*np.cos(np.arctan2(V[:,2],V[:,1])*2);semer(V,F,[p[0] for p in po],[p[1] for p in po],mat('chiche',.36,sss=.35,ech=.25,coat=.3,cr=.2,bump=((6,.03),)),var((.72,.44,.17),k,.05,.36,.02))
    # oignons frits : des lanières brunes, vrillées
    k=[40,64,94,126,164,210][n];m=mat('oignon',.34,sss=.18,ray=(1,.4,.1),ech=.1,coat=.5,cr=.16,bump=((8,.03),))
    for i in range(k):
        r=R*.40*abs(rg.normal(0,.75));a=rg.uniform(0,6.28);L=rg.uniform(1.1,2.5);w=rg.uniform(.09,.2);(x,y,z),d=U.pose(r*math.cos(a),r*math.sin(a),rg.uniform(0,6.28),L*.8,.12,sol=.75);u=np.linspace(-.5,.5,22)[:,None];v=np.linspace(-1,1,4)[None];cu=rg.uniform(.6,2.4);tw=rg.uniform(-2.5,2.5);X=np.sin(u*cu)*L/cu;Z0=(1-np.cos(u*cu))*L/cu*.8*rg.choice([-.4,1]);Y0=.12*L*np.sin(u*rg.uniform(3,7)+rg.uniform(0,6));an=tw*u+rg.uniform(-.6,.6);b=rg.uniform(.45,1.25)
        c=mel(np.array((.30,.115,.028))*b,np.array((.085,.026,.010)),np.clip(np.abs(u)*1.5+.35*np.abs(v)**3+rg.uniform(-.2,.25),0,1));o=mesh(np.stack([X+0*v,Y0+v*w*np.cos(an),Z0+v*w*np.sin(an)],-1),gf(22,4),m,RGBA(c,.32));q=o.modifiers.new('e','SOLIDIFY');q.thickness=.035;o.modifiers.new('s','SUBSURF').render_levels=1;o.rotation_euler=(0,-math.asin(max(-.8,min(.8,d[2]))),math.atan2(d[1],d[0]));o.location=(x,y,z+.05)
def mouloukhia(n):
    assiette();T=Tas();R=[3.7,4.4,5.1,5.8,6.4,7.0][n];H=[1.7,2.2,2.7,3.2,3.7,4.2][n];x0=-2.2;ci,ok=dome(T,R,H,.5,x0,1.2);ve=[];riz_sur(T,ci,ok,[(.07,1.3,.075,ve)],(.80,.75,.65),.34,.5);V,F=grain(1.4,.08,10,7,6.);V[:,2]+=.12*V[:,0]**2;semer(V,F,[p[0] for p in ve],[p[1] for p in ve],mat('verm',.4,sss=.2,coat=.3),var((.40,.17,.045),len(ve),.15,.4))
    q=[.72,.80,.88,.95,1.02,1.08][n];f0=taches([(2.6*q,-2.2*q,4.2*q),(5.0*q,1.0*q,3.0*q),(-1.0*q,-4.6*q,3.1*q),(-4.6*q,-3.6*q,2.3*q),(.8,-.2,2.4*q)])
    f=lambda X,Y:np.minimum(f0(X,Y),(9.6-np.hypot(X,Y))*1.0)
    def cs(X,Y,z,d):
        a=fb(P3(X,Y),2.6,4,1);b=fb(P3(X,Y),9,2,3);c=mel((.020,.062,.008),(.075,.165,.022),np.clip(.42+1.5*a,0,1));c=mel(c,(.010,.035,.005),ss(b,.10,.22)*.8);c=mel(c,(.16,.26,.05),ss(-b,.16,.26)*.45);return RGBA(c,.27+.12*ss(b,.1,.2))
    lis=lambda X,Y:np.maximum(T.h[T.ix(X,Y)[1],T.ix(X,Y)[0]],1.25-.0*X)
    nappe(f,.16,mat('moulou',.15,sss=.2,ray=(.3,.7,.1),ech=.2,coat=.35,cr=.12,bump=((5,.05),(16,.03)),spec=.35),cs,flou=.6,e=.07,rel=lambda X,Y:.5*fb(P3(X,Y),1.4,3,5),H=lis,bord=.9)
    B=dessus();m=mat('ail',.4,sss=.3,coat=.4,cr=.2,bump=((9,.03),));k=[26,36,48,60,74,90][n];A_=[];pp=[]
    for i in range(k*3):
        a=rg.uniform(0,6.28);r=2.6*q*math.sqrt(rg.random());x,y=2.6*q+r*math.cos(a),-1.7*q+r*math.sin(a)
        if len(pp)<k and f(np.array([[x]]),np.array([[y]]))[0,0]>.8:h=hauteur(np.array([[x]]),np.array([[y]]),B)[0,0];pp.append(((x,y,h+.05),(math.cos(a*3),math.sin(a*3),rg.normal(0,.2))))
    V,F=grain(.34,.12,7,6,3.);V*=1+.25*rg.normal(0,1,(len(V),1))*.6;semer(V,F,[p[0] for p in pp],[p[1] for p in pp],m,var((.62,.33,.09),len(pp),.28,.4),ech=rg.uniform(.6,1.5,(len(pp),1)))
    # gouttes d'huile, plates et brillantes
    go=[];
    for i in range(120):
        a=rg.uniform(0,6.28);r=6*math.sqrt(rg.random());x,y=2.2+r*math.cos(a),-2+r*math.sin(a)
        if f(np.array([[x]]),np.array([[y]]))[0,0]>1.1 and len(go)<30+n*6:go.append((x,y,hauteur(np.array([[x]]),np.array([[y]]),B)[0,0]-.015,rg.uniform(.05,.2)))
    V,F=grain(2,1,9,14);semer(V*[1,1,.13],F,[g[:3] for g in go],[(1,0,0)]*len(go),mat('huile',.05,coat=1,cr=.02),var((.14,.17,.02),len(go),.1,.05),roll=np.zeros(len(go)),ech=np.array([[g[3]]*3 for g in go]))
    x,y=(-6.9,-4.9);citron(x,y,fond(math.hypot(x,y))+.35,2.4,2.0)
def crevette(x,y,z,a,t=1.,cote=0):
    n,k=96,26;s=np.linspace(0,1,n)[:,None];v=np.linspace(0,2*np.pi,k,endpoint=False)[None];th=.25+s*4.0;Rc=1.55*(1-.12*s);g=(.66*np.sin(np.pi*np.clip(s*.86+.10,0,1))**.62*(1-.42*s));seg=(s*6.6)%1;an=np.clip(s*6.6,0,5.99);ring=.045*(1-seg)**.5*(s<.92)
    q=g+ring;rad=q*np.cos(v)*1.0;hz=q*np.sin(v)*.92;X=(Rc+rad)*np.cos(th);Y=(Rc+rad)*np.sin(th);Z=hz;d=np.cos(v);band=np.exp(-((seg-.12)/.16)**2);c=mel((.88,.36,.16),(.74,.10,.02),np.clip(band*.9+.35*ss(d,.1,.9)+.25*fb(P3(X,Y,Z),3,3),0,1));c=mel(c,(.92,.62,.44),ss(-d,.35,.95)*.7)
    m=mat('crev',.28,sss=.4,ray=(1,.4,.25),ech=.25,coat=.55,cr=.12,bump=((7,.02),));o=[mesh(np.stack([X,Y,Z],-1),gf(n,k,False,True),m,RGBA(c,.28))]
    e=4.25;ex,ey=1.55*.88*math.cos(e),1.55*.88*math.sin(e);tx,ty=-math.sin(e),math.cos(e)
    for i,w in enumerate((-.75,-.36,0,.36,.75)):   # la queue
        u=np.linspace(0,1,12)[:,None];b=np.linspace(-1,1,7)[None];l=1.05-.18*abs(w);wd=.25*np.sin(np.pi*(u*.8+.12))**.7;U=u*l;Vv=b*wd;ca,sa=math.cos(w),math.sin(w);A_=U*ca-0*Vv;Bz=U*sa+Vv*ca*.95;c=mel((.86,.26,.08),(.45,.05,.02),ss(u,.55,1)*np.ones_like(b));p=mesh(np.stack([ex+tx*A_-.0,ey+ty*A_,Bz*.8+.05*np.abs(b)],-1),gf(12,7),m,RGBA(c,.25));p.modifiers.new('e','SOLIDIFY').thickness=.03;o.append(p)
    for p in o:p.scale=(t,)*3;p.rotation_euler=(rg.uniform(-.25,.25)+cote,rg.uniform(-.2,.2),a);p.location=(x,y,z)
def moule(x,y,z,a,t=1.,inc=.5):
    n,k=40,48;r=np.linspace(0,1,n)[:,None];v=np.linspace(0,2*np.pi,k,endpoint=False)[None];co=np.cos(v);L=1.9;w=.92*(1-.28*co-.10*co**2);bx=L*.92*co;by=w*np.sin(v);noir=mat('coque',.2,coat=.8,cr=.07,bump=((5,.02),));nac=mat('nacre',.18,sss=.1,coat=.8,cr=.06);O=[]
    for s in(1,-1):
        X=r*bx-.5*(1-r)*0;Y=r*by;Z=-.72*np.sqrt(np.maximum(1-r**2,0))*(1-.25*r*co);st=np.sin(r*46+fb(P3(X,Y),1.5,3)*5);c=mel((.012,.014,.030),(.045,.055,.11),np.clip(.4+.35*st+.5*r**6,0,1));ex=mesh(np.stack([X,Y,Z],-1),gf(n,k,False,True),noir,RGBA(c,.2));q=.94;ci=mel((.62,.60,.63),(.10,.11,.20),ss(r,.72,.98)*np.ones_like(v));inn=mesh(np.stack([X*q,Y*q,Z*.90+.02],-1),gf(n,k,False,True),nac,RGBA(ci,.18));bo=mesh(np.stack([np.stack([X[-1],Y[-1],Z[-1]],-1),np.stack([X[-1]*q,Y[-1]*q,Z[-1]*.9+.02],-1)]),gf(2,k,False,True),noir,(.02,.02,.04,.2));O.append((s,[ex,inn,bo]))
    u=np.linspace(0,np.pi,26)[:,None];q=np.sin(u)**.7;X=-1.12*np.cos(u)+0*v;Y=.52*q*np.cos(v)*(1+.12*np.sin(u*9));Z=.34*q*np.sin(v)*(1+.15*np.sin(v*3+u*5));c=mel((.86,.36,.07),(.95,.62,.26),np.clip(.4+1.4*fb(P3(X,Y,Z),1.6,3),0,1));c=mel(c,(.20,.07,.03),ss(np.abs(np.cos(v)),.93,1.)*.75);ch=mesh(np.stack([X,Y,Z-.18],-1),gf(26,k,False,True),mat('chair',.2,sss=.5,ray=(1,.45,.15),ech=.3,coat=.8,cr=.08),RGBA(c,.2));O[0][1].append(ch)
    from mathutils import Matrix
    B=Matrix.Translation((x,y,z))@Matrix.Rotation(a,4,'Z')@Matrix.Rotation(inc,4,'Y')@Matrix.Scale(t,4)
    for s,l in O:
        M=B if s>0 else B@Matrix.Translation((-1.62,0,0))@Matrix.Rotation(-1.05,4,'Y')@Matrix.Translation((1.62,0,0))@Matrix.Rotation(math.pi,4,'X')
        for o in l:o.matrix_world=M
def paella(n):
    assiette((.42,.40,.36));T=Tas();R=[4.8,5.9,6.9,7.8,8.6,9.3][n];H=[.9,1.15,1.45,1.8,2.2,2.7][n];ci,ok=dome(T,R,H,.42);pp=[];riz_sur(T,ci,ok,[(.022,.5,.27,pp)],(.90,.45,.030),.30,.5,L=.70,r=.17);V,F=grain(.56,.28,14,14);semer(V,F,[p[0] for p in pp],[p[1] for p in pp],mat('pois',.32,sss=.3,ray=(.4,.8,.2),coat=.4,cr=.15,bump=((7,.015),)),var((.13,.30,.03),len(pp),.12,.32))
    h=lambda x,y,r=.9:float(T.h[(T.X-x)**2+(T.Y-y)**2<r*r].max());m=mat('poivron',.25,sss=.3,ray=(1,.2,.05),coat=.7,cr=.08)
    for i in range([3,4,6,8,10,12][n]):
        a=i*2.4+.5;r=R*(.30+.42*((i*.618)%1));x,y=r*math.cos(a),r*math.sin(a);L=rg.uniform(2.4,3.4);u=np.linspace(-.5,.5,30)[:,None];v=np.linspace(-1,1,7)[None];cu=rg.uniform(.6,1.3);z=h(x,y,1.0);b=mesh(np.stack([np.sin(u*cu)*L/cu+0*v,v*.30*(1-.7*np.abs(u*2)**6),(np.cos(u*cu)-1)*L/cu*.35+.07*(1-v*v)+.05*np.sin(u*7)],-1),gf(30,7),m,(.62,.035,.012,.24));b.modifiers.new('e','SOLIDIFY').thickness=.13;b.modifiers.new('s','SUBSURF').render_levels=1;b.location=(x,y,z+.02);b.rotation_euler=(rg.normal(0,.12),rg.normal(0,.1),rg.uniform(0,6.28))
    C_=[(-.36,-.42,2.6),(.44,-.30,.2),(.02,.46,4.0),(-.62,.18,1.4),(.60,.34,5.3),(.12,-.78,3.2)];M_=[(.05,-.02,.4),(-.10,-.80,2.0),(.78,.02,5.6),(-.40,.50,3.6),(.33,.62,4.8),(-.86,-.16,1.2)]
    for i in range([1,2,3,4,5,6][n]):x,y,a=C_[i];x*=R;y*=R;crevette(x,y,h(x,y,1.5)+.36,a,.98)
    for i in range([1,2,2,3,4,5][n]):x,y,a=M_[i];x*=R;y*=R;moule(x,y,h(x,y,1.0)+.30,a,.92,-.15)
    a=-.62;x,y=10.4*math.cos(a),10.4*math.sin(a)
    if n<5:citron(7.9,-6.0,fond(9.9)+.25,-.7,2.0)
def raclette(n):
    assiette((.36,.35,.33));T=Tas();N=[2,3,4,5,7,9][n];PO=[(-4.2,-.6,.3),(-.9,-2.3,1.2),(-2.2,3.0,2.4),(-6.6,2.6,1.1),(-4.8,-4.5,2.7),(1.3,1.6,.6),(-7.4,-1.3,1.5),(1.6,5.0,2.9),(-2.6,.4,.9)];mp=mat('pdt',.42,sss=.4,ray=(1,.7,.3),ech=.35,coat=.18,cr=.25,bump=((3,.05),(16,.015)))
    for i in range(N):
        x,y,a=PO[i];L,r=[(3.9,1.62),(3.5,1.55),(4.2,1.6),(3.4,1.45),(3.6,1.5),(3.3,1.4),(3.7,1.45),(3.5,1.5),(3.4,1.45)][i];(px,py,pz),d=T.pose(x,y,a,L*.7,r*.93,sol=.8,pen=.5);V,F=grain(L,r,60,60,2.3);V=V*(1+.16*fb(V+i*7,.45,3,i)[:,None]);R_=rot([d],np.array([rg.uniform(0,6)]))[0];q=fb(V+i*3,.9,4,2);c=mel((.70,.44,.13),(.86,.62,.26),np.clip(.5+1.9*q,0,1));pe=ss(fb(V+i*5,.75,4,5),.07,.13);c=mel(c,(.40,.21,.075),pe*.9);mesh(V@R_.T+[px,py,pz-.12],F,mp,RGBA(c,.42+.15*pe))
    k=[1,2,2,3,4,5][n];Q=[(-4.0,-.9,2.3),(-1.0,-2.2,2.1),(-2.0,2.8,2.2),(1.0,1.3,2.0),(-4.6,-4.2,2.0)][:k];L=[(x,y,r) for x,y,r in Q]
    for x,y,r in Q:   # le fromage coule vers le bord
        a=math.atan2(y-.4,x+2);L+=[(x+math.cos(a)*r*.75,y+math.sin(a)*r*.75,r*.55),(x+math.cos(a+1.3)*r*.8,y+math.sin(a+1.3)*r*.8,r*.45),(x+math.cos(a-1.1)*r*.95,y+math.sin(a-1.1)*r*.95,r*.42),(x+.3,y-r*1.0,r*.44)]
    def cs(X,Y,z,d):
        a=fb(P3(X,Y),.55,4,2);b=fb(P3(X,Y),2.4,4,4);c=mel((.86,.52,.10),(.93,.68,.22),np.clip(.5+1.2*a,0,1));gr=ss(a*1.1+b*.75+.12*(z-2.4),.06,.24)*ss(d,.2,.8);c=mel(c,(.62,.27,.055),gr*.85);c=mel(c,(.20,.065,.018),ss(a+b*1.1+.08*(z-2.6),.30,.42)*ss(d,.4,1)*.8);return RGBA(c,.26+.2*gr)
    nappe(taches(L,2.0),.40,mat('raclette',.27,sss=.45,ray=(1,.6,.22),ech=.5,coat=.45,cr=.10,bump=((1.6,.05),(7,.02))),cs,flou=1.15,e=.07,bord=.75,rel=lambda X,Y:.55*fb(P3(X,Y),.8,3,5)+.5*np.clip(fb(P3(X,Y),1.5,2,6)-.12,0,1)*3)
    # jambon cru et viande des grisons : des tranches fines, pliées
    mj=mat('jambon',.33,sss=.35,ray=(1,.3,.2),ech=.15,coat=.35,cr=.18,bump=((6,.015),))
    J=[(5.6,-1.9,3.5,0),(6.4,2.4,3.1,1),(3.6,-5.0,3.0,1),(5.2,5.9,2.9,0),(8.3,.2,2.6,0),(1.4,-6.6,2.7,0)]
    for i in range([1,2,3,4,5,6][n]):
        x,y,R_,g=J[i];p,q=60,260;r=np.linspace(.08,1,p)[:,None];v=np.linspace(0,2*np.pi,q,endpoint=False)[None];f=4+i%2;am=.75*r**1.2;o=.95*np.sin(f*v+2.6*r+i)+.30*np.sin((f+2)*v-1.5*r+2*i);rr=R_*r*(.72+.10*np.sin(2*v+i))*(1+.13*np.cos(f*v+2.6*r+i));Z=.25+R_*(.34*r**1.3)+am*o*.62+.12*fb(P3(rr*np.cos(v),rr*np.sin(v)),1,3,i);X=rr*np.cos(v+.10*o*r);Y=rr*np.sin(v+.10*o*r);w=fb(np.stack([r*np.cos(v)*3+i,r*np.sin(v)*1.1,0*o],-1),1.3,4,3)
        c=mel((.46,.055,.040),(.62,.135,.095),np.clip(.5+1.6*w,0,1)) if not g else mel((.205,.022,.020),(.33,.050,.038),np.clip(.5+1.6*w,0,1));c=mel(c,(.90,.74,.62),np.clip(ss(np.abs(w),.0,.035)*-1+1,0,1)*(.55 if not g else .25));c=mel(c,(.92,.80,.70),ss(r,.90,.95)*(.92 if not g else .15)*np.ones_like(v));ob=mesh(np.stack([X,Y,Z],-1),gf(p,q,False,True),mj,RGBA(c,.33));ob.modifiers.new('e','SOLIDIFY').thickness=.045;ob.location=(x,y,fond(math.hypot(x,y))-.05);ob.rotation_euler=(rg.uniform(-.2,.2),rg.uniform(-.2,.1),i)
    mc=mat('cornichon',.24,sss=.3,ray=(.5,.8,.2),ech=.2,coat=.65,cr=.09);K=[(-1.2,-7.0,.25),(-3.2,-7.5,-.2),(.6,-7.9,.4),(-1.6,-8.1,.05),(-5.0,-7.2,-.55),(-3.6,-8.4,-.3),(2.6,-8.0,.35),(-6.6,-6.0,-.7)]
    for i in range([2,3,4,5,7,8][n]):
        x,y,a=K[i];V,F=grain(2.5+.4*math.sin(i*4),.40,46,28,3.2);ve=np.maximum(0,fb(V+i*9,2.1,2,i)-.10);V=V*(1+np.stack([0*ve,1.3*ve,1.3*ve],-1));V[:,1]+=.07*V[:,0]**2*math.cos(i);c=mel((.085,.135,.020),(.25,.30,.075),np.clip(.35+2.4*ve+.9*fb(V+i,.9,3,3),0,1));o=mesh(V,F,mc,RGBA(c,.24));o.location=(x,y,fond(math.hypot(x,y))+.40);o.rotation_euler=(rg.uniform(0,6),0,a)
def pizza(n):
    planche();k=[1,2,3,4,6,8][n];R=11.6;mz=mat('pizza',.4,sss=.28,ray=(1,.5,.25),ech=.25,coat=.18,cr=.12,bump=((5,.03),(17,.012)));B_=rg.random((26,3));bl=[]
    for i in range(24):
        r=9.0*math.sqrt((i+.5)/24);a=i*2.39996;bl.append((r*math.cos(a),r*math.sin(a),.95+.55*B_[i,0],B_[i,1]))
    def surf(X,Y):
        r=np.hypot(X,Y);an=np.arctan2(Y,X);p=P3(X,Y);n1=fb(p,.42,4,1);n2=fb(p,1.3,4,2);n3=fb(p,4,3,3);Re=R*(1+.018*np.sin(3*an+1)+.012*np.sin(7*an));u=(r-(Re-1.05))/1.05;cr=np.sqrt(np.clip(1-np.clip(np.abs(u),0,1)**2.4,0,1))*(1.02+.9*n1+.3*n2)
        s=ss(Re-1.88-r+.7*n2,0,.22);z=.42+.10*n1+cr*1.0;z=np.maximum(z,.42+.0*r);sauce=s*(.10+.16*n2+.05*n3);moz=np.full(X.shape,-9.)
        for x,y,q,t in bl:moz=np.maximum(moz,1-np.hypot(X-x,(Y-y)*(1+.25*t))/(q*1.25)+.85*n1+.35*n2)
        rp=ss(fb(p,1.9,4,6),.05,.12)*s;mm=ss(moz,0,.16)*s;zm=np.clip(moz,0,1);z=z+sauce*(1-mm)+mm*(.12+.20*np.sqrt(np.clip(zm,0,1))+.16*n2)
        cg=np.clip(.45+1.1*n1+.9*n2,0,1);c=mel((.66,.36,.125),(.85,.60,.30),cg);c=mel(c,(.36,.135,.035),ss(n1+.6*n2+.12*np.clip(cr-1,0,1),.10,.26)*.85);c=mel(c,(.035,.018,.012),ss(n1*.8+n2,.24,.36)*.9*ss(cr,.8,1.2));cs=mel((.36,.026,.008),(.52,.065,.014),np.clip(.5+.7*n3+1.2*n2,0,1));c=mel(c,cs,s);c=mel(c,(.80,.36,.07),rp*.42*(1-mm));cm=mel((.93,.84,.62),(.90,.58,.20),np.clip(1-zm*2.0,0,1)*.7);cm=mel(cm,(.55,.24,.06),ss(n2+.5*n3,.16,.30)*ss(zm,.18,.5)*.8);c=mel(c,cm,mm);ro=.55*(1-s)+s*(.22*(1-mm)+.30*mm);return z,c,ro
    for i in range(k):
        # la première part est devant, les autres suivent autour
        o=[0,1,-1,2,-2,3,-3,4][i];am=math.pi/2+o*math.pi/4;ga=.012;na,nr=150,420;a=np.linspace(-math.pi/8+ga,math.pi/8-ga,na)[:,None];r=np.linspace(.12,R*1.03,nr)[None];X=r*np.cos(am+a);Y=r*np.sin(am+a);z,c,ro=surf(X,Y);bo=ss(R*1.032-r,0,.10);z=z*bo;f=.16 if k<8 else .07;dx,dy=f*math.cos(am),f*math.sin(am);mesh(np.stack([X+dx,Y+dy,z+1.5],-1),gf(na,nr),mz,RGBA(c,ro))
        for e in(0,-1):   # la tranche
            t=np.linspace(0,1,7)[:,None];zz=z[e][None]*t;cc=mel((.80,.58,.33),(.88,.72,.46),np.clip(.5+2*fb(P3(X[e][None]*1.,zz*4,0),1.6,3,2),0,1));cc=mel(cc,(.55,.27,.08),ss(1-t,.80,1)*np.ones_like(zz));cc=mel(cc,np.broadcast_to(c[e][None],cc.shape),ss(t,.78,.93)*np.ones_like(zz));mesh(np.stack([np.broadcast_to(X[e]+dx,zz.shape),np.broadcast_to(Y[e]+dy,zz.shape),zz+1.5],-1),gf(7,nr),mz,RGBA(cc,.55))
    B=dessus();l=[]
    for i,(r,a) in enumerate([(5.2,1.45),(4.9,2.4),(6.4,.75),(4.2,3.5),(6.6,-.25),(5.4,4.5),(5.0,5.2),(7.6,2.0)]):
        x,y=r*math.cos(a),r*math.sin(a);o=[abs(((a+math.pi/2+math.pi)%(2*math.pi))-math.pi)/(math.pi/4)][0];h=hauteur(np.array([[x]]),np.array([[y]]),B)[0,0]
        if h>1.75:l.append((x-.8*math.cos(i*2.1),y-.8*math.sin(i*2.1),h+.12,i*2.1,.82+.12*math.sin(i*3),.06))
    basilic(l)
def bloc(contour,z,cotes,m,sub=0):   # une part découpée : contour fermé (n,2), hauteurs z(t) du haut par point, couleur des côtés
    pass
def lasagnes(n):
    assiette((.055,.095,.15));m=mat('lasagne',.35,sss=.3,ray=(1,.5,.25),ech=.25,coat=.35,cr=.12,bump=((4,.05),(13,.02)));G=[(5.0,5.2,3.6),(6.4,6.0,4.0),(7.8,6.6,4.3),(9.0,7.4,4.6),(10.6,8.2,4.9),(12.0,9.2,5.2)][n];A_,B_,H=G;th=.42
    ca,sa=math.cos(th),math.sin(th);bas=.62
    def out(X,Y,Z):return np.stack([X*ca-Y*sa,X*sa+Y*ca,Z+bas],-1)
    def ht(X,Y):p=P3(X,Y);d=np.minimum(A_/2-np.abs(X),B_/2-np.abs(Y));return H+.22*fb(p,.35,3,1)*2+.10*fb(p,1.6,4,2)*2-.35*np.exp(-d/.45)
    nx,ny=int(A_*26),int(B_*26);x=np.linspace(-A_/2,A_/2,nx)[:,None];y=np.linspace(-B_/2,B_/2,ny)[None];ond=lambda X,Y:(X+.10*fb(P3(X,Y),1.1,3,5),Y+.10*fb(P3(X,Y),1.1,3,6));X,Y=np.broadcast_arrays(x,y);Z=ht(X,Y);p=P3(X,Y);a=fb(p,.7,4,1);b=fb(p,2.6,4,4)
    c=mel((.84,.44,.08),(.92,.64,.22),np.clip(.5+1.6*a,0,1));c=mel(c,(.56,.10,.02),ss(-a-.4*b,.12,.22)*.75);g=ss(a+.8*b,.08,.26);c=mel(c,(.50,.19,.035),g*.85);c=mel(c,(.10,.03,.010),ss(a+1.1*b,.27,.40)*.9);bu=np.clip(fb(p,1.7,2,6)-.10,0,1);Z=Z+bu*1.1;X2,Y2=ond(X,Y);mesh(out(X2,Y2,Z),gf(nx,ny),m,RGBA(c,.27+.2*g))
    # les quatre côtés : feuilles de pâte, viande à la tomate, béchamel
    NC=4;nz=150
    for (x0,y0,x1,y1,N) in((-A_/2,-B_/2,A_/2,-B_/2,(0,-1)),(A_/2,-B_/2,A_/2,B_/2,(1,0)),(A_/2,B_/2,-A_/2,B_/2,(0,1)),(-A_/2,B_/2,-A_/2,-B_/2,(-1,0))):
        L=math.hypot(x1-x0,y1-y0);k=int(L*26);s=np.linspace(0,1,k)[:,None];t=np.linspace(0,1,nz)[None];X=x0+(x1-x0)*s+0*t;Y=y0+(y1-y0)*s+0*t;zt=ht(X[:,:1],Y[:,:1]);Z=zt*t;q=P3(X+Y*1.3,Z*2.2,Y);w=.42*fb(P3((X+Y*.7),0*X,Z*.25),.38,3,3)*2+.12*fb(q,.9,3,2);lz=(Z/H*NC+w)%1;dp=np.minimum(lz,1-lz);pt=1-ss(dp,.035,.06);be=ss(lz,.06,.12)*(1-ss(lz,.20,.30))*ss(fb(q,.8,3,7),-.04,.08);vi=fb(q,2.2,4,1)
        c=mel((.36,.055,.014),(.56,.17,.045),np.clip(.5+2.2*vi,0,1));c=mel(c,(.20,.055,.020),ss(vi,.14,.26)*.7);c=mel(c,(.90,.80,.62),be*.9);c=mel(c,(.90,.68,.33),pt);c=mel(c,(.90,.62,.24),ss(Z,H-.45,H-.2)*.9);re=pt*.15-(1-pt)*.02+(1-pt)*.42*vi*(1-be)+be*.10;ed=np.minimum(s,1-s)*L;re=re*ss(ed,0,.35);X2,Y2=ond(X,Y);bo=ss(t,0,.05);mesh(out(X2+N[0]*re,Y2+N[1]*re,Z),gf(k,nz),m,RGBA(c,.26+.12*pt))
    # la sauce qui coule sur l'assiette
    f=lambda X,Y:(lambda U,V:.85+.9*fb(P3(X,Y),.45,3,2)*1.6-np.hypot(np.maximum(np.abs(U)-A_/2+.3,0),np.maximum(np.abs(V)-B_/2+.3,0)))(X*ca+Y*sa,Y*ca-X*sa)
    nappe(f,.24,mat('jus',.2,sss=.2,ray=(1,.2,.05),coat=.7,cr=.06,bump=((5,.05),)),lambda X,Y,z,d:RGBA(mel((.33,.030,.008),(.58,.13,.025),np.clip(.4+1.8*fb(P3(X,Y),1.7,4,2),0,1)),.2),flou=.4,e=.08,H=lambda X,Y:fond(np.hypot(X,Y)),bord=.5)
    basilic([(-.5,0,H+bas+.05,a_,t,i) for a_,t,i in((.3,1.1,.35),(2.5,1.0,.3),(4.5,.85,.5))])
def tortilla(n):
    assiette();m=mat('tortilla',.38,sss=.35,ray=(1,.65,.25),ech=.3,coat=.22,cr=.15,bump=((4,.05),(14,.015)));k=[1,2,3,4,5,8][n];R=10.0;H=3.5
    pr=lambda r:H*np.clip(1-np.clip((r-(R-1.7))/1.7,0,1)**2.6,0,1)**.5
    for i in range(k):
        o=[0,1,-1,2,-2,3,-3,4][i];am=math.pi/2+o*math.pi/4;na,nr=130,330;a=np.linspace(-math.pi/8+.004,math.pi/8-.004,na)[:,None];r=np.linspace(.03,R,nr)[None];X=r*np.cos(am+a);Y=r*np.sin(am+a);p=P3(X,Y);q=fb(p,.5,4,1);b=fb(p,2.0,4,3);d=fb(p,.23,3,5);haut_=pr(r)*.5+H*.5;Z=haut_+(.10*q+.05*b)*ss(R-r,0,1);br=np.clip(.55+1.1*q+.7*b+.6*d,0,1);c=mel((.88,.50,.07),(.66,.26,.030),br);c=mel(c,(.30,.095,.016),ss(q+.6*b+.5*d,.08,.28)*.85);c=mel(c,(.93,.66,.20),ss(r,R-.9,R-.1)*.8*np.ones_like(a));f=.28 if k<8 else .07;dx,dy=f*math.cos(am),f*math.sin(am);z0=.60;mesh(np.stack([X+dx,Y+dy,Z+z0],-1),gf(na,nr),m,RGBA(c,.36))
        t=np.linspace(0,1,30)[None];rb=R*np.ones_like(t)+0*a;zc=H*.5;an=np.linspace(np.pi/2,-np.pi/2,30)[None]   # le bord arrondi
        t=np.linspace(0,1,60)[:,None]
        for e in(0,-1):
            zz=np.linspace(0,1,120)[:,None];rr=r;zh=Z[e][None];zb=H*.5-pr(rr)*.5;ZZ=zb+(zh-zb)*zz;XX=np.broadcast_to(X[e],ZZ.shape);YY=np.broadcast_to(Y[e],ZZ.shape);rR=np.broadcast_to(rr,ZZ.shape);q3=np.stack([rR*.75,ZZ*2.4+e,0*ZZ],-1);v1=vn(q3+[0,0,7*i+e],1.0,2);co=np.floor(ZZ/.52+1.2*fb(np.stack([rR*.30,0*ZZ+i,0*ZZ],-1),1,3,4));cu=vn(np.stack([rR*.42+co*7.3,co*3.1,0*ZZ+i],-1),1.,3);lz=(ZZ/.52+1.2*fb(np.stack([rR*.30,0*ZZ+i,0*ZZ],-1),1,3,4))%1;tr=ss(np.abs(cu-.5),.05,.10)*(1-ss(np.abs(lz-.5),.34,.46))
            c=mel((.93,.60,.13),(.96,.72,.24),np.clip(.5+1.5*fb(q3,1.6,3,5),0,1));c=mel(c,(.93,.80,.48),tr*.85);on=ss(fb(q3,2.6,3,6),.15,.22)*(1-tr);c=mel(c,(.88,.62,.28),on*.6);pe=np.minimum(ZZ-zb,zh-ZZ);c=mel(c,(.62,.27,.05),1-ss(pe,.03,.22));de=.10*tr+.10*fb(q3,1.8,4,1);s=-1 if e==0 else 1;nx_,ny_=-math.sin(am+(math.pi/8)*s)*s,math.cos(am+(math.pi/8)*s)*s;fo=ss(pe,0,.2)*ss(R-rR,0,.5);mesh(np.stack([XX+dx+nx_*de*fo,YY+dy+ny_*de*fo,ZZ+z0],-1),gf(120,nr),m,RGBA(c,.32))
        an=np.linspace(0,1,24)[None];zz=(H*.5+.0)*(1-an);rr=R-0*an;   # dessous bombé
        r2=np.linspace(R-1.75,R,60)[None];X2=r2*np.cos(am+a);Y2=r2*np.sin(am+a);mesh(np.stack([X2+dx,Y2+dy,H*.5-pr(r2)*.5+z0+0*a],-1),gf(na,60),m,(.86,.48,.10,.4))
    # persil
    B=dessus();mp=mat('persil',.4,sss=.2,ray=(.3,.6,.1));V,F=grain(.34,.13,6,6);V=V*[1,1,.25];pp=[]
    for i in range(60+n*20):
        a=rg.uniform(0,6.28);r=9*math.sqrt(rg.random());x,y=r*math.cos(a),r*math.sin(a);h=hauteur(np.array([[x]]),np.array([[y]]),B)[0,0]
        if h>3.4:pp.append(((x,y,h+.02),(math.cos(5*a),math.sin(5*a),rg.normal(0,.2))))
    semer(V,F,[p[0] for p in pp],[p[1] for p in pp],mp,var((.05,.17,.02),len(pp),.3,.4),roll=np.zeros(len(pp)),ech=rg.uniform(.5,1.3,(len(pp),1)))
# ---------- lumière, appareil, rendu ----------
def scene():
    g=mesh([(-90,-90,0),(90,-90,0),(90,90,0),(-90,90,0)],[(0,1,2,3)],mat('table',1,col=(.8,.8,.8),spec=0));g.is_shadow_catcher=True
    def lum(p,t,e,c,v=(0,0,1)):l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=t;l.color=c;o=bpy.data.objects.new('l',l);C.objects.link(o);o.location=p;o.rotation_euler=(Vector(v)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    lum((-30,34,40),30,52000,(1,.94,.86));lum((36,6,26),34,9000,(.86,.93,1));lum((-6,-44,26),30,17000,(1,.98,.95))
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'].inputs;b[0].default_value=(.88,.91,.96,1);b[1].default_value=.55
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);C.objects.link(o);S.camera=o;c.lens=79;c.sensor_width=36;o.location=(0,-55,47);o.rotation_euler=(Vector((0,-.2,1.0))-o.location).to_track_quat('-Z','Y').to_euler()
    R=S.render;R.engine='CYCLES';R.film_transparent=True;R.resolution_x=W;R.resolution_y=int(W*.78);R.threads_mode='FIXED';R.threads=4;Y=S.cycles;Y.samples=SP;Y.use_denoising=True;Y.denoiser='OPENIMAGEDENOISE';Y.denoising_input_passes='RGB_ALBEDO_NORMAL';Y.denoising_prefilter='ACCURATE';Y.max_bounces=8;Y.use_adaptive_sampling=True;Y.adaptive_threshold=.02
    S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure=-.5;R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA'
for n in NIV:
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    for l in(bpy.data.meshes,bpy.data.materials,bpy.data.lights,bpy.data.cameras,bpy.data.worlds):
        for x in list(l):l.remove(x)
    rg=np.random.default_rng(11);globals()[PL](n);scene();t1=time.time();S.render.filepath=f'{OUT}{PL}-{n}.png';bpy.ops.render.render(write_still=True);print('FAIT',PL,n,'construit',round(t1-t0),'rendu',round(time.time()-t1),flush=True);t0=time.time()
