/* Réglages > Widget iPhone (alpha). Une appli web n'a pas le droit de créer un widget : il s'affiche donc dans Scriptable, une appli gratuite.
   L'état envoyé (séances des prochains jours, cases du mois) va directement de l'appli à Scriptable, sur le même iPhone. */
(function(){
if(window.REVFRAME)return;
const BASE=new URL('./',document.currentScript.src).href,NOM='Revisions';
const code=()=>`// Mes révisions : widget
const BASE="${BASE}";
const f=FileManager.local(),p=f.joinPath(f.documentsDirectory(),"revisions-widget.js");
try{const r=new Request(BASE+"widget.js");r.timeoutInterval=8;const s=await r.loadString();if(s.includes("REVWIDGET-OK"))f.writeString(p,s)}catch(e){}
await eval("(async()=>{"+f.readString(p)+"\\n})()");
Script.complete();`;
/* séances d'aujourd'hui et des 13 jours suivants, avec ce qui est coché */
function etat(){const h=__hub,P=PLAN2,D=window.PARTIELS,st=P.load().k,days={};for(let i=0;i<14;i++){const x=new Date();x.setDate(x.getDate()+i);const d=h.day(x);days[d]={r:P.day(d)?.rest?1:0,l:P.shown(st,d).map(t=>[h.sname(t.sid),t.t.slice(0,60),t.min,P.done(st,t.id,D)?1:0])}}
  const m=REVMOIS.data(h.ym());return{t:Date.now(),s:REVLOOK.get()==='metal'?'metal':'vert',days,m:{ym:m.ym,v:m.sum.map(n=>+(n/m.mx).toFixed(2))}}}
const url=()=>'scriptable:///run/'+NOM+'?d='+encodeURIComponent(JSON.stringify(etat()));
function ui(el){const d=el.ownerDocument;
  el.innerHTML=`<p>Tes séances du jour et les jours avant le premier partiel, sur ton écran d’accueil ou ton écran verrouillé.</p>
  <ol class="wdl"><li>Installe <a href="https://apps.apple.com/fr/app/scriptable/id1405459188" target="_blank" rel="noopener">Scriptable</a>, gratuite sur l’App Store.</li>
  <li>Copie le code.<div class="btns"><button class="go" data-w="c">Copier le code</button></div></li>
  <li>Dans Scriptable, touche <b>+</b>, colle le code, puis nomme le script <b>${NOM}</b> (sans accent) en touchant le titre en haut.</li>
  <li>Reviens ici pour envoyer tes séances.<div class="btns"><button class="go" data-w="e">Envoyer mes séances au widget</button></div></li>
  <li>Sur l’écran d’accueil, reste appuyé, puis <b>Modifier</b>, <b>Ajouter un widget</b>, <b>Scriptable</b>. Touche ensuite le widget en restant appuyé, <b>Modifier le widget</b>, et choisis <b>${NOM}</b> dans « Script ».</li></ol>
  <p class="muted">Dans « Parameter », écris <b>examen</b> pour un compte à rebours, ou <b>mois</b> pour tes cases du mois.</p>
  <p class="muted">Le planning se met à jour tout seul. Pour ce que tu as coché, touche « Envoyer mes séances » de temps en temps.</p><p class="st" role="status"></p><textarea readonly hidden rows="6" aria-label="Code du widget" style="width:100%"></textarea>`;
  const s=el.querySelector('.st'),t=el.querySelector('textarea');
  el.onclick=async e=>{const w=e.target.closest('[data-w]')?.dataset.w;
    if(w==='c'){try{await d.defaultView.navigator.clipboard.writeText(code());s.textContent='Code copié.'}catch(x){t.hidden=false;t.value=code();t.focus();t.select();s.textContent='Copie le texte ci-dessous.'}}
    if(w==='e'){s.textContent='Si rien ne s’ouvre, vérifie que Scriptable est installée sur cet iPhone.';location.href=url()}}}
window.REVWID={ui,code,etat,url};
})();
