# python passes8.py (dans d/<id>) W : trois soleils et la lumière du ciel, rendus à part ; toutes les heures du jour s'en déduisent
import sys,os,json,math
W=sys.argv[1];C=json.load(open('cadre.json'));az=(C['a0']+C['a1'])/2
src=open(os.environ['V3']+'/rendu7.py').read();i=src.index("exec(open('soleil.py').read());pre=0")
sys.argv=['x','m.npz',W,'20',*[str(C[k]) for k in('a0','a1','e0','e1')],'p8_'];exec(src[:i].replace("cy.max_bounces=2;cy.diffuse_bounces=2","cy.max_bounces=0;cy.diffuse_bounces=0"))
S_=open(os.environ['V3']+'/soleil.py').read();exec(S_[S_.index('def oeil'):]);oeil(sc,int(W),C['a0'],C['a1'],C['e0'],C['e1'])
import mathutils
w=bpy.data.worlds.new('c');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(1,1,1,1)
s=bpy.data.lights.new('s','SUN');s.angle=math.radians(.6);so_=bpy.data.objects.new('s',s);sc.collection.objects.link(so_)
def soleil(a,h):
    a,h=math.radians(a),math.radians(h);d=mathutils.Vector((math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),math.sin(h)));so_.rotation_euler=d.to_track_quat('Z','Y').to_euler()
Q=json.loads(os.environ.get('SO','null')) or [[126,14],[142,36],[-128,18]]
for k,(da,h) in enumerate(Q):
    f=f'p8_s{k}.exr'
    if os.path.exists(f):continue
    s.energy=math.pi;bg.inputs[1].default_value=0;soleil(az+da,h);cy.samples=20;cy.adaptive_min_samples=8;cy.adaptive_threshold=.03;t=time.time();sc.render.filepath=f;bpy.ops.render.render(write_still=True);print('soleil',k,round(time.time()-t),flush=True)
if not os.path.exists('p8_c.exr'):
    s.energy=0;bg.inputs[1].default_value=1;cy.max_bounces=1;cy.diffuse_bounces=1;cy.samples=28;cy.adaptive_min_samples=16;cy.adaptive_threshold=.05;cy.use_denoising=True;t=time.time();sc.render.filepath='p8_c.exr';bpy.ops.render.render(write_still=True);print('ciel',round(time.time()-t),flush=True)
