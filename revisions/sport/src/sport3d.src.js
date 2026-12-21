/* Sport : personnage 3D animé pour chaque exercice.
   Le personnage est posé par cinématique inverse à partir des positions-clés de poses.js
   (bassin, direction du buste, mains, pieds…), puis on passe en douceur d'une position à l'autre. */
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const V=(a)=>new THREE.Vector3(a[0],a[1],a[2]);
const tmpV=new THREE.Vector3(),tmpV2=new THREE.Vector3(),tmpQ=new THREE.Quaternion(),tmpQ2=new THREE.Quaternion();
const POSES=()=>window.POSES3D||{};

let R=null,scene,cam,model,bones={},bind={},lens={},ready,propsG,floor,blob,curId=null,curEl=null,raf=0,t0=0,dirty=true;
const MODEL=new URL(window.SPORT3D_MODEL||'models/athlete.glb',document.currentScript?.src||location.href).href;

function setup(){
  R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
  R.setPixelRatio(Math.min(devicePixelRatio||1,2));
  R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.05;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  R.domElement.style.cssText='display:block;width:100%;height:100%';
  scene=new THREE.Scene();
  const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
  cam=new THREE.PerspectiveCamera(30,1,.05,40);
  const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(2.5,5,3.5);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-2.5;key.shadow.camera.right=2.5;key.shadow.camera.top=2.5;key.shadow.camera.bottom=-2.5;key.shadow.radius=4;key.shadow.bias=-.0006;
  scene.add(key);const rim=new THREE.DirectionalLight(0xbcd2ff,1.1);rim.position.set(-3,2.5,-3);scene.add(rim);
  scene.add(new THREE.HemisphereLight(0xffffff,0x8a8f99,.5));
  floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.22}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  /* tapis de sol */
  const mat=new THREE.Mesh(new THREE.BoxGeometry(.75,.012,1.95),new THREE.MeshStandardMaterial({color:0x2f3a56,roughness:.9}));mat.position.y=.006;mat.receiveShadow=true;mat.name='tapis';scene.add(mat);
  propsG=new THREE.Group();scene.add(propsG);
  ready=new Promise((ok,ko)=>new GLTFLoader().load(MODEL,g=>{
    model=g.scene;let tex=false;model.traverse(o=>{if(o.isMesh&&[].concat(o.material).some(m=>m.map))tex=true});
    model.traverse(o=>{
      if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;
        if(tex){for(const m of [].concat(o.material)){if(m.envMapIntensity!==undefined)m.envMapIntensity=.55;if(m.roughness!==undefined)m.roughness=Math.max(m.roughness,.55)}}
        else{const joint=/joint/i.test(o.name);
        o.material=new THREE.MeshPhysicalMaterial({color:joint?0x30343f:0xd7dbe3,roughness:joint?.35:.42,metalness:joint?.15:0,clearcoat:joint?.4:.25,clearcoatRoughness:.4,sheen:joint?0:.3,sheenColor:new THREE.Color(0xffffff)})}}
      if(o.isBone)bones[o.name.replace(/^mixamorig:?/,'')]=o});
    {const al={HeadTop_End:'Head',LeftToe_End:'LeftToeBase',RightToe_End:'RightToeBase'};for(const k in al)if(!bones[k])bones[k]=bones[al[k]]}
    scene.add(model);model.updateMatrixWorld(true);
    /* personnage humain : même taille et même orientation que le modèle d'origine */
    {const w=n=>bones[n].getWorldPosition(new THREE.Vector3());if(w('LeftUpLeg').x<w('RightUpLeg').x){model.rotation.y+=Math.PI;model.updateMatrixWorld(true)}
     const hy=w('Hips').y-Math.min(w('LeftToeBase').y,w('RightToeBase').y)+.05;const k=1.0/hy;if(Math.abs(k-1)>.03){model.scale.multiplyScalar(k);model.updateMatrixWorld(true)}}
    for(const[k,b]of Object.entries(bones)){bind[k]={q:b.quaternion.clone(),p:b.position.clone()}}
    const wp=n=>bones[n].getWorldPosition(new THREE.Vector3());
    lens.arm=wp('LeftArm').distanceTo(wp('LeftForeArm'));lens.fore=wp('LeftForeArm').distanceTo(wp('LeftHand'));
    lens.thigh=wp('LeftUpLeg').distanceTo(wp('LeftLeg'));lens.shin=wp('LeftLeg').distanceTo(wp('LeftFoot'));
    ok()},undefined,ko));
}
/* ---------- outils de pose ---------- */
function reset(){for(const[k,b]of Object.entries(bones)){b.quaternion.copy(bind[k].q);b.position.copy(bind[k].p)}model.updateMatrixWorld(true)}
function setWorldQuat(b,q){const pq=b.parent.getWorldQuaternion(tmpQ2);b.quaternion.copy(pq.invert().multiply(q));b.updateMatrixWorld(true)}
function rotateWorld(b,q){const w=b.getWorldQuaternion(new THREE.Quaternion());setWorldQuat(b,q.clone().multiply(w))}
/* oriente l'os b pour que la direction os → enfant devienne d */
function aim(b,child,d){const p=b.getWorldPosition(new THREE.Vector3()),c=child.getWorldPosition(new THREE.Vector3());
  const cur=c.sub(p).normalize(),q=new THREE.Quaternion().setFromUnitVectors(cur,d.clone().normalize());rotateWorld(b,q)}
