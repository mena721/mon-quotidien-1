/* node tools/montagne/icones.mjs <dossier assets de @phosphor-icons/core> : écrit revisions/omega/icones.js. Icônes Phosphor, licence MIT. */
import fs from 'fs';
const A=process.argv[2],N={
m_methodes:'function',m_fourier:'wave-sine',m_bdd:'database',m_python:'terminal-window',m_structures:'bridge',m_optimisation:'target',m_marches:'chart-line-up',m_eco:'leaf',m_anglais:'translate',m_sport:'barbell',m_exos:'list-checks',m_bilan:'trend-up',m_labo:'flask',m_notes:'note',m_calcul:'calculator',m_minuteur:'timer',m_erreurs:'arrows-clockwise',m_budget:'wallet',m_fichiers:'folder',m_gris:'compass',m_mois:'grid-nine',m_musique:'music-notes',
ok:'check',x:'x',g:'caret-left',d:'caret-right',b:'caret-down',plus:'plus',points:'dots-three',jour:'mountains',plan:'calendar-blank',mat:'books',sport:'barbell',outils:'squares-four',loupe:'magnifying-glass',moi:'gear-six',aide:'chat-circle',crayon:'pencil-simple',cartes:'cards',eclair:'lightning',livre:'book-open',labo:'flask',exam:'flag',formule:'function',horloge:'clock',lecture:'play',son:'speaker-high',etoile:'star',photo:'camera',haut:'arrow-up',gomme:'eraser',retour:'arrow-counter-clockwise',poubelle:'trash',nuage:'cloud',soleil:'sun',texte:'text-aa',cle:'key',disque:'floppy-disk',liens:'arrow-square-out',imprime:'printer',pause:'pause',souris:'cursor-click',anim:'waveform',intro:'flag-banner',widget:'device-mobile',sommet:'flag'},
P=['jour','plan','mat','sport','outils','lecture','etoile','pause'];
const p=(n,s)=>fs.readFileSync(`${A}/${s}/${n}${s==='regular'?'':'-'+s}.svg`,'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g,'');
const r={};for(const k in N)r[k]=p(N[k],/^(ok|x|g|d|b|plus|points)$/.test(k)?'bold':'regular');for(const k of P)r[k+'_']=p(N[k],'fill');
fs.writeFileSync('revisions/omega/icones.js','/* Icônes Phosphor (phosphoricons.com), licence MIT, rangées par tools/montagne/icones.mjs. */\nwindow.ICO='+JSON.stringify(r)+';\n');
console.log(Object.keys(r).length,fs.statSync('revisions/omega/icones.js').size);
