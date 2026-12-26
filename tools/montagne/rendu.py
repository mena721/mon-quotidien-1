# python rendu.py sortie moment larg ech az0 az1 el0 el1
import bpy,numpy as np,math,sys,time
so,mo,W,ec,a0,a1,e0,e1=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),*map(float,sys.argv[5:9])
SOL=dict(aube=(66,4.5),matin=(84,24),midi=(262,40),gouter=(272,20),soir=(292,6.5),veille=(300,-4.5),nuit=(250,34))
t0=time.time();bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=ec;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=5;cy.diffuse_bounces=4;cy.glossy_bounces=1;cy.transmission_bounces=0;cy.caustics_reflective=False;cy.sample_clamp_indirect=6;sc.render.threads_mode='FIXED';sc.render.threads=4
def mesh(n,coul=True):
    d=np.load(n);v,f=d['v'],d['f'];m=bpy.data.meshes.new(n);m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,4,dtype='i4'))
    if coul:
        c=m.attributes.new('coul','FLOAT_COLOR','POINT');c.data.foreach_set('color',np.concatenate([d['c'],d['n'][:,None]],1).astype('f4').ravel());g=m.attributes.new('foret','FLOAT','POINT');g.data.foreach_set('value',d['a'])
    m.update(calc_edges=False);m.polygons.foreach_set('use_smooth',np.ones(len(f),bool));o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);return o
mat=bpy.data.materials.new('sol');mat.use_nodes=True;nt=mat.node_tree;nt.nodes.clear();N=lambda t,**k:(lambda n:[setattr(n,a,b) for a,b in k.items()] and n or n)(nt.nodes.new(t));L=nt.links.new
at=N('ShaderNodeAttribute',attribute_name='coul');fo=N('ShaderNodeAttribute',attribute_name='foret');ge=N('ShaderNodeNewGeometry')
no=N('ShaderNodeTexNoise');no.inputs['Scale'].default_value=.35;no.inputs['Detail'].default_value=6;no.inputs['Roughness'].default_value=.62;L(ge.outputs['Position'],no.inputs['Vector'])
bu=N('ShaderNodeBump');bu.inputs['Distance'].default_value=1.6
fr=N('ShaderNodeMath',operation='MULTIPLY_ADD');L(at.outputs['Alpha'],fr.inputs[0]);fr.inputs[1].default_value=-.78;fr.inputs[2].default_value=.9;L(fr.outputs[0],bu.inputs['Strength']);L(no.outputs[0],bu.inputs['Height'])
bs=N('ShaderNodeBsdfPrincipled');L(at.outputs['Color'],bs.inputs['Base Color']);L(bu.outputs[0],bs.inputs['Normal']);ru=N('ShaderNodeMath',operation='MULTIPLY_ADD');L(at.outputs['Alpha'],ru.inputs[0]);ru.inputs[1].default_value=-.30;ru.inputs[2].default_value=.92;L(ru.outputs[0],bs.inputs['Roughness']);bs.inputs['Specular IOR Level'].default_value=.22
ou=N('ShaderNodeOutputMaterial');L(bs.outputs[0],ou.inputs[0])
for n in ('m_pres.npz','m_loin.npz'): mesh(n).data.materials.append(mat)
o=mesh('m_ombre.npz',False);o.visible_camera=False;m2=bpy.data.materials.new('o');m2.use_nodes=True;m2.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.55,.57,.6,1);o.data.materials.append(m2)
print('maillage',round(time.time()-t0),flush=True)
exec(open('soleil.py').read());lumiere(sc,mo);oeil(sc,W,a0,a1,e0,e1)
sc.render.filepath=so+'.exr'
bpy.ops.render.render(write_still=True);print('rendu',round(time.time()-t0),flush=True)
