/* Planning de révision v2 : chaque jour a une version normale et une version courte.
   Tout le contenu du planning du formulaire est gardé (rien n'est retiré) ; il est avancé pour finir
   le premier passage pendant les vacances, puis les examens blancs et révisions espacées continuent ensuite.
   Tâche : [id, matière, texte, minutes, courte(1 = fait partie de la version courte)]
   Une tâche non cochée d'un jour passé (par exemple sautée en version courte) passe dans « À rattraper ». */
window.PLAN2={phases:[
 {from:'2026-12-21',to:'2027-01-03',n:'Vacances : premier passage complet',d:'Cours, TD et premières annales de toutes les matières. Objectif : avoir tout vu avant la rentrée.'},
 {from:'2027-01-04',to:'2027-01-15',n:'Après les vacances : s’entraîner',d:'Examens blancs chronométrés, refaire sans aide, points faibles. Petites séances en semaine, plus longues le week-end.'},
 {from:'2027-01-16',to:'2027-01-20',n:'Dernière ligne droite',d:'Relectures ciblées la veille de chaque examen, rien de nouveau.'}],
days:[
{d:'2026-12-21',t:[
 ['m1','methodes','Survol des slides des chapitres 4 et 5 (schémas, consistance, stabilité, ordre)',90,1],
 ['m2','methodes','Annale 2022 en s’aidant du corrigé',150,0]]},
{d:'2026-12-22',t:[
 ['f1','fourier','Outils de Lebesgue : convergence dominée, Fubini-Tonelli, dérivation sous l’intégrale',90,1],
 ['f2','fourier','Chapitre 3 : la convolution (définition, Young, approximation de l’identité)',90,1],
 ['f3','fourier','Corrigé du TD2',60,0],
 ['e1','eco','Cours 1 à 4 et consignes du QCM (« Que réviser »)',120,0]]},
{d:'2026-12-23',t:[
 ['b1','bdd','Transactions et concurrence : conflits, graphe de précédence, verrous, estampilles',90,1],
 ['b2','bdd','Examen blanc, questions 1 à 15',60,1],
 ['b3','bdd','TD5',90,0],
 ['q1','marches','Marchés financiers (cours IMF) : capitalisation, obligations, forwards, options',120,0]]},
{d:'2026-12-24',note:'Réveillon : journée plus légère.',t:[
 ['y1','python','Cours d’introduction',60,1],
 ['y2','python','TD1 : listes et chaînes',60,1],
 ['y3','python','TD2 : dict, set et fichiers',60,0],
 ['y4','python','TD3 : classes (Point3D, Mass3D, méthodes spéciales)',60,0]]},
{d:'2026-12-25',rest:'Noël : repos complet. Le repos fait partie de la réussite.',t:[]},
{d:'2026-12-26',t:[
 ['m3','methodes','Annale 2024',150,1],
 ['m4','methodes','Retravailler ce qui a coincé dans l’annale 2024',90,0],
 ['s1','structures','Chapitres 1 à 3 : traction, flexion, Navier, déformée',150,1]]},
{d:'2026-12-27',t:[
 ['s2','structures','Examen de janvier 2026',90,1],
 ['o1','optimisation','CM1 à CM4 : programmation linéaire, dual, transport, non linéaire',150,1],
 ['q2','marches','Quantique : qubits, mesure, produit tensoriel, Pauli',120,0]]},
{d:'2026-12-28',t:[
 ['f4','fourier','Chapitre 4 : la transformée de Fourier (Riemann-Lebesgue, inversion, Plancherel)',90,1],
 ['f5','fourier','TD3',60,0],
 ['f6','fourier','TD4',90,1],
 ['f7','fourier','Final de mai 2024',90,0]]},
{d:'2026-12-29',t:[
 ['b4','bdd','Récupération : journal, undo / redo, points de reprise',90,1],
 ['b5','bdd','TD4',60,0],
 ['b6','bdd','Document « Système de récupération »',45,0],
 ['b7','bdd','Examen blanc complet',60,1],
 ['o2','optimisation','Examen 2025 avec le corrigé',90,0]]},
{d:'2026-12-30',t:[
 ['y5','python','Cours pandas',60,1],
 ['y6','python','TP5 et TP6 : NumPy, pandas',120,1],
 ['y7','python','TD7 (étude covid) : JSON, scraping',60,0],
 ['m5','methodes','Feuilles de TD du chapitre 5 : consistance, stabilité, ordre, preuve de l’erreur d’Euler',120,0]]},
{d:'2026-12-31',note:'Réveillon : journée plus légère.',t:[
 ['q3','marches','Exercices de quantique et QCM de finance',120,1],
 ['r1','methodes','Révision espacée : relire les formulaires Méthodes et Fourier',30,0]]},
{d:'2027-01-01',rest:'Jour de l’an : repos complet.',t:[]},
{d:'2027-01-02',t:[
 ['m6','methodes','Annale 2025 chronométrée (1h30), puis correction',120,1],
 ['s3','structures','TD3',60,0],
 ['s4','structures','Refaire l’examen 2026 sans le corrigé',60,1],
 ['o3','optimisation','Examen 2020',120,0]]},
{d:'2027-01-03',note:'Fin des vacances : tout a été vu une première fois.',t:[
 ['f8','fourier','Refaire le TD4 en écrivant à chaque étape le nom du théorème et ses hypothèses',120,1],
 ['o4','optimisation','Examen 2021',90,0],
 ['c1','all','Rattrapage : finir ce qui est dans « À rattraper » (sinon, refaire l’exercice le plus difficile de la semaine)',90,0]]},
{d:'2027-01-04',t:[['b8','bdd','Refaire l’examen blanc sans aide',90,1]]},
{d:'2027-01-05',t:[['y8','python','Exercices de type examen, sans aide',120,1]]},
{d:'2027-01-06',t:[['o5','optimisation','Examen 2022',120,1]]},
{d:'2027-01-07',t:[['r2','all','Révision espacée : formulaires Structures et Optimisation, règles de BDD',60,1]]},
{d:'2027-01-08',t:[['c2','all','Rattrapage et points faibles de la semaine',90,1]]},
{d:'2027-01-09',t:[
 ['f9','fourier','Final de janvier 2026 chronométré (2h)',120,1],
 ['f10','fourier','Correction détaillée du final 2026',90,0],
 ['m7','methodes','Refaire sans aide : consistance, stabilité, preuve de l’erreur d’Euler',90,0]]},
{d:'2027-01-10',t:[
 ['y9','python','Refaire 2 ou 3 TP de A à Z, sans regarder le corrigé',180,1],
 ['b9','bdd','Retravailler les points faibles repérés à l’examen blanc',60,0]]},
{d:'2027-01-11',t:[['q4','marches','Refaire un QCM de finance chronométré et les exercices de quantique ratés',90,1]]},
{d:'2027-01-12',t:[['m8','methodes','À la main : construire un schéma d’Adams et un prédicteur-correcteur',90,1]]},
{d:'2027-01-13',t:[['f11','fourier','Exercices types sans aide : inversion, g″ − a²g = f, chaleur, équation intégrale',120,1]]},
{d:'2027-01-14',t:[['s5','structures','Sans aide : poutre sur 2 appuis, section en I, charge triangulaire',90,1]]},
{d:'2027-01-15',t:[['o6','optimisation','Examen 2025 chronométré, sans le corrigé',120,1]]},
{d:'2027-01-16',t:[
 ['m9','methodes','Annale 2022 refaite en conditions réelles (1h30, sans calculatrice)',90,1],
 ['y10','python','Un TP de A à Z, chronométré',90,0],
 ['e2','eco','Relire les cours 1 à 4 et les consignes du QCM',60,1]]},
{d:'2027-01-17',note:'Veille des 3 premiers examens : relire, dormir tôt.',t:[
 ['m10','methodes','Relire le formulaire, puis refaire sans aide : erreur d’Euler, Adams, prédicteur-correcteur',150,1],
 ['b10','bdd','Relire les règles du formulaire (conflits, estampilles, validation)',30,1],
 ['s6','structures','Relire les formules de Structures',30,1],
 ['c3','all','Dernier rattrapage s’il reste quelque chose',60,0]]},
{d:'2027-01-18',note:'Après les examens du jour, préparer ceux de demain.',t:[
 ['f12','fourier','Relire le formulaire : table des transformées, Plancherel, inversion',30,1],
 ['o7','optimisation','Relire le formulaire d’Optimisation',30,1],
 ['q5','marches','Relire le formulaire Marchés / Quantique',30,1]]},
{d:'2027-01-19',note:'Après les examens du jour, préparer ceux de demain.',t:[
 ['y11','python','Relire l’onglet Python (pièges et méthodes spéciales)',30,1],
 ['e3','eco','Relire les notions clés des cours',30,1]]},
{d:'2027-01-20',t:[]}
]};
/* Outils partagés (page Partiels et accueil).
   st = objet k de 'part-v1' ; clés : 'p2:<id>' (fait) et 'mode:<date>' (v=1 : version courte).
   Les cases cochées dans l'ancien planning (« plan:… ») restent prises en compte. */
