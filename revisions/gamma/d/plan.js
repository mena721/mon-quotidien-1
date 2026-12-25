/* Planning de révision v3 : chaque jour a une version normale et une version courte.
   Version courte : au moins un exercice. Semaine express du 28 décembre au 3 janvier : 3h par jour (rien n'avait été fait avant).
   Semaines de cours (4 au 15 janvier) : 30 min par jour, un exercice sans aide ; week-end du 9 et 10 : 2h de Python par jour.
   Réorganisé le 25 décembre en semaine express : ti = titre de la page « exercices du jour ».
   Rien n'est retiré du formulaire : le gros du travail est avancé pendant les vacances.
   Tâche : [id, matière, texte, minutes, courte (1 = dans la version courte), exercice (1)]
   Une tâche non cochée d'un jour passé passe dans « À rattraper ». */
window.PLAN2={phases:[
 {from:'2026-12-25',to:'2027-01-03',n:'Semaine express : 28 décembre au 3 janvier',d:'3h par jour, un peu moins les 31 et 1er : le cours et les exercices principaux des 8 matières, avec Python les trois premiers jours. La version normale garde tout le reste.',h:'Semaine express · 28 déc. → 3 janv.'},
 {from:'2027-01-04',to:'2027-01-15',n:'Semaines de cours : 30 min par jour',d:'Un exercice sans aide chaque jour. Seul le week-end du 9 et 10 janvier est plus long : environ 2h30 par jour, surtout du Python.'},
 {from:'2027-01-16',to:'2027-01-20',n:'Dernière ligne droite',d:'Le dernier week-end, puis les relectures la veille de chaque examen.'}],
days:[
{d:'2026-12-25',rest:'Noël : repos complet. Le repos fait partie de la réussite.',t:[]},
{d:'2026-12-26',rest:'Repos. Tu commences lundi 28, tout est déjà prêt.',t:[]},
{d:'2026-12-27',rest:'Repos. Demain, 3h : commence par la première séance, le reste suit.',t:[]},
{d:'2026-12-28',ti:'Python : les bases. Méthodes numériques : les schémas. BDD : transactions',note:'Jour 1 de ta semaine express : 3h. Commence par Python, 30 min, pour te lancer.',t:[
 ['y1','python','Les bases : « À savoir », puis les 2 premiers exercices. Tu peux écrire et lancer ton code dans la page',30,1,1],
 ['m1','methodes','Les schémas (chapitres 4 et 5) : « À savoir », puis les exercices consistance et ordre, Euler et Heun, A-stabilité. Adams-Bashforth si tu as le temps',75,1,1],
 ['b1','bdd','Transactions et concurrence : « À savoir », puis les 4 exercices (précédence, 2PL, interblocage, estampilles)',75,1,1],
 ['m2b','methodes','Annale 2022, exercice I (dérivée numérique) en condensé : lire le corrigé et refaire les étapes clés (sujet complet refait le 17 janvier)',30,0,1],
 ['m5','methodes','Feuilles de TD du chapitre 5 : consistance, stabilité, ordre, preuve de l’erreur d’Euler',120,0,1],
 ['y1b','python','Cours d’introduction : les 2 autres exercices',30,0,1]]},
{d:'2026-12-29',ti:'Python : listes et chaînes. Structures : poutres. Méthodes : annale 2022',note:'Jour 2 : 3h.',t:[
 ['y2','python','TD1 : listes et chaînes, 3 exercices à coder',60,1,1],
 ['s1a','structures','Traction, compression, flexion : « À savoir », puis les deux poutres, la colonne et la barre à tronçons. Plaque percée si tu as le temps',75,1,1],
 ['m2a','methodes','Annale 2022, exercice II : énoncé et corrigé juste en dessous',30,1,1],
 ['q1','marches','Marchés financiers : lire le cours condensé (capitalisation, obligations, forwards, options)',15,1,0],
 ['s2b','structures','Examen de janvier 2026 : le reste du sujet',60,0,1],
 ['f2','fourier','Chapitre 3 : la convolution (définition, Young, approximation de l’identité)',90,0,0],
 ['s3','structures','TD3',60,0,1]]},
{d:'2026-12-30',ti:'Python : les classes. Optimisation : programmation linéaire. Structures',note:'Jour 3 : 3h.',t:[
 ['y4','python','TD2, partie 4 : les classes (CompteBancaire, Point3D, Mass3D). C’est le cœur de l’examen',60,1,1],
 ['o1a','optimisation','Programmation linéaire et dual : « À savoir », puis les caisses de champagne et le passage au dual. L’exercice 4 si tu as le temps',75,1,1],
 ['s2a','structures','Examen de janvier 2026 : exercices 1 et 4',30,1,1],
 ['q2','marches','Quantique : lire le cours condensé (qubits, mesure, produit tensoriel, Pauli)',15,1,0],
 ['b2b','bdd','Examen blanc : questions 6 à 15',30,0,1],
 ['b3','bdd','TD5',90,0,1],
 ['o2','optimisation','Examen 2025 avec le corrigé',90,0,1]]},
{d:'2026-12-31',ti:'Fourier : Lebesgue et convolution. BDD : récupération',note:'Réveillon : 2h45, à faire avant la fin d’après-midi.',t:[
 ['f1','fourier','Outils de Lebesgue : « À savoir », puis convergence dominée et Fubini-Tonelli. Dérivation sous l’intégrale si tu as le temps',60,1,1],
 ['f3a','fourier','TD2 : exercices 1 et 2 (convolution)',30,1,1],
 ['b4','bdd','Récupération : « À savoir », puis M3.1, M4.1 et les questions 16 à 21. M3.2 si tu as le temps',75,1,1],
 ['f3b','fourier','TD2 : le reste du corrigé',30,0,1]]},
{d:'2027-01-01',ti:'Lecture : éco-conception et optimisation',note:'Jour de l’an : 1h30 de lecture, sans exercice.',t:[
 ['e1','eco','Lire les cours 1 et 2 en condensé, et les consignes du QCM',30,1,0],
 ['e1b','eco','Lire les cours 3 et 4 en condensé',30,1,0],
 ['o1b','optimisation','Transport et non linéaire : lire le cours condensé',30,1,0],
 ['b6','bdd','Document « Système de récupération »',45,0,0]]},
{d:'2027-01-02',ti:'Méthodes numériques : annales 2024 et 2025. BDD et Fourier',note:'Jour 6 : 3h. Commence par l’annale 2024, elle prépare celle de 2025.',t:[
 ['m3a','methodes','Annale 2024, question 3, et deux exercices de TD',30,1,1],
 ['m6','methodes','Annale 2025 en conditions réelles (1h30). Correction dans la foulée si tu peux, sinon le lendemain',90,1,1],
 ['b2a','bdd','Examen blanc : questions 1 à 5',30,1,1],
 ['f5a','fourier','TD3, exercice 3 : convolution sur [0, +∞[',30,1,1],
 ['m3b','methodes','Annale 2024 : le reste du sujet',120,0,1],
 ['m4','methodes','Retravailler ce qui a coincé dans l’annale 2024',60,0,0],
 ['s4','structures','Refaire l’examen 2026 sans le corrigé',60,0,1],
 ['b5b','bdd','TD4 : le reste',30,0,1],
 ['b7','bdd','Examen blanc complet',60,0,1]]},
{d:'2027-01-03',ti:'Fourier : la transformée. Quantique et marchés financiers',note:'Dernier jour : 3h. Après ça, les 8 matières ont été vues.',t:[
 ['f4','fourier','Transformée de Fourier : « À savoir », puis les exercices 1 et 7 du TD4. La fonction triangle si tu as le temps',75,1,1],
 ['q3','marches','Exercices de quantique et QCM de finance. Si tu manques de temps, garde les exos 12 à 14 pour la fin',105,1,1],
 ['f5b','fourier','TD3 : le reste',30,0,1],
 ['f6','fourier','TD4',90,0,1],
 ['f7','fourier','Final de mai 2024',90,0,1],
 ['o3','optimisation','Examen 2020',120,0,1]]},
{d:'2027-01-04',t:[['m7a','methodes','Sans aide : montrer la consistance d’un schéma et trouver son ordre',30,1,1]]},
{d:'2027-01-05',t:[['f11a','fourier','Sans aide : un exercice d’inversion de la transformée de Fourier',30,1,1]]},
{d:'2027-01-06',t:[['s5a','structures','Sans aide : poutre sur 2 appuis (réactions, effort tranchant, moment)',30,1,1]]},
{d:'2027-01-07',t:[['q4a','marches','QCM de finance chronométré',30,1,1]]},
{d:'2027-01-08',t:[['o8','optimisation','Sans aide : écrire le dual d’un programme linéaire et le résoudre',30,1,1]]},
{d:'2027-01-09',ti:'Python : dictionnaires, ensembles, fichiers et pandas',note:'Week-end Python, première partie : c’est ton dernier examen (20 janvier).',t:[
 ['b11','bdd','Sans aide : graphe de précédence et estampilles sur un exemple de l’examen blanc',30,1,1],
 ['y3','python','TD2 : dictionnaires, ensembles et fichiers',60,1,1],
 ['y5','python','Cours pandas',60,1,0],
 ['b8','bdd','Refaire l’examen blanc sans aide',90,0,1],
 ['b9','bdd','Retravailler les points faibles repérés à l’examen blanc',60,0,0],
 ['o4','optimisation','Examen 2021',90,0,1]]},
{d:'2027-01-10',ti:'Python : NumPy. Fourier, structures et BDD',note:'Week-end Python, deuxième partie.',t:[
 ['y6a','python','TP5 : NumPy',60,1,1],
 ['f8','fourier','TD4, exercice 4 (la gaussienne), en écrivant le nom de chaque théorème. Les exercices 3 et 5 si tu as le temps',45,1,1],
 ['s1b','structures','Chapitre 3 : lire le cours condensé (Navier, déformée)',30,1,0],
 ['b5a','bdd','TD4 : le premier exercice, 10 questions',30,1,1],
 ['y6b','python','TP6 : pandas',60,0,1],
 ['y7','python','TD7 (étude covid) : JSON, scraping',60,0,1],
 ['f9','fourier','Final de janvier 2026 chronométré (2h)',120,0,1],
 ['f10','fourier','Correction détaillée du final 2026',90,0,0]]},
{d:'2027-01-11',t:[['m7b','methodes','Sans aide : étudier la stabilité d’un schéma',30,1,1]]},
{d:'2027-01-12',t:[['f11b','fourier','Sans aide : résoudre g″ − a²g = f par Fourier',30,1,1]]},
{d:'2027-01-13',t:[['s5b','structures','Sans aide : section en I (moment quadratique, contrainte maximale)',30,1,1]]},
{d:'2027-01-14',t:[['q4b','marches','Refaire les exercices de quantique ratés',30,1,1]]},
{d:'2027-01-15',t:[['m7c','methodes','Sans aide : la preuve de l’erreur d’Euler',30,1,1]]},
{d:'2027-01-16',note:'Dernier week-end : on met le paquet.',t:[
 ['o5','optimisation','Examen 2022',120,1,1],
 ['y8a','python','Sans aide : un exercice de type examen (classes, méthodes spéciales)',30,1,1],
 ['y8b','python','Exercices de type examen, sans aide',90,0,1],
 ['y9','python','Refaire 2 ou 3 TP de A à Z sans le corrigé, dont un chronométré',120,0,1],
 ['f11c','fourier','Sans aide : l’équation de la chaleur',30,0,1],
 ['f11d','fourier','Sans aide : une équation intégrale',30,0,1]]},
{d:'2027-01-17',note:'Veille des 3 premiers examens : relire, refaire à la main, dormir tôt.',t:[
 ['m10','methodes','Relire le formulaire de Méthodes',30,1,0],
 ['m8a','methodes','À la main : construire un schéma d’Adams',30,1,1],
 ['b10','bdd','Relire les règles du formulaire (conflits, estampilles, validation)',30,1,0],
 ['s6','structures','Relire les formules de Structures',30,1,0],
 ['m8b','methodes','À la main : un prédicteur-correcteur',30,0,1],
 ['m9','methodes','Annale 2022 refaite en conditions réelles (1h30, sans calculatrice)',90,0,1],
 ['s5c','structures','Sans aide : poutre avec une charge triangulaire',30,0,1],
 ['o6','optimisation','Examen 2025 chronométré, sans le corrigé',120,0,1]]},
{d:'2027-01-18',note:'Le soir, après les examens : préparer ceux de demain.',t:[
 ['f12','fourier','Relire le formulaire : table des transformées, Plancherel, inversion',30,1,0],
 ['o7','optimisation','Relire le formulaire d’Optimisation',30,1,0],
 ['q5','marches','Relire le formulaire Marchés / Quantique',30,1,0],
 ['f13','fourier','Sans aide : refaire un exercice du final 2026',30,1,1]]},
{d:'2027-01-19',note:'Le soir, après les examens : préparer ceux de demain.',t:[
 ['y11','python','Relire l’onglet Python (pièges et méthodes spéciales)',30,1,0],
 ['e3','eco','Relire les cours 1 à 4, les notions clés et les consignes du QCM',60,1,0],
 ['y12','python','Sans aide : refaire un exercice de classes (Point3D)',30,1,1]]},
{d:'2027-01-20',t:[]}
]};
/* Le planning d'avant la semaine express, gardé tel quel : on passe de l'un à l'autre dans l'onglet Partiels. Les séances ont les mêmes
   identifiants, donc une case cochée l'est dans les deux. */
