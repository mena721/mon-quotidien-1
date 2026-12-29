# SigLIP 2 B/16 (torch) -> ONNX -> entiers sur 8 bits, pour onnxruntime-web
import sys,os,numpy as np,onnx,torch
from onnx import helper as H,numpy_helper as NH,TensorProto as T
from modele import charge
class G:
    def __init__(s): s.n=[];s.i={};s.k=0
    def c(s,a,n=None): n=n or f'c{len(s.i)}';s.i[n]=NH.from_array(np.asarray(a),n);return n
    def o(s,op,*x,**k): s.k+=1;y=f'v{s.k}';s.n.append(H.make_node(op,list(x),[y],name=f'{op}{s.k}',**k));return y
def equilibre(o,mx,al=.5):
    # quelques canaux prennent des valeurs 100 fois plus grandes que les autres : on partage l'effort entre un calcul et le suivant, le résultat ne change pas
    def e(n): s=torch.from_numpy(mx[n]).clamp(min=1e-3)**al;return s/s.median()
    def norme(l,s): l.weight.data=l.weight.data/s;l.bias.data=l.bias.data/s
    def bloc(p,n1,at,n2,ml,tete=0):
        s=e(p+'at.k');norme(n1,s)
        for l in ([at.k,at.v] if tete else [at.q,at.k,at.v]): l.weight.data=l.weight.data*s
        s=e(p+'at.o');at.v.weight.data=at.v.weight.data/s[:,None];at.v.bias.data=at.v.bias.data/s;at.o.weight.data=at.o.weight.data*s
        s=e(p+'ml.a');norme(n2,s);ml.a.weight.data=ml.a.weight.data*s
        ml.ech=e(p+'ml.b');ml.b.weight.data=ml.b.weight.data*ml.ech
    for i,b in enumerate(o.b): bloc(f'b.{i}.',b.n1,b.at,b.n2,b.ml)
    bloc('t.',o.n,o.t.at,o.t.n,o.t.ml,1)
def ecrit(o,f):
    g=G();np_=lambda t:t.detach().numpy().astype('f4').copy()
    lin=lambda x,l:g.o('Add',g.o('MatMul',x,g.c(np_(l.weight).T.copy())),g.c(np_(l.bias)))
    ln=lambda x,l:g.o('LayerNormalization',x,g.c(np_(l.weight)),g.c(np_(l.bias)),axis=-1,epsilon=1e-6)
    W,hd=768,12;s1=g.c(np.array([0,-1,hd,W//hd],'i8'));s2=g.c(np.array([0,-1,W],'i8'));sc=g.c(np.array((W//hd)**-.5,'f4'));h=g.c(np.array(.5,'f4'));un=g.c(np.array(1,'f4'));a_=g.c(np.array(.044715,'f4'));b_=g.c(np.array((2/np.pi)**.5,'f4'));
    def att(q,x,a):
        Q,Ky,V=[g.o('Transpose',g.o('Reshape',lin(y,l),s1),perm=pm) for y,l,pm in((q,a.q,[0,2,1,3]),(x,a.k,[0,2,3,1]),(x,a.v,[0,2,1,3]))]
        return lin(g.o('Reshape',g.o('Transpose',g.o('MatMul',g.o('Softmax',g.o('Mul',g.o('MatMul',Q,Ky),sc),axis=-1),V),perm=[0,2,1,3]),s2),a.o)
    # gelu approchée : .5x(1+tanh(k(x+.044715x³)))
    def mlp(x,m): y=lin(x,m.a);z=g.o('Mul',y,g.o('Add',g.o('Mul',g.o('Mul',y,y),a_),un));y=g.o('Mul',g.o('Mul',y,h),g.o('Add',g.o('Tanh',g.o('Mul',z,b_)),un));return lin(g.o('Mul',y,g.c(np_(1/m.ech))) if hasattr(m,'ech') else y,m.b)
    x=g.o('Conv','x',g.c(np_(o.e.weight)),g.c(np_(o.e.bias)),kernel_shape=[16,16],strides=[16,16]);x=g.o('Transpose',g.o('Reshape',x,g.c(np.array([0,768,-1],'i8'))),perm=[0,2,1]);x=g.o('Add',x,g.c(np_(o.pos)))
    for b in o.b: y=ln(x,b.n1);x=g.o('Add',x,att(y,y,b.at));x=g.o('Add',x,mlp(ln(x,b.n2),b.ml))
    x=ln(x,o.n);y=att(g.c(np_(o.t.p)),x,o.t.at);y=g.o('Add',y,mlp(ln(y,o.t.n),o.t.ml));y=g.o('Reshape',y,g.c(np.array([1,W],'i8')))
    g.n.append(H.make_node('Identity',[y],['e']));m=H.make_model(H.make_graph(g.n,'oeil',[H.make_tensor_value_info('x',T.FLOAT,[1,3,224,224])],[H.make_tensor_value_info('e',T.FLOAT,[1,768])],list(g.i.values())),opset_imports=[H.make_opsetid('',17)]);m.ir_version=8;onnx.checker.check_model(m);onnx.save(m,f)
if __name__=='__main__':
    from onnxruntime.quantization import quantize_dynamic,QuantType
    import json
    o=charge(mots=False)
    if len(sys.argv)>1: o.load_state_dict(torch.load(sys.argv[1]),strict=False)
    equilibre(o,np.load('maxi.npz'));ecrit(o,'img.onnx')
    for nom,t in (('img8c',QuantType.QInt8),('img8u',QuantType.QUInt8)): quantize_dynamic('img.onnx',nom+'.onnx',weight_type=t,op_types_to_quantize=['MatMul'],extra_options={'MatMulConstBOnly':True},per_channel=True)
    print({f:os.path.getsize(f+'.onnx') for f in('img','img8c','img8u')})
