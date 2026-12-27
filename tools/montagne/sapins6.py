# premier plan : épaule enneigée et sapins, rendu à part sur fond transparent
import bpy,numpy as np,math,sys,time,mathutils
so,mo,W,ec,a0,a1,e0,e1=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),*map(float,sys.argv[5:9])
exec(open('soleil.py').read());R=np.random.default_rng(11);t0=time.time()
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.samples=ec;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.025;cy.adaptive_min_samples=16;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.denoising_prefilter='ACCURATE';sc.render.filter_size=1.1;cy.max_bounces=3;cy.diffuse_bounces=3;sc.render.film_transparent=True;sc.render.threads_mode='FIXED';sc.render.threads=4
def mat(n,c,r=.8,tr=0,bump=None):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Specular IOR Level'].default_value=.25
    if bump:
        nt=m.node_tree;g=nt.nodes.new('ShaderNodeNewGeometry');t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bump[0];t.inputs['Detail'].default_value=8;u=nt.nodes.new('ShaderNodeBump');u.inputs['Distance'].default_value=bump[1];u.inputs['Strength'].default_value=.8;nt.links.new(g.outputs['Position'],t.inputs['Vector']);nt.links.new(t.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    return m
NE=mat('neige',(.90,.92,.95),.55,0,(9.,.02));NG=mat('neigesol',(.90,.915,.945),.6,0,(1.6,.16));EC=mat('ecorce',(.07,.045,.03),.95,0,(14,.03));AI=[mat('aig%d'%i,c,.6) for i,c in enumerate([(.024,.058,.026),(.036,.074,.028),(.018,.046,.026)])]
def neigesol():
    m=bpy.data.materials.new('neigesol');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];L=nt.links.new;g=nt.nodes.new('ShaderNodeNewGeometry').outputs['Position']
    def n(e,sc_,d,ro=.6,di=0.):
        mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,.65);mp.inputs['Scale'].default_value=e;L(g,mp.inputs[0]);t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc_;t.inputs['Detail'].default_value=d;t.inputs['Roughness'].default_value=ro;t.inputs['Distortion'].default_value=di;L(mp.outputs[0],t.inputs['Vector']);return t.outputs[0]
    def bu(h,dist,st,no=None):
        u=nt.nodes.new('ShaderNodeBump');u.inputs['Distance'].default_value=dist;u.inputs['Strength'].default_value=st;L(h,u.inputs['Height']);
        if no: L(no,u.inputs['Normal'])
        return u.outputs[0]
    ri=nt.nodes.new('ShaderNodeMapRange');ri.interpolation_type='SMOOTHSTEP';L(n((1,.22,1),1.1,7,.62,.8),ri.inputs[0]);ri.inputs[1].default_value=.38;ri.inputs[2].default_value=.62
    x=bu(n((1,.5,1),.35,5),.55,.9);x=bu(ri.outputs[0],.075,.9,x);x=bu(n((1,.4,1),5.,6,.7),.045,.8,x);x=bu(n((1,1,1),26.,4,.7),.010,.7,x);L(x,b.inputs['Normal'])
    c=nt.nodes.new('ShaderNodeMix');c.data_type='RGBA';L(ri.outputs[0],c.inputs[0]);c.inputs[6].default_value=(.80,.835,.89,1);c.inputs[7].default_value=(.93,.94,.96,1);L(c.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.55;b.inputs['Specular IOR Level'].default_value=.3;return m
NG=neigesol()
def obj(n,v,f,mi,mats,lisse=False):
    m=bpy.data.meshes.new(n);v=np.asarray(v,'f4');f=np.asarray(f,'i4');m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,f.shape[1],dtype='i4'))
    for x in mats:m.materials.append(x)
    m.polygons.foreach_set('material_index',np.asarray(mi,'i4'));m.update(calc_edges=False)
    if lisse:m.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    return m
