/* Les icônes : dessinées au trait sur 24 x 24, puis passées à la gouge (240 x 240). */
const MI={"methodes": "<path d=\"M4 19h16M5 16c4-1 6-9 14-11\"/><circle cx=\"9\" cy=\"13\" r=\"1.3\"/><circle cx=\"14\" cy=\"8\" r=\"1.3\"/>",
"fourier": "<path d=\"M3 12c1.500-6 3-6 4.500 0s3 9 4.500 0 3-9 4.500 0 2.500 4 4.500 0\"/>",
"bdd": "<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"2.700\"/><path d=\"M5 6v12c0 1.500 3 2.700 7 2.700s7-1.200 7-2.700V6M5 12c0 1.500 3 2.700 7 2.700s7-1.200 7-2.700\"/>",
"python": "<path d=\"m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14\"/>",
"structures": "<path d=\"M3 9h18M6 9l-2.500 5h5zM18 9l-2.500 5h5zM12 2.500V9M9.500 6.500 12 9l2.500-2.500M4 19h16\"/>",
"optimisation": "<path d=\"M3 19c4 0 5-12 9-12s5 12 9 12\"/><circle cx=\"12\" cy=\"4\" r=\"1.500\"/>",
"marches": "<path d=\"M6 4v3M6 14v5M12 3v4M12 16v5M18 6v3M18 14v4\"/><rect x=\"4.200\" y=\"7\" width=\"3.600\" height=\"7\" rx=\"1\"/><rect x=\"10.200\" y=\"7\" width=\"3.600\" height=\"9\" rx=\"1\"/><rect x=\"16.200\" y=\"9\" width=\"3.600\" height=\"5\" rx=\"1\"/>",
"eco": "<path d=\"M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19c3-5 6-7.500 10-10\"/>",
"anglais": "<path d=\"M4 5h16v11H11l-4.500 4v-4H4z\"/><path d=\"M8.500 9h7M8.500 12h4\"/>",
"sport": "<path d=\"M7 7v10M4 9.500v5M17 7v10M20 9.500v5M7 12h10\"/>",
"exos": "<path d=\"M13 3 5 13.500h6L10 21l8-10.500h-6z\"/>",
"bilan": "<path d=\"M5 20v-6M10 20V9M15 20v-8M20 20V4\"/>",
"labo": "<path d=\"M9 3h6M10 3v6L5 18a2 2 0 0 0 1.800 3h10.400A2 2 0 0 0 19 18L14 9V3M7.500 15h9\"/>",
"notes": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"16\" rx=\"2.500\"/><path d=\"M8.500 9h7M8.500 12.500h7M8.500 16h4\"/>",
"calcul": "<rect x=\"5\" y=\"3.500\" width=\"14\" height=\"17\" rx=\"3\"/><path d=\"M8.500 7.500h7M8.700 12h.01M12 12h.01M15.300 12h.01M8.700 16h.01M12 16h.01M15.300 16h.01\"/>",
"minuteur": "<circle cx=\"12\" cy=\"13\" r=\"7.500\"/><path d=\"M12 13V9M10 2.500h4\"/>",
"erreurs": "<path d=\"M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500\"/>",
"budget": "<path d=\"M17.500 6.500a6.500 6.500 0 1 0 0 11M4 10.500h9M4 13.500h8\"/>",
"fichiers": "<path d=\"M3.500 7a2 2 0 0 1 2-2H9l2 2.500h7.500a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z\"/>",
"gris": "<circle cx=\"12\" cy=\"12\" r=\"3\"/>",
"mois": "<rect x=\"4\" y=\"4\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/><rect x=\"10\" y=\"4\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/><rect x=\"4\" y=\"10\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/><rect x=\"16\" y=\"10\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/><rect x=\"10\" y=\"16\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/><rect x=\"16\" y=\"16\" width=\"4.500\" height=\"4.500\" rx=\"1.200\"/>",
"musique": "<path d=\"M9 18V6l11-2v12\"/><circle cx=\"6.500\" cy=\"18\" r=\"2.500\"/><circle cx=\"17.500\" cy=\"16\" r=\"2.500\"/>"};
const II={ok:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
x:'<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>',
g:'<path d="m15 5-7 7 7 7"/>',
d:'<path d="m9 5 7 7-7 7"/>',
b:'<path d="m5 9 7 7 7-7"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
points:'<path d="M6 12h.01M12 12h.01M18 12h.01"/>',

 jour:'<rect x="4" y="5" width="16" height="15" rx="3.500"/><path d="M4 10h16M9 14.500l2 2 4-4"/>',
plan:'<rect x="4" y="5" width="16" height="15" rx="3.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',
mat:'<path d="M5 4.500h3.500v15H5zM10.500 4.500H14v15h-3.500zM16 6l3.200-.8 1.300 13.500-3.200.8z"/>',
sport:"@sport",outils:'<rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>',

 loupe:'<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',
moi:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500"/>',
aide:'<path d="M12 3.500c.8 4.700 3.800 7.700 8.500 8.500-4.700.8-7.700 3.800-8.500 8.500-.8-4.700-3.800-7.700-8.500-8.500 4.700-.8 7.700-3.800 8.500-8.500z"/>',

 crayon:'<path d="m4 20 1-4.500L16 4.500l3.500 3.500L8.500 19z"/>',
cartes:'<rect x="4" y="8" width="13" height="11" rx="2.500"/><path d="M8 5h10a2.500 2.500 0 0 1 2.500 2.500V15"/>',
eclair:"@exos",livre:'<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>',
labo:"@labo",exam:'<path d="M7 3.500h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.500a1 1 0 0 1 1-1zM9 13l2 2 4-4"/>',
formule:'<path d="M17 5H8l5 7-5 7h9"/>',
horloge:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',
lecture:'<path d="M8 5.500v13l10.500-6.500z"/>',
son:'<path d="M4 9.500v5h3.500L12 18V6L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
etoile:'<path d="m12 4 2.500 5.200 5.700.8-4.100 4 1 5.600-5.100-2.700-5.100 2.700 1-5.600-4.100-4 5.700-.8z"/>',
photo:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
haut:'<path d="M12 19V6M6 11.500 12 5.500l6 6"/>',
gomme:'<path d="m4 15 9-9 7 7-6.500 6.500H8zM9 10l7 7"/>',
retour:'<path d="M9 6 4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/>',
poubelle:'<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>',
nuage:'<path d="M7 18.500a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.600-1A4.500 4.500 0 0 1 17 18.500z"/>',
soleil:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',
texte:'<path d="M4 18 8.500 6h1L14 18M5.500 14h7M16 18l2.500-7h.5l2.500 7"/>',
cle:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8.500-8.500M16 7l2.500 2.500"/>',
disque:'<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 19.500h14"/>',
liens:'<path d="M14 5h5v5M19 5l-8 8M17 13.500V19H5V7h5.500"/>'};
Object.assign(II,{imprime:'<path d="M7 9V4h10v5"/><path d="M7 17H4V9h16v8h-3"/><path d="M7 14h10v6H7z"/>',pause:'<path d="M8.500 6v12"/><path d="M15.500 6v12"/>',sifflet:'<path d="M4 12a5 5 0 0 1 5-5h12v4h-6a5.500 5.500 0 1 1-11 1z"/><path d="M9 12.500h.01"/>',arbre:'<path d="M12 3 7 10h3l-5 7h14l-5-7h3z"/><path d="M12 17v4"/>',aide:'<path d="M5.500 20C3 14 4 11 6 9.500 5 7.500 6 4.500 9 4c3-.8 7-.3 9 2 2 2 2.500 5 .5 6.500 1.500 2 2 4.500 1 7.500"/><path d="M13.500 8.200h.01"/><path d="M19.500 9.500h.01"/><path d="M15.500 13v3h2.500v-3.500"/><path d="M9 14c1 2.500 1 4 .5 6"/>',
outils:'<path d="M4 20 13 9"/><path d="M8.500 6.500 12 3c3 0 6 1.500 8 4.500l-2.500.5-1 3-2.500 1z"/>',jour:'<path d="M3 18.500h18"/><path d="M6.500 18.500a5.500 5.500 0 0 1 11 0"/><path d="M12 9V5"/><path d="M5.500 12 3.500 10"/><path d="M18.500 12l2-2"/>'});
for(const k in II)if(II[k][0]==='@')II[k]=MI[II[k].slice(1)];
const T=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.append(T);
const versPath=h=>{h=h.replace(/(\.\d)00\b/g,'$1');const v=(s,a)=>{const m=new RegExp(' '+a+'="([^"]*)"').exec(s);return m?+m[1]:0};let r=[];for(const m of h.matchAll(/<(path|rect|circle|ellipse)([^>]*)>/g)){const[,t,s]=m;if(t==='path')r.push(/ d="([^"]*)"/.exec(s)[1]);else if(t==='rect'){const x=v(s,'x'),y=v(s,'y'),w=v(s,'width'),h=v(s,'height'),q=Math.min(v(s,'rx'),w/2)*.7;r.push(`M${x+q} ${y}H${x+w-q}L${x+w} ${y+q}V${y+h-q}L${x+w-q} ${y+h}H${x+q}L${x} ${y+h-q}V${y+q}z`)}else{const a=t==='circle'?v(s,'r'):v(s,'rx'),b=t==='circle'?a:v(s,'ry');r.push(cercle(v(s,'cx'),v(s,'cy'),a,b))}}return r};
/* découpe en sous-chemins absolus : on laisse le navigateur mesurer */
const abs=d=>{const r=[];for(const q of d.replace(/([a-zA-Z])m/g,'$1 m').match(/[Mm][^Mm]*/g)||[])r.push(q);if(r.length<2||!r.slice(1).some(q=>q[0]==='m'))return r;let x=0,y=0;return r.map(q=>{const e=document.createElementNS(T.namespaceURI,'path');let z=q;if(q[0]==='m'){const n=q.match(/-?\d*\.?\d+/g);z=`M${x+ +n[0]} ${y+ +n[1]}`+q.slice(q.indexOf(n[1],q.indexOf(n[0])+n[0].length)+n[1].length).replace(/^\s*(?=[-\d.])/,'l')}e.setAttribute('d',z);T.append(e);const f=/z\s*$/i.test(z)?e.getPointAtLength(0):e.getPointAtLength(e.getTotalLength());x=f.x;y=f.y;e.remove();return z})};
/* agrandit dix fois : échantillonne finement */
const x10=d=>{const e=document.createElementNS(T.namespaceURI,'path');e.setAttribute('d',d);T.append(e);const L=e.getTotalLength();if(L<.1){const a=e.getPointAtLength(0);e.remove();return{pt:[a.x*10,a.y*10]}}const n=Math.max(8,Math.ceil(L*4)),l=[];for(let i=0;i<=n;i++){const a=e.getPointAtLength(L*i/n);l.push((a.x*10).toFixed(1)+' '+(a.y*10).toFixed(1))}e.remove();return{d:'M'+l.join('L')+(/z\s*$/i.test(d)?'z':'')}};
window.ICONES=()=>{const o={};let i=100;for(const [k,h] of [...Object.entries(MI).map(([a,b])=>['m_'+a,b]),...Object.entries(II)]){graine(++i);precision(.1);o[k]=versPath(h).flatMap(abs).map(q=>{const z=x10(q);return z.pt?F(cercle(...z.pt,16),'',{p:9,t:1}):S(z.d,23,'',{p:22,b:.62,t:2.4})}).join('').replace(/ fill=""/g,'')}precision(1);return o};
/* bords, crêtes, cernes */
window.FORMES=()=>{const o={css:{},js:{},svg:{}};
 const bord=(n,a,k)=>{const r=[],q=v=>(v*100).toFixed(1)+'%',z=()=>RR(0,a).toFixed(1)+'px',y=()=>`calc(100% - ${z()})`,c=RR(1,2.2);for(let i=0;i<n;i++)r.push(`${i?q(i/n+RR(-.3,.3)/n):(c*k).toFixed(1)+'px'} ${z()}`);for(let i=0;i<n*.7;i++)r.push(`${y()} ${i?q(i/(n*.7)+RR(-.3,.3)/n):(k*c).toFixed(1)+'px'}`);for(let i=0;i<n;i++)r.push(`${i?q(1-i/n+RR(-.3,.3)/n):`calc(100% - ${(c*k).toFixed(1)}px)`} ${y()}`);for(let i=0;i<n*.7;i++)r.push(`${z()} ${i?q(1-i/(n*.7)+RR(-.3,.3)/n):`calc(100% - ${(k*c).toFixed(1)}px)`}`);return'polygon('+r.join(',')+')'};
 graine(41);for(let i=1;i<4;i++)o.css['pl'+i]=bord(13,3.4,4);for(let i=1;i<4;i++)o.css['bt'+i]=bord(9,2.6,4);for(let i=1;i<4;i++)o.css['tu'+i]=bord(5,2,3);
 graine(9);let p="M0 400V14",y=14;for(let x=0;x<430;){x+=RR(9,26);y=Math.max(3,Math.min(22,12+7*Math.sin(x/34)+RR(-7,7)));p+=`L${Math.min(430,x).toFixed(0)} ${y.toFixed(0)}`}o.svg.barre=['0 0 430 400',`<path fill="#14352b" d="${p}V400z"/>`];
 /* le bord du volet, avec sa forêt en bas */
 graine(12);let v='M0 0H236',x;for(let yy=0;yy<1200;){yy+=RR(14,40);x=236+RR(-5,3);v+=`L${x.toFixed(0)} ${Math.min(1200,yy).toFixed(0)}`}o.svg.volet=['0 0 240 1200',`<path fill="#14352b" d="${v}V1200H0z"/>`];
 graine(31);let f='';for(const[a,h]of[[14,74],[46,104],[74,66],[104,88],[138,120],[166,70],[196,96],[226,62]])f+=Z.sapin(a,150,h,'#0c231b','#3d7560');o.svg.foret=['0 0 240 150',f];
 /* cernes : trois anneaux de bois irréguliers */
 graine(8);const an=(r,a)=>{const f=[RR(0,6),RR(0,6)],l=[];for(let i=0;i<72;i++){const t=i/72*6.2832-1.5708,q=r*(1+a*Math.sin(t*2+f[0])+a*.7*Math.sin(t*3+f[1])+RR(-.006,.006));l.push((60+q*Math.cos(t)).toFixed(1)+' '+(60+q*Math.sin(t)*.98).toFixed(1))}return'M'+l.join('L')+'z'};o.js.an=[49,36,23].map(r=>an(r,.018));
 graine(17);const eu=q=>q.replace(/-?[\d.]+/g,n=>(+n*4-40).toFixed(0));o.svg.bois=['-40 -40 480 480',F(eu(an(57.5,.014)),'#3b2a1d',{p:16,t:3})+F(eu(an(53.5,.016)),'#f0dcb4',{p:14,t:2})+[45,40,33,28,20,14,8].map(r=>S(eu(an(r,.02)),3,'#d9bd8a',{p:12})).join('')+COUP([[290,120,-42,120,9],[120,300,-50,70,6],[250,300,60,60,6]],'#d9bd8a')];
 graine(52);const so=(a,r)=>F(cercle(100,100,44),a,{p:11,t:2})+RAY(100,100,54,92,20,r,7);o.svg.soleil=['0 0 200 200',so('#ffe48f','#ffe48f')];o.svg['soleil-bas']=['0 0 200 200',so('#ff7443','#ffb35c')];o.svg.lune=['0 0 200 200',F('M118 34A66 66 0 1 0 166 128A56 56 0 0 1 118 34z','#f5dfa0',{p:12,t:2})+COUP([[70,96,60,20,6],[84,136,30,18,5],[62,120,80,12,4]],'#d9b970')];
 graine(60);o.svg.logo=['0 0 200 200',F(cercle(118,74,42),'#ff9a62',{p:11,t:2})+RAY(118,74,50,74,18,'#ff9a62',6)+Z.mont(76,176,66,104,'#f0ead6','#14352b',{n:0,e:12,w:5})+Z.mont(134,178,62,74,'#f0ead6','#14352b',{n:0,e:12,w:5})+S('M8 180H194',7,'#f0ead6',{b:.4})];
 return o};
