/* 0.2 : passer d'une page à l'autre comme une caméra. La page suivante est déjà là, en petit, dans la carte touchée ; on plonge dedans jusqu'à ce
   qu'elle remplisse l'écran. Le retour fait le chemin inverse. Les deux pages grandissent ensemble autour du même point : seulement des « scale »
   confiés à la carte graphique, donc fluide jusqu'à 120 images par seconde. */
(function(){
if(window.REVFRAME)return;
const R=document.documentElement,EA='cubic-bezier(.52,0,.12,1)';let run=[],clean=null,tm=0;
const st=document.createElement('style');st.textContent=`html.zo .zc{overflow:clip}html.mob.fr.fr .dk{visibility:visible}.dkf.pre{visibility:visible;opacity:.004}html.zt #dkbar{view-transition-name:zbar}html.zt #dkel{view-transition-name:zel}html.zt::view-transition{pointer-events:none}html.zt::view-transition-group(*){animation:none}html.zt::view-transition-group(root){z-index:0}html.zt::view-transition-group(zbar),html.zt::view-transition-group(zel){z-index:5}html.zt::view-transition-image-pair(*){isolation:auto}html.zt::view-transition-old(*),html.zt::view-transition-new(*){animation:none;mix-blend-mode:normal}html.zt::view-transition-old(zbar),html.zt::view-transition-old(zel){display:none}html.zt::view-transition-old(root),html.zt::view-transition-new(root){transform-origin:var(--zx) var(--zy);will-change:transform,opacity}html.zt.zw1::view-transition-new(root),html.zt.zw2::view-transition-old(root){border-radius:46px;overflow:clip;box-shadow:0 0 0 9px light-dark(rgb(255 255 255/.62),rgb(255 255 255/.16)),0 24px 60px rgb(0 0 0/.3)}html.zt.zw2::view-transition-old(root),html.zt.zw3::view-transition-old(root){z-index:2}html.zt::view-transition-new(root){z-index:1}.dkf.zw{border-radius:46px;box-shadow:0 0 0 9px light-dark(rgb(255 255 255/.62),rgb(255 255 255/.16)),0 24px 60px rgb(0 0 0/.3)}`;document.head.append(st);
/* échelle régulière à l'œil : on multiplie au lieu d'additionner */
const K=(a,b,n=20)=>Array.from({length:n+1},(_,i)=>({transform:i===n&&b===1?'none':`scale(${(a*(b/a)**(i/n)).toFixed(4)})`}));
const an=(e,k,o)=>{const a=e.animate(k,{fill:'both',...o});run.push(a);return a};
function end(){clearTimeout(tm);const c=clean;clean=null;c?.();run.splice(0).forEach(a=>{try{a.cancel()}catch(e){}});R.classList.remove('zo');document.querySelectorAll('.zc').forEach(e=>e.classList.remove('zc'))}
const clipd=d=>{if(d?.classList.contains('dk'))d.parentElement.classList.add('zc')};
const home=()=>[...document.querySelectorAll('.dk')].find(e=>e.offsetParent);
const org=(e,c)=>{const t=e.classList.contains('dkf')?{left:0,top:0}:(()=>{const b=e.getBoundingClientRect();return b})();e.style.transformOrigin=`${c[0]-t.left}px ${c[1]-t.top}px`};
/* la fenêtre de départ : la carte touchée, aux proportions de l'écran ; c est le point qui ne bouge pas pendant la plongée */
function win(old,xy){const W=innerWidth,H=innerHeight;let r=null;if(xy){const d=old?old.contentDocument:document;r=d?.elementFromPoint(xy[0],xy[1])?.closest('.pgt,.th,.mt,.gc,.nr,.se,.today,.day,.card,li,a,button,.dc')?.getBoundingClientRect()}
  const s=Math.max(.24,Math.min(.5,r?Math.max(r.width/W,r.height/H*.8):.36)),lim=(v,m,k)=>Math.max(k*s/2+m,Math.min(k-k*s/2-m,v)),x=lim(r?r.left+r.width/2:W/2,10,W),y=lim(r?r.top+Math.min(r.height,H)/2:H/2,10,H);
  return{s,c:[(x-W*s/2)/(1-s),(y-H*s/2)/(1-s)]}}
/* deux calques autour du même point : « p » la page, « d » le décor */
function cam(p,d,z,back){const T=back?440:500;R.classList.add('zo');p.classList.add('zw');clipd(d);org(p,z.c);if(d)org(d,z.c);
  p.style.zIndex=23;if(d?.classList.contains('dkf'))d.style.zIndex=21;
  const o={duration:T,easing:EA};const a=an(p,back?K(1,z.s):K(z.s,1),o);an(p,back?[{opacity:1},{opacity:1,offset:.62},{opacity:0}]:[{opacity:0},{opacity:1,offset:.16},{opacity:1}],{duration:T,easing:'linear'});if(d)an(d,back?K(1/z.s,1):K(1,1/z.s),o);
  clean=()=>{for(const e of [p,d])if(e){e.classList.remove('zw');e.style.transformOrigin='';e.style.zIndex=''}};return{a,T}}
/* d'un onglet à l'autre : la même caméra, en plus léger */
function pas(p,d){const T=320,c=[innerWidth/2,innerHeight*.46];R.classList.add('zo');clipd(d);org(p,c);if(d)org(d,c);p.style.zIndex=23;if(d?.classList.contains('dkf'))d.style.zIndex=21;
  an(p,[{opacity:0},{opacity:1}],{duration:190,easing:'ease-out'});const a=an(p,K(.9,1,10),{duration:T,easing:'cubic-bezier(.2,.75,.2,1)'});if(d)an(d,K(1,1.1,10),{duration:T,easing:'cubic-bezier(.2,.75,.2,1)'});
  clean=()=>{for(const e of [p,d])if(e){e.style.transformOrigin='';e.style.zIndex=''}};return{a,T}}
/* la page visée est peinte dès le survol ou l'appui, avant même le clic (elle reste invisible) */
let pr=null,pt=0;const unpre=()=>{clearTimeout(pt);pr?.classList.remove('pre');pr=null};
const pre=e=>{const a=e.target.closest?.('.dk a[href],#dkbar a[href]');if(!a)return;const f=window.REVDESK?.frameOf?.(a.href);if(!f||f===pr||f.classList.contains('on'))return;unpre();pr=f;f.classList.add('pre');pt=setTimeout(unpre,2500)};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')pre(e)},{passive:true});document.addEventListener('pointerdown',pre,{passive:true,capture:true});
/* la voie rapide : le navigateur photographie les deux pages une seule fois, puis la carte graphique ne déplace plus que deux images.
   k : 1 on plonge, 2 on ressort, 0 d'un onglet à l'autre, 3 retour simple */
let jeton=0,vue=null;
/* on touche pendant le mouvement : il se termine tout de suite et le toucher compte quand même */
let rate=null;document.addEventListener('pointerdown',e=>{rate=null;if(vue&&e.target===R){rate=[e.clientX,e.clientY];try{vue.skipTransition()}catch(x){}}},{capture:true});
document.addEventListener('click',e=>{if(!rate||!e.isTrusted)return;const[x,y]=rate;rate=null;if(e.target!==R)return;const t=document.elementFromPoint(x,y);if(t&&t!==R&&t.tagName!=='IFRAME'){e.stopPropagation();t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}))}},{capture:true});
function photo(chg,z,k){const me=++jeton,c=z?.c||[innerWidth/2,innerHeight*.46],s=z?.s,T=k===1?430:k===2?380:260,E=k===1||k===2?EA:'cubic-bezier(.2,.75,.2,1)';
  R.classList.remove('zw1','zw2','zw3');R.classList.add('zt');if(k)R.classList.add('zw'+k);R.style.setProperty('--zx',c[0]+'px');R.style.setProperty('--zy',c[1]+'px');
  const v=vue=document.startViewTransition(chg),go=(n,f,o)=>R.animate(f,{pseudoElement:`::view-transition-${n}(root)`,fill:'both',duration:T,easing:E,...o});
  v.ready.then(()=>{if(me!==jeton)return;
    if(k===1){go('new',K(s,1));go('new',[{opacity:0},{opacity:1,offset:.14},{opacity:1}],{easing:'linear'});go('old',K(1,1/s))}
    else if(k===2){go('old',K(1,s));go('old',[{opacity:1},{opacity:1,offset:.6},{opacity:0}],{easing:'linear'});go('new',K(1/s,1))}
    else if(k===3){go('old',K(1,1.08,10));go('old',[{opacity:1},{opacity:0}],{duration:190,easing:'ease-out'});go('new',K(.93,1,10))}
    else{go('new',K(.92,1,10));go('new',[{opacity:0},{opacity:1}],{duration:190,easing:'ease-out'});go('old',K(1,1.08,10))}}).catch(()=>{});
  v.finished.catch(()=>{}).then(()=>{if(me===jeton){vue=null;R.classList.remove('zt','zw1','zw2','zw3')}});return T}
