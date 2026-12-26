# premier plan : épaule enneigée et sapins, rendu à part sur fond transparent
import bpy,numpy as np,math,sys,time,mathutils
so,mo,W,ec,a0,a1,e0,e1=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),*map(float,sys.argv[5:9])
exec(open('soleil.py').read());R=np.random.default_rng(11);t0=time.time()
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.samples=ec;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=5;cy.diffuse_bounces=4;sc.render.film_transparent=True;sc.render.threads_mode='FIXED';sc.render.threads=4
def mat(n,c,r=.8,tr=0,bump=None):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Specular IOR Level'].default_value=.25
    if bump:
        nt=m.node_tree;g=nt.nodes.new('ShaderNodeNewGeometry');t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bump[0];t.inputs['Detail'].default_value=8;u=nt.nodes.new('ShaderNodeBump');u.inputs['Distance'].default_value=bump[1];u.inputs['Strength'].default_value=.8;nt.links.new(g.outputs['Position'],t.inputs['Vector']);nt.links.new(t.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    return m
NE=mat('neige',(.90,.92,.95),.55,0,(3.,.05));NG=mat('neigesol',(.90,.915,.945),.6,0,(1.1,.10));EC=mat('ecorce',(.07,.045,.03),.95,0,(14,.03));AI=[mat('aig%d'%i,c,.6) for i,c in enumerate([(.024,.058,.026),(.036,.074,.028),(.018,.046,.026)])]
def obj(n,v,f,mi,mats,lisse=False):
    m=bpy.data.meshes.new(n);v=np.asarray(v,'f4');f=np.asarray(f,'i4');m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,f.shape[1],dtype='i4'))
    for x in mats:m.materials.append(x)
    m.polygons.foreach_set('material_index',np.asarray(mi,'i4'));m.update(calc_edges=False)
    if lisse:m.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    return m
def sapin(H,g):
    r=np.random.default_rng(g);V=[];F=[];M=[];n=0
    def add(v,f,m):
        nonlocal n
        V.append(v);F.append(f+n);M.append(np.full(len(f),m));n+=len(v)
    # tronc
    k=8;h=np.linspace(-.6,H,14);ra=.017*H*(1-h.clip(0)/H)**.9+.006;an=np.arange(k)/k*2*np.pi;v=np.stack([np.outer(ra,np.cos(an)),np.outer(ra,np.sin(an)),np.repeat(h[:,None],k,1)],-1).reshape(-1,3);f=[]
    for i in range(13):
        for j in range(k): a,b,c,d=i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j;f+=[[a,b,c],[a,c,d]]
    add(v,np.array(f),0)
    z=.05*H;br=[]
    while z<H*.985:
        q=1-z/H;Lb=.225*H*q**.72*(1+.16*r.standard_normal())+.07
        for j in range(r.integers(9,14)): br.append((z+r.uniform(-.1,.1),r.uniform(0,2*np.pi),Lb*r.uniform(.55,1.12),q))
        z+=.0105*H*(.45+q*.6)+.03
    for z,a,Lb,q in br:
        u=np.array([math.cos(a),math.sin(a),0]);w=np.array([-u[1],u[0],0]);m=max(6,int(Lb/.10));t=np.linspace(0,1,m);dr=.42*q+.08;ax=u*(t*Lb)[:,None];ax=ax+np.array([0,0,1])*(z-dr*Lb*t+.30*Lb*t**2.4*(.35+.65*(1-q)))[:,None]
        # rameaux
        P0=[];D=[]
        for s in(-1,1):
            i=np.arange(1,m);l=(.46*Lb*(1-t[i])**.75+.09)*r.uniform(.65,1.1,m-1);d=u*.75+w*s*(.85+.2*r.random((m-1,1)))+np.array([0,0,1])*(-.28+.18*r.standard_normal((m-1,1)));d/=np.linalg.norm(d,axis=1,keepdims=True);P0.append(ax[i]);D.append(d*l[:,None])
        P0.append(ax[-1:]);D.append((u*.16+np.array([0,0,.02]))[None]);P0=np.concatenate(P0);D=np.concatenate(D)
        # aiguilles : petits triangles tout autour du rameau
        ln=np.linalg.norm(D,axis=1);c=np.maximum(8,(ln/.0125).astype(int));id_=np.repeat(np.arange(len(D)),c);s=r.random(id_.size);b=P0[id_]+D[id_]*s[:,None];dd=D[id_]/ln[id_][:,None];rn=r.standard_normal((id_.size,3));rn[:,2]=np.abs(rn[:,2])*.6-.12;rn-=dd*(rn*dd).sum(1,keepdims=True);rn/=np.linalg.norm(rn,axis=1,keepdims=True)+1e-6
        nd=(rn*.85+dd*.75);nd/=np.linalg.norm(nd,axis=1,keepdims=True);sd=np.cross(nd,rn+.3);sd/=np.linalg.norm(sd,axis=1,keepdims=True)+1e-6;L=.042*r.uniform(.7,1.3,(id_.size,1));e=.0062
        v=np.stack([b-sd*e,b+sd*e,b+nd*L],1).reshape(-1,3);add(v,np.arange(len(v)).reshape(-1,3),1+int(r.integers(3)))
        # neige posée : un coussin irrégulier sur la branche
        if r.random()<.62:
            i0,i1=int(m*.18),m;tt=t[i0:i1];wd=(.15*Lb*(1-tt)**.7+.03)*r.uniform(.45,1.05);hh=.022+.05*np.minimum(1,wd/.25);p=ax[i0:i1]+np.array([0,0,.012]);kk=7;an=np.linspace(0,np.pi,kk);jit=1+.34*r.standard_normal((len(tt),kk));en=np.sin(np.pi*np.clip((np.arange(len(tt))+.4)/len(tt),0,1))**.5
            v=(p[:,None]+w*(np.cos(an)*jit*(wd*en)[:,None])[...,None]+np.array([0,0,1])*((np.sin(an)*jit*(hh*en)[:,None])-(np.abs(np.cos(an))**2*(wd*.30)[:,None]))[...,None]).reshape(-1,3);f=[]
            for i in range(len(tt)-1):
                for j in range(kk-1): a_,b_=i*kk+j,(i+1)*kk+j;f+=[[a_,a_+1,b_+1],[a_,b_+1,b_]]
            if f:add(v,np.array(f),4)
    me=obj('sapin%d'%g,np.concatenate(V),np.concatenate(F),np.concatenate(M),[EC,*AI,NE]);print('sapin',g,len(me.polygons),round(time.time()-t0),flush=True);return me
