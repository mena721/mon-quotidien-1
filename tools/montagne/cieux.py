# ciel seul, sans relief : python cieux.py ; fin/c_<moment>.exr, azimut 78-182, hauteur 0-50
import bpy,numpy as np,math
for mo in 'soir nuit aube midi matin gouter veille'.split():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=4;sc.cycles.device='CPU'
    exec(open('soleil.py').read());lumiere(sc,mo);oeil(sc,900,78,182,0,50);sc.render.filepath='fin/c_'+mo+'.exr';bpy.ops.render.render(write_still=True)
