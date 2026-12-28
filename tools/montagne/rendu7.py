# python rendu2.py maillage.npz W ech az0 az1 el0 el1 sortie_prefixe moment... [cadre x0 x1 en fraction]
import bpy,numpy as np,math,sys,time,os
ma,W,ec=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);a0,a1,e0,e1=map(float,sys.argv[4:8]);so=sys.argv[8];MO=[m for m in sys.argv[9:] if m[0]!='@'];cad=[tuple(map(float,m[1:].split(','))) for m in sys.argv[9:] if m[0]=='@']
SOL=dict(aube=(66,4.5),matin=(84,24),midi=(262,40),gouter=(272,20),soir=(292,6.5),veille=(300,-4.5),nuit=(250,34))
t0=time.time();bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=ec;cy.use_adaptive_sampling=True;cy.adaptive_threshold=float(os.environ.get('SEUIL','.03'));cy.adaptive_min_samples=16;cy.use_denoising=os.environ.get('NET')=='1';sc.render.filter_size=1.1;cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.denoising_prefilter='ACCURATE';cy.max_bounces=2;cy.diffuse_bounces=2;cy.glossy_bounces=1;cy.transmission_bounces=0;cy.caustics_reflective=False;cy.sample_clamp_indirect=6;sc.render.threads_mode='FIXED';sc.render.threads=4;sc.render.use_persistent_data=True
def mesh(n,coul=True):
    d=np.load(n);d={k:d[k] for k in d.files};v,f=d['v'],d['f']
    if coul and 'AZ' in os.environ:   # ne garde que la tranche demandée (azimuts, en degrés)
        u0,u1=map(float,os.environ['AZ'].split(','));az=np.degrees(np.arctan2(v[:,0],v[:,1]))%360;g=(az>u0)&(az<u1);fk=g[f].all(1);f=f[fk];g[:]=False;g[f.ravel()]=True;ix=np.cumsum(g,dtype='i4')-1;f=ix[f];v=v[g];d['c']=d['c'][g];d['N']=d['N'][g];del az,fk,ix,g
    d.pop('v');d.pop('f');m=bpy.data.meshes.new(n);m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,4,dtype='i4'))
    if coul:
        c=m.attributes.new('coul','FLOAT_COLOR','POINT');c.data.foreach_set('color',d['c'].ravel());g=m.attributes.new('nor','FLOAT_VECTOR','POINT');g.data.foreach_set('vector',d['N'].ravel())
    m.update(calc_edges=False);m.polygons.foreach_set('use_smooth',np.ones(len(f),bool));o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);return o
mat=bpy.data.materials.new('sol');mat.use_nodes=True;nt=mat.node_tree;nt.nodes.clear();L=nt.links.new
def N(t,E={},**k):
    n=nt.nodes.new('ShaderNode'+t)
    for a,b in k.items(): setattr(n,a,b)
    for a,b in E.items():
        if hasattr(b,'links') or hasattr(b,'is_output'): L(b,n.inputs[a])
        else: n.inputs[a].default_value=b
    return n
def M(op,*x,c=False):
    n=N('Math',operation=op,use_clamp=c)
    for i,q in enumerate(x):
        if isinstance(q,(int,float)): n.inputs[i].default_value=q
        else: L(q,n.inputs[i])
    return n.outputs[0]
def R(x,a,b,c=0.,d=1.,s=True):
    n=N('MapRange',{0:x,1:float(a),2:float(b),3:c,4:d},interpolation_type='SMOOTHSTEP' if s else 'LINEAR');return n.outputs[0]
def V(x,y,z):
    n=N('Mapping',{'Vector':ps});n.inputs['Scale'].default_value=(x,y,z);return n.outputs[0]
def B(v,s,d,r,w=0.): return N('TexNoise',{'Vector':v,'Scale':s,'Detail':float(d),'Roughness':r,'Distortion':w}).outputs[0]
def mix(f,a,b):
    n=N('Mix',data_type='RGBA')
    for i,q in ((0,f),(6,a),(7,b)):
        if isinstance(q,(int,float,tuple)): n.inputs[i].default_value=q
        else: L(q,n.inputs[i])
    return n.outputs[2]
