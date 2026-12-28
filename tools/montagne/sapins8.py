# premier plan de Sigma 0.25 : vrais épicéas, branche par branche (rameaux, aiguilles, neige posée en plaques), rendu sans débruiteur
# python sapins8.py sortie moment largeur echantillons a0 a1 e0 e1 [x0,x1,y0,y1]
import bpy,numpy as np,math,sys,time,mathutils
from scipy.ndimage import gaussian_filter as gf,distance_transform_edt as edt,map_coordinates as mc,label
so,mo,W,ec,a0,a1,e0,e1=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),*map(float,sys.argv[5:9])
exec(open('soleil.py').read());R=np.random.default_rng(23);t0=time.time()
SOL.update(soir=(310,9),aube=(66,7),gouter=(285,20))   # la lumière passe entre les bosquets
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.samples=ec;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.adaptive_min_samples=24;cy.use_denoising=False;cy.max_bounces=6;cy.diffuse_bounces=4;cy.transmission_bounces=4;cy.transparent_max_bounces=4;cy.sample_clamp_indirect=4;sc.render.filter_size=1.15;sc.render.film_transparent=True;sc.render.threads_mode='FIXED';sc.render.threads=4
sc.render.use_persistent_data=False
# ---------- matières ----------
def noeuds(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;return m,nt,nt.nodes['Principled BSDF'],nt.links.new
def mat_aiguilles():
    # vert profond qui varie d'un rameau à l'autre, lumière au travers, poudre de neige sur le dessus
    m,nt,b,L=noeuds('aiguilles');N=nt.nodes.new;a=N('ShaderNodeAttribute');a.attribute_name='t';s=N('ShaderNodeSeparateColor');L(a.outputs['Color'],s.inputs[0])
    o=N('ShaderNodeObjectInfo');c=N('ShaderNodeValToRGB');e=c.color_ramp.elements;e[0].position=0;e[0].color=(.014,.034,.016,1);e[1].position=1;e[1].color=(.100,.135,.042,1);x=e.new(.45);x.color=(.030,.066,.024,1);x=e.new(.8);x.color=(.055,.100,.032,1);L(s.outputs[0],c.inputs[0])
    h=N('ShaderNodeHueSaturation');r=N('ShaderNodeMapRange');r.inputs[3].default_value=.75;r.inputs[4].default_value=1.3;L(o.outputs['Random'],r.inputs[0]);L(r.outputs[0],h.inputs['Value']);L(c.outputs[0],h.inputs['Color'])
    g=N('ShaderNodeMix');g.data_type='RGBA';L(s.outputs[1],g.inputs[0]);L(h.outputs[0],g.inputs[6]);g.inputs[7].default_value=(.86,.89,.93,1);L(g.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.45;b.inputs['Specular IOR Level'].default_value=.35
    t=N('ShaderNodeBsdfTranslucent');j=N('ShaderNodeMix');j.data_type='RGBA';j.blend_type='MULTIPLY';j.inputs[0].default_value=1;L(g.outputs[2],j.inputs[6]);j.inputs[7].default_value=(1.5,1.7,.8,1);L(j.outputs[2],t.inputs[0]);k=N('ShaderNodeMixShader');k.inputs[0].default_value=.28;L(b.outputs[0],k.inputs[1]);L(t.outputs[0],k.inputs[2]);L(k.outputs[0],nt.nodes['Material Output'].inputs[0]);return m
def mat_bois(n,c1,c2,e,d):
    m,nt,b,L=noeuds(n);N=nt.nodes.new;g=N('ShaderNodeTexCoord');p=N('ShaderNodeMapping');p.inputs['Scale'].default_value=(1,1,.35);L(g.outputs['Object'],p.inputs[0]);v=N('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=e;v.feature='DISTANCE_TO_EDGE';L(p.outputs[0],v.inputs['Vector']);z=N('ShaderNodeTexNoise');z.inputs['Scale'].default_value=e*.8;z.inputs['Detail'].default_value=6;L(p.outputs[0],z.inputs['Vector'])
    q=N('ShaderNodeMix');q.data_type='RGBA';L(z.outputs[0],q.inputs[0]);q.inputs[6].default_value=(*c1,1);q.inputs[7].default_value=(*c2,1);L(q.outputs[2],b.inputs['Base Color']);u=N('ShaderNodeBump');u.inputs['Distance'].default_value=d;L(v.outputs[0],u.inputs['Height']);L(u.outputs[0],b.inputs['Normal']);b.inputs['Roughness'].default_value=.92;b.inputs['Specular IOR Level'].default_value=.15;return m
def mat_neige():
    m,nt,b,L=noeuds('neige');N=nt.nodes.new;g=N('ShaderNodeTexCoord').outputs['Object'];x=None
    for e,d,s in((14.,.02,.6),(60.,.006,.6),(210.,.002,.5)):
        t=N('ShaderNodeTexNoise');t.inputs['Scale'].default_value=e;t.inputs['Detail'].default_value=3;L(g,t.inputs['Vector']);u=N('ShaderNodeBump');u.inputs['Distance'].default_value=d;u.inputs['Strength'].default_value=s;L(t.outputs[0],u.inputs['Height'])
        if x: L(x,u.inputs['Normal'])
        x=u.outputs[0]
    L(x,b.inputs['Normal']);b.inputs['Base Color'].default_value=(.90,.92,.95,1);b.inputs['Roughness'].default_value=.6;b.inputs['Specular IOR Level'].default_value=.25;return m
def mat_sol():
    # neige fraîche : grain fin, tassements doux, aucune strie
    m,nt,b,L=noeuds('sol');N=nt.nodes.new;g=N('ShaderNodeNewGeometry').outputs['Position'];x=None
    for e,d,de,s in((.55,.20,5,.8),(3.2,.05,5,.8),(17.,.010,4,.8),(70.,.002,2,.6)):
        t=N('ShaderNodeTexNoise');t.inputs['Scale'].default_value=e;t.inputs['Detail'].default_value=de;t.inputs['Roughness'].default_value=.55;L(g,t.inputs['Vector']);u=N('ShaderNodeBump');u.inputs['Distance'].default_value=d;u.inputs['Strength'].default_value=s;L(t.outputs[0],u.inputs['Height'])
        if x: L(x,u.inputs['Normal'])
        x=u.outputs[0]
    L(x,b.inputs['Normal']);b.inputs['Base Color'].default_value=(.90,.915,.945,1);b.inputs['Roughness'].default_value=.55;b.inputs['Specular IOR Level'].default_value=.3;return m
AI=mat_aiguilles();RA=mat_bois('rameau',(.10,.055,.028),(.17,.10,.055),60,.002);EC=mat_bois('ecorce',(.075,.052,.040),(.17,.13,.105),13,.02);NE=mat_neige();NG=mat_sol();CO=mat_bois('cone',(.13,.06,.025),(.24,.13,.06),70,.004)
def maille(n,v,f,mi,mats,lisse=None,t=None):
    m=bpy.data.meshes.new(n);v=np.asarray(v,'f4');f=np.asarray(f,'i4');m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel());m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel());m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,f.shape[1],dtype='i4'))
    for x in mats:m.materials.append(x)
    m.polygons.foreach_set('material_index',np.asarray(mi,'i4'))
    if t is not None: a=m.color_attributes.new('t','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[t,np.zeros(len(t)),np.ones(len(t))].astype('f4').ravel())
    m.update(calc_edges=False)
    if lisse is not None:m.polygons.foreach_set('use_smooth',lisse)
    return m
def tubes(A,B,ra,rb,k=3):
    # petits cônes tronqués entre les points A et B
    d=B-A;d=d/(np.linalg.norm(d,axis=1,keepdims=True)+1e-9);u=np.cross(d,[.13,.31,.94]);u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9;w=np.cross(d,u);an=np.arange(k)/k*2*np.pi;C=np.cos(an)[None,:,None];S=np.sin(an)[None,:,None];n=len(A)
    v=np.stack([A[:,None]+(u[:,None]*C+w[:,None]*S)*ra[:,None,None],B[:,None]+(u[:,None]*C+w[:,None]*S)*rb[:,None,None]],1).reshape(-1,3);i=np.arange(n)[:,None]*2*k;j=np.arange(k)[None];p=(j+1)%k
    return v,np.concatenate([np.stack([i+j,i+p,i+k+p],-1).reshape(-1,3),np.stack([i+j,i+k+p,i+k+j],-1).reshape(-1,3)])
# ---------- une branche entière ----------
def branche(n,Lb,pente,sag,re,g,neige,retombe):
    """Lb longueur ; pente au départ, sag affaissement, re relevé du bout ; neige 0..1 ; retombe : rameaux pendants"""
    r=np.random.default_rng(g);m=max(8,int(Lb/.05));t=np.linspace(0,1,m);y=np.cumsum(r.normal(0,.05,m))*Lb/m*1.6;ax=np.stack([t*Lb*.97,y,Lb*(pente*t-sag*t**1.7+re*t**3.2)],-1)
    seg=[]  # (A,B,rayon a,rayon b, vert, dessus)
    P=[];Q=[];Ra=[];Rb=[];V=[]
    def pousse(a,d,l,rr,v,ch):
        # rameau courbe en 3 morceaux : part vers d, ploie de ch
        p=a
        for i in range(3):
            q=p+d*(l/3)[:,None]+np.stack([0*ch,0*ch,-ch*l*(2*i+1)/9],-1);P.append(p);Q.append(q);Ra.append(rr*(1-i/3.6));Rb.append(rr*(1-(i+1)/3.6));V.append(v);p=q
        return
    # axe
    P.append(ax[:-1]);Q.append(ax[1:]);rx=(.0035+.0085*Lb*(1-t)**.9);Ra.append(rx[:-1]);Rb.append(rx[1:]);V.append(np.where(t[:-1]>.55,.6,-1.))
    n2=max(5,int(Lb/.055));rm=[]
    for s in(-1,1):
        tt=(np.arange(n2)+r.uniform(.1,.9,n2))/n2*.93+.06;tt=tt[tt>.07+.10*min(1,Lb/1.5)];l=(.46*Lb**.92*(1-tt)**.72+.055)*r.uniform(.5,1.18,len(tt))*np.clip(.45+tt*3.2,0,1);k=r.random(len(tt))<.07;l[k]*=.35
        a=np.stack([np.interp(tt,t,ax[:,i]) for i in range(3)],-1);an=np.radians(r.normal(54,9,len(tt)))*(1-.32*tt);d=np.stack([np.cos(an),s*np.sin(an),r.normal(.02,.13,len(tt))+.16*tt-.10],-1);d/=np.linalg.norm(d,axis=1,keepdims=True);ch=(.35+retombe*r.uniform(.5,1.3,len(tt)))*np.clip(l/.45,.15,1.2);rm.append((a,d,l,ch,s,tt))
    for a,d,l,ch,s,tt in rm:
        v=.35+.4*tt+r.normal(0,.12,len(tt));pousse(a,d,l,.0022+.0052*l,v,ch)
        # rameaux du troisième ordre : de part et d'autre, et quelques-uns qui pendent
        for i in range(len(l)):
            if l[i]<.09: continue
            c=max(2,int(l[i]/.032));q=np.sort(r.uniform(.12,.97,c));e=np.where(np.arange(c)%2,1,-1.)
            u=d[i];w=np.cross([0,0,1],u);w/=np.linalg.norm(w)+1e-9;b=a[i]+u*(q*l[i])[:,None]+np.stack([0*q,0*q,-ch[i]*l[i]*q**2],-1);dd=u*.72+w*(e*.68)[:,None]+np.array([0,0,1])*(r.normal(-.10,.16,c)-retombe*.35*r.random(c))[:,None]-np.array([0,0,1])*(ch[i]*q*.8)[:,None];dd/=np.linalg.norm(dd,axis=1,keepdims=True)
            ll=(.34*l[i]*(1-q)**.6+.035)*r.uniform(.55,1.2,c);ll=np.minimum(ll,.24);pousse(b,dd,ll,np.full(c,.0016),np.clip(v[i]+.22+r.normal(0,.1,c),0,1),np.full(c,.25+.5*retombe))
    A=np.concatenate(P);B=np.concatenate(Q);ra=np.concatenate(Ra);rb=np.concatenate(Rb);vt=np.concatenate(V);ln=np.linalg.norm(B-A,axis=1)
    tv,tf=tubes(A,B,ra,rb,3)
    # aiguilles : 15 à 22 mm, piquées tout autour, couchées vers le bout, surtout dessus et sur les côtés
    c=np.where(vt<0,0,ln*DENS).astype(int)+(vt>=0);i=np.repeat(np.arange(len(A)),c);s=r.random(i.size)[:,None];b=A[i]+(B-A)[i]*s;dd=((B-A)/ln[:,None])[i];rn=r.standard_normal((i.size,3));rn[:,2]+=.35;rn-=dd*(rn*dd).sum(1,keepdims=True);rn/=np.linalg.norm(rn,axis=1,keepdims=True)+1e-6
    nd=rn*.86+dd*r.uniform(.35,.8,(i.size,1));nd/=np.linalg.norm(nd,axis=1,keepdims=True);sd=np.cross(nd,r.standard_normal((i.size,3)));sd/=np.linalg.norm(sd,axis=1,keepdims=True)+1e-6;Ln=.0195*r.uniform(.7,1.25,(i.size,1));nv=np.stack([b-sd*LARG,b+sd*LARG,b+nd*Ln],1).reshape(-1,3);nf=np.arange(len(nv)).reshape(-1,3)
    # neige : plaque posée sur l'éventail, épaisse au milieu, arrondie au bord, trouée au hasard
    e=.0085 if Lb>1.2 else .0065;x0=-.08;y0=min(A[:,1].min(),B[:,1].min())-.1;nx=int((max(A[:,0].max(),B[:,0].max())+.12-x0)/e);ny=int((max(A[:,1].max(),B[:,1].max())+.1-y0)/e);co=np.zeros((nx,ny),'f4');zz=np.full((nx,ny),-9.,'f4');k=np.maximum(2,(ln/e*1.5).astype(int));i2=np.repeat(np.arange(len(A)),k);s2=r.random(i2.size)[:,None];p=A[i2]+(B-A)[i2]*s2;ix=((p[:,0]-x0)/e).astype(int);iy=((p[:,1]-y0)/e).astype(int);np.add.at(co,(ix,iy),1);np.maximum.at(zz,(ix,iy),p[:,2])
    w=(zz>-8).astype('f4');den=gf(w,3.0);z=gf(np.where(w>0,zz,0),3.0)/np.maximum(den,1e-4);br=gf(r.standard_normal((nx,ny)),.055/e);br/=br.std();b2=gf(r.standard_normal((nx,ny)),.018/e);b2/=b2.std();ma=(den>np.maximum(.07,.10+.05*b2-.02*br))&(br*.75+b2*.28<neige);gz=np.hypot(*np.gradient(z,e));ma&=gz<1.05+.25*b2;lb,nl=label(ma);su=np.bincount(lb.ravel())*e*e;ma&=(su>.0022)[lb];ma[0]=ma[-1]=False;ma[:,0]=ma[:,-1]=False
    di=edt(ma)*e;ep=(.030+.030*min(1,Lb/1.4))*(1+.30*br+.16*b2).clip(.35,1.9)*(.72+.35*neige);co_=np.clip(di/(ep*1.15),0,1);h=ep*np.sqrt(np.maximum(1-(1-co_)**2,0));h=gf(h,.8)*(gf(ma.astype('f4'),.8)>.25);zs=gf(np.where(ma,z,0),2.2)/np.maximum(gf(ma.astype('f4'),2.2),1e-3)
    M2=h>.0015;g2=M2[:-1,:-1]&M2[1:,:-1]&M2[1:,1:]&M2[:-1,1:];I,J=np.nonzero(g2);idx=np.full((nx,ny),-1);u=np.zeros((nx,ny),bool)
    for a_,b_ in((0,0),(1,0),(1,1),(0,1)): u[I+a_,J+b_]=1
    U=np.nonzero(u);idx[U]=np.arange(len(U[0]));top=np.stack([x0+(U[0]+.5)*e,y0+(U[1]+.5)*e,zs[U]+h[U]-.004],-1);bas=top.copy();bas[:,2]=zs[U]-.30*h[U]-.004;nu=len(top);q=lambda a_,b_:idx[I+a_,J+b_];Ft=np.concatenate([np.stack([q(0,0),q(1,0),q(1,1)],-1),np.stack([q(0,0),q(1,1),q(0,1)],-1)]);Fb=Ft[:,::-1]+nu
    # bord : relie le dessus au dessous
    ed=np.sort(np.concatenate([Ft[:,[0,1]],Ft[:,[1,2]],Ft[:,[2,0]]]),1) if len(Ft) else np.zeros((0,2),int);_,ii,ct=np.unique(ed[:,0]*(nu+1)+ed[:,1],return_index=True,return_counts=True);bo=ed[ii[ct==1]] if len(ed) else ed;Fc=np.concatenate([np.stack([bo[:,0],bo[:,1],bo[:,1]+nu],-1),np.stack([bo[:,0],bo[:,1]+nu,bo[:,0]+nu],-1)]) if len(bo) else np.zeros((0,3),int)
    sv=np.concatenate([top,bas]);sf=np.concatenate([Ft,Fb,Fc])
    # poudre sur les aiguilles proches de la neige et tournées vers le ciel
    px=np.clip(((b[:,0]-x0)/e).astype(int),0,nx-1);py=np.clip(((b[:,1]-y0)/e).astype(int),0,ny-1);gi=np.clip(.02+.38*(nd[:,2]>.25)*np.clip(br[px,py]*-.35+.35+neige*.25,0,1)+r.normal(0,.12,i.size),0,.9)*(r.random(i.size)<.45);vv=np.clip(vt[i]+r.normal(0,.13,i.size),0,1);T=np.stack([np.repeat(vv,3),np.repeat(gi,3)],-1)
    n1,n2_,n3=len(tv),len(nv),len(sv);v=np.concatenate([tv,nv,sv]);f=np.concatenate([tf,nf+n1,sf+n1+n2_]);mi=np.r_[np.zeros(len(tf)),np.ones(len(nf)),np.full(len(sf),2)];T=np.concatenate([np.zeros((n1,2)),T,np.zeros((n3,2))])
    return maille(n,v,f,mi,[RA,AI,NE],np.r_[np.ones(len(tf),bool),np.zeros(len(nf),bool),np.ones(len(sf),bool)],T)
DENS=float(__import__('os').environ.get('DENS','900'));LARG=.00085*900/DENS
# familles : longueur, pente, affaissement, relevé du bout, rameaux pendants
FA=[(2.5,-.02,.62,.20,1.),(2.0,.04,.60,.22,.9),(1.55,.10,.56,.24,.7),(1.15,.16,.46,.22,.5),(.80,.26,.36,.18,.32),(.52,.42,.26,.12,.15),(.30,.62,.16,.08,.05)]
BR=[[branche(f'b{i}_{j}',l*u,p+q*.06,s*(1+.12*q),re,100*i+j,n_,ret) for j,(u,q,n_) in enumerate([(1,0,.42),(.93,1,-.05),(1.06,-1,.80),(.97,.5,-.50)])] for i,(l,p,s,re,ret) in enumerate(FA)]
print('branches',sum(len(m.polygons) for q in BR for m in q),round(time.time()-t0),flush=True)
# ---------- cônes pendants ----------
def cone():
    k,q=10,13;h=np.linspace(0,1,q);ra=.017*np.sin(np.pi*(h*.86+.1))**.6;an=np.arange(k)/k*2*np.pi;ra=ra[:,None]*(1+.16*np.cos(an*5+np.arange(q)[:,None]*1.9));v=np.stack([ra*np.cos(an),ra*np.sin(an),np.repeat(-.13*h[:,None],k,1)],-1).reshape(-1,3);f=[]
    for i in range(q-1):
        for j in range(k): a,b,c,d=i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j;f+=[[a,c,b],[a,d,c]]
    return maille('cone',v,f,np.zeros(len(f)),[CO],np.ones(len(f),bool))
CN=cone()
# ---------- un arbre ----------
def sapin(H,g,large=.19,nu=0.,charge=0.,cones=0):
    """nu : hauteur du tronc sans branches ; charge : -1 peu de neige, +1 chargé"""
    r=np.random.default_rng(g);C=bpy.data.collections.new(f'arbre{g}');k=16;h=np.r_[np.linspace(-.8,H*.995,46)];ra=.0135*H*((1-h.clip(0)/H)**.92)+.004+.035*np.exp(-np.clip(h,0,9)/.35);cx=gf(r.standard_normal(46),6)*.10*H/12;cy_=gf(r.standard_normal(46),6)*.10*H/12;an=np.arange(k)/k*2*np.pi;ra=ra[:,None]*(1+.05*r.standard_normal((46,k)))
    v=np.stack([ra*np.cos(an)+cx[:,None],ra*np.sin(an)+cy_[:,None],np.repeat(h[:,None],k,1)],-1).reshape(-1,3);f=[]
    for i in range(45):
        for j in range(k): a,b,c,d=i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j;f+=[[a,b,c],[a,c,d]]
    def met(me,M):
        o=bpy.data.objects.new('o',me);o.matrix_world=M;C.objects.link(o)
    met(maille(f'tronc{g}',v,f,np.zeros(len(f)),[EC],np.ones(len(f),bool)),mathutils.Matrix());V=mathutils.Matrix
    ve=r.uniform(0,6.28);cr=1+.16*gf(r.standard_normal(200),5)/.24;z=max(.05*H,nu);nb_=0
    # trous et étages : la largeur ondule, un côté est plus court, quelques branches cassées
    while z<H*.975:
        q=1-z/H;Lx=(large*H*(1.06*q**.80)*(1-.30*max(0,q-.82)/.18)+.10)*cr[int(q*199)];n=int(r.integers(5,8)) if q>.08 else 4;c0=r.uniform(0,6.28)
        for inter in(0,1):
            for j in range(n if not inter else int(n*.75)):
                a=c0+j*6.283/n+r.normal(0,.2) if not inter else r.uniform(0,6.28);zz=z+(r.normal(0,.03) if not inter else r.uniform(.06,.24)*(.4+q));Lw=Lx*(r.uniform(.78,1.12) if not inter else r.uniform(.40,.82))*(1-.15*math.cos(a-ve))
                if r.random()<.05: Lw*=r.uniform(.3,.55)
                if zz>H*.985: continue
                i=int(np.argmin([abs(math.log(x[0]/Lw)) for x in FA]));e=Lw/FA[i][0]
                if q>.55 and i>3: i=3;e=Lw/FA[3][0]
                p=np.array([.34,.26,.24,.16])+charge*np.array([.02,-.12,.24,-.14]);p=p.clip(.02);b=BR[i][int(r.choice(4,p=p/p.sum()))];rf=np.interp(zz,h,ra.mean(1))*.6;x=np.interp(zz,h,cx);y=np.interp(zz,h,cy_)
                # en haut les branches montent, en bas elles pendent
                pi=.30*(1-q)**2-.10*q+r.normal(0,.055);S=V.Diagonal((e,e*(1 if r.random()<.5 else -1)*r.uniform(.9,1.1),e*r.uniform(.92,1.1),1));met(b,V.Translation((x+rf*math.cos(a),y+rf*math.sin(a),zz))@V.Rotation(a,4,'Z')@V.Rotation(-pi,4,'Y')@V.Rotation(r.normal(0,.10),4,'X')@S);nb_+=1
                if cones and q<.30 and r.random()<.35:
                    for _ in range(int(r.integers(1,4))): met(CN,V.Translation((x+math.cos(a)*Lw*.75+r.normal(0,.05),y+math.sin(a)*Lw*.75+r.normal(0,.05),zz+Lw*.05-.02))@V.Diagonal((1,1,r.uniform(.8,1.2),1)))
        z+=(.026*H*(.35+q*.85)+.075)*r.uniform(.8,1.25)
    # la flèche : le bout de l'année, avec ses aiguilles
    for j in range(3): met(BR[6][1],V.Translation((np.interp(H*.965,h,cx),np.interp(H*.965,h,cy_),H*(.965-.012*j)))@V.Rotation(j*2.1,4,'Z')@V.Rotation(-1.32+.25*j*.5,4,'Y')@V.Diagonal((1.35,.55,.55,1)))
    # bois mort sous la couronne
    for j in range(int(nu*7)):
        a=r.uniform(0,6.28);zz=r.uniform(.4,1)*nu;l=r.uniform(.25,.8);A=np.array([[0,0,0.]]);B=np.array([[l,0,-l*r.uniform(.05,.3)]]);v,f=tubes(A,B,np.array([.010]),np.array([.003]),5);met(maille('mort',v,f,np.zeros(len(f)),[EC]),V.Translation((math.cos(a)*.012*H*.8,math.sin(a)*.012*H*.8,zz))@V.Rotation(a,4,'Z'))
    print('arbre',g,H,nb_,round(time.time()-t0),flush=True);return C
S=[sapin(13,1,.175,.5,.2,1),sapin(9.5,2,.20,0,.6),sapin(16,3,.150,1.3,-.1,1),sapin(6,4,.23,0,.9),sapin(11.5,5,.185,.2,-.5),sapin(3.2,6,.27,0,1.),sapin(14.5,7,.140,.9,.5,1),sapin(7.5,8,.21,0,0.)]
PRENDRE=[.17,.14,.15,.12,.14,.08,.12,.08]
# ---------- épaule de neige : z du sol selon l'azimut et la distance, l'œil est à 0 ----------
BRU=[]
for l,h in((13,.75),(5.5,.24),(2.1,.085),(.8,.022)):
    q=np.random.default_rng(int(l*10)).standard_normal((512,512)).astype('f4');q=gf(q,1.1,mode='wrap');BRU.append((l,h,q/q.std()))
def vague(x,y):
    x=np.asarray(x,'f8');y=np.asarray(y,'f8');s=0
    for l,h,q in BRU: s=s+h*mc(q,[((x*.8+y*.6)/l)%512,((y*.8-x*.6)/(l*1.35))%512],order=3,mode='grid-wrap')
    return s
def sol(x,y):
    r=np.hypot(x,y);a=np.degrees(np.arctan2(x,y))%360;return -7.2-.135*r+1.5*np.sin(a*.115+1.)+.9*np.sin(a*.29)+vague(x,y)-np.clip(r-58,0,None)**1.35*.12
# bosquets : (azimut, distance, combien, largeur du groupe en mètres). Le milieu reste dégagé pour la montagne
HA=[13,9.5,16,6,11.5,3.2,14.5,7.5]
bq=[(71,46,4,5),(74,62,3,7),(81,40,2,3.5),(82.5,58,3,6),(92,44,3,3.2),(94,63,2,5),(100,68,2,4),(108,52,2,2.5),(118.5,43,4,3.6),(121,60,3,6),(128,70,2,4),(137,60,1,2),(146,64,2,3),(158.5,46,2,3),(161,62,3,4),(171,38,3,3.4),(173,56,4,6),(180,44,3,3.6),(183,62,3,6),(188,42,4,4.5)];PL=[]
for ca,di,q,la in bq:
    n=0;es=0
    while n<q and es<60:
        es+=1;aa=math.radians(ca);x=math.sin(aa)*di+R.normal(0,la*.62);y=math.cos(aa)*di+R.normal(0,la*.62);i=int(R.choice(8,p=PRENDRE))
        if n>0 and R.random()<.45: i=int(R.choice([3,5,7,1]))        # les jeunes poussent au pied des grands
        ray=[2.3,1.9,2.4,1.3,2.1,.8,2.,1.5][i]
        if any(math.hypot(x-u,y-v)<.50*(ray+w) for u,v,w,*_ in PL): continue
        # devant les sommets, un arbre ne dépasse pas : il reste sous la crête
        az_=math.degrees(math.atan2(x,y))%360;lim=-3.5 if 130<az_<153 else 0.;e=R.uniform(.82,1.08);z_=float(sol(np.array([x]),np.array([y]))[0])
        if math.degrees(math.atan2(z_+HA[i]*e,math.hypot(x,y)))>lim: continue
        PL.append((x,y,ray,i,e));n+=1
def creux(x,y):   # la neige se creuse au pied du tronc et s'amasse autour de la couronne
    s=0
    for u,v,w,i,_ in PL: d=np.hypot(x-u,y-v);s=s-.22*np.exp(-(d/(.35*w))**2)+.12*np.exp(-((d-w*.95)/(.45*w))**2)
    return s
bo=len(sys.argv)>9;B=list(map(float,sys.argv[9].split(','))) if bo else [0,1,0,1]
na,nr=3000,900;b0=max(a0-4,a0+(a1-a0)*B[0]-25);b1=min(a1+4,a0+(a1-a0)*B[1]+25);a=np.radians(np.linspace(b0,b1,na));r=np.geomspace(9,150,nr);A_,Q=np.meshgrid(a,r);X,Y=np.sin(A_)*Q,np.cos(A_)*Q;Zz=sol(X,Y)+creux(X,Y);k=np.arange(na*nr).reshape(nr,na);f=np.stack([k[:-1,:-1],k[1:,:-1],k[1:,1:],k[:-1,1:]],-1).reshape(-1,4)
g=bpy.data.objects.new('sol',maille('sol',np.stack([X,Y,Zz],-1).reshape(-1,3),f,np.zeros(len(f)),[NG],np.ones(len(f),bool)));sc.collection.objects.link(g)
if abs(SOL[mo][1])<25: g.visible_shadow=False     # soleil rasant : le bord du terrain n'assombrit pas la neige, seuls les arbres font de l'ombre
def paquet(g):
    r=np.random.default_rng(g);k,q=14,9;V=[];F=[]
    th=np.linspace(0,np.pi/2,q);an=np.arange(k)/k*2*np.pi;b=1+.5*gf(r.standard_normal((q,k)),1.2,mode='wrap');v=np.stack([np.outer(np.sin(th),np.cos(an))*b,np.outer(np.sin(th),np.sin(an))*b,np.outer(np.cos(th),np.ones(k))*b*.55-.12],-1).reshape(-1,3)
    f=[[i*k+j,(i+1)*k+j,(i+1)*k+(j+1)%k,i*k+(j+1)%k] for i in range(q-1) for j in range(k)];return maille(f'paquet{g}',v,f,np.zeros(len(f)),[NG],np.ones(len(f),bool))
PQ=[paquet(g) for g in range(5)]
for x,y,w,i,e in PL:
    for _ in range(int(R.integers(5,16))):
        a=R.uniform(0,6.28);d=w*(.75+abs(R.normal(0,.38)));u,v=x+math.cos(a)*d,y+math.sin(a)*d;o=bpy.data.objects.new('p',PQ[int(R.integers(5))]);e_=R.uniform(.03,.10)*(1+1.2*(R.random()<.12));o.scale=(e_,e_,e_);o.rotation_euler=(0,0,R.uniform(0,6.28));o.location=(u,v,float(sol(np.array([u]),np.array([v]))[0]+creux(np.array([u]),np.array([v]))[0])+.01);sc.collection.objects.link(o)
for x,y,w,i,e in PL:
    az=math.degrees(math.atan2(x,y))%360
    if not b0-3<az<b1+3: continue
    o=bpy.data.objects.new('s',None);o.instance_type='COLLECTION';o.instance_collection=S[i];o.scale=(e,e,e*R.uniform(.96,1.08));o.rotation_euler=(R.normal(0,.018),R.normal(0,.018),R.uniform(0,6.28));o.location=(x,y,float(sol(np.array([x]),np.array([y]))[0])-.25);sc.collection.objects.link(o)
print('plantés',len(PL),round(time.time()-t0),flush=True)
lumiere(sc,mo);oeil(sc,W,a0,a1,e0,e1)
if bo: rr=sc.render;rr.use_border=True;rr.use_crop_to_border=True;rr.border_min_x,rr.border_max_x,rr.border_min_y,rr.border_max_y=B
sc.render.filepath=so+'.exr';bpy.ops.render.render(write_still=True);print('rendu',round(time.time()-t0),flush=True)
