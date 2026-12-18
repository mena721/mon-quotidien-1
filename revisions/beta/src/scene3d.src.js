/* Scènes 3D de l'accueil bêta (Three.js, licence MIT).
   Source lisible : ce fichier est regroupé avec Three.js dans ../scene3d.js
   (npx esbuild src/scene3d.src.js --bundle --format=esm --minify --outfile=scene3d.js).
   API : window.REV3D.show(element, sorte, données) ; sorte = home | en | ma | bu. */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshPhysicalMaterial,MeshStandardMaterial,MeshBasicMaterial,
  PlaneGeometry,CylinderGeometry,TorusGeometry,SphereGeometry,IcosahedronGeometry,InstancedMesh,Object3D,Color,
  CanvasTexture,DirectionalLight,AmbientLight,PMREMGenerator,ACESFilmicToneMapping,SRGBColorSpace,DoubleSide,
  BufferAttribute,Float32BufferAttribute,MathUtils} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const reduced=()=>window.REVUI?.reduced?.()||matchMedia('(prefers-reduced-motion: reduce)').matches;
let R=null,env=null;
try{
  R=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=SRGBColorSpace;
  const pm=new PMREMGenerator(R);env=pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose();
}catch(e){R=null}
const canvas=R?.domElement;if(canvas){canvas.className='gl';canvas.setAttribute('aria-hidden','true')}

const css=(n,d)=>{const v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();try{return new Color(v||d)}catch(e){return new Color(d)}};
function textTex(draw,w=1024,h=640){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t}
function wrap(x,text,maxW){const words=String(text).split(' '),lines=[];let l='';for(const w of words){const t=l?l+' '+w:w;if(x.measureText(t).width>maxW&&l){lines.push(l);l=w}else l=t}if(l)lines.push(l);return lines}
const FONT='-apple-system,"SF Pro Display","Helvetica Neue",system-ui,sans-serif';