window.PLAN2.avant={phases:[
 {from:'2026-12-23',to:'2027-01-03',n:'Vacances : premier passage complet',d:'Cours, TD et annales : le gros du travail se fait ici. Python suit le week-end du 9 et 10 janvier.',h:'Vacances · 23 déc. → 3 janv.'},
 {from:'2027-01-04',to:'2027-01-15',n:'Semaines de cours : 30 min par jour',d:'Un exercice sans aide chaque jour. Seul le week-end du 9 et 10 janvier est plus long : 2h de Python par jour.'},
 {from:'2027-01-16',to:'2027-01-20',n:'Dernière ligne droite',d:'Le dernier week-end, puis les relectures la veille de chaque examen.'}],
days:[
{d:'2026-12-23',ti:'Méthodes numériques : schémas et annale 2022',note:'On repart d’ici : lundi et mardi sont reportés, et tout le reste est décalé. Rien n’est en retard.',t:[
 ['m1','methodes','Survol des slides des chapitres 4 et 5 (schémas, consistance, stabilité, ordre)',90,1,0],
 ['m2a','methodes','Annale 2022, exercice II : énoncé et corrigé juste en dessous',30,1,1],
 ['m2b','methodes','Annale 2022, exercice I (dérivée numérique) en condensé : lire le corrigé et refaire les étapes clés (sujet complet refait le 17 janvier)',30,0,1],
 ['m5','methodes','Feuilles de TD du chapitre 5 : consistance, stabilité, ordre, preuve de l’erreur d’Euler',120,0,1],
 ['e1','eco','Cours 1 et 2, et consignes du QCM (« Que réviser »)',60,0,0]]},
{d:'2026-12-24',ti:'Fourier : outils de Lebesgue et convolution',note:'Réveillon : journée plus légère.',t:[
 ['f1','fourier','Outils de Lebesgue : convergence dominée, Fubini-Tonelli, dérivation sous l’intégrale',90,1,0],
 ['f3a','fourier','TD2 : exercices 1 et 2 (convolution)',30,1,1],
 ['f3b','fourier','TD2 : le reste du corrigé',30,0,1],
 ['f2','fourier','Chapitre 3 : la convolution (définition, Young, approximation de l’identité)',90,0,0],
 ['e1b','eco','Cours 3 et 4',60,0,0]]},
{d:'2026-12-25',rest:'Noël : repos complet. Le repos fait partie de la réussite.',t:[]},
{d:'2026-12-26',ti:'BDD : transactions et concurrence',t:[
 ['b1','bdd','Transactions et concurrence : conflits, graphe de précédence, verrous, estampilles',90,1,0],
 ['b2a','bdd','Examen blanc : questions 1 à 5',30,1,1],
 ['b2b','bdd','Examen blanc : questions 6 à 15',30,0,1],
 ['b3','bdd','TD5',90,0,1],
 ['q1','marches','Marchés financiers (cours IMF) : capitalisation, obligations, forwards, options',120,0,0]]},
{d:'2026-12-27',ti:'Structures : réactions et contraintes. Méthodes numériques : annale 2024',t:[
 ['s1a','structures','Chapitres 1 et 2 : traction, compression, flexion',90,1,0],
 ['m3a','methodes','Annale 2024, question 3, et deux exercices de TD',30,1,1],
 ['s1b','structures','Chapitre 3 : Navier, déformée',60,0,0],
 ['m3b','methodes','Annale 2024 : le reste du sujet',120,0,1],
 ['m4','methodes','Retravailler ce qui a coincé dans l’annale 2024',60,0,0]]},
{d:'2026-12-28',ti:'Optimisation : programmation linéaire et dual. Structures : examen 2026',t:[
 ['o1a','optimisation','CM1 et CM2 : programmation linéaire, dual',90,1,0],
 ['s2a','structures','Examen de janvier 2026 : exercices 1 et 4',30,1,1],
 ['s2b','structures','Examen de janvier 2026 : le reste du sujet',60,0,1],
 ['o1b','optimisation','CM3 et CM4 : transport, non linéaire',60,0,0],
 ['q2','marches','Quantique : qubits, mesure, produit tensoriel, Pauli',120,0,0]]},
{d:'2026-12-29',ti:'Fourier : transformée de Fourier et convolution',t:[
 ['f4','fourier','Chapitre 4 : la transformée de Fourier (Riemann-Lebesgue, inversion, Plancherel)',90,1,0],
 ['f5a','fourier','TD3, exercice 3 : convolution sur [0, +∞[',30,1,1],
 ['f5b','fourier','TD3 : le reste',30,0,1],
 ['f6','fourier','TD4',90,0,1],
 ['f7','fourier','Final de mai 2024',90,0,1]]},
{d:'2026-12-30',ti:'BDD : récupération et transactions',t:[
 ['b4','bdd','Récupération : journal, undo / redo, points de reprise',90,1,0],
 ['b5a','bdd','TD4 : le premier exercice',30,1,1],
 ['b5b','bdd','TD4 : le reste',30,0,1],
 ['b6','bdd','Document « Système de récupération »',45,0,0],
 ['b7','bdd','Examen blanc complet',60,0,1],
 ['o2','optimisation','Examen 2025 avec le corrigé',90,0,1]]},
{d:'2026-12-31',ti:'Quantique et marchés financiers',note:'Réveillon : on s’arrête en fin d’après-midi.',t:[
 ['q3','marches','Exercices de quantique et QCM de finance',120,1,1],
 ['s3','structures','TD3',60,0,1],
 ['o4','optimisation','Examen 2021',90,0,1]]},
{d:'2027-01-01',rest:'Jour de l’an : repos complet.',t:[]},
{d:'2027-01-02',ti:'Méthodes numériques : annale 2025',t:[
 ['m6','methodes','Annale 2025 chronométrée (1h30), puis correction',120,1,1],
 ['s4','structures','Refaire l’examen 2026 sans le corrigé',60,0,1],
 ['o3','optimisation','Examen 2020',120,0,1],
 ['b8','bdd','Refaire l’examen blanc sans aide',90,0,1]]},
{d:'2027-01-03',ti:'Fourier : le TD4 avec toutes les justifications',note:'Fin des vacances : tout a été vu une première fois, sauf Python (week-end du 9 et 10 janvier).',t:[
 ['f8','fourier','Refaire le TD4 en écrivant à chaque étape le nom du théorème et ses hypothèses',120,1,1],
 ['f9','fourier','Final de janvier 2026 chronométré (2h)',120,0,1],
 ['f10','fourier','Correction détaillée du final 2026',90,0,0],
 ['b9','bdd','Retravailler les points faibles repérés à l’examen blanc',60,0,0]]},
{d:'2027-01-04',t:[['m7a','methodes','Sans aide : montrer la consistance d’un schéma et trouver son ordre',30,1,1]]},
{d:'2027-01-05',t:[['f11a','fourier','Sans aide : un exercice d’inversion de la transformée de Fourier',30,1,1]]},
{d:'2027-01-06',t:[['s5a','structures','Sans aide : poutre sur 2 appuis (réactions, effort tranchant, moment)',30,1,1]]},
{d:'2027-01-07',t:[['q4a','marches','QCM de finance chronométré',30,1,1]]},
{d:'2027-01-08',t:[['o8','optimisation','Sans aide : écrire le dual d’un programme linéaire et le résoudre',30,1,1]]},
{d:'2027-01-09',ti:'Python : les bases, puis listes et chaînes',note:'Week-end Python, première partie : c’est ton dernier examen (20 janvier).',t:[
 ['b11','bdd','Sans aide : graphe de précédence et estampilles sur un exemple de l’examen blanc',30,1,1],
 ['y1','python','Cours d’introduction : l’essentiel et les 2 premiers exercices',30,1,0],
 ['y2','python','TD1 : listes et chaînes',60,1,1],
 ['y1b','python','Cours d’introduction : les 2 autres exercices',30,0,1],
 ['y3','python','TD2 : dict, set et fichiers',60,0,1],
 ['y4','python','TD2, partie 4 : classes (Point3D, Mass3D, méthodes spéciales)',60,0,1]]},
{d:'2027-01-10',ti:'Python : pandas et NumPy',note:'Week-end Python, deuxième partie.',t:[
 ['y5','python','Cours pandas',60,1,0],
 ['y6a','python','TP5 : NumPy',60,1,1],
 ['y6b','python','TP6 : pandas',60,0,1],
 ['y7','python','TD7 (étude covid) : JSON, scraping',60,0,1]]},
{d:'2027-01-11',t:[['m7b','methodes','Sans aide : étudier la stabilité d’un schéma',30,1,1]]},
{d:'2027-01-12',t:[['f11b','fourier','Sans aide : résoudre g″ − a²g = f par Fourier',30,1,1]]},
{d:'2027-01-13',t:[['s5b','structures','Sans aide : section en I (moment quadratique, contrainte maximale)',30,1,1]]},
{d:'2027-01-14',t:[['q4b','marches','Refaire les exercices de quantique ratés',30,1,1]]},
{d:'2027-01-15',t:[['m7c','methodes','Sans aide : la preuve de l’erreur d’Euler',30,1,1]]},
{d:'2027-01-16',note:'Dernier week-end : on met le paquet.',t:[
 ['o5','optimisation','Examen 2022',120,1,1],
 ['y8a','python','Sans aide : un exercice de type examen (classes, méthodes spéciales)',30,0,1],
 ['y8b','python','Exercices de type examen, sans aide',90,0,1],
 ['y9','python','Refaire 2 ou 3 TP de A à Z sans le corrigé, dont un chronométré',120,0,1],
 ['f11c','fourier','Sans aide : l’équation de la chaleur',30,0,1],
 ['f11d','fourier','Sans aide : une équation intégrale',30,0,1]]},
{d:'2027-01-17',note:'Veille des 3 premiers examens : relire, refaire à la main, dormir tôt.',t:[
 ['m10','methodes','Relire le formulaire de Méthodes',30,1,0],
 ['m8a','methodes','À la main : construire un schéma d’Adams',30,1,1],
 ['b10','bdd','Relire les règles du formulaire (conflits, estampilles, validation)',30,1,0],
 ['s6','structures','Relire les formules de Structures',30,1,0],
 ['m8b','methodes','À la main : un prédicteur-correcteur',30,0,1],
 ['m9','methodes','Annale 2022 refaite en conditions réelles (1h30, sans calculatrice)',90,0,1],
 ['s5c','structures','Sans aide : poutre avec une charge triangulaire',30,0,1],
 ['o6','optimisation','Examen 2025 chronométré, sans le corrigé',120,0,1]]},
{d:'2027-01-18',note:'Le soir, après les examens : préparer ceux de demain.',t:[
 ['f12','fourier','Relire le formulaire : table des transformées, Plancherel, inversion',30,1,0],
 ['o7','optimisation','Relire le formulaire d’Optimisation',30,1,0],
 ['q5','marches','Relire le formulaire Marchés / Quantique',30,1,0],
 ['f13','fourier','Sans aide : refaire un exercice du final 2026',30,1,1]]},
{d:'2027-01-19',note:'Le soir, après les examens : préparer ceux de demain.',t:[
 ['y11','python','Relire l’onglet Python (pièges et méthodes spéciales)',30,1,0],
 ['e3','eco','Relire les cours 1 à 4, les notions clés et les consignes du QCM',60,1,0],
 ['y12','python','Sans aide : refaire un exercice de classes (Point3D)',30,1,1]]},
{d:'2027-01-20',t:[]}
]};
/* Outils partagés (page Partiels et accueil).
   st = objet k de 'part-v1' ; clés : 'p2:<id>' (fait) et 'mode:<date>' (v=1 : version courte).
   Les cases cochées dans l'ancien planning (« plan:… ») restent prises en compte. */
