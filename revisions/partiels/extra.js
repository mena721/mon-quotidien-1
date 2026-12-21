/* Partiels · outils : chrono de séance, cartes formules, examen blanc, fiche veille d'examen, assistant IA.
   Tout est enregistré dans « part-v1 » (synchronisé) sauf le chrono en cours et la conversation (sur ce téléphone). */
window.PX=(function(){
let C;                                   // contexte donné par la page
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tex=(s,d)=>{try{return katex.renderToString(s,{displayMode:!!d,throwOnError:false})}catch(e){return esc(s)}};
const fml=f=>f.py?`<pre>${esc(f.tex)}</pre>`:`<div class="m">${tex(f.tex,1)}</div>`;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const st=()=>C.getST().k;
const SN=id=>C.SN(id);

/* ---------- styles ---------- */
const css=`
.ov{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(10,6,16,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.ov .pn{background:var(--bg);border-radius:26px 26px 0 0;max-height:92dvh;min-height:60dvh;display:flex;flex-direction:column;max-width:720px;width:100%;margin:0 auto;box-shadow:0 -10px 40px rgba(0,0,0,.3);animation:pxup .3s cubic-bezier(.2,.9,.3,1)}
@keyframes pxup{from{transform:translateY(30%);opacity:.4}}
.ov .sh{display:flex;align-items:center;gap:10px;padding:16px 18px 10px}
.ov .sh b{flex:1;font-size:18px;line-height:1.2}.ov .sh b small{display:block;font-size:12.5px;color:var(--mute);font-weight:600;margin-top:2px}
.ov .sh button{border:0;background:var(--soft);color:var(--ink);border-radius:99px;padding:8px 13px;font-weight:650;font-size:14px}
.ov .bd{flex:1;overflow-y:auto;padding:4px 18px calc(18px + env(safe-area-inset-bottom,0px));overscroll-behavior:contain}
.ov .m{overflow-x:auto;overflow-y:hidden}.ov pre{background:var(--soft);border-radius:10px;padding:10px 12px;overflow-x:auto;font:13px/1.5 ui-monospace,Menlo,monospace;text-align:left}
.pxb{display:block;width:100%;border:0;border-radius:16px;padding:14px 16px;font-weight:750;font-size:16px;color:#fff;background:linear-gradient(150deg,#b07ad0,#7a3592);margin-top:10px}
.pxb.g{background:var(--card);color:var(--ink);box-shadow:0 0 0 1.5px var(--line)}.pxb.ok{background:linear-gradient(150deg,#3cc07c,#1f8f55)}.pxb.ko{background:linear-gradient(150deg,#f08a5d,#d0532f)}
.pxr{display:grid;grid-template-columns:1fr 1fr;gap:10px}
/* chrono */
.tm{text-align:center;padding:10px 0 4px}
.tm svg{width:230px;height:230px;transform:rotate(-90deg)}
.tm circle{fill:none;stroke-width:12}.tm .bg{stroke:var(--line)}.tm .fg{stroke:url(#pxg);stroke-linecap:round;transition:stroke-dashoffset .9s linear}
.tm .w{position:relative;display:inline-block}
.tm .t{position:absolute;inset:0;display:grid;place-items:center;align-content:center;font-size:46px;font-weight:800;font-variant-numeric:tabular-nums}
.tm .t small{font-size:13px;font-weight:650;color:var(--mute);letter-spacing:.04em}
.tm p{margin:10px 0 0;font-size:15.5px;line-height:1.4}
.tbar{position:sticky;top:8px;z-index:20;display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 14px;border-radius:16px;border:0;width:100%;text-align:left;color:#fff;font-weight:700;background:linear-gradient(150deg,#b07ad0,#7a3592);box-shadow:0 10px 22px -12px #7a3592}
.tbar span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tbar b{font-variant-numeric:tabular-nums}
/* cartes */
.fc{margin-top:8px;border-radius:22px;padding:20px 18px;min-height:250px;display:flex;flex-direction:column;justify-content:center;text-align:center;background:var(--card);box-shadow:0 0 0 1px var(--line),0 14px 30px -18px rgba(40,20,60,.4);border-top:5px solid var(--c)}
.fc .se{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--c)}
.fc h3{margin:8px 0 6px;font-size:22px;line-height:1.25}
.fc .hint{color:var(--mute);font-size:14px}
.fc .nt{color:var(--mute);font-size:14px;margin:6px 0 0}
.pxp{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:2px 0 6px}.pxp i{display:block;height:100%;background:linear-gradient(90deg,#d0a44a,#7a3592);transition:width .4s}
.pxe{text-align:center;padding:26px 6px}.pxe b{display:block;font-size:22px;margin-bottom:6px}.pxe p{color:var(--mute);margin:0}
/* examen blanc */
.q{margin-top:6px}.q .qt{font-size:17px;font-weight:700;line-height:1.35;margin:4px 0 10px}
.q .qf{border-radius:16px;padding:8px 12px;background:var(--card);box-shadow:0 0 0 1px var(--line);margin-bottom:10px}
.opt{display:block;width:100%;text-align:left;border:0;border-radius:16px;padding:10px 14px;margin:8px 0 0;background:var(--card);color:var(--ink);box-shadow:0 0 0 1.5px var(--line);font-size:15.5px;font-weight:600}
.opt.ok{box-shadow:0 0 0 2px #2fa56a;background:color-mix(in srgb,#2fa56a 10%,var(--card))}.opt.ko{box-shadow:0 0 0 2px #d0532f;background:color-mix(in srgb,#d0532f 10%,var(--card))}
.opt .m{pointer-events:none}.opt .katex{font-size:.9em}.opt .katex-display{margin:.25em 0}.q .qf .katex{font-size:.95em}
.clk{font-variant-numeric:tabular-nums;font-weight:800;color:#7a3592}
.sc{text-align:center;padding:10px 0}.sc b{font-size:58px;font-weight:850;background:linear-gradient(150deg,#d0a44a,#7a3592);-webkit-background-clip:text;background-clip:text;color:transparent}
.sc p{margin:0;color:var(--mute)}
.wk{margin:14px 0 0;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,#d0532f 9%,transparent)}.wk b{display:block;margin-bottom:4px}
.er{margin-top:10px;padding:10px 12px;border-radius:14px;box-shadow:0 0 0 1px var(--line)}.er small{color:var(--mute);font-weight:650}
/* fiche veille */
.vl{margin:0 0 14px;padding:18px 16px;border-radius:24px;background:linear-gradient(160deg,color-mix(in srgb,#7a3592 14%,var(--card)),var(--card));box-shadow:0 0 0 1px color-mix(in srgb,#d0a44a 50%,transparent),0 18px 34px -22px #7a3592}
.vl .ey{font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#a77d2a}
.vl h2{margin:4px 0 4px;font-size:22px}.vl .ex{margin:0 0 10px;color:var(--mute);font-size:14.5px;line-height:1.4}
.vl h3{margin:14px 0 6px;font-size:15px}
.vl .kf{display:grid;gap:6px}.vl .kf div{border-radius:14px;padding:8px 12px;background:var(--card);box-shadow:0 0 0 1px var(--line)}.vl .kf b{font-size:14px}
.vl label{display:flex;gap:10px;align-items:center;padding:7px 0;font-size:15px}.vl label input{width:20px;height:20px;accent-color:#7a3592}
.vl .pxr .pxb{margin-top:0;font-size:14.5px;padding:12px}
.vl details summary{cursor:pointer;font-weight:700;font-size:15px;margin-top:12px}
/* assistant */
#pxFab{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40;border:0;border-radius:99px;padding:13px 18px 13px 14px;font-weight:800;font-size:16px;color:#fff;background:linear-gradient(135deg,#b07ad0,#7a3592 60%,#d0a44a);box-shadow:0 12px 28px -10px #7a3592}
#pxMs{display:flex;flex-direction:column;gap:10px;padding:6px 0}
.am{max-width:88%;padding:10px 13px;border-radius:18px;font-size:15.5px;line-height:1.5;overflow-x:auto}
.am.u{align-self:flex-end;background:#7a3592;color:#fff;border-bottom-right-radius:6px;white-space:pre-wrap}
.am.c{align-self:flex-start;background:var(--soft);border-bottom-left-radius:6px}.am.c p{margin:0 0 8px}.am.c p:last-child{margin:0}
.am.t{color:var(--mute);font-style:italic}.am.e{background:color-mix(in srgb,#d0532f 12%,transparent);color:#c2410c}.am.e a{color:inherit;font-weight:700}
.am img{display:block;max-width:180px;border-radius:12px;margin-bottom:6px}
#pxCh{display:flex;gap:8px;overflow-x:auto;padding:8px 18px;scrollbar-width:none}
#pxCh button,#pxSj button{flex:none;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:7px 12px;font-size:14px;font-weight:600}
#pxSj{display:flex;gap:6px;overflow-x:auto;padding:0 18px 6px;scrollbar-width:none}#pxSj button[aria-pressed=true]{background:#7a3592;border-color:#7a3592;color:#fff}
.pxin{display:flex;gap:8px;align-items:flex-end;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--line)}
.pxin textarea{flex:1;min-height:44px;max-height:140px;height:44px;border-radius:22px;padding:10px 14px;resize:none;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit}
.pxin button{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:var(--soft);color:var(--ink);font-size:19px}
.pxin #pxGo{background:linear-gradient(135deg,#b07ad0,#7a3592);color:#fff;font-weight:800}
.pxin button:disabled{opacity:.5}
.pxim{display:flex;align-items:center;gap:8px;padding:6px 18px 0;font-size:13.5px;color:var(--mute)}.pxim img{width:44px;height:44px;object-fit:cover;border-radius:10px}.pxim button{border:0;background:none;color:#c2410c;font-weight:700}
`;
function style(){if($('#pxCss'))return;const s=document.createElement('style');s.id='pxCss';s.textContent=css;document.head.appendChild(s)}

/* ---------- panneau générique ---------- */
let onClose=null;
function sheet(title,sub,body,close){
  let o=$('#pxOv');if(!o){o=document.createElement('div');o.id='pxOv';o.className='ov';o.setAttribute('role','dialog');document.body.appendChild(o);
    o.addEventListener('click',e=>{if(e.target===o)shut()})}
  o.hidden=false;document.body.style.overflow='hidden';onClose=close||null;
  o.innerHTML=`<div class="pn"><div class="sh"><b>${title}${sub?`<small>${sub}</small>`:''}</b><button id="pxX">Fermer</button></div><div class="bd" id="pxBd">${body}</div></div>`;
  $('#pxX').onclick=shut;return $('#pxBd')}
function shut(){const o=$('#pxOv');if(o){o.hidden=true;o.innerHTML=''}document.body.style.overflow='';const f=onClose;onClose=null;f&&f();C.draw()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#pxOv')&&!$('#pxOv').hidden)shut()});

/* =================== 3. chrono de séance =================== */
const TK='part-timer';
const tget=()=>{try{return JSON.parse(localStorage.getItem(TK))}catch(e){return null}};
const tset=v=>{try{v?localStorage.setItem(TK,JSON.stringify(v)):localStorage.removeItem(TK)}catch(e){}};
const spent=T=>T.acc+(T.run?Date.now()-T.t0:0);
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
let tick=null,lock=null,rang=false;
async function wake(on){try{if(on&&'wakeLock' in navigator&&!lock)lock=await navigator.wakeLock.request('screen');if(!on&&lock){lock.release();lock=null}}catch(e){}}
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.18)})}catch(e){}try{navigator.vibrate?.([200,100,200])}catch(e){}}
function chrono(id){
  let T=tget();const task=C.P2.tasks.find(x=>x.id===id);if(!task)return;
  if(!T||T.id!==id){if(T&&T.id!==id&&!confirm('Un autre chrono est en cours. Le remplacer ?'))return;T={id,t0:Date.now(),acc:0,run:true};tset(T)}
  rang=spent(T)>=task.min*6e4;
  const R=104,L=2*Math.PI*R;
  const bd=sheet('Chrono de séance',esc(SN(task.sid))+' · '+C.P2.hm(task.min)+' prévues',
   `<div class="tm"><div class="w"><svg viewBox="0 0 240 240"><defs><linearGradient id="pxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d0a44a"/><stop offset="1" stop-color="#7a3592"/></linearGradient></defs><circle class="bg" cx="120" cy="120" r="${R}"/><circle class="fg" id="pxF" cx="120" cy="120" r="${R}" stroke-dasharray="${L}" stroke-dashoffset="${L}"/></svg><div class="t"><span id="pxT">--:--</span><small id="pxL">restant</small></div></div><p>${esc(task.t)}</p></div>
   <div class="pxr"><button class="pxb g" id="pxP"></button><button class="pxb ok" id="pxD">✓ Séance terminée</button></div>
   <button class="pxb g" id="pxS">Arrêter sans cocher</button>
   <p style="text-align:center;color:var(--mute);font-size:13.5px;margin:12px 0 0">Tu peux quitter l’app : le chrono continue et se retrouve en haut de Partiels.</p>`,()=>{clearInterval(tick);wake(false)});
  const up=()=>{T=tget();if(!T)return;const ms=spent(T),tot=task.min*6e4,left=tot-ms;
    $('#pxT').textContent=left>=0?mmss(left):'+'+mmss(-left);$('#pxL').textContent=left>=0?'restant':'en plus · bravo';
    $('#pxF').style.strokeDashoffset=L*(1-Math.min(1,ms/tot));$('#pxP').textContent=T.run?'⏸ Pause':'▶ Reprendre';
    if(left<=0&&!rang){rang=true;beep()}};
  $('#pxP').onclick=()=>{T=tget();if(T.run){T.acc+=Date.now()-T.t0;T.run=false}else{T.t0=Date.now();T.run=true}tset(T);up()};
  const end=mark=>{T=tget();const s=Math.round(spent(T)/1000),prev=st()['tm:'+id]?.v?.s||0;C.put('tm:'+id,{s:prev+s,d:C.TODAY});
    if(mark)C.setDone(task.k,true);tset(null);shut();C.toast(mark?'Séance cochée · '+Math.max(1,Math.round(s/60))+' min de travail 👏':'Chrono arrêté · '+Math.max(1,Math.round(s/60))+' min enregistrées')};
  $('#pxD').onclick=()=>end(true);$('#pxS').onclick=()=>end(false);
  up();clearInterval(tick);tick=setInterval(up,1000);wake(true)}
