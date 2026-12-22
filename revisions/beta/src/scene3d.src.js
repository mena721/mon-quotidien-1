/* Scènes 3D de la bêta (Three.js, licence MIT).
   Source lisible : ce fichier est regroupé avec Three.js dans ../scene3d.js
   (npx esbuild src/scene3d.src.js --bundle --format=esm --minify --outfile=scene3d.js).
   API :
     REV3D.show(element, sorte, données)  -> scène vivante dans l'élément (une seule à la fois)
     REV3D.snap(canvas2d, sorte, données) -> image fixe de la scène dans un <canvas> (cartes de l'accueil)
   sortes : home (cartes) | en (globe de verre) | ma (surface) | bu (pièces) | day (anneaux) */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,
  PlaneGeometry,CylinderGeometry,TorusGeometry,SphereGeometry,IcosahedronGeometry,InstancedMesh,Object3D,Color,
  CanvasTexture,DirectionalLight,AmbientLight,PMREMGenerator,NeutralToneMapping,SRGBColorSpace,DoubleSide,PCFSoftShadowMap,
  BufferAttribute,RepeatWrapping,MathUtils,TextureLoader,ShaderMaterial,BackSide,AdditiveBlending} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const reduced=()=>window.REVUI?.reduced?.()||matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR=Math.min(2,devicePixelRatio||1);
let R=null,env=null;
try{
  R=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  R.setPixelRatio(DPR);R.toneMapping=NeutralToneMapping;R.toneMappingExposure=1;R.outputColorSpace=SRGBColorSpace;
  R.shadowMap.enabled=true;R.shadowMap.type=PCFSoftShadowMap;
  const pm=new PMREMGenerator(R);env=pm.fromScene(new RoomEnvironment(),.035).texture;pm.dispose();
}catch(e){R=null}
const canvas=R?.domElement;if(canvas){canvas.className='gl';canvas.setAttribute('aria-hidden','true')}

