/* Quelle séance du planning utilise quel cours condensé (chapitres de data.js) */
(function(){
const T={
'm-edo':'m1 m2a m3b m4 m6 m8a m8b m9 m10','m-err':'m1 m2a m5 m3a m3b m4 m6 m7a m7b m7c m9 m10',
'm-der':'m2b m3b m4 m9 m10','m-int':'m2a m3b m4 m6 m8a m9 m10','m-eq':'m10',
'f-leb':'f1 f7 f8 f9 f10','f-conv':'f2 f3a f3b f5a f7 f9 f10 f11d','f-tf':'f4 f5a f5b f6 f7 f8 f9 f10 f11a f11b f11c f11d f12 f13',
'b-tr':'b1 b2a b7 b8 b9','b-conc':'b1 b2a b2b b3 b7 b8 b9 b10 b11','b-rec':'b4 b5a b5b b6 b7 b8 b9',
's-base':'s1a s2a s2b s3 s4 s5b s6','s-cont':'s1a s2a s2b s3 s4 s5b s6','s-flex':'s1b s2a s2b s3 s4 s5a s5b s5c s6',
'o-nl':'o1b o2 o3 o4 o5 o6 o7','o-pl':'o1a o2 o3 o4 o5 o6 o7 o8','o-tr':'o1b o2 o3 o4 o5 o6 o7',
'q-fi1':'q1 q3 q4a q5','q-fi2':'q1 q3 q4a q5','q-qu':'q2 q3 q4b q5',
'e-1':'e1 e3','e-2':'e1 e3','e-3':'e1b e3','e-4':'e1b e3',
'y-base':'y1 y1b y2 y3 y4 y7 y8a y8b y9 y11 y12','y-plus':'y4 y7 y8a y8b y9 y11','y-data':'y5 y6a y6b y7 y9'};
const t={};for(const k in T)for(const x of T[k].split(' '))(t[x]=t[x]||[]).push(k);
window.COURST=t;
})();