/* bandeau « chrono en cours » */
let bt=null;
function bar(){
  const T=tget(),el=$('#pxTb');clearInterval(bt);
  if(!T){el&&el.remove();return}
  const task=C.P2.tasks.find(x=>x.id===T.id);if(!task){tset(null);el&&el.remove();return}
  let b=el;if(!b){b=document.createElement('button');b.id='pxTb';b.className='tbar';const ref=$('#vPlan');ref.parentNode.insertBefore(b,ref);b.onclick=()=>chrono(T.id)}
  const up=()=>{const t=tget();if(!t)return;const left=task.min*6e4-spent(t);b.innerHTML=`⏱<span>${esc(SN(task.sid))} · ${esc(task.t)}</span><b>${t.run?'':'⏸ '}${left>=0?mmss(left):'+'+mmss(-left)}</b>`};
  up();bt=setInterval(up,1000)}

/* =================== 1. cartes formules =================== */
function cards(sid){
  const T=C.TODAY,sids=sid?[sid]:C.D.S.map(s=>s.id);
  let q=shuffle(sids.flatMap(id=>C.P2.forms(C.D,id)).filter(f=>C.P2.fcDue(st(),f,T))).slice(0,20);
  const n=q.length;let i=0,ok=0,again=[];
  const bd=sheet('Cartes formules',sid?esc(SN(sid)):'Toutes les matières','');
  const show=back=>{
    if(i>=q.length){if(again.length){q=q.concat(again);again=[]}
      else{bd.innerHTML=`<div class="pxe"><b>${n?'Série terminée 🎉':'Rien à revoir aujourd’hui ✅'}</b><p>${n?ok+' sur '+n+' sues du premier coup. Les cartes ratées reviennent demain, les autres de plus en plus tard.':'Les cartes reviennent quand il est temps de les revoir.'}</p></div>${n?'':`<button class="pxb" id="pxAll">Revoir quand même 10 cartes</button>`}<button class="pxb g" id="pxEnd">Fermer</button>`;
        $('#pxEnd').onclick=shut;const a=$('#pxAll');if(a)a.onclick=()=>{q=shuffle(sids.flatMap(id=>C.P2.forms(C.D,id))).slice(0,10);i=0;show(false)};return}}
    const f=q[i],c=C.COL[f.sid]||'#7a3592';
    bd.innerHTML=`<div class="pxp"><i style="width:${Math.min(100,i/Math.max(q.length,1)*100)}%"></i></div><div class="fc" style="--c:${c}"><span class="se">${esc(SN(f.sid))} · ${esc(f.sec)}</span><h3>${esc(f.n)}</h3>${back?fml(f)+(f.note?`<p class="nt">${esc(f.note)}</p>`:''):'<p class="hint">Écris-la de tête sur une feuille, puis retourne la carte.</p>'}</div>`+
      (back?`<div class="pxr"><button class="pxb ko" id="pxN">Je ne savais pas</button><button class="pxb ok" id="pxY">Je savais ✓</button></div>`:`<button class="pxb" id="pxV">Voir la formule</button>`);
    if(back){$('#pxN').onclick=()=>{C.P2.fcGrade(st(),f,false,T);C.reload();f.re=1;again.push(f);i++;show(false)};$('#pxY').onclick=()=>{C.P2.fcGrade(st(),f,true,T);C.reload();if(!f.re)ok++;i++;show(false)}}
    else $('#pxV').onclick=()=>show(true)};
  show(false)}