const css=(n,d)=>{const v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();try{return new Color(v||d)}catch(e){return new Color(d)}};
function tex(draw,w=1024,h=640,color=true){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new CanvasTexture(c);if(color)t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t}
function wrap(x,text,maxW){const words=String(text).split(' '),lines=[];let l='';for(const w of words){const t=l?l+' '+w:w;if(x.measureText(t).width>maxW&&l){lines.push(l);l=w}else l=t}if(l)lines.push(l);return lines}
const FONT='-apple-system,"SF Pro Display","Helvetica Neue",system-ui,sans-serif';
/* ombre de contact douce (dégradé radial) */
let blobTex=null;
function blob(w,d,o=.5){blobTex=blobTex||tex((x,W,H)=>{const g=x.createRadialGradient(W/2,H/2,0,W/2,H/2,W/2);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.5,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H)},256,256,false);
  const m=new Mesh(new PlaneGeometry(w,d),new MeshBasicMaterial({map:blobTex,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;return m}
const shadowAll=g=>g.traverse(o=>{if(o.isMesh&&!o.userData.noShadow){o.castShadow=true}});

/* ---------------- textures de la Terre (chargées une seule fois) ---------------- */
let ET=null;
function noise3(){const P=new Uint8Array(512);for(let i=0;i<256;i++)P[i]=i;for(let i=255;i>0;i--){const j=(Math.sin(i*91.7)*43758.5453%1+1)%1*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}for(let i=0;i<256;i++)P[i+256]=P[i];
  const f=t=>t*t*(3-2*t),h=(x,y,z)=>P[P[P[x&255]+(y&255)]+(z&255)]/255;
  return (x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=f(x-X),v=f(y-Y),w=f(z-Z),L=(a,b,t)=>a+(b-a)*t;
    return L(L(L(h(X,Y,Z),h(X+1,Y,Z),u),L(h(X,Y+1,Z),h(X+1,Y+1,Z),u),v),L(L(h(X,Y,Z+1),h(X+1,Y,Z+1),u),L(h(X,Y+1,Z+1),h(X+1,Y+1,Z+1),u),v),w)}}
function earthTex(){
  if(ET)return ET;
  const L=new TextureLoader(),u=n=>new URL('img/'+n,import.meta.url).href,ps=[];
  const ld=(n,c)=>{let r;ps.push(new Promise(ok=>r=ok));const t=L.load(u(n),()=>{r();kick()},undefined,()=>r());if(c)t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
  /* nuages générés (bruit), pas d'image à télécharger */
  const clouds=tex((x,w,h)=>{const n=noise3(),img=x.createImageData(w,h),D=img.data;
    for(let j=0;j<h;j++){const la=(j/h-.5)*Math.PI,cy=Math.sin(la),cr=Math.cos(la);for(let i=0;i<w;i++){const lo=i/w*Math.PI*2,px=Math.cos(lo)*cr*2.2,pz=Math.sin(lo)*cr*2.2,py=cy*2.2;
      let v=0,a=.5,fq=1;for(let o=0;o<5;o++){v+=a*n(px*fq+7,py*fq*1.6,pz*fq);a*=.5;fq*=2.1}
      v=Math.max(0,Math.min(1,(v-.5)*3.2));const k=(j*w+i)*4;D[k]=D[k+1]=D[k+2]=255;D[k+3]=v*255}}
    x.putImageData(img,0,0)},1024,512);
  ET={day:ld('terre-jour.jpg',1),night:ld('terre-nuit.jpg',1),relief:ld('terre-relief.jpg'),rough:ld('terre-rugosite.jpg'),clouds};
  ET.ready=Promise.all(ps);return ET;
}

/* ---------------- scènes ---------------- */
const S={
 home(d){
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a');
  const geo=new RoundedBoxGeometry(1.7,1.06,.04,6,.08);
  const cols=[acc.clone().lerp(new Color('#000'),.3),acc,acc.clone().lerp(hot,.5),hot,new Color('#fbfbfd')];
  const cards=cols.map((c,i)=>{const m=new Mesh(geo,new MeshPhysicalMaterial({color:c,roughness:.42,clearcoat:.55,clearcoatRoughness:.2,sheen:.4,sheenColor:new Color('#ffffff'),sheenRoughness:.6}));
    m.userData.p=[(i-4)*.05,(i-4)*-.03,(i-4)*.15];m.position.set(...m.userData.p);m.rotation.z=(4-i)*.075;g.add(m);return m});
  const top=cards[4];
  const front=new Mesh(new PlaneGeometry(1.6,.98),new MeshBasicMaterial({transparent:true,map:tex((x,w,h)=>{
    x.fillStyle='#86868b';x.font=`600 76px ${FONT}`;x.fillText('MOT DU JOUR',130,200);
    x.fillStyle='#1d1d1f';let fs=290;x.font=`700 ${fs}px ${FONT}`;while(x.measureText(d.word||'').width>w-260&&fs>110){fs-=12;x.font=`700 ${fs}px ${FONT}`}x.fillText(d.word||'',120,620);
    x.fillStyle='#6e6e73';x.font=`500 96px ${FONT}`;x.fillText(d.pos||'',130,800);
    x.fillStyle='#0071e3';x.font=`600 76px ${FONT}`;x.fillText('Touche pour retourner',130,1090)},2048,1280)}));
  front.position.z=.0215;front.userData.noShadow=1;top.add(front);
  const back=new Mesh(new PlaneGeometry(1.6,.98),new MeshBasicMaterial({transparent:true,map:tex((x,w,h)=>{
    x.fillStyle='#86868b';x.font=`600 76px ${FONT}`;x.fillText('DÉFINITION',130,200);
    x.fillStyle='#1d1d1f';x.font=`600 118px ${FONT}`;wrap(x,d.def||'',w-260).slice(0,5).forEach((l,i)=>x.fillText(l,130,390+i*150));
    x.fillStyle='#6e6e73';x.font=`500 92px ${FONT}`;x.fillText(d.fr||'',130,1160)},2048,1280)}));
  back.position.z=-.0215;back.rotation.y=Math.PI;back.userData.noShadow=1;top.add(back);
  g.rotation.set(-.1,-.35,0);
  let flip=0,fv=0,flipT=0;
  return {g,cam:[0,.05,3.7],floor:-.95,blob:[2.6,1.6],tap(){flipT=flipT?0:Math.PI},
    tick(t,dt){g.position.y=Math.sin(t*1.1)*.05;cards.forEach((c,i)=>{c.position.y=c.userData.p[1]+Math.sin(t*1.3+i*.7)*.02});
      /* ressort amorti : même rendu à 60 ou 120 images par seconde */
      const k=90,c=15;fv+=(-(flip-flipT)*k-fv*c)*dt;flip+=fv*dt;top.rotation.y=flip;top.position.z=Math.sin(flip)*.35}};
 },
 en(d){
  /* La Terre : images NASA Visible Earth (domaine public), chargées à la demande puis gardées hors ligne */
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a');
  const T=earthTex();
  const mat=new MeshPhysicalMaterial({map:T.day,roughnessMap:T.rough,roughness:1,metalness:0,bumpMap:T.relief,bumpScale:6,
    emissiveMap:T.night,emissive:new Color('#ffd9a0'),emissiveIntensity:1.6,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.55,sheen:.4,sheenColor:new Color('#7fb8ff')});
  /* lumières des villes seulement du côté nuit */
  mat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    #if NUM_DIR_LIGHTS > 0
      float sunN=dot(normal,directionalLights[0].direction);
      totalEmissiveRadiance*=smoothstep(.2,-.3,sunN);
    #endif`)};
  const earth=new Mesh(new SphereGeometry(1,128,96),mat);earth.rotation.z=.41;g.add(earth);
  const clouds=new Mesh(new SphereGeometry(1.012,96,72),new MeshStandardMaterial({map:T.clouds,alphaMap:T.clouds,transparent:true,depthWrite:false,roughness:.9,opacity:.9}));
  clouds.rotation.z=.41;clouds.userData.noShadow=1;g.add(clouds);
  /* halo d'atmosphère : bleu du ciel vers la couleur choisie */
  const atm=new Mesh(new SphereGeometry(1.075,96,72),new ShaderMaterial({side:BackSide,transparent:true,blending:AdditiveBlending,depthWrite:false,
    uniforms:{c1:{value:new Color('#58b4ff')},c2:{value:new Color('#58b4ff').lerp(hot,.55)}},
    vertexShader:'varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform vec3 c1;uniform vec3 c2;varying vec3 vN;varying vec3 vP;void main(){float f=pow(clamp(.62-dot(vN,normalize(-vP)),0.,1.),3.);vec3 c=mix(c2,c1,smoothstep(-.6,.5,vN.y));gl_FragColor=vec4(c*f*1.6,f*.9);}'}));
  atm.userData.noShadow=1;g.add(atm);
  /* anneau de préparation au test */
  const pr=Math.max(.02,Math.min(1,(d.ready||0)/100)),rg=new Group();rg.rotation.set(Math.PI/2-.35,0,.15);g.add(rg);
  rg.add(Object.assign(new Mesh(new TorusGeometry(1.42,.012,12,200),new MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.15})),{userData:{noShadow:1}}));
  const pm=new MeshPhysicalMaterial({color:acc.clone().lerp(hot,.35),emissive:acc.clone().lerp(hot,.35),emissiveIntensity:.25,roughness:.2,clearcoat:1});
  const arc=new Mesh(new TorusGeometry(1.42,.02,16,240,pr*Math.PI*2),pm);arc.userData.noShadow=1;rg.add(arc);
  /* les 5 sets en orbite, chacun sa couleur */
  const PAL=['#ff375f','#ff9f0a','#30d158','#40c8e0','#bf5af2'],sets=d.sets||[],orb=new Group();orb.rotation.set(.38,0,-.12);g.add(orb);
  const cg=new RoundedBoxGeometry(.42,.27,.03,4,.04),cards=[];
  sets.forEach((m,i)=>{const col=new Color(PAL[i%5]);const c=new Mesh(cg,new MeshPhysicalMaterial({color:col,roughness:.3,clearcoat:1,clearcoatRoughness:.1,sheen:.4}));
    const lab=new Mesh(new PlaneGeometry(.4,.25),new MeshBasicMaterial({transparent:true,map:tex((x,w,h)=>{x.fillStyle='rgba(255,255,255,.95)';x.font=`700 150px ${FONT}`;x.fillText('Set '+(i+1),40,190);
      x.font=`600 110px ${FONT}`;x.fillStyle='rgba(255,255,255,.8)';x.fillText(Math.round(m*100)+' %',40,380)},640,400)}));lab.position.z=.016;lab.userData.noShadow=1;c.add(lab);
    c.userData.a=i/Math.max(1,sets.length)*Math.PI*2;orb.add(c);cards.push(c)});
  const place=t=>cards.forEach(c=>{const a=c.userData.a+t*.22;c.position.set(Math.cos(a)*1.78,Math.sin(a*2)*.05,Math.sin(a)*1.78);c.lookAt(c.position.x*3,c.position.y,c.position.z*3);c.rotateY(Math.PI)});
  place(0);
  return {g,cam:[0,.1,5.6],floor:-1.55,blob:[2.8,2.8],ready:T.ready,tick(t){earth.rotation.y=t*.07+2.2;clouds.rotation.y=t*.085+2.2;place(t)}};
 },
 ma(){
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a');
  const n=110,geo=new PlaneGeometry(3,3,n,n),pos=geo.attributes.position,col=new Float32Array(pos.count*3);
  geo.setAttribute('color',new BufferAttribute(col,3));
  const solid=new Mesh(geo,new MeshPhysicalMaterial({vertexColors:true,side:DoubleSide,roughness:.22,clearcoat:1,clearcoatRoughness:.08,iridescence:.55,iridescenceIOR:1.3,sheen:.3}));
  const wire=new Mesh(geo,new MeshBasicMaterial({wireframe:true,color:'#ffffff',transparent:true,opacity:.07}));wire.userData.noShadow=1;
  g.add(solid,wire);g.rotation.x=-1.05;
  const c=new Color();
  const upd=t=>{for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=.32*Math.sin(2.2*x+t)*Math.cos(2.2*y+t*.8);pos.setZ(i,z);c.copy(acc).lerp(hot,(z+.32)/.64);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
    pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals()};
  upd(0);
  return {g,cam:[0,.2,4.4],floor:-1.05,blob:[3.4,2.4],tick(t){upd(t*.9);g.rotation.z=t*.08}};
 },
 bu(d){
  const g=new Group();
  /* relief des pièces : « € » gravé sur les faces, stries sur la tranche */
  const face=tex((x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);x.strokeStyle='#d0d0d0';x.lineWidth=26;x.beginPath();x.arc(w/2,h/2,w/2-40,0,7);x.stroke();
    x.strokeStyle='#5a5a5a';x.lineWidth=8;x.beginPath();x.arc(w/2,h/2,w/2-80,0,7);x.stroke();
    x.fillStyle='#dcdcdc';x.font=`800 300px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('€',w/2,h/2+10);
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.arc(w/2+Math.cos(a)*(w/2-130),h/2+Math.sin(a)*(w/2-130),14,0,7);x.fill()}},512,512,false);
  const edge=tex((x,w,h)=>{for(let i=0;i<w;i+=8){x.fillStyle=i%16?'#3a3a3a':'#e0e0e0';x.fillRect(i,0,8,h)}},512,32,false);edge.wrapS=RepeatWrapping;edge.repeat.x=6;
  const mk=(col)=>{const side=new MeshPhysicalMaterial({color:col,metalness:1,roughness:.3,bumpMap:edge,bumpScale:2,clearcoat:.4});
    const top=new MeshPhysicalMaterial({color:col,metalness:1,roughness:.24,bumpMap:face,bumpScale:3,clearcoat:.5,clearcoatRoughness:.15});return [side,top,top]};
  const gold=mk('#f0c24f'),red=mk('#e5484d');
  const coinGeo=new CylinderGeometry(.5,.5,.085,96,1);
  const coin=m=>new Mesh(coinGeo,m);
  const k=d.has?Math.max(1,Math.round(12*Math.max(0,1-(d.ratio||0)))):6,over=d.has&&d.ratio>=1;
  const stack=new Group();g.add(stack);
  for(let i=0;i<(over?1:k);i++){const c=coin(over?red:gold);c.position.set(Math.sin(i*1.7)*.03,-.8+i*.088,Math.cos(i*2.3)*.03);c.rotation.y=i*.5;stack.add(c)}
  stack.position.x=-.45;
  const fl=[0,1,2].map(i=>{const c=coin(gold);g.add(c);return c});
  const place=t=>fl.forEach((c,i)=>{c.position.set(.55+i*.1,-.2+i*.38+Math.sin(t*1.4+i)*.07,-.2*i);c.rotation.x=Math.PI/2+Math.sin(t+i)*.3;c.rotation.z=t*(1.2+i*.3)+i});place(.6);
  g.rotation.set(.3,-.4,0);
  return {g,cam:[0,.05,4.7],floor:-.86,blob:[2.8,2],tick:place};
 },
 files(d){
  const g=new Group(),acc=css('--c2','#2a5bd7');
  const back=new Mesh(new RoundedBoxGeometry(1.9,1.35,.05,6,.08),new MeshPhysicalMaterial({color:'#ff9f0a',roughness:.45,clearcoat:.6,sheen:.3}));back.position.set(0,0,-.12);g.add(back);
  const tab=new Mesh(new RoundedBoxGeometry(.7,.3,.05,4,.06),back.material);tab.position.set(-.55,.72,-.12);g.add(tab);
  const PAL=['#ffffff','#f5f5f7','#ffffff'],tags=[['PDF','#ff453a'],['JPG','#30d158'],['PPT','#ff9f0a']],sheets=[];
  tags.forEach(([t,c],i)=>{const m=new Mesh(new RoundedBoxGeometry(1.25,1.6,.015,4,.04),new MeshPhysicalMaterial({color:PAL[i],roughness:.6,sheen:.5}));
    const lab=new Mesh(new PlaneGeometry(1.2,1.55),new MeshBasicMaterial({transparent:true,map:tex((x,w,h)=>{x.fillStyle=c;x.beginPath();x.roundRect(70,80,300,150,40);x.fill();x.fillStyle='#fff';x.font=`800 100px ${FONT}`;x.fillText(t,110,190);
      x.fillStyle='#d1d1d6';for(let k=0;k<9;k++){x.beginPath();x.roundRect(70,320+k*95,k%3===2?420:620,34,17);x.fill()}},768,1024)}));lab.position.z=.009;lab.userData.noShadow=1;m.add(lab);
    m.userData.b=[(i-1)*.32,.12+i*.04,i*.07];m.position.set(...m.userData.b);m.rotation.z=(1-i)*.12;g.add(m);sheets.push(m)});
  const front=new Mesh(new RoundedBoxGeometry(1.95,1.05,.06,6,.08),new MeshPhysicalMaterial({color:'#ffb340',roughness:.4,clearcoat:.7,sheen:.3}));front.position.set(0,-.2,.24);front.rotation.x=-.12;g.add(front);
  g.rotation.set(-.15,-.3,0);
  return {g,cam:[0,.1,4.6],floor:-1.05,blob:[2.8,1.8],tick(t){sheets.forEach((m,i)=>{m.position.y=m.userData.b[1]+Math.sin(t*1.3+i)*.04})}};
 },
 day(d){
  const g=new Group(),list=[[d.cards||0,'#fa114f'],[d.min||0,'#92e82a'],[d.streak||0,'#1eeaef']],R0=[1,.74,.48],tube=.1;
  list.forEach(([p,c],i)=>{const col=new Color(c);
    const track=new Mesh(new TorusGeometry(R0[i],tube,24,160),new MeshPhysicalMaterial({color:col,transparent:true,opacity:.2,roughness:.3}));track.userData.noShadow=1;g.add(track);
    const a=Math.max(.02,Math.min(1,p))*Math.PI*2;
    const m=new MeshPhysicalMaterial({color:col,roughness:.2,clearcoat:1,clearcoatRoughness:.06,emissive:col,emissiveIntensity:.18,sheen:.3});
    const arc=new Mesh(new TorusGeometry(R0[i],tube,32,220,a),m);arc.rotation.z=Math.PI/2;
    const cap=new SphereGeometry(tube,32,16),c1=new Mesh(cap,m),c2=new Mesh(cap,m);c1.position.set(0,R0[i],0);c2.position.set(Math.cos(Math.PI/2+a)*R0[i],Math.sin(Math.PI/2+a)*R0[i],0);
    const ar=new Group();ar.add(arc,c1,c2);ar.scale.x=-1;g.add(ar)});
  g.rotation.set(-.32,.35,0);
  return {g,cam:[0,0,4.3],floor:-1.3,blob:[2.6,1.6],tick(t){g.rotation.y=.35+Math.sin(t*.6)*.12;g.position.y=Math.sin(t*1.1)*.04}};
 }
};

/* ---------------- monde commun : lumière, ombres, sol ---------------- */
function world(kind,data){
  const scene=new Scene();scene.environment=env;scene.environmentIntensity=1;
  scene.add(new AmbientLight('#ffffff',.18));
  const dl=new DirectionalLight('#ffffff',2.2);dl.position.set(1.6,4.5,3);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);dl.shadow.camera.left=dl.shadow.camera.bottom=-3;dl.shadow.camera.right=dl.shadow.camera.top=3;dl.shadow.camera.near=.5;dl.shadow.camera.far=12;dl.shadow.bias=-.0004;dl.shadow.normalBias=.02;
  scene.add(dl);
  const holder=new Group();holder.position.y=.3;scene.add(holder);
  const cur=S[kind](data||{});holder.add(cur.g);shadowAll(cur.g);
  const fl=new Mesh(new PlaneGeometry(12,12),new ShadowMaterial({opacity:.16}));fl.rotation.x=-Math.PI/2;fl.position.y=cur.floor+.3;fl.receiveShadow=true;scene.add(fl);
  const b=blob(...cur.blob,.35);b.position.y=cur.floor+.302;scene.add(b);
  const cam=new PerspectiveCamera(34,1,.1,50);cam.position.set(...cur.cam);cam.lookAt(0,.05,0);
  return {scene,holder,cur,cam};
}
function dispose(w){w?.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{if(x.map&&x.map!==blobTex&&!Object.values(ET||{}).includes(x.map))x.map.dispose();x.dispose()})})}
const fov=(w,h)=>w<h*1.1?42:34;

/* ---------------- moteur vivant ---------------- */
let W=null,host=null,raf=0,t0=performance.now(),last=0,visible=true,dpr=DPR,slow=0,ft=16;
const drag={on:false,x:0,y:0,t:0,rx:0,ry:0,vx:0,vy:0,moved:0};
function size(){if(!host||!R||!W)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setPixelRatio(dpr);R.setSize(w,h,false);W.cam.aspect=w/h;W.cam.fov=fov(w,h);W.cam.updateProjectionMatrix()}
function frame(now){raf=0;if(!W)return;const t=(now-t0)/1000,dt=Math.min(.05,(now-(last||now))/1000);
  /* résolution adaptative : si l'appareil peine, on baisse un peu la définition pour garder la fluidité */
  if(last){ft=ft*.9+(now-last)*.1;if(ft>22&&dpr>1){if(++slow>40){dpr=Math.max(1,dpr-.25);slow=0;size()}}else slow=0}
  last=now;
  if(!drag.on){const f=Math.pow(.0015,dt);drag.vx*=f;drag.vy*=f;drag.ry+=drag.vy*dt;drag.rx+=drag.vx*dt;if(!reduced())drag.ry+=dt*.12;drag.rx*=Math.pow(.05,dt)}
  W.holder.rotation.y=drag.ry;W.holder.rotation.x=MathUtils.clamp(drag.rx,-.6,.6);
  if(!reduced()||drag.on)W.cur.tick?.(reduced()?0:t,dt||1/60);
  R.render(W.scene,W.cam);
  if(visible&&!document.hidden&&(!reduced()||drag.on||Math.abs(drag.vx)+Math.abs(drag.vy)>.01))raf=requestAnimationFrame(frame)}
const kick=()=>{if(!raf&&R&&W)raf=requestAnimationFrame(frame)};
const ro=new ResizeObserver(()=>{size();if(W)R.render(W.scene,W.cam);kick()});
const io=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting;kick()});
const kept=new Map();
function show(el,kind,data){
  if(!R){el.classList.add('nogl');return false}
  if(!S[kind])return false;
  /* une scène déjà construite est gardée : la refaire à chaque onglet bloquait l'écran (compilation des matières) */
  const key=JSON.stringify(data||{})+document.documentElement.style.cssText+matchMedia('(prefers-color-scheme: dark)').matches,c=kept.get(kind);let old=null;
  if(c&&c.key===key)W=c.w;else{old=c?.w;W=world(kind,data);kept.set(kind,{key,w:W})}
  if(host!==el){if(host){ro.unobserve(host);io.unobserve(host)}host=el;el.prepend(canvas);ro.observe(el);io.observe(el)}
  drag.rx=0;drag.ry=0;drag.vx=drag.vy=0;size();last=0;
  W.cur.tick?.(reduced()?0:(performance.now()-t0)/1000,1/60);R.render(W.scene,W.cam);/* première image tout de suite (transitions) */
  dispose(old);kick();return true;
}
/* image fixe pour les cartes de l'accueil */
async function snap(cv,kind,data){
  if(!R||!S[kind])return false;
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;
  const s=world(kind,data);if(s.cur.ready)await s.cur.ready;
  const sw=Math.round(w*DPR),sh=Math.round(h*DPR),sv=W,ow=R.domElement.width,oh=R.domElement.height;
  s.holder.rotation.y=-.15;s.scene.position.y=-.32;s.cam.aspect=w/h;s.cam.fov=fov(w,h)+9;s.cam.updateProjectionMatrix();
  s.cur.tick?.(1.2,1/60);
  R.setPixelRatio(1);R.setSize(sw,sh,false);R.render(s.scene,s.cam);
  cv.width=sw;cv.height=sh;cv.getContext('2d').drawImage(R.domElement,0,0);
  dispose(s);R.setPixelRatio(dpr);
  if(host&&W){size();R.render(W.scene,W.cam)}else R.setSize(ow/dpr,oh/dpr,false);
  return true;
}
if(canvas){
  canvas.addEventListener('pointerdown',e=>{drag.on=true;drag.moved=0;drag.x=e.clientX;drag.y=e.clientY;drag.t=performance.now();canvas.setPointerCapture(e.pointerId);kick()});
  canvas.addEventListener('pointermove',e=>{if(!drag.on)return;const now=performance.now(),dt=Math.max(1,now-drag.t)/1000,dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.t=now;drag.moved+=Math.abs(dx)+Math.abs(dy);
    drag.ry+=dx*.008;drag.rx+=dy*.006;drag.vy=drag.vy*.5+dx*.008/dt*.5;drag.vx=drag.vx*.5+dy*.006/dt*.5;kick()});
  const up=()=>{if(!drag.on)return;drag.on=false;if(performance.now()-drag.t>80){drag.vx=drag.vy=0}if(drag.moved<6)W?.cur.tap?.();kick()};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  canvas.style.touchAction='pan-y';
  document.addEventListener('visibilitychange',kick);
}
window.REV3D={show,snap,ok:!!R};
dispatchEvent(new Event('rev3d:ready'));