def bosse(p,w,wd,hh,r,kk=9):
    # paquet de neige : bombé dessus, qui retombe sur les côtés, bosselé
    m=len(p);an=np.linspace(0,np.pi,kk);jit=1+gf1(.55*r.standard_normal((m+4,kk)))[2:-2]*1.0
    v=(p[:,None]+w*(np.cos(an)*jit*wd[:,None])[...,None]+np.array([0,0,1])*(np.sin(an)**.8*jit*hh[:,None]-np.abs(np.cos(an))**2.2*(wd*.42)[:,None])[...,None]).reshape(-1,3);f=[]
    for i in range(m-1):
        for j in range(kk-1): a_,b_=i*kk+j,(i+1)*kk+j;f+=[[a_,a_+1,b_+1],[a_,b_+1,b_]]
    return v,f
from scipy.ndimage import gaussian_filter as gf1_
gf1=lambda x:gf1_(x,(1.0,.9))*1.7
def sapin(H,g):
    r=np.random.default_rng(g);V=[];F=[];M=[];n=0
    def add(v,f,m):
        nonlocal n
        V.append(v);F.append(f+n);M.append(np.full(len(f),m));n+=len(v)
    k=8;h=np.linspace(-.6,H*1.0,16);ra=.015*H*(1-h.clip(0)/H)**.95+.004;an=np.arange(k)/k*2*np.pi;v=np.stack([np.outer(ra,np.cos(an)),np.outer(ra,np.sin(an)),np.repeat(h[:,None],k,1)],-1).reshape(-1,3);f=[]
    for i in range(15):
        for j in range(k): a,b,c,d=i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j;f+=[[a,b,c],[a,c,d]]
    add(v,np.array(f),0)
    # le côté au vent est plus court ; des trous et des branches qui dépassent
    vent=r.uniform(0,6.28);br=[];z=.03*H
    while z<H*.97:
        q=1-z/H;Lb=.262*H*q**.86*(1+.10*r.standard_normal())+.05;c0=r.uniform(0,6.28);nb=int(r.integers(6,9)) if q>.12 else 5
        for j in range(nb):
            a=c0+j*6.283/nb+r.normal(0,.22);br.append((z+r.normal(0,.05),a,Lb*r.uniform(.68,1.16)*(1-.16*math.cos(a-vent))*(1.22 if r.random()<.07 else 1),q))
        for j in range(int(nb*.8)): br.append((z+r.uniform(.05,.3)*(.4+q),r.uniform(0,6.28),Lb*r.uniform(.35,.8),q))
        z+=(.020*H*(.45+q*.75)+.06)*r.uniform(.8,1.25)
    for z,a,Lb,q in br:
        if z>H*.985: continue
        u=np.array([math.cos(a),math.sin(a),0]);w=np.array([-u[1],u[0],0]);m=max(6,int(Lb/.085));t=np.linspace(0,1,m)
        # en haut les branches montent, en bas elles ploient sous la neige puis relèvent le bout
        p1=.62-1.42*min(1,q*1.35)+r.normal(0,.09);re=.34*min(1,q*1.6);ax=u*(t*Lb*(1-.10*q))[:,None]+w*(r.normal(0,.10)*Lb*t**2)[:,None];ax=ax+np.array([0,0,1])*(z+Lb*(p1*t+re*t**2.6))[:,None]
        P0=[];D=[]
        for s in(-1,1):
            i=np.arange(1,m);l=(.50*Lb*(1-t[i])**.7+.07)*r.uniform(.5,1.15,m-1);d=u*.8+w*s*(.75+.35*r.random((m-1,1)))+np.array([0,0,1])*(-.42*min(1,q*1.5)+.10+.2*r.standard_normal((m-1,1)));d/=np.linalg.norm(d,axis=1,keepdims=True);P0.append(ax[i]);D.append(d*l[:,None])
        P0.append(ax[-1:]);D.append((u*.14+np.array([0,0,.05]))[None]);P0=np.concatenate(P0);D=np.concatenate(D)
        ln=np.linalg.norm(D,axis=1);c=np.maximum(7,(ln/.0115).astype(int));id_=np.repeat(np.arange(len(D)),c);s=r.random(id_.size);b=P0[id_]+D[id_]*s[:,None]+np.array([0,0,-1])*(.16*ln[id_]*s**2)[:,None];dd=D[id_]/ln[id_][:,None];rn=r.standard_normal((id_.size,3));rn[:,2]=rn[:,2]*.7;rn-=dd*(rn*dd).sum(1,keepdims=True);rn/=np.linalg.norm(rn,axis=1,keepdims=True)+1e-6
        nd=(rn*.8+dd*.8);nd/=np.linalg.norm(nd,axis=1,keepdims=True);sd=np.cross(nd,rn+.3);sd/=np.linalg.norm(sd,axis=1,keepdims=True)+1e-6;L=.040*r.uniform(.6,1.35,(id_.size,1));e=.0066
        v=np.stack([b-sd*e,b+sd*e,b+nd*L],1).reshape(-1,3);add(v,np.arange(len(v)).reshape(-1,3),1+int(r.integers(3)))
        # neige : un gros paquet sur la moitié extérieure, de petits sur les rameaux
        if r.random()<.68:
            i0=int(m*r.uniform(.05,.4));i1=max(i0+4,int(m*r.uniform(.82,1.0)));p=ax[i0:i1]
            if len(p)>3:
                x=(np.arange(len(p))+.5)/len(p);en=np.sin(np.pi*x)**.45;wd=(.20*Lb*(1-.35*x)+.025)*r.uniform(.55,1.15)*en;hh=(.02+.30*wd.max())*r.uniform(.5,1.05)*en;v,f=bosse(p+np.array([0,0,.012]),w,wd,hh,r);add(v,np.array(f),4)
            for i_ in r.permutation(len(D))[:int(len(D)*.30)]:
                l=np.linalg.norm(D[i_])
                if l<.13: continue
                tt=np.linspace(.15,1,6);p=P0[i_]+D[i_]*tt[:,None]+np.array([0,0,-1])*(.16*l*tt**2)[:,None]+np.array([0,0,.012]);d=D[i_]/l;ww=np.cross(d,[0,0,1]);ww/=np.linalg.norm(ww)+1e-6;en=np.sin(np.pi*(np.arange(6)+.5)/6)**.5;wd=(.10*l+.018)*en*r.uniform(.6,1.2);v,f=bosse(p,ww,wd,wd*.65,r,6);add(v,np.array(f),4)
    me=obj('sapin%d'%g,np.concatenate(V),np.concatenate(F),np.concatenate(M),[EC,*AI,NE]);mi=np.concatenate(M);me.polygons.foreach_set('use_smooth',mi==4);print('sapin',g,len(me.polygons),round(time.time()-t0),flush=True);return me