const dueN=sid=>C.P2.forms(C.D,sid).filter(f=>C.P2.fcDue(st(),f,C.TODAY)).length;

/* =================== 4. examen blanc =================== */
function exam(sid){
  const all=C.P2.forms(C.D,sid);if(all.length<4){C.toast('Pas assez de formules pour un examen blanc');return}
  const N=Math.min(10,all.length),pick=shuffle(all).slice(0,N),DUR=N*60;
  const Q=pick.map((f,i)=>{const others=shuffle(all.filter(x=>x!==f&&x.n!==f.n)).slice(0,3);const opts=shuffle([f,...others]);return{f,opts,rev:!f.py&&i%2===1}});
  let i=0,good=0,miss=[],t0=Date.now(),clk=null,ans=false;
  const bd=sheet('Examen blanc',esc(SN(sid))+' · '+N+' questions · '+Math.round(DUR/60)+' min','',()=>clearInterval(clk));
  const left=()=>DUR-Math.floor((Date.now()-t0)/1000);
  const finish=()=>{clearInterval(clk);const n=Q.length,s=Math.round(good/n*40)/2;
    C.put('eb:'+sid,{s,n:good,of:n,d:C.TODAY,best:Math.max(s,st()['eb:'+sid]?.v?.best||0)});
    for(const m of miss)C.P2.fcGrade(st(),m.f,false,C.TODAY);C.reload();
    const secs=[...new Set(miss.map(m=>m.f.sec))];
    bd.innerHTML=`<div class="sc"><b>${String(s).replace('.',',')}/20</b><p>${good} bonne${good>1?'s':''} réponse${good>1?'s':''} sur ${n}${left()<=0?' · temps écoulé':''}</p></div>`+
      (secs.length?`<div class="wk"><b>À retravailler</b>${secs.map(esc).join(' · ')}</div>`:'<div class="wk" style="background:color-mix(in srgb,#2fa56a 10%,transparent)"><b>Sans faute 🎉</b>Tu peux passer à une autre matière.</div>')+
      miss.map(m=>`<div class="er"><small>${esc(m.f.sec)}</small><div><b>${esc(m.f.n)}</b></div>${fml(m.f)}</div>`).join('')+
      (miss.length?'<p style="color:var(--mute);font-size:13.5px;margin:12px 0 0">Les formules ratées sont ajoutées aux cartes à revoir aujourd’hui.</p>':'')+
      `<div class="pxr"><button class="pxb g" id="pxR">Recommencer</button><button class="pxb" id="pxC">Cartes formules</button></div>`;
    $('#pxR').onclick=()=>exam(sid);$('#pxC').onclick=()=>cards(sid)};
  const show=()=>{if(i>=Q.length)return finish();ans=false;const q=Q[i];
    bd.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><small style="color:var(--mute);font-weight:700">Question ${i+1}/${Q.length}</small><span class="clk" id="pxK"></span></div><div class="pxp"><i style="width:${i/Q.length*100}%"></i></div>
      <div class="q">${q.rev?`<p class="qt">À quoi correspond cette formule ?</p><div class="qf">${fml(q.f)}</div>${q.opts.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o.n)}</button>`).join('')}`
        :`<p class="qt">${esc(q.f.n)}</p><small style="color:var(--mute)">${esc(q.f.sec)}</small>${q.opts.map((o,j)=>`<button class="opt" data-j="${j}">${fml(o)}</button>`).join('')}`}</div><div id="pxNx"></div>`;
    bd.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(ans)return;ans=true;const o=q.opts[+b.dataset.j],ok=o===q.f;
      if(ok)good++;else miss.push(q);b.classList.add(ok?'ok':'ko');if(!ok)bd.querySelector(`.opt[data-j="${q.opts.indexOf(q.f)}"]`).classList.add('ok');
      $('#pxNx').innerHTML=`<button class="pxb" id="pxNb">${i+1<Q.length?'Question suivante':'Voir ma note'}</button>`;$('#pxNb').onclick=()=>{i++;show()}});
    tk()};
  const tk=()=>{const l=left(),k=$('#pxK');if(k)k.textContent='⏱ '+mmss(l*1000);if(l<=0)finish()};
  show();clk=setInterval(tk,1000)}