S=[sapin(11,1),sapin(8,2),sapin(13,3),sapin(5,4)]
# épaule de neige : z du sol selon l'azimut et la distance, l'œil est à 0
from scipy.ndimage import map_coordinates as mc,gaussian_filter as gf
BR=[]
for l,h in((13,.75),(5.5,.26),(2.1,.075),(.8,.018)):
    q=np.random.default_rng(int(l*10)).standard_normal((512,512)).astype('f4');q=gf(q,1.1,mode='wrap');BR.append((l,h,q/q.std()))
def vague(x,y):
    x=np.asarray(x,'f8');y=np.asarray(y,'f8');s=0
    for l,h,q in BR: s=s+h*mc(q,[((x*.8+y*.6)/l)%512,((y*.8-x*.6)/(l*1.9))%512],order=3,mode='grid-wrap')
    return s
def sol(x,y):
    r=np.hypot(x,y);a=np.degrees(np.arctan2(x,y))%360;return -7.2-.135*r+1.5*np.sin(a*.115+1.)+.9*np.sin(a*.29)+vague(x,y)-np.clip(r-58,0,None)**1.35*.12
na,nr=2100,460;a=np.radians(np.linspace(a0-6,a1+6,na));r=np.geomspace(9,150,nr);A,Q=np.meshgrid(a,r);X,Y=np.sin(A)*Q,np.cos(A)*Q;Zz=sol(X,Y);k=np.arange(na*nr).reshape(nr,na);f=np.stack([k[:-1,:-1],k[1:,:-1],k[1:,1:],k[:-1,1:]],-1).reshape(-1,4)
g=bpy.data.objects.new('sol',obj('sol',np.stack([X,Y,Zz],-1).reshape(-1,3),f,np.zeros(len(f)),[NG],True));sc.collection.objects.link(g)
# plantation par bouquets
bq=[(73,4),(82,6),(97,3),(112,5),(131,2),(143,3),(160,3),(175,7),(184,4),(188,5)];n=0
for ca,q in bq:
    for i in range(q):
        aa=math.radians(ca+R.normal(0,3.2));d=R.uniform(26,62);x,y=math.sin(aa)*d,math.cos(aa)*d;m=S[int(R.choice([0,1,2,3],p=[.3,.3,.2,.2]))];o=bpy.data.objects.new('s%d'%n,m);n+=1;e=R.uniform(.72,1.08);o.scale=(e,e,e*R.uniform(.95,1.12));o.rotation_euler=(R.normal(0,.02),R.normal(0,.02),R.uniform(0,6.28));o.location=(x,y,float(sol(np.array([x]),np.array([y]))[0])-.1);sc.collection.objects.link(o)
lumiere(sc,mo);oeil(sc,W,a0,a1,e0,e1);sc.render.filepath=so+'.exr';bpy.ops.render.render(write_still=True);print('rendu',round(time.time()-t0))
