/* 3.28 : sur ordinateur, le cours d'une séance à gauche et ses exercices à droite.
   Le cours est la page beta/cours dans un cadre (« ?cote » : sans barre du haut). Page « exercices du jour » : ouvert d'office,
   il suit la séance qu'on a sous les yeux. Planning des partiels : il s'ouvre avec « Relire le cours ». */
(function(){
const R=document.documentElement,T=window.COURST||{},KEY='rev-cote',DAY=/jour\.html$/.test(location.pathname),W=()=>!R.classList.contains('mob')&&R.classList.contains('framed');
let box=null,cur='';
const off=()=>{try{return localStorage.getItem(KEY)==='0'}catch(e){return false}},keep=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
function build(){
  box=document.createElement('aside');box.id='cote';box.setAttribute('aria-label','Cours de la séance');
  box.innerHTML='<div class="ct"><b>Le cours</b><a class="cb" id="ctG">En grand</a><button class="cb" id="ctX">Fermer</button></div><iframe title="Cours condensé"></iframe>';
  document.body.append(box);box.querySelector('#ctX').onclick=()=>{if(DAY)keep('0');close()}}
/* garde sous les yeux ce qu'on regardait, malgré le changement de largeur */
function still(el,f){const y=el?.getBoundingClientRect().top;f();if(el)scrollTo({top:scrollY+el.getBoundingClientRect().top-y,behavior:'instant'})}
function show(id,el){
  if(!T[id])return;if(!box)build();
  if(id!==cur){cur=id;const u=new URL('../cours/index.html?cote#t-'+id,location.href).href,f=box.querySelector('iframe');
    if(f.src&&f.contentWindow?.location.pathname.includes('/cours/'))f.contentWindow.location.replace(u);else f.src=u;
    box.querySelector('#ctG').href='../cours/index.html#t-'+id}
  if(!R.classList.contains('cote'))still(el,()=>{R.classList.add('cote');dispatchEvent(new Event('resize'))})}
function close(){still(DAY?near():null,()=>{R.classList.remove('cote');dispatchEvent(new Event('resize'))})}
/* séance la plus proche du haut de l'écran */
function near(){const l=[...document.querySelectorAll('#app section[id^="s-"]')];let r=l[0];for(const s of l)if(s.getBoundingClientRect().top<innerHeight*.45)r=s;return r}
/* chapitre affiché : s'il sert aussi à la séance suivante, on n'y touche pas */
const chap=()=>{try{const [t,c]=box.querySelector('iframe').contentWindow.location.hash.slice(3).split('/');return c||T[t]?.[0]}catch(e){return ''}};
const follow=()=>{const s=near();if(s&&R.classList.contains('cote')&&W()&&!(T[s.id.slice(2)]||[]).includes(chap()))show(s.id.slice(2))};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="cours/index.html#t-"]');if(!a||a.id==='ctG'||!W()||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  e.preventDefault();e.stopPropagation();const id=a.hash.slice(3),el=a.closest('section,.it');if(DAY)keep('1');
  const x=!DAY&&el?.parentElement.querySelector(`details[data-xo="${id}"]`);if(x)x.open=true;show(id,el)},true);
if(DAY){let t=0;addEventListener('scroll',()=>{if(!t)t=setTimeout(()=>{t=0;follow()},180)},{passive:true});
  addEventListener('hashchange',()=>setTimeout(follow,60));
  const go=()=>{if(W()&&!off()){const s=near();if(s)show(s.id.slice(2))}};document.readyState==='complete'?go():addEventListener('load',go)}
})();