const lastExam=sid=>st()['eb:'+sid]?.v;

/* =================== 6. fiche veille d'examen =================== */
const exDate=sid=>C.P2.examOf(C.D,sid);
function checklist(sid){const s=C.D.S.find(x=>x.id===sid),no=/sans calculatrice/i.test(s?.exam||'');
  return['Carte étudiante et pièce d’identité','Salle et heure vérifiées, trajet prévu','Stylos (2 couleurs), crayon, gomme, règle',no?'Pas de calculatrice : entraîne-toi aux calculs à la main':'Calculatrice chargée (mode examen)','Montre (pas de téléphone pendant l’épreuve)','Eau et un en-cas','Réveil réglé, coucher tôt']}
function veilleHTML(sid,inCard){
  const s=C.D.S.find(x=>x.id===sid),d=exDate(sid),j=C.days(d,C.TODAY),kf=C.P2.keyForms(C.D,sid,10),ck=checklist(sid),eb=lastExam(sid);
  const when=j===0?'Aujourd’hui':j===1?'Demain':C.fd(d,{weekday:'long',day:'numeric',month:'long'});
  return `${inCard?`<span class="ey">◆ ${j===0?'Jour J':'Veille d’examen'}</span><h2>${esc(s.n)} · ${when}</h2>`:''}<p class="ex">📅 ${esc(s.exam)}</p>
   <div class="pxr"><button class="pxb" data-px="exam" data-s="${sid}">⏱ Examen blanc${eb?' · '+String(eb.s).replace('.',',')+'/20':''}</button><button class="pxb g" data-px="cards" data-s="${sid}">🃏 Cartes · ${dueN(sid)}</button></div>
   <h3>Les ${kf.length} formules à relire</h3>${inCard?'<details><summary>Afficher les formules</summary>':''}<div class="kf">${kf.map(f=>`<div><b>${esc(f.n)}</b>${fml(f)}</div>`).join('')}</div>${inCard?'</details>':''}
   <h3>Checklist</h3>${ck.map((t,i)=>`<label><input type="checkbox" data-vk="vk:${sid}:${i}"${st()['vk:'+sid+':'+i]?.v?' checked':''}>${esc(t)}</label>`).join('')}
   ${C.M_OK(sid)?`<a class="co big" style="--c:${C.COL[sid]};margin-top:12px" href="../matieres/?s=${C.P2.MAT[sid]}">📚 Ouvrir le cours</a>`:''}`}
