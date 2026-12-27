# plats rares : le reste des photos val/test, jamais celles de la note
import json,collections,random
M=json.load(open('map.json'));L=[l.split('|')[1] for l in open('../ial/base.txt').read().split('\n')];C=json.load(open('choix.json'));random.seed(2);deja={o[2] for o in C};n=collections.Counter(x for o in C if o[0]=='train' for x in o[3]);I=collections.defaultdict(set)
for s in('val','test'):
    for l in open(s+'.lst'):
        i,m=l.strip().split(',')
        if m in M:I[(s,i)].add(L.index(M[m][0]))
k=[x for x in I if x[1] not in deja];random.shuffle(k);k.sort(key=lambda x:len(I[x]));a=[]
for x in k:
    if len(I[x])<=3 and any(n[c]<200 for c in I[x]): a.append(('train',*x,sorted(I[x])));n.update(I[x])
print(len(a),sorted((n[i],c) for i,c in enumerate(L))[:45]);json.dump(C+a,open('choix.json','w'))
