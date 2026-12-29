from souv import *
print('ses plats | les autres, avant > après')
for t,k in ((.70,14),(.70,20),(.72,20),(.72,25),(.75,25)): print(t,k,'v8',jeux_(0,n8,k,t,3),' traduit',jeux_(0,n8,k,t+.03,3,mem=VM),flush=True)
for n in (1,2,3): print('NOTE v9',n,'photos','.72/20',jeux_(n8,len(V),20,.72,n),' traduit',jeux_(n8,len(V),20,.75,n,mem=VM),' à toi .80',jeux_(n8,len(V),0,0,n,perso=.8),' traduit .83',jeux_(n8,len(V),0,0,n,mem=VM,perso=.83),flush=True)