(function(P){
  const OLD={};
  const m=(sid,i,ids,date)=>ids.forEach(id=>OLD[id]=[sid,i]);
  [['methodes',[['m1','m2a','m2b'],['m3a','m3b','m4'],['m6'],['m5'],['m10']]],['fourier',[['f1','f2','f3a','f3b'],['f4','f5a','f5b','f6','f7'],['f8'],['f9','f10'],['f12']]],
   ['bdd',[['b1','b2a','b2b','b3'],['b4','b5a','b5b','b6','b7'],['b8'],['b9'],['b10']]],['python',[['y1','y1b','y2','y3','y4'],['y5','y6a','y6b','y7'],['y8a','y8b'],['y9'],['y11']]],
   ['structures',[['s1a','s1b','s2a','s2b'],['s3','s4'],['s6']]],['optimisation',[['o1a','o1b','o2'],['o3','o4'],['o5'],['o7']]],
   ['marches',[['q1','q2'],['q3'],['q5']]],['eco',[['e1','e1b'],['e3']]]].forEach(([s,l])=>l.forEach((ids,i)=>m(s,i,ids)));
  /* deux plannings : 'express' (défaut) ou 'avant'. Clé 'plan:mode', synchronisée comme le reste */
  const PLANS={express:{phases:P.phases,days:P.days,at:1798160841385,mv:'mx:'},avant:{...P.avant,at:1797990919283,mv:'mv:'}};P.mode='express';P.tasks=[];
  P.use=m=>{const x=PLANS[m]||PLANS.express;P.mode=PLANS[m]?m:'express';P.phases=x.phases;P.days=x.days;P.REPLAN=x.at;P.MV=x.mv;P.tasks.length=0;fill();P.group?.()};
  const fill=()=>{for(const d of P.days)for(const t of d.t)P.tasks.push({id:t[0],sid:t[1],t:t[2],min:t[3],min0:t[3],short:!!t[4],ex:!!t[5],date:d.d,d0:d.d,s0:!!t[4],k:'p2:'+t[0]})};
  P.done=(st,id,D)=>{const r=st['p2:'+id];if(r)return !!r.v;const o=OLD[id];if(!o||!D)return false;
    const d=D.P[o[0]]?.d?.[o[1]];return !!(d&&st[`plan:${o[0]}:${d[0]}:${o[1]}`]?.v)};
  P.short=(st,date)=>{const r=st['mode:'+date];return r&&(P.mode==='avant'||date>'2027-01-03'||r.u>P.REPLAN)?!!r.v:true};   /* courte par défaut, tant qu'on n'a pas choisi */
  P.day=date=>P.days.find(x=>x.d===date);
  /* rattrapage réparti : clé 'mv:<id>' (v = nouvelle date, '' = date d'origine) */
  /* les reports faits avant la dernière réorganisation (P.REPLAN) ne comptent plus ; chaque planning a les siens (P.MV) */
  P.mv=st=>{for(const x of P.tasks){const r=st[P.MV+x.id],m=r&&r.u>P.REPLAN?r.v:'';x.date=m||x.d0;x.moved=!!m&&m!==x.d0;x.cond=!!st['cd:'+x.id]?.v&&(x.moved||!!st['p2:'+x.id]?.v);x.min=x.cond?P.cmin(x):x.min0;x.short=x.moved||x.s0}return P.tasks};
  /* rattrapage en version courte : seulement les séances de la version courte, et les longues en condensé (« À savoir » + l'exercice principal).
     clés : 'mode:late' (1 = courte, le choix par défaut) et 'cd:<id>' (séance reportée ou faite en condensé) */
  P.cmin=x=>x.min0>60?Math.ceil(x.min0/10)*5:Math.min(x.min0,30);
  P.lateS=st=>{const r=st['mode:late'];return r?!!r.v:true};
  P.PH=d=>d<='2027-01-03'?'vac':d<='2027-01-15'?'cours':'fin';
  /* capacité supplémentaire d'un jour (minutes en plus de la version normale) */
  P.cap=d=>{const w=new Date(d+'T12:00').getDay(),we=w===0||w===6,ph=P.PH(d);return ph==='vac'?120:ph==='cours'?(we?120:30):60};
  P.examOf=(D,sid)=>{const e=(D?.P[sid]?.d||[]).filter(x=>x[4]).map(x=>x[0]).sort();return e[0]||'2027-01-20'};
  P.spread=(st,today,D)=>{P.mv(st);const L=P.late(st,today,D).sort((a,b)=>a.d0.localeCompare(b.d0));if(!L.length)return[];
    /* version courte : la journée courte ne dépasse jamais 2h (3h pendant la semaine express, 1h15 en semaine de cours) */
    if(P.lateS(st)){const T={},out=[];for(const x of P.tasks)if(x.short)T[x.date]=(T[x.date]||0)+x.min;
      const mx=d=>P.PH(d)==='vac'&&P.mode==='express'?180:P.PH(d)==='cours'&&P.cap(d)<60?75:120,C=P.days.filter(d=>d.d>today&&d.d<='2027-01-17'&&!d.rest).map(d=>d.d);
      for(const x of L){const ok=C.filter(d=>d<P.examOf(D,x.sid));if(!ok.length)continue;
        const t=ok.find(d=>(T[d]||0)+x.min<=mx(d))||ok.slice().sort((a,b)=>(T[a]||0)-(T[b]||0))[0];T[t]=(T[t]||0)+x.min;out.push([x,t])}
      return out}
    const extra={};for(const x of P.tasks)if(x.moved&&x.date>today)extra[x.date]=(extra[x.date]||0)+x.min;
    const C=P.days.filter(d=>d.d>today&&d.d<='2027-01-17'&&!d.rest).map(d=>d.d);const out=[];
    for(const x of L){const lim=P.examOf(D,x.sid),ok=C.filter(d=>d<lim);if(!ok.length)continue;
      let t=ok.find(d=>(extra[d]||0)+x.min<=P.cap(d))||ok.find(d=>!(extra[d])&&x.min>P.cap(d)&&P.cap(d)>=60)||ok.slice().sort((a,b)=>(extra[a]||0)-(extra[b]||0))[0];
      extra[t]=(extra[t]||0)+x.min;out.push([x,t])}
    return out};
  P.unspread=(st,today)=>P.mv(st).filter(x=>x.moved&&x.date>today&&!P.done(st,x.id));
  /* cartes formules (répétition espacée) : clé 'fc:<matière>:<n°>' v={b:boîte,n:prochaine date} */
  P.GAP=[0,1,2,4,8,16];
  P.forms=(D,sid)=>{const s=D.S.find(x=>x.id===sid);const r=[];if(!s)return r;s.sec.forEach(([t,fs],i)=>fs.forEach((f,j)=>r.push({sid,sec:t,n:f[0],tex:f[1],note:f[2]||'',py:f[3]==='py',k:'fc:'+sid+':'+i+'.'+j})));return r};
  P.fcDue=(st,f,today)=>{const r=st[f.k]?.v;return !r||!r.n||r.n<=today};
  P.addDays=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
  P.fcGrade=(st,f,ok,today)=>{const b0=st[f.k]?.v?.b||0,b=ok?Math.min(b0+1,P.GAP.length-1):0;P.set(f.k,{b,n:ok?P.addDays(today,P.GAP[b]):today})};
  /* fiche veille : 10 formules clés, en tournant sur les parties */
  P.keyForms=(D,sid,n=10)=>{const s=D.S.find(x=>x.id===sid);if(!s)return[];const all=P.forms(D,sid).filter(f=>!f.py);const by=s.sec.map(([t])=>all.filter(f=>f.sec===t));const r=[];
    for(let i=0;r.length<n&&by.some(l=>l[i]);i++)for(const l of by)if(l[i]&&r.length<n)r.push(l[i]);return r};
  P.shown=(st,date)=>{P.mv(st);const d=P.day(date);if(!d)return[];const s=P.short(st,date);return P.tasks.filter(x=>x.date===date&&(!s||x.short))};
  P.lateAll=(st,today,D)=>P.mv(st).filter(x=>x.date<today&&!P.done(st,x.id,D));
  P.late=(st,today,D)=>{const l=P.lateAll(st,today,D);return P.lateS(st)?l.filter(x=>x.s0||x.cond).map(x=>({...x,cond:true,short:true,min:P.cmin(x)})):l};
  /* lien avec l'onglet Cours : matière du planning -> fiche de la matière */
  P.MAT={methodes:'methodes-numeriques',fourier:'analyse-de-fourier',bdd:'bdd',python:'python',structures:'calcul-des-structures',optimisation:'optimisation',marches:'marche-financier',eco:'eco-conception'};
  P.sidOf=mat=>Object.keys(P.MAT).find(k=>P.MAT[k]===mat);
  const lire=()=>{try{return JSON.parse(localStorage.getItem('part-v1'))||{k:{},at:0}}catch(e){return{k:{},at:0}}};
  /* chaque page relit ses données avant de se dessiner : c'est là que le changement de planning est vu, d'où qu'il vienne */
  P.load=()=>{const s=lire(),m=s.k['plan:mode']?.v==='avant'?'avant':'express';if(m!==P.mode){P.use(m);P.mv(s.k);queueMicrotask(()=>window.dispatchEvent?.(new Event('planmode')))}return s};
  P.set=(k,v)=>{const S=P.load();S.k[k]={v:typeof v==='boolean'?(v?1:0):v,u:Date.now()};S.at=Date.now();try{localStorage.setItem('part-v1',JSON.stringify(S))}catch(e){}window.REVSYNC?.dirty?.()};
  P.hm=min=>min<60?min+' min':Math.floor(min/60)+'h'+(min%60?String(min%60).padStart(2,'0'):'');
  P.use('express');P.mv(P.load().k);
})(window.PLAN2);