S=[sapin(12,1),sapin(8.5,2),sapin(14.5,3),sapin(5.5,4),sapin(10,5),sapin(3,6)]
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
bq=[(72,5),(81,7),(92,4),(108,3),(119,8),(137,2),(158,3),(171,8),(180,5),(188,6)];n=0
for ca,q in bq:
    for i in range(q):
        aa=math.radians(ca+R.normal(0,2.6));d=R.uniform(30,74);x,y=math.sin(aa)*d,math.cos(aa)*d;m=S[int(R.choice(6,p=[.22,.2,.16,.14,.18,.10]))];o=bpy.data.objects.new('s%d'%n,m);n+=1;e=R.uniform(.72,1.08);o.scale=(e,e,e*R.uniform(.95,1.12));o.rotation_euler=(R.normal(0,.02),R.normal(0,.02),R.uniform(0,6.28));o.location=(x,y,float(sol(np.array([x]),np.array([y]))[0])-.1);sc.collection.objects.link(o)
lumiere(sc,mo);oeil(sc,W,a0,a1,e0,e1)
if len(sys.argv)>9: rr=sc.render;rr.use_border=True;rr.use_crop_to_border=True;rr.border_min_x,rr.border_max_x,rr.border_min_y,rr.border_max_y=map(float,sys.argv[9].split(','))
sc.render.filepath=so+'.exr';bpy.ops.render.render(write_still=True);print('rendu',round(time.time()-t0))