function ik(root,mid,end,tip,target,pole,a,b2,endDir){
  const S=root.getWorldPosition(new THREE.Vector3()),T=target.clone(),D=T.clone().sub(S);let d=D.length();
  const max=(a+b2)*.999;if(d>max){D.setLength(max);T.copy(S).add(D);d=max}
  const ax=D.clone().normalize(),ca=Math.min(1,Math.max(-1,(a*a+d*d-b2*b2)/(2*a*d))),sa=Math.sqrt(1-ca*ca);
  const n=pole.clone().sub(ax.clone().multiplyScalar(pole.dot(ax)));if(n.lengthSq()<1e-6)n.set(0,0,1);n.normalize();
  const E=S.clone().add(ax.multiplyScalar(a*ca)).add(n.multiplyScalar(a*sa));
  aim(root,mid,E.clone().sub(S));aim(mid,end,T.clone().sub(E));
  if(endDir)aim(end,tip,endDir);
}
/* pose complète (k = position-clé interpolée) */
function apply(k){
  reset();
  const H=bones.Hips,up=V(k.up).normalize(),fw=V(k.fw);fw.sub(up.clone().multiplyScalar(fw.dot(up))).normalize();
  const x=new THREE.Vector3().crossVectors(up,fw),m=new THREE.Matrix4().makeBasis(x,up,fw);
  const q=new THREE.Quaternion().setFromRotationMatrix(m);
  setWorldQuat(H,q.multiply(H.getWorldQuaternion(new THREE.Quaternion())));
  const lp=H.parent.worldToLocal(V(k.P));H.position.copy(lp);H.updateMatrixWorld(true);
  /* colonne : flexion (curl), rotation (twist), inclinaison (side) */
  for(const n of ['Spine','Spine1','Spine2']){const b=bones[n];
    if(k.curl)rotateWorld(b,new THREE.Quaternion().setFromAxisAngle(x,k.curl/3));
    if(k.twist)rotateWorld(b,new THREE.Quaternion().setFromAxisAngle(up,k.twist/3));
    if(k.side)rotateWorld(b,new THREE.Quaternion().setFromAxisAngle(fw,k.side/3))}
  if(k.head)rotateWorld(bones.Neck,new THREE.Quaternion().setFromAxisAngle(x,k.head));
  const sx=x.clone();
  const side=(L,s)=>{
    const pre=L?'Left':'Right',sg=L?1:-1;
    if(k[L?'hl':'hr'])ik(bones[pre+'Arm'],bones[pre+'ForeArm'],bones[pre+'Hand'],bones[pre+'HandMiddle1'],V(k[L?'hl':'hr']),V(k[L?'el':'er']||[0,-1,-.4]).add(sx.clone().multiplyScalar(sg*(k.eo??.35))),lens.arm,lens.fore,k[L?'hdl':'hdr']?V(k[L?'hdl':'hdr']):null);
    if(k[L?'fl':'fr'])ik(bones[pre+'UpLeg'],bones[pre+'Leg'],bones[pre+'Foot'],bones[pre+'ToeBase'],V(k[L?'fl':'fr']),V(k[L?'kl':'kr']||k.kp||fw.toArray()),lens.thigh,lens.shin,V(k[L?'tdl':'tdr']||k.td||[fw.x,-.25,fw.z]));
  };
  side(true);side(false);
}
/* ---------- objets ---------- */
const wood=new THREE.MeshStandardMaterial({color:0xa8733f,roughness:.6}),wood2=new THREE.MeshStandardMaterial({color:0x8a5a2e,roughness:.65});
const blue=new THREE.MeshStandardMaterial({color:0x3456c8,roughness:.7}),towelM=new THREE.MeshStandardMaterial({color:0x5ac8fa,roughness:.95});
function box(w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o}
function makeProps(list){
  propsG.clear();
  for(const p of list||[]){const g=new THREE.Group();
    if(p.t==='chair'){g.add(box(.44,.04,.42,wood,0,.45,0));for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(box(.035,.45,.035,wood2,i*.19,.225,j*.18));
      g.add(box(.44,.42,.03,wood,0,.68,-.2));}
    if(p.t==='table'){g.add(box(.9,.04,1.5,wood,0,.74,0));for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(box(.05,.72,.05,wood2,i*.4,.36,j*.7));}
    if(p.t==='wall'){const w=box(1.1,1.5,.1,new THREE.MeshStandardMaterial({color:0xe9e4dc,roughness:.95}),0,.75,0);g.add(w)}
    if(p.t==='door'){g.add(box(.09,2.05,.12,wood,0,1.025,0));g.add(box(.5,.09,.12,wood,-.2,2.05,0));}
    g.position.set(...(p.at||[0,0,0]));if(p.ry)g.rotation.y=p.ry;propsG.add(g);}
}
let bagO=null,towelO=null;
function attach(k,def){
  if(def.bag){if(!bagO){bagO=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.14,6,12),blue);b.scale.set(1,1,.6);b.position.y=-.2;b.castShadow=true;bagO.add(b);
      const pk=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.05,4,10),new THREE.MeshStandardMaterial({color:0x2a3f99,roughness:.7}));pk.scale.set(1,1,.4);pk.position.set(0,-.24,.06);bagO.add(pk)}
    scene.add(bagO);const a=bones.LeftHand.getWorldPosition(new THREE.Vector3()),b=bones.RightHand.getWorldPosition(new THREE.Vector3());
    bagO.position.copy(def.bag==='r'?b:a.add(b).multiplyScalar(.5));if(def.bag==='both')bagO.position.y+=.02}
  else if(bagO)scene.remove(bagO);
  if(def.towel){if(!towelO){towelO=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(),new THREE.Vector3(0,1,0)),1,.018,8),towelM);towelO.castShadow=true}
    scene.add(towelO);const A=def.towel==='hands'?bones.LeftHand.getWorldPosition(new THREE.Vector3()):bones.LeftToeBase.getWorldPosition(new THREE.Vector3()).setY(.03),
    B=def.towel==='hands'?bones.RightHand.getWorldPosition(new THREE.Vector3()):bones.LeftHand.getWorldPosition(new THREE.Vector3()).add(bones.RightHand.getWorldPosition(new THREE.Vector3())).multiplyScalar(.5);
    const mid=A.clone().add(B).multiplyScalar(.5);if(def.towel!=='hands')mid.z+=.08;else mid.y-=.03;
    towelO.geometry.dispose();towelO.geometry=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A,mid,B),16,def.towel==='hands'?.03:.018,8)}
  else if(towelO)scene.remove(towelO);
}
/* ---------- interpolation ---------- */
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function lerpK(a,b,t){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k]??b[k],y=b[k]??a[k];
  o[k]=Array.isArray(x)?x.map((v,i)=>v+(y[i]-v)*t):typeof x==='number'?x+(y-x)*t:x}return o}