/* ---------------- scènes ---------------- */
const S={
 home(d){
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a');
  const geo=new RoundedBoxGeometry(1.7,1.06,.045,6,.09);
  const cols=[acc.clone().lerp(new Color('#000'),.25),acc,acc.clone().lerp(hot,.5),hot,new Color('#ffffff')];
  const cards=cols.map((c,i)=>{const m=new Mesh(geo,new MeshPhysicalMaterial({color:c,roughness:.28,clearcoat:1,clearcoatRoughness:.12,metalness:0}));
    m.position.set((i-4)*.05,(i-4)*-.03,(i-4)*.16);m.rotation.z=(4-i)*.07;g.add(m);return m});
  const top=cards[4];
  const front=new Mesh(new PlaneGeometry(1.62,1.0),new MeshBasicMaterial({transparent:true,map:textTex((x,w,h)=>{
    x.fillStyle='#86868b';x.font=`600 44px ${FONT}`;x.fillText('MOT DU JOUR',70,110);
    x.fillStyle='#1d1d1f';let fs=150;x.font=`700 ${fs}px ${FONT}`;while(x.measureText(d.word||'').width>w-140&&fs>60){fs-=8;x.font=`700 ${fs}px ${FONT}`}x.fillText(d.word||'',66,330);
    x.fillStyle='#6e6e73';x.font=`500 54px ${FONT}`;x.fillText(d.pos||'',70,430);
    x.fillStyle='#0071e3';x.font=`600 44px ${FONT}`;x.fillText('Touche pour retourner',70,570)})}));
  front.position.z=.026;top.add(front);
  const back=new Mesh(new PlaneGeometry(1.62,1.0),new MeshBasicMaterial({transparent:true,map:textTex((x,w,h)=>{
    x.fillStyle='#86868b';x.font=`600 44px ${FONT}`;x.fillText('DÉFINITION',70,110);
    x.fillStyle='#1d1d1f';x.font=`600 64px ${FONT}`;wrap(x,d.def||'',w-140).slice(0,5).forEach((l,i)=>x.fillText(l,70,210+i*80));
    x.fillStyle='#6e6e73';x.font=`500 50px ${FONT}`;x.fillText(d.fr||'',70,600)})}));
  back.position.z=-.026;back.rotation.y=Math.PI;top.add(back);
  g.rotation.set(-.12,-.35,0);
  let flip=0,flipT=0;
  return {g,cam:[0,.05,4.4],tap(){flipT=flipT?0:Math.PI},
    tick(t,dt){g.position.y=Math.sin(t*1.1)*.05;cards.forEach((c,i)=>c.position.y=(i-4)*-.03+Math.sin(t*1.3+i*.7)*.02);
      flip+=(flipT-flip)*Math.min(1,dt*6);top.rotation.y=flip;top.position.z=Math.sin(flip)*.35}};
 },
 en(d){
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a'),grey=new Color('#9a9aa2');
  const N=900,dot=new InstancedMesh(new IcosahedronGeometry(.016,1),new MeshStandardMaterial({roughness:.35,metalness:.1}),N),o=new Object3D();
  const lit=Math.round(N*Math.max(.02,(d.ready||0)/100));
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.39996;o.position.set(Math.cos(th)*r,y,Math.sin(th)*r);o.updateMatrix();dot.setMatrixAt(i,o.matrix);
    dot.setColorAt(i,(i<lit?acc.clone().lerp(hot,i/N):grey))}
  g.add(dot);
  g.add(new Mesh(new SphereGeometry(.97,64,48),new MeshPhysicalMaterial({color:acc,transparent:true,opacity:.14,roughness:.1,clearcoat:1})));
  const ring=new Group();ring.rotation.set(.45,0,.18);g.add(ring);
  ring.add(new Mesh(new TorusGeometry(1.45,.004,8,160),new MeshBasicMaterial({color:grey,transparent:true,opacity:.5})));
  const sets=d.sets||[],cg=new RoundedBoxGeometry(.34,.22,.02,4,.03),cards=[];
  sets.forEach((m,i)=>{const c=new Mesh(cg,new MeshPhysicalMaterial({color:new Color('#ffffff').lerp(acc,.25+.75*m),roughness:.25,clearcoat:1}));c.userData.a=i/sets.length*Math.PI*2;ring.add(c);cards.push(c)});
  return {g,cam:[0,.1,5.1],tick(t){dot.rotation.y=t*.12;cards.forEach(c=>{const a=c.userData.a+t*.25;c.position.set(Math.cos(a)*1.45,0,Math.sin(a)*1.45);c.rotation.y=-a+Math.PI/2})}};
 },
 ma(){
  const g=new Group(),acc=css('--c2','#2a5bd7'),hot=css('--hot2','#ff6b5a');
  const n=90,geo=new PlaneGeometry(3,3,n,n),pos=geo.attributes.position,col=new Float32Array(pos.count*3);
  geo.setAttribute('color',new BufferAttribute(col,3));
  const solid=new Mesh(geo,new MeshPhysicalMaterial({vertexColors:true,side:DoubleSide,roughness:.35,clearcoat:.8,metalness:.05}));
  const wire=new Mesh(geo,new MeshBasicMaterial({wireframe:true,color:'#ffffff',transparent:true,opacity:.12}));
  g.add(solid,wire);g.rotation.x=-1.05;
  const c=new Color();
  const upd=t=>{for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=.32*Math.sin(2.2*x+t)*Math.cos(2.2*y+t*.8);pos.setZ(i,z);c.copy(acc).lerp(hot,(z+.32)/.64);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b}
    pos.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals()};
  upd(0);
  return {g,cam:[0,.2,4.3],tick(t){upd(t*.9);g.rotation.z=t*.08}};
 },
 bu(d){
  const g=new Group(),gold=new MeshStandardMaterial({color:'#f5c451',metalness:1,roughness:.22}),red=new MeshStandardMaterial({color:'#ff453a',metalness:.6,roughness:.3});
  const coinGeo=new CylinderGeometry(.5,.5,.075,72),rim=new TorusGeometry(.47,.018,10,72);
  const coin=m=>{const c=new Group();c.add(new Mesh(coinGeo,m));const r1=new Mesh(rim,m);r1.rotation.x=Math.PI/2;r1.position.y=.04;const r2=r1.clone();r2.position.y=-.04;c.add(r1,r2);return c};
  const k=d.has?Math.max(1,Math.round(12*Math.max(0,1-(d.ratio||0)))):6,over=d.has&&d.ratio>=1;
  const stack=new Group();g.add(stack);
  for(let i=0;i<(over?1:k);i++){const c=coin(over?red:gold);c.position.set(Math.sin(i*1.7)*.025,-.75+i*.085,Math.cos(i*2.3)*.025);c.rotation.y=i*.3;stack.add(c)}
  stack.position.x=-.45;
  const fl=[0,1,2].map(i=>{const c=coin(gold);c.position.set(.55+i*.1,.1+i*.38-.3,-.2*i);g.add(c);return c});
  g.rotation.set(.32,-.4,0);
  return {g,cam:[0,.05,4.7],tick(t){fl.forEach((c,i)=>{c.rotation.x=Math.PI/2+Math.sin(t+i)*.25;c.rotation.z=t*(1.2+i*.3);c.position.y=.1+i*.38-.3+Math.sin(t*1.4+i)*.07})}};
 }
};

