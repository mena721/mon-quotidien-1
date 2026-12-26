SOL=dict(aube=(66,4.5),matin=(84,24),midi=(262,40),gouter=(272,20),soir=(292,6.5),veille=(300,-4.5),nuit=(250,34))
TEINTE=dict(nuit=(.92,.96,1),soir=(1,.50,.235),aube=(1,.53,.33),gouter=(1,.80,.56))
import mathutils
def lumiere(sc,mo):
    az,ha=SOL[mo];w=bpy.data.worlds.new('ciel');sc.world=w;w.use_nodes=True;wn=w.node_tree;bg=wn.nodes['Background'];sk=wn.nodes.new('ShaderNodeTexSky')
    T=[e.identifier for e in sk.bl_rna.properties['sky_type'].enum_items];sk.sky_type='MULTIPLE_SCATTERING' if 'MULTIPLE_SCATTERING' in T else T[-1];print(T)
    sk.sun_disc=False;sk.sun_elevation=math.radians(ha if mo!='nuit' else 34);sk.sun_rotation=math.radians(az);sk.altitude=2500
    for a,v in(('aerosol_density',.6),('dust_density',.6),('air_density',1.),('ozone_density',1.6)):
        if hasattr(sk,a): setattr(sk,a,v)
    wn.links.new(sk.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.085
    s=bpy.data.lights.new('soleil','SUN');s.angle=math.radians(.55);ha=max(ha,-4.5);k=math.exp(-.16/math.sin(math.radians(ha+1.2))) if ha>0 else 0;s.energy=9.5*k;q=math.exp(-.10/math.sin(math.radians(ha+1.2))) if ha>0 else 0;s.color=TEINTE.get(mo,(1,.60+.40*q**.75,.24+.76*q**1.6));so_=bpy.data.objects.new('soleil',s);sc.collection.objects.link(so_)
    import mathutils
    d=mathutils.Vector((math.sin(math.radians(az))*math.cos(math.radians(ha)),math.cos(math.radians(az))*math.cos(math.radians(ha)),math.sin(math.radians(ha))));so_.rotation_euler=d.to_track_quat('Z','Y').to_euler()
def oeil(sc,W,a0,a1,e0,e1):
    c=bpy.data.cameras.new('oeil');co=bpy.data.objects.new('oeil',c);sc.collection.objects.link(co);sc.camera=co;c.type='PANO';c.clip_start=1;c.clip_end=60000;mi=(a0+a1)/2;co.rotation_euler=(math.pi/2,0,math.radians(-mi))
    cc=c if hasattr(c,'panorama_type') else c.cycles;cc.panorama_type='EQUIRECTANGULAR';cc.latitude_min=math.radians(e0);cc.latitude_max=math.radians(e1);cc.longitude_min=math.radians(-(a1-a0)/2);cc.longitude_max=math.radians((a1-a0)/2)
    sc.render.resolution_x=W;sc.render.resolution_y=round(W*(e1-e0)/(a1-a0));sc.render.resolution_percentage=100;vl=sc.view_layers[0];vl.use_pass_z=True
    sc.view_settings.view_transform='Raw';sc.render.image_settings.media_type='MULTI_LAYER_IMAGE' if hasattr(sc.render.image_settings,'media_type') else None;sc.render.image_settings.file_format='OPEN_EXR_MULTILAYER';sc.render.image_settings.color_depth='16';
