import json
src=open('simq.py').read().split("with torch.no_grad():")[0];src=src.split('x=torch.from_numpy')[0]+"\nJ=json.load(open('oi.json'));C=J[5000::1700][:12]\nlot=lambda P:torch.from_numpy(np.concatenate([sur(p)[:1] for p in P]).astype('f4')/127.5-1).permute(0,3,1,2)\n"+src.split('permute(0,3,1,2)\n',1)[1];exec(src)
with torch.no_grad():
    mx={};hk=[m.register_forward_pre_hook((lambda n:lambda m,i:mx.__setitem__(n,torch.maximum(mx.get(n,torch.zeros(i[0].shape[-1])),i[0].abs().flatten(0,-2).amax(0))))(n)) for n,m in L.items()]
    o(lot(C));[h.remove() for h in hk];np.savez('maxi.npz',**{k:v.numpy() for k,v in mx.items()})
    x=lot(P);r=o(x);act.update(L)
    def ess(nom,al):
        ech.clear()
        for n in L:
            a=al.get(n[-4:],0) if n not in al else al[n]
            if a: s=mx[n].clamp(min=1e-3)**a;ech[n]=s/s.median()
        poids(set(L));print(nom,'%.4f'%cos(o(x),r),flush=True)
    b={'ml.b':.5};ess('ml.b .5',b);ess('+.4',{'ml.b':.4});ess('+.6',{'ml.b':.6})
    ess('+ ml.a .5',{**b,'ml.a':.5});ess('+ v .5',{**b,'at.v':.5});ess('+ tout .5',{**b,'ml.a':.5,'at.v':.5,'at.q':.5,'at.k':.5,'at.o':.5})
    ess('+ bloc 9 à .3',{**b,'b.9.ml.b':.3});ess('+ bloc 9 à .7',{**b,'b.9.ml.b':.7})
    act.discard('b.9.ml.b');ess('bloc 9 en décimales',b)