/* ---------------- moteur ---------------- */
let cur=null,host=null,scene=null,cam=null,raf=0,t0=performance.now(),last=0,visible=true;
const drag={on:false,x:0,y:0,rx:0,ry:0,vx:0,vy:0,moved:0};
function size(){if(!host||!R)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h*1.1?42:34;cam.updateProjectionMatrix()}
function frame(now){raf=0;if(!cur)return;const t=(now-t0)/1000,dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(!drag.on){drag.ry+=drag.vy;drag.rx+=drag.vx;drag.vx*=.92;drag.vy*=.92;if(!reduced())drag.ry+=dt*.12;drag.rx*=.96}
  holder.rotation.y=drag.ry;holder.rotation.x=MathUtils.clamp(drag.rx,-.6,.6);
  if(!reduced()||drag.on)cur.tick?.(reduced()?0:t,dt);
  R.render(scene,cam);if(visible&&!document.hidden&&(!reduced()||drag.on||Math.abs(drag.vx)+Math.abs(drag.vy)>1e-4))raf=requestAnimationFrame(frame)}
const kick=()=>{if(!raf&&R)raf=requestAnimationFrame(frame)};
let holder=new Group();
const ro=new ResizeObserver(()=>{size();kick()});
const io=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting;kick()});
function show(el,kind,data){
  if(!R){el.classList.add('nogl');return false}
  if(!S[kind])return false;
  scene=new Scene();scene.environment=env;
  scene.add(new AmbientLight('#ffffff',.25));const dl=new DirectionalLight('#ffffff',1.6);dl.position.set(2,3,4);scene.add(dl);
  holder=new Group();holder.position.y=.3;scene.add(holder);
  cur=S[kind](data||{});holder.add(cur.g);
  cam=new PerspectiveCamera(34,1,.1,50);cam.position.set(...cur.cam);cam.lookAt(0,0,0);
  if(host!==el){if(host){ro.unobserve(host);io.unobserve(host)}host=el;el.prepend(canvas);ro.observe(el);io.observe(el)}
  drag.rx=0;drag.ry=0;drag.vx=drag.vy=0;size();last=0;kick();return true;
}
if(canvas){
  canvas.addEventListener('pointerdown',e=>{drag.on=true;drag.moved=0;drag.x=e.clientX;drag.y=e.clientY;canvas.setPointerCapture(e.pointerId);kick()});
  canvas.addEventListener('pointermove',e=>{if(!drag.on)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.moved+=Math.abs(dx)+Math.abs(dy);
    drag.vy=dx*.008;drag.vx=dy*.006;drag.ry+=drag.vy;drag.rx+=drag.vx;kick()});
  const up=()=>{if(!drag.on)return;drag.on=false;if(drag.moved<6)cur?.tap?.();kick()};
  canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
  canvas.style.touchAction='pan-y';
  document.addEventListener('visibilitychange',kick);
}
window.REV3D={show,ok:!!R};
dispatchEvent(new Event('rev3d:ready'));