function frame(def,time){
  const keys=def.keys,n=keys.length,per=(def.per||1.3)*n,ph=(((time%per)+per)%per)/per*n,i=Math.floor(ph),f=ease(ph-i);
  return lerpK(keys[i],keys[(i+1)%n],f);
}
/* ---------- caméra : cadrage automatique sur toutes les positions de l'exercice ---------- */
const fitCache=new Map();
const NAMES=['HeadTop_End','LeftHand','RightHand','LeftToe_End','RightToe_End','LeftFoot','RightFoot','Hips','LeftArm','RightArm','LeftLeg','RightLeg','LeftForeArm','RightForeArm'];
function ptsNow(def){const pts=NAMES.map(n=>bones[n].getWorldPosition(new THREE.Vector3()));
  if(def.fitProps!==false)for(const o of propsG.children){const b=new THREE.Box3().setFromObject(o);pts.push(b.min.clone(),b.max.clone())}return pts}
function fit(def){
  if(fitCache.has(def))return fitCache.get(def);
  const pts=[],names=['HeadTop_End','LeftHand','RightHand','LeftToe_End','RightToe_End','LeftFoot','RightFoot','Hips','LeftArm','RightArm','LeftLeg','RightLeg','LeftForeArm','RightForeArm'];
  for(const k of def.keys){apply(k);for(const n of names)pts.push(bones[n].getWorldPosition(new THREE.Vector3()))}
  for(const o of propsG.children){const b=new THREE.Box3().setFromObject(o);if(def.fitProps!==false){pts.push(b.min.clone(),b.max.clone())}}
  const r={pts};fitCache.set(def,r);return r;
}
function frameCam(def,w,h,tight){
  cam.aspect=w/h;const c=def.cam||{},az=(c.az??70)*Math.PI/180,el=(c.el??10)*Math.PI/180;cam.fov=c.fov||26;
  const dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  const pts=tight?ptsNow(def):fit(def).pts;
  /* repère de la caméra */
  const fwd=dir.clone().negate(),right=new THREE.Vector3().crossVectors(fwd,new THREE.Vector3(0,1,0)).normalize(),upv=new THREE.Vector3().crossVectors(right,fwd);
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,cx=0,cy=0,cz=0;
  for(const p of pts){const a=p.dot(right),b=p.dot(upv);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
  const mid=right.clone().multiplyScalar((x0+x1)/2).add(upv.clone().multiplyScalar((y0+y1)/2));
  let depth=0;for(const p of pts)depth+=p.dot(fwd);depth/=pts.length;
  const center=mid.add(fwd.clone().multiplyScalar(depth));
  const th=Math.tan(cam.fov*Math.PI/360),hh=(y1-y0)/2*(tight?1.12:(c.pad||1.3)),hw=(x1-x0)/2*(tight?1.12:(c.pad||1.3));
  const dist=Math.max(hh/th,hw/(th*cam.aspect))+.3;
  cam.position.copy(center).add(dir.multiplyScalar(dist));cam.lookAt(center);cam.updateProjectionMatrix();
}
function draw(def,time,w,h,tight){
  fit(def);apply(frame(def,time));attach(null,def);
  R.setSize(w,h,false);frameCam(def,w,h,tight);R.render(scene,cam);
}
/* ---------- API ---------- */
function loop(now){
  if(!curId||!curEl?.isConnected){raf=0;return}
  const w=curEl.clientWidth|0,h=curEl.clientHeight|0,def=POSES()[curId];
  if(w&&h&&def)draw(def,(now-t0)/1000,w,h);
  raf=requestAnimationFrame(loop);
}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||window.REVUI?.reduced?.();
async function mount(el,id){
  if(!R)setup();await ready;
  if(!POSES()[id]){el.innerHTML='';return()=>{}}
  if(curId!==id||curEl!==el){makeProps(POSES()[id].props);t0=performance.now()}
  curId=id;curEl=el;el.innerHTML='';el.appendChild(R.domElement);
  if(reduced()){const def=POSES()[id];draw(def,(def.per||1.3)*.5,el.clientWidth,el.clientHeight);return()=>{}}
  if(!raf)raf=requestAnimationFrame(loop);
  return()=>{if(curEl===el){curId=null;curEl=null}};
}
const cache=new Map();
async function snap(id,w=320,h=200){
  const key=id+w+'x'+h;if(cache.has(key))return cache.get(key);
  if(!R)setup();await ready;const def=POSES()[id];if(!def)return'';
  const was=curId,wasEl=curEl;makeProps(def.props);
  draw(def,(def.snapT??(def.per||1.3)*.5),w,h);const url=R.domElement.toDataURL('image/png');
  if(was&&wasEl){makeProps(POSES()[was].props)}
  cache.set(key,url);return url;
}
async function still(id,time,w,h,type){if(!R)setup();await ready;const def=POSES()[id];makeProps(def.props);draw(def,time,w,h,true);return R.domElement.toDataURL(type||'image/png',.82)}
window.SPORT3D={mount,snap,still,ok:()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch(e){return false}}};
dispatchEvent(new Event('sport3d:ready'));