const VT=!!document.startViewTransition;
window.REVZO={
  /* p : la page qui arrive ; old : la page quittée (rien : l'accueil) */
  in(p,old,o){
    if(VT){const bk=o.push===false&&old?._z,z=bk?old._z:o.xy?win(old,o.xy):null;if(!bk){p._z=z;p._zh=!old}p.classList.remove('on');photo(()=>{unpre();p.classList.add('on');p.style.zIndex=23;if(old){old.classList.remove('on');old.style.zIndex=''}else R.classList.add('fr')},z,bk?2:z?1:0);setTimeout(()=>p.style.zIndex='',560);return 540}
    end();unpre();let r;if(o.push===false&&old?._z){r=cam(old,p,old._z,true)}
    else if(o.xy){const z=win(old,o.xy);p._z=z;p._zh=!old;r=cam(p,old||home(),z)}else{p._z=null;r=pas(p,old||home())}
    tm=setTimeout(end,r.T+30);return r.T+20},
  /* retour à l'accueil */
  out(p){
    if(VT){const z=p._z&&p._zh?p._z:null,f={onfinish:null,cancel(){}};let ok=false;const fin=()=>{if(!ok){ok=true;f.onfinish?.()}};photo(fin,z,z?2:3);setTimeout(fin,400);return f}
    end();const h=home();let r;if(p._z&&p._zh)r=cam(p,h,p._z,true);
    else{const T=300,c=[innerWidth/2,innerHeight*.46];R.classList.add('zo');clipd(h);org(p,c);if(h)org(h,c);p.style.zIndex=23;const a=an(p,K(1,1.08,10),{duration:T,easing:'cubic-bezier(.2,.75,.2,1)'});an(p,[{opacity:1},{opacity:0}],{duration:190,easing:'ease-out'});if(h)an(h,K(.92,1,10),{duration:T,easing:'cubic-bezier(.2,.75,.2,1)'});clean=()=>{for(const e of [p,h])if(e){e.style.transformOrigin='';e.style.zIndex=''}};r={a,T}}
    const f={onfinish:null,cancel(){end()}};tm=setTimeout(()=>{f.onfinish?.();end()},r.T+10);return f},
  end};
})();
