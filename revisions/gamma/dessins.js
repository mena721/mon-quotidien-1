/* Gamma : une matière = une couleur + un dessin. c fond, i encre, d ton appuyé, l ton clair */
(function(){
const M={
methodes:{n:'Méthodes numériques',c:'#2f5bff',i:'#ffffff',d:'#1d41cf',l:'#86a1ff'},
fourier:{n:'Analyse de Fourier',c:'#ff5a36',i:'#2b0800',d:'#e03d1a',l:'#ff9d7d'},
bdd:{n:'Bases de données',c:'#00a38d',i:'#00211c',d:'#00836f',l:'#55d3bf'},
python:{n:'Python',c:'#ffcf33',i:'#2a2000',d:'#f0b400',l:'#ffe58c'},
structures:{n:'Calcul des structures',c:'#c9b8ff',i:'#1e1245',d:'#a58cf5',l:'#e6deff'},
optimisation:{n:'Optimisation',c:'#ff8fb8',i:'#3b0a20',d:'#f2689b',l:'#ffc3d9'},
marches:{n:'Marchés et quantique',c:'#1b2a5c',i:'#ffffff',d:'#2c4089',l:'#7f9bff'},
eco:{n:'Éco-conception',c:'#b4dc4a',i:'#1a2a04',d:'#8fbc22',l:'#dcf39a'},
anglais:{n:'Anglais',c:'#8fd3ff',i:'#04273c',d:'#57b7f2',l:'#cdebff'},
sport:{n:'Sport',c:'#ff8a1f',i:'#2b1200',d:'#ec6c00',l:'#ffc083'},
repos:{n:'Repos',c:'#16264f',i:'#ffffff',d:'#21376e',l:'#f7e7b2'},
fini:{n:'Fini',c:'#22b469',i:'#00210f',d:'#149352',l:'#8fe6b6'}};
const onde=(y,a,s,f)=>{let p='';for(let x=-20;x<=420;x+=5){const u=(x-250)/s;p+=(p?'L':'M')+x+' '+(y-a*Math.exp(-u*u)*Math.cos((x-250)/f)).toFixed(1)}return p};
const fl=(x,h,t=330)=>`<path d="M${x} ${t-h}V${t-14}m-9-12 9 14 9-14" stroke="var(--l)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const cyl=(y,k)=>`<path d="M110 ${y}v66c0 24 62 44 138 44s138-20 138-44v-66z" fill="var(--${k?'d':'l'})"/><ellipse cx="248" cy="${y}" rx="138" ry="44" fill="var(--${k?'l':'d'})" /><ellipse cx="248" cy="${y}" rx="104" ry="29" fill="none" stroke="var(--c)" stroke-width="5"/>`;
const D={
methodes:'<path d="M-10 372C120 360 190 300 250 210S350 40 420 0V410H-10z" fill="var(--d)"/><path d="M20 366 110 352 200 296 290 176 380 24" fill="none" stroke="var(--l)" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><g fill="#fff"><circle cx="110" cy="352" r="13"/><circle cx="200" cy="296" r="13"/><circle cx="290" cy="176" r="13"/><circle cx="380" cy="24" r="13"/></g>',
fourier:`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${onde(330,70,150,17)}" stroke="var(--d)" stroke-width="20"/><path d="${onde(225,150,92,13)}" stroke="var(--l)" stroke-width="13"/></g>`,
bdd:cyl(300,1)+cyl(212,0)+cyl(124,1),
python:'<path d="M400 372H190c-84 0-84-108 0-108h110c84 0 84-108 0-108h-70c-70 0-70-92 0-92h74" fill="none" stroke="var(--d)" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="M400 360H190c-66 0-68-84 0-84h112c98 0 98-132 0-132h-72c-50 0-52-68 0-68h74" fill="none" stroke="var(--l)" stroke-width="12" stroke-linecap="round" stroke-dasharray="2 34"/><circle cx="302" cy="52" r="8" fill="var(--i)"/><path d="M333 66h26l12-9m-12 9 12 9" stroke="#ff5a36" stroke-width="6" fill="none" stroke-linecap="round"/>',
structures:`<path d="M70 252 L390 110V252z" fill="var(--d)"/>${[118,164,210,256,302,348].map((x,i)=>fl(x,(x-70)*.44+12,252)).join('')}<path d="M40 252h380v34H40z" fill="var(--i)"/><path d="m84 290 34 56H50zM346 290l34 56h-68z" fill="var(--l)"/><path d="M30 352h110M292 352h110" stroke="var(--i)" stroke-width="8" stroke-linecap="round"/>`,
optimisation:'<path d="M60 400 90 210 210 90 350 130 420 260V400z" fill="var(--d)"/><path d="M126 400 146 252 226 162 318 190 372 290V400z" fill="var(--l)"/><path d="M20 176 330-6" stroke="var(--i)" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/><path d="m210 90-40-66m-4 26 4-26 24 13" stroke="var(--i)" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="210" cy="90" r="19" fill="#fff"/>',
marches:'<circle cx="286" cy="150" r="118" fill="var(--d)"/><ellipse cx="286" cy="150" rx="118" ry="36" fill="none" stroke="var(--l)" stroke-width="5"/><path d="M286 150 352 76m-26 4 26-4-1 26" stroke="#ffcf33" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="286" cy="150" r="10" fill="#fff"/><g stroke="var(--l)" stroke-width="5"><path d="M70 392V292M130 372V256M190 390V300M250 366V282M310 380V300M370 360V262"/></g><g fill="#55d3bf"><rect x="55" y="316" width="30" height="58" rx="5"/><rect x="115" y="278" width="30" height="66" rx="5"/><rect x="235" y="300" width="30" height="48" rx="5"/><rect x="355" y="282" width="30" height="62" rx="5"/></g><g fill="#ff7a5c"><rect x="175" y="318" width="30" height="54" rx="5"/><rect x="295" y="316" width="30" height="46" rx="5"/></g>',
eco:'<path d="M92 372C40 180 200 40 400 40c16 214-120 372-308 332z" fill="var(--d)"/><path d="M400 40C262 128 160 236 92 372c188 40 324-118 308-332z" fill="var(--l)"/><path d="M50 420C130 250 250 130 400 40M160 262l6-96M236 184l10-84M168 270l110 14M246 178l104 10" stroke="var(--i)" stroke-width="7" fill="none" stroke-linecap="round"/>',
anglais:'<path d="M120 70h230c40 0 60 22 60 58v100c0 36-20 58-60 58H230l-72 62v-62h-38c-36 0-56-22-56-58V128c0-36 20-58 56-58z" fill="var(--d)"/><path d="M168 220c-30-60 0-100 44-110-12 20-14 34-10 44 30 2 40 62-4 72-12 2-22 0-30-6zM274 220c-30-60 0-100 44-110-12 20-14 34-10 44 30 2 40 62-4 72-12 2-22 0-30-6z" fill="var(--l)"/>',
sport:'<circle cx="250" cy="220" r="150" fill="none" stroke="var(--d)" stroke-width="46"/><path d="M250 70a150 150 0 0 1 106 256" fill="none" stroke="var(--l)" stroke-width="46" stroke-linecap="round"/><path d="M270 116 196 236h52l-20 96 84-132h-54z" fill="var(--i)"/>',
repos:'<circle cx="292" cy="104" r="62" fill="var(--l)"/><circle cx="262" cy="88" r="54" fill="var(--c)"/><path d="M-10 300C80 220 150 260 220 290S340 220 420 250V410H-10z" fill="var(--d)"/><path d="M-10 356c100-60 190-40 260-14s110 6 170-14v90H-10z" fill="#e9f0ff"/><g fill="#0d5c50"><path d="m330 176 44 74h-24l40 62h-120l40-62h-24z"/><path d="m232 236 28 46h-15l26 40h-78l26-40h-15z"/></g><g fill="#fff"><circle cx="190" cy="50" r="4"/><circle cx="370" cy="40" r="3"/><circle cx="380" cy="190" r="4"/></g>',
fini:'<circle cx="270" cy="230" r="170" fill="var(--d)"/><path d="m180 236 66 66 132-150" fill="none" stroke="var(--l)" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>'};
window.MATS=M;
window.DESSIN=id=>`<svg class="ds${id==='repos'?' tt':''}" viewBox="0 0 400 400" preserveAspectRatio="xMaxYMax ${id==='repos'?'slice':'meet'}" aria-hidden="true">${D[id]||''}</svg>`;
window.TEINTE=id=>{const m=M[id]||M.repos;return`--c:${m.c};--i:${m.i};--d:${m.d};--l:${m.l}`};
})();