(function(P){
  const OLD={};
  const m=(sid,i,ids,date)=>ids.forEach(id=>OLD[id]=[sid,i]);
  [['methodes',[['m1','m2'],['m3','m4'],['m6'],['m5'],['m10']]],['fourier',[['f1','f2','f3'],['f4','f5','f6','f7'],['f8'],['f9','f10'],['f12']]],
   ['bdd',[['b1','b2','b3'],['b4','b5','b6','b7'],['b8'],['b9'],['b10']]],['python',[['y1','y2','y3','y4'],['y5','y6','y7'],['y8'],['y9'],['y11']]],
   ['structures',[['s1','s2'],['s3','s4'],['s6']]],['optimisation',[['o1','o2'],['o3','o4'],['o5'],['o7']]],
   ['marches',[['q1','q2'],['q3'],['q5']]],['eco',[['e1'],['e3']]]].forEach(([s,l])=>l.forEach((ids,i)=>m(s,i,ids)));
  P.tasks=[];for(const d of P.days)for(const t of d.t)P.tasks.push({id:t[0],sid:t[1],t:t[2],min:t[3],short:!!t[4],date:d.d,k:'p2:'+t[0]});
  P.done=(st,id,D)=>{const r=st['p2:'+id];if(r)return !!r.v;const o=OLD[id];if(!o||!D)return false;
    const d=D.P[o[0]]?.d?.[o[1]];return !!(d&&st[`plan:${o[0]}:${d[0]}:${o[1]}`]?.v)};
  P.short=(st,date)=>!!st['mode:'+date]?.v;
  P.day=date=>P.days.find(x=>x.d===date);
  P.shown=(st,date)=>{const d=P.day(date);if(!d)return[];const s=P.short(st,date);return P.tasks.filter(x=>x.date===date&&(!s||x.short))};
  P.late=(st,today,D)=>P.tasks.filter(x=>x.date<today&&!P.done(st,x.id,D));
  P.hm=min=>min<60?min+' min':Math.floor(min/60)+'h'+(min%60?String(min%60).padStart(2,'0'):'');
})(window.PLAN2);
