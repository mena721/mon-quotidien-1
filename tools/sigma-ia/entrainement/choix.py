# choisit les photos : d'abord celles qui n'ont qu'un seul de mes plats
import json,collections,random
M=json.load(open('map.json'));L=[l.split('|')[1] for l in open('../ial/base.txt').read().split('\n')];random.seed(1);BX=set(open('box.txt').read().split());out=[]
for nom,sets,cap,neg in(('train',['train'],260,2200),('note',['val','test'],16,300)):
    I=collections.defaultdict(set);X=collections.defaultdict(set)
    for s in sets:
        for l in open(s+'.lst'):
            i,m=l.strip().split(',')
            if s=='train' and i not in BX: continue
            (I[(s,i)] if m in M else X[(s,i)]).add(M[m][0] if m in M else m)
    par=collections.defaultdict(list)
    for k,c in I.items():
        for x in c: par[x].append((len(c),random.random(),k))
    pris={}
    for x in sorted(par,key=lambda x:len(par[x])):
        n=0
        for q,_,k in sorted(par[x]):
            if n>=cap: break
            if q<=3: n+=1;pris[k]=sorted(I[k])
    cand=sorted(k for k in X if k not in I);par2=collections.defaultdict(list)
    for k in cand:
        for m in X[k]: par2[m].append(k)
    for m,v in par2.items():
        for k in random.sample(v,min(len(v),neg//len(par2))): pris.setdefault(k,[])
    for k,c in pris.items(): out.append((nom,k[0],k[1],[L.index(x) for x in c]))
random.shuffle(out);json.dump(out,open('choix.json','w'));print(sorted((len(v),k) for k,v in par.items())[:60] if nom=='note' or 1 else 0);print(collections.Counter(o[0] for o in out),collections.Counter(len(o[3]) for o in out))