function act(b){const s=b.dataset.s,k=b.dataset.px;
  if(k==='exam')exam(s);else if(k==='cards')cards(s||null);else if(k==='veille')veille(s);else if(k==='chrono')chrono(b.dataset.id);else if(k==='ai')ai(b.dataset.q,s);else if(k==='spread')C.spread();else if(k==='unspread')C.unspread()}
function bindIn(){}
function veille(sid){sheet('Fiche veille d’examen',esc(SN(sid)),`<div class="vl" style="margin:0">${veilleHTML(sid,false)}</div>`)}
/* matières dont l'examen est aujourd'hui ou demain */
const soon=()=>C.D.S.filter(s=>{const j=C.days(exDate(s.id),C.TODAY);return j===0||j===1}).map(s=>s.id);

/* =================== 5. assistant IA =================== */
const AK='part-chat';
const chat=()=>{try{return JSON.parse(sessionStorage.getItem(AK))||[]}catch(e){return[]}};
const save=c=>{try{sessionStorage.setItem(AK,JSON.stringify(c.slice(-30)))}catch(e){}};
let aSid=null,img=null,busy=false;
function md(t){let h=esc(t);
  h=h.replace(/\$\$([\s\S]+?)\$\$/g,(_,x)=>tex(x.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"'),1));
  h=h.replace(/\$([^$\n]+?)\$/g,(_,x)=>tex(x.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"'),0));
  h=h.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|\n)\s*[-*] /g,'$1• ');
  return h.split(/\n{2,}/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('')}
function ctx(sid){const s=C.D.S.find(x=>x.id===sid),P=C.P2;
  const td=P.shown(st(),C.TODAY).map(x=>`${SN(x.sid)} : ${x.t} (${P.hm(x.min)})${P.done(st(),x.id,C.D)?' [fait]':''}`);
  const fs=s?P.forms(C.D,sid).slice(0,70).map(f=>`- [${f.sec}] ${f.n} : ${f.tex}${f.note?' ('+f.note+')':''}`).join('\n'):'';
  return `Tu es le professeur particulier d’un étudiant en école d’ingénieur qui révise ses partiels de janvier 2027 dans son appli. Réponds en français, de façon claire et concise (pas de blabla), en tutoyant. Écris les maths en LaTeX entre $…$ (en ligne) ou $$…$$ (bloc). Si on t’envoie une photo de copie, vérifie la démarche étape par étape, dis précisément où est l’erreur et comment la corriger, sans tout refaire à sa place sauf s’il le demande. Pour un exercice, donne d’abord un indice avant la solution.
Date : ${C.TODAY}.
${s?`Matière : ${s.n}. Examen : ${s.exam}\nFormulaire de la matière :\n${fs}`:'Matières : '+C.D.S.map(x=>x.n).join(', ')}
Séances prévues aujourd’hui : ${td.join(' ; ')||'aucune'}.`}
function chips(sid){const s=C.D.S.find(x=>x.id===sid);return[
  '📷 Vérifie ma démarche (photo)','Je bloque sur l’exercice du jour, donne-moi un indice',s?'Fais-moi un mini-quiz de 5 questions sur '+s.n:'Que dois-je réviser en priorité aujourd’hui ?','Explique-moi la notion la plus difficile de '+(s?s.n:'la matière du jour'),'Fais-moi un résumé express pour la veille']}
function rAi(pending){
  const box=$('#pxMs');if(!box)return;const c=chat();
  let h=c.length?'':`<div class="am c"><p>Salut 👋 Je connais ton formulaire et ton planning. Pose-moi une question, demande un indice sur un exercice, ou envoie une photo de ta copie pour que je vérifie ta démarche.</p></div>`;
  h+=c.map(m=>m.r==='u'?`<div class="am u">${m.img?'📷 Photo jointe\n':''}${esc(m.t)}</div>`:`<div class="am c">${md(m.t)}</div>`).join('');
  if(pending)h+=`<div class="am u">${pending.img?'<img src="'+pending.img+'" alt="">':''}${esc(pending.t)}</div><div class="am c t" id="pxLive">Je réfléchis…</div>`;
  if(!window.REVIA?.getKey())h+='<div class="am e">Pour utiliser l’assistant, ajoute ta clé Gemini gratuite dans les <a href="../reglages.html">Réglages</a>. Elle reste sur ton téléphone.</div>';
  box.innerHTML=h;const bd=$('#pxBd');bd.scrollTop=bd.scrollHeight}
function ai(prefill,sid){
  aSid=sid||aSid||C.curSid();img=null;
  const bd=sheet('Assistant ✨','Formules, exercices, vérification de copie',`<div id="pxMs"></div>`);
  const pn=bd.parentNode;
  pn.insertAdjacentHTML('beforeend',`<div id="pxSj"></div><div id="pxCh"></div><div class="pxim" id="pxIm" hidden></div><div class="pxin"><button id="pxCam" aria-label="Joindre une photo">📷</button><textarea id="pxIn" rows="1" placeholder="Pose ta question…"></textarea><button id="pxGo" aria-label="Envoyer">↑</button><input type="file" id="pxFile" accept="image/*" hidden></div>`);
  pn.querySelector('.sh').insertAdjacentHTML('beforeend','<button id="pxClr">Effacer</button>');
  $('#pxClr').onclick=()=>{save([]);rAi()};
  const rs=()=>{$('#pxSj').innerHTML=[['','Toutes'],...C.D.S.map(s=>[s.id,s.n])].map(([id,n])=>`<button data-s="${id}" aria-pressed="${(aSid||'')===id}">${esc(n)}</button>`).join('');
    $('#pxSj').querySelectorAll('button').forEach(b=>b.onclick=()=>{aSid=b.dataset.s||null;rs()});
    $('#pxCh').innerHTML=chips(aSid).map(t=>`<button>${esc(t)}</button>`).join('');
    $('#pxCh').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.textContent.startsWith('📷')){$('#pxIn').value='Vérifie ma démarche sur cet exercice.';$('#pxFile').click()}else send(b.textContent)})};
  rs();rAi();
  const grow=()=>{const t=$('#pxIn');t.style.height='44px';t.style.height=Math.min(t.scrollHeight,140)+'px'};
  $('#pxIn').addEventListener('input',grow);
  $('#pxIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();send($('#pxIn').value)}});
  $('#pxGo').onclick=()=>send($('#pxIn').value);
  $('#pxCam').onclick=()=>$('#pxFile').click();
  $('#pxFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;img=await shrink(f);e.target.value='';
    $('#pxIm').hidden=false;$('#pxIm').innerHTML=`<img src="${img}" alt=""><span>Photo prête à envoyer</span><button id="pxImX">Retirer</button>`;$('#pxImX').onclick=()=>{img=null;$('#pxIm').hidden=true}};
  if(prefill)send(prefill)}
function shrink(file){return new Promise(res=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k|0;c.height=im.height*k|0;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};im.onerror=()=>res(null);im.src=u})}
async function send(text){
  text=(text||'').trim();if((!text&&!img)||busy)return;if(!text)text='Vérifie ma démarche sur cet exercice.';
  busy=true;$('#pxGo').disabled=true;$('#pxIn').value='';const pic=img;img=null;$('#pxIm').hidden=true;rAi({t:text,img:pic});
  const c=chat();
  const contents=c.map(m=>({role:m.r==='u'?'user':'model',parts:[{text:m.t}]}));
  const parts=[{text}];if(pic)parts.unshift({inline_data:{mime_type:'image/jpeg',data:pic.split(',')[1]}});
  contents.push({role:'user',parts});
  const body={systemInstruction:{parts:[{text:ctx(aSid)}]},contents,generationConfig:{maxOutputTokens:1800,temperature:.4}};
  try{if(!window.REVIA?.getKey())throw new Error('Ajoute ta clé Gemini dans les Réglages pour utiliser l’assistant.');
    const {j}=await REVIA.generate(body,null,t=>{const l=$('#pxLive');if(l){l.classList.remove('t');l.innerHTML=md(t);const bd=$('#pxBd');bd.scrollTop=bd.scrollHeight}});
    const out=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim()||'(pas de réponse)';
    c.push({r:'u',t:text,img:!!pic},{r:'c',t:out});save(c);rAi()}
  catch(e){const l=$('#pxLive');if(e.partial){c.push({r:'u',t:text,img:!!pic},{r:'c',t:e.partial+' …'});save(c);rAi()}
    else if(l){l.className='am e';l.innerHTML=esc(e.message)+(/clé Gemini/.test(e.message)?' <a href="../reglages.html">Ouvrir les Réglages</a>':'')}}
  busy=false;const g=$('#pxGo');if(g)g.disabled=false}
function fab(){if($('#pxFab'))return;const b=document.createElement('button');b.id='pxFab';b.innerHTML='✨ Assistant';b.onclick=()=>ai();document.body.appendChild(b)}

function init(ctx){C=ctx;style();fab();bar();
  document.addEventListener('click',e=>{const b=e.target.closest('[data-px]');if(!b)return;e.preventDefault();e.stopPropagation();act(b)},true);
  document.addEventListener('change',e=>{const k=e.target.dataset?.vk;if(k)C.setDone(k,e.target.checked)})}
return{init,chrono,cards,exam,veille,veilleHTML,bindIn,soon,ai,bar,dueN,lastExam}
})();