at=N('Attribute',attribute_name='coul');no=N('Attribute',attribute_name='nor').outputs['Vector'];ps=N('NewGeometry').outputs['Position']
nz=N('SeparateXYZ',{0:no}).outputs[2];pe0=M('DEGREES',M('ARCCOSINE',M('MINIMUM',nz,.99999)));lim=M('MULTIPLY',at.outputs['Alpha'],100.);raide=R(pe0,34,56);bois=R(lim,20,0)
# relief de la roche, en mètres : blocs fissurés, écailles, vires, grain
v1=V(1,1,.38);v2=V(1,1,2.3)
vo=lambda v,s:N('TexVoronoi',{'Vector':v,'Scale':s},feature='DISTANCE_TO_EDGE').outputs[0]
war=N('VectorMath',{0:v1},operation='ADD');wn=N('TexNoise',{'Vector':v1,'Scale':.03,'Detail':3.});sw=N('VectorMath',{0:wn.outputs[1]},operation='SCALE');sw.inputs['Scale'].default_value=34.;L(sw.outputs[0],war.inputs[1]);wv=war.outputs[0]
GP='GP' in os.environ # gros plan
mi=lambda o_,x:M('ADD',1.,M('MULTIPLY',o_,M('SUBTRACT',x,1.)))
if GP:
    wf=N('TexNoise',{'Vector':v1,'Scale':.11,'Detail':3.,'Roughness':.6});s2_=N('VectorMath',{0:wf.outputs[1]},operation='SCALE');s2_.inputs['Scale'].default_value=5.;w2_=N('VectorMath',{0:wv},operation='ADD');L(s2_.outputs[0],w2_.inputs[1]);wv=w2_.outputs[0]
f1=vo(wv,.042);f2=vo(wv,.115);c1=R(f1,0,.10);c2=R(f2,0,.13)
fb=B(wv,.045,9,.66);vi=B(v2,.026,5,.6);gr=B(ps,.30,5,.65)
h=M('ADD',M('ADD',M('MULTIPLY',c1,2.4),M('MULTIPLY',c2,1.0)),M('ADD',M('MULTIPLY',fb,17.),M('ADD',M('MULTIPLY',vi,3.2),M('MULTIPLY',gr,1.6))))
if GP:
    ou=R(B(ps,.02,4,.6),.40,.58,.12);c1=mi(ou,c1);c2=mi(ou,c2)
    h=M('ADD',M('ADD',M('MULTIPLY',c1,1.7),M('MULTIPLY',c2,.6)),M('ADD',M('MULTIPLY',fb,20.),M('ADD',M('MULTIPLY',vi,3.6),M('MULTIPLY',gr,1.6))))
if 'ROC' in os.environ:
    def faces(v,e,f):   # une face par bloc : un vecteur tiré au sort, le même sur tout le bloc
        q=N('TexVoronoi',{'Vector':v,'Scale':e},feature='F1');a=N('VectorMath',{0:q.outputs['Color']},operation='SUBTRACT');a.inputs[1].default_value=(.5,.5,.5);b=N('VectorMath',{0:a.outputs[0]},operation='SCALE');b.inputs['Scale'].default_value=f;return b.outputs[0]
    va=V(1,1,.40);wa=N('TexNoise',{'Vector':va,'Scale':.05,'Detail':4.,'Roughness':.6});sa=N('VectorMath',{0:wa.outputs[1]},operation='SCALE');sa.inputs['Scale'].default_value=9.;wa2=N('VectorMath',{0:va},operation='ADD');L(sa.outputs[0],wa2.inputs[1]);wr=wa2.outputs[0]
    wg=N('TexNoise',{'Vector':va,'Scale':.22,'Detail':5.,'Roughness':.65});sg=N('VectorMath',{0:wg.outputs[1]},operation='SCALE');sg.inputs['Scale'].default_value=5.;wg2=N('VectorMath',{0:wr},operation='ADD');L(sg.outputs[0],wg2.inputs[1]);wr=wg2.outputs[0]
    add=lambda a,b:N('VectorMath',{0:a,1:b},operation='ADD').outputs[0]
    fac=add(add(faces(wr,.036,.42),faces(wr,.105,.55)),add(add(faces(wr,.27,.78),faces(wr,.7,.72)),faces(wr,1.7,.50)))
    f1=vo(wr,.042);f2=vo(wr,.105);f3=vo(wr,.27);h=M('ADD',M('MULTIPLY',fb,9.),M('ADD',M('MULTIPLY',vi,3.),M('ADD',M('MULTIPLY',gr,1.4),M('ADD',M('MULTIPLY',R(f1,0,.05),.5),M('MULTIPLY',R(f2,0,.07),.4)))))
