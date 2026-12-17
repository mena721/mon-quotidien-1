/* Apparence partagée par toutes les pages de "Mes révisions" (chargé dans <head>, avant l'affichage). */
(function(){
const PRESETS={
  ocean:{n:'Océan',c0:'#101c4d',c1:'#14245e',c2:'#22389f',hot:'#e0243c',hot2:'#ff6b5a',hot3:'#c81a30',hotl:'#ffd5db'},
  amethyste:{n:'Améthyste',c0:'#1a0b45',c1:'#2a1470',c2:'#4b2bb3',hot:'#d92c82',hot2:'#ff6fb5',hot3:'#a81a62',hotl:'#ffd3ea'},
  foret:{n:'Forêt',c0:'#0a2a20',c1:'#0f3d2e',c2:'#1d6b4f',hot:'#e06a1f',hot2:'#ffa060',hot3:'#b8520f',hotl:'#ffe0c9'},
  lagon:{n:'Lagon',c0:'#062a33',c1:'#0b3b4a',c2:'#13708a',hot:'#0c8f83',hot2:'#3fd0bf',hot3:'#086b62',hotl:'#c9fff7'},
  bordeaux:{n:'Bordeaux',c0:'#2e0817',c1:'#4a0f26',c2:'#7d1d43',hot:'#e8562a',hot2:'#ff9670',hot3:'#c0401a',hotl:'#ffdccf'},
  graphite:{n:'Graphite',c0:'#121317',c1:'#1d1f26',c2:'#383c48',hot:'#2f6df0',hot2:'#7aa5ff',hot3:'#1f52c4',hotl:'#d6e4ff'}
};
const MODES={auto:'Auto',clair:'Clair',sombre:'Sombre',nuit:'Nuit'};
const SIZES={1:'Normal',1.1:'Grand',1.2:'Très grand'};
const DEF={preset:'ocean',mode:'auto',zoom:1,motion:'on'};
const KEY='rev-ui';
const NIGHT={'--bg':'#000000','--ink':'#ece4d6','--soft':'#15120e','--line':'#2c2721','--mute':'#a69d8b'};
function get(){try{return {...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){return {...DEF}}}
function set(patch){const v={...get(),...patch};try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}apply(v);return v}
function apply(v){
  v=v||get();const r=document.documentElement,p=PRESETS[v.preset]||PRESETS.ocean,night=v.mode==='nuit';
  if(v.mode==='clair')r.dataset.theme='light';else if(v.mode==='sombre'||night)r.dataset.theme='dark';else delete r.dataset.theme;
  r.dataset.motion=v.motion;
  const mix=(c,k)=>night?`color-mix(in srgb,${c} ${k}%,#000)`:c;
  r.style.setProperty('--c0',mix(p.c0,60));r.style.setProperty('--c1',mix(p.c1,60));r.style.setProperty('--c2',mix(p.c2,60));
  r.style.setProperty('--hot',mix(p.hot,80));r.style.setProperty('--hot2',mix(p.hot2,80));r.style.setProperty('--hot3',mix(p.hot3,80));r.style.setProperty('--hotl',p.hotl);
  for(const k in NIGHT){if(night)r.style.setProperty(k,NIGHT[k]);else r.style.removeProperty(k)}
  r.style.setProperty('--zoom',v.zoom||1);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=night||v.mode==='sombre'||(v.mode==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)?'#000000':'#ffffff';
}
const css=document.createElement('style');
css.textContent=':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}body{zoom:var(--zoom,1)}:root[data-motion=off] *,:root[data-motion=off] *:before,:root[data-motion=off] *:after{animation:none!important;transition:none!important}';
document.head.appendChild(css);
apply();
addEventListener('storage',e=>{if(e.key===KEY)apply()});
addEventListener('pageshow',()=>apply());
/* Version : +0.1 à chaque demande de changement (1.1, 1.2…), version suivante entière (2.0) pour un gros changement */
window.REV_VERSION='2.31';window.REV_BETA=true;
window.REVUI={PRESETS,MODES,SIZES,get,set,apply,reduced:()=>get().motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches};
})();
