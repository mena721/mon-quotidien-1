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
  BufferAttribute,RepeatWrapping,MathUtils} from 'three';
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
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a'),grey=new Color('#b8b8c0');
  const N=1100,dot=new InstancedMesh(new IcosahedronGeometry(.021,1),new MeshPhysicalMaterial({roughness:.25,clearcoat:1,emissive:'#ffffff',emissiveIntensity:.08}),N),o=new Object3D();
  const lit=Math.round(N*Math.max(.02,(d.ready||0)/100));
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996;o.position.set(Math.cos(th)*r*.86,y*.86,Math.sin(th)*r*.86);o.updateMatrix();dot.setMatrixAt(i,o.matrix);
    dot.setColorAt(i,(i<lit?acc.clone().lerp(hot,i/N):grey))}
  dot.userData.noShadow=1;g.add(dot);
  /* boule de verre qui réfracte les points */
  const glass=new Mesh(new SphereGeometry(1,96,64),new MeshPhysicalMaterial({color:'#ffffff',transmission:1,thickness:.35,roughness:.02,ior:1.3,clearcoat:1,clearcoatRoughness:.02,
    attenuationColor:acc.clone().lerp(new Color('#ffffff'),.75),attenuationDistance:6,specularIntensity:1}));
  g.add(glass);
  const ring=new Group();ring.rotation.set(.42,0,.18);g.add(ring);
  ring.add(Object.assign(new Mesh(new TorusGeometry(1.5,.006,10,200),new MeshPhysicalMaterial({color:'#c8c8d0',metalness:1,roughness:.2})),{userData:{noShadow:1}}));
  const sets=d.sets||[],cg=new RoundedBoxGeometry(.36,.23,.022,4,.03),cards=[];
  sets.forEach((m,i)=>{const c=new Mesh(cg,new MeshPhysicalMaterial({color:new Color('#ffffff').lerp(acc,.2+.8*m),roughness:.35,clearcoat:.8,sheen:.3}));c.userData.a=i/sets.length*Math.PI*2;ring.add(c);cards.push(c)});
  const place=t=>cards.forEach(c=>{const a=c.userData.a+t*.25;c.position.set(Math.cos(a)*1.5,0,Math.sin(a)*1.5);c.rotation.y=-a+Math.PI/2});place(0);
  return {g,cam:[0,.1,5.2],floor:-1.35,blob:[2.6,2.6],tick(t){dot.rotation.y=t*.12;place(t)}};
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
function dispose(w){w?.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(x=>{if(x.map&&x.map!==blobTex)x.map.dispose();x.dispose()})})}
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
function show(el,kind,data){
  if(!R){el.classList.add('nogl');return false}
  if(!S[kind])return false;
  const old=W;W=world(kind,data);
  if(host!==el){if(host){ro.unobserve(host);io.unobserve(host)}host=el;el.prepend(canvas);ro.observe(el);io.observe(el)}
  drag.rx=0;drag.ry=0;drag.vx=drag.vy=0;size();last=0;
  W.cur.tick?.(reduced()?0:(performance.now()-t0)/1000,1/60);R.render(W.scene,W.cam);/* première image tout de suite (transitions) */
  dispose(old);kick();return true;
}
/* image fixe pour les cartes de l'accueil */
function snap(cv,kind,data){
  if(!R||!S[kind])return false;
  const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;
  const sw=Math.round(w*DPR),sh=Math.round(h*DPR),sv=W,ow=R.domElement.width,oh=R.domElement.height;
  const s=world(kind,data);s.holder.rotation.y=-.15;s.scene.position.y=-.32;s.cam.aspect=w/h;s.cam.fov=fov(w,h)+9;s.cam.updateProjectionMatrix();
  s.cur.tick?.(1.2,1/60);
  R.setPixelRatio(1);R.setSize(sw,sh,false);R.render(s.scene,s.cam);
  cv.width=sw;cv.height=sh;cv.getContext('2d').drawImage(R.domElement,0,0);
  dispose(s);R.setPixelRatio(dpr);
  if(host&&sv){size();R.render(sv.scene,sv.cam)}else R.setSize(ow/dpr,oh/dpr,false);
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