b1=N('Bump',{'Height':h,'Strength':1.,'Distance':1.,'Normal':no}).outputs[0]
if 'ROC' in os.environ: b1=N('VectorMath',{0:add(b1,fac)},operation='NORMALIZE').outputs[0]
nr=N('Mix',{0:raide},data_type='VECTOR');L(no,nr.inputs[4]);L(b1,nr.inputs[5]);nr=N('VectorMath',{0:nr.outputs[1]},operation='NORMALIZE').outputs[0]
# la neige tient où la pente, fissures comprises, reste sous la limite
pz=N('SeparateXYZ',{0:nr}).outputs[2];pe=M('DEGREES',M('ARCCOSINE',M('MINIMUM',pz,.99999)));cre=M('MULTIPLY',M('SUBTRACT',.5,fb),26.)
l2=M('ADD',lim,M('MULTIPLY',M('SUBTRACT',cre,6.5),raide));pe=M('ADD',M('MULTIPLY',pe,.5),M('MULTIPLY',pe0,.5));nei=R(M('SUBTRACT',l2,pe),-(.7 if 'ROC' in os.environ else 1.6),.7 if 'ROC' in os.environ else 1.6);nei=M('MULTIPLY',nei,M('SUBTRACT',1.,bois))
# couleurs de la roche : gris du granite, plaques rouille, coulures sombres, fissures noires
pl=R(B(ps,.013,5,.6),.47,.66);co=R(B(V(1,1,.07),.16,4,.6),.52,.72);to=R(B(wv,.09,8,.7),.25,.75,.42,1.12)
rc=mix(M('MULTIPLY',M('MULTIPLY',pl,raide),.62),at.outputs['Color'],(.27,.165,.095,1));rc=mix(M('MULTIPLY',M('MULTIPLY',co,raide),.55),rc,(.062,.058,.058,1))
fi=M('MULTIPLY',R(f1,0,.05,.45,1.),R(f2,0,.06,.62,1.))
if GP: fi=M('MULTIPLY',mi(ou,R(f1,0,.05,.50,1.)),mi(ou,R(f2,0,.06,.75,1.)))
if 'ROC' in os.environ:
    ton_=N('TexVoronoi',{'Vector':wr,'Scale':.105},feature='F1').outputs['Color'];tv=N('SeparateXYZ',{0:ton_}).outputs[0];to=M('MULTIPLY',to,R(tv,0,1,.72,1.28,False));ou7=R(B(ps,.03,5,.65),.48,.62);ou8=R(B(v2,.05,5,.65),.44,.60);fi=M('MULTIPLY',M('MULTIPLY',mi(ou7,R(f1,0,.022,.45,1.)),mi(ou8,R(f2,0,.035,.40,1.))),R(f3,0,.05,.58,1.));st7=R(B(V(.12,.12,1),.16,5,.62),.40,.60,.80,1.12);to=M('MULTIPLY',to,st7)
tt=M('ADD',M('MULTIPLY',M('SUBTRACT',M('MULTIPLY',to,fi),1.),raide),1.);sc_=N('VectorMath',{0:rc},operation='SCALE');L(tt,sc_.inputs['Scale']);rc=sc_.outputs[0]
sn=mix(R(B(ps,.02,4,.5),.3,.7),(.86,.885,.92,1),(.93,.94,.955,1));col=mix(nei,rc,sn)
# neige : vaguelettes du vent
hs=M('ADD',M('MULTIPLY',B(V(1,.45,1),.11,6,.62),1.5),M('MULTIPLY',B(ps,.03,3,.5),2.2));b2=N('Bump',{'Height':hs,'Strength':.8,'Distance':1.,'Normal':no}).outputs[0]
nn=N('Mix',{0:M('MULTIPLY',nei,.85)},data_type='VECTOR');L(nr,nn.inputs[4]);L(b2,nn.inputs[5]);nn=N('VectorMath',{0:nn.outputs[1]},operation='NORMALIZE').outputs[0]
bs=N('BsdfPrincipled',{'Base Color':col,'Normal':nn,'Roughness':R(nei,0,1,.86,.62,False),'Specular IOR Level':.22});L(bs.outputs[0],N('OutputMaterial').inputs[0])
mesh(ma).data.materials.append(mat)
o=mesh('m_ombre.npz',False);o.visible_camera=False;m2=bpy.data.materials.new('o');m2.use_nodes=True;m2.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.55,.57,.6,1);o.data.materials.append(m2)
print('maillage',round(time.time()-t0),flush=True)
exec(open('soleil.py').read());pre=0
for mo in MO:
    for q in list(bpy.data.lights): bpy.data.lights.remove(q)
    lumiere(sc,mo)
    if not pre: oeil(sc,W,a0,a1,e0,e1);pre=1
    if cad:
        r=sc.render;r.use_border=True;r.use_crop_to_border=True;r.border_min_x,r.border_max_x=cad[0][:2];r.border_min_y,r.border_max_y=cad[0][2:] if len(cad[0])>2 else (0,1)
    sc.render.filepath=f'{so}{mo}.exr';bpy.ops.render.render(write_still=True);print(mo,round(time.time()-t0),flush=True)
