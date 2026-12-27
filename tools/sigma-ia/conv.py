# poids officiels OpenCLIP ViT-B/16 (LAION-400M, licence MIT) -> deux ONNX : image et texte. Sans torch.
import zipfile,pickle,numpy as np,collections,onnx
from onnx import helper as H,numpy_helper as NH,TensorProto as T
class St:
    def __init__(s,d): s.d=d
D={k:St(d) for k,d in dict(FloatStorage='<f4',HalfStorage='<f2',LongStorage='<i8',IntStorage='<i4',DoubleStorage='<f8',BoolStorage='?',ByteStorage='u1').items()}
class Vue:
    def __init__(s,*a): s.x=a
    def a(s): return reb_(*s.x)
def reb(s,off,size,stride,*_): return Vue(s,off,size,stride)
def reb_(s,off,size,stride):
    a=s[off:];return np.lib.stride_tricks.as_strided(a,size,[x*a.itemsize for x in stride]).copy() if len(size) else a[:1].reshape(())
class U(pickle.Unpickler):
    def find_class(s,m,n):
        if n=='_rebuild_tensor_v2': return reb
        if m=='torch' and n in D: return D[n]
        if n=='OrderedDict': return collections.OrderedDict
        if n=='_rebuild_parameter': return lambda d,*_:d
        raise ValueError((m,n))
    def persistent_load(s,p): # ancien format torch : les données suivent, clé par clé
        k=p[2]
        if k not in S: S[k]=np.zeros(p[4],p[1].d)
        return S[k]
S={};f=open('vitb16.pt','rb');[U(f).load() for _ in range(3)];d=U(f).load();cl=U(f).load()
for k in cl:
    n=int(np.frombuffer(f.read(8),'<i8')[0]);assert n==len(S[k]);S[k][:]=np.frombuffer(f.read(n*S[k].itemsize),S[k].dtype)
def pose(o):
    if isinstance(o,Vue): return o.a()
    if isinstance(o,dict): return {k:pose(v) for k,v in o.items() if k not in('optimizer','scaler')}
    return o
d=pose(d)
d=d.get('state_dict',d);d={k.replace('module.',''):v for k,v in d.items() if hasattr(v,'shape')};print(len(d),float(np.exp(d['logit_scale'])))
class G:
    def __init__(s): s.n=[];s.i={};s.k=0
    def c(s,a,n=None): n=n or f'c{len(s.i)}';s.i[n]=NH.from_array(np.asarray(a),n);return n
    def o(s,op,*x,**k): s.k+=1;y=f'v{s.k}';s.n.append(H.make_node(op,list(x),[y],name=f'{op}{s.k}',**k));return y
def ln(g,x,p): return g.o('LayerNormalization',x,g.c(d[p+'.weight'].astype('f4')),g.c(d[p+'.bias'].astype('f4')),axis=-1,epsilon=1e-5)
def lin(g,x,w,b): return g.o('Add',g.o('MatMul',x,g.c(w.astype('f4').T.copy())),g.c(b.astype('f4')))
def tour(g,x,pre,W,hd,mask=None):
    n=1+max(int(k.split('resblocks.')[1].split('.')[0]) for k in d if k.startswith(pre+'transformer.resblocks'));s1=g.c(np.array([0,-1,3*hd and hd,W//hd],'i8'));s2=g.c(np.array([0,-1,W],'i8'));sc=g.c(np.array((W//hd)**-.5,'f4'));h=g.c(np.array(.5,'f4'));r2=g.c(np.array(2**-.5,'f4'));un=g.c(np.array(1,'f4'))
    for i in range(n):
        p=f'{pre}transformer.resblocks.{i}.';y=ln(g,x,p+'ln_1');w=np.split(d[p+'attn.in_proj_weight'],3);b=np.split(d[p+'attn.in_proj_bias'],3)
        q,k,v=[g.o('Transpose',g.o('Reshape',lin(g,y,w[j],b[j]),s1),perm=pm) for j,pm in((0,[0,2,1,3]),(1,[0,2,3,1]),(2,[0,2,1,3]))]
        a=g.o('Mul',g.o('MatMul',q,k),sc)
        if mask: a=g.o('Add',a,mask)
        y=g.o('Reshape',g.o('Transpose',g.o('MatMul',g.o('Softmax',a,axis=-1),v),perm=[0,2,1,3]),s2);x=g.o('Add',x,lin(g,y,d[p+'attn.out_proj.weight'],d[p+'attn.out_proj.bias']))
        y=lin(g,ln(g,x,p+'ln_2'),d[p+'mlp.c_fc.weight'],d[p+'mlp.c_fc.bias']);y=g.o('Mul',g.o('Mul',y,g.o('Add',g.o('Erf',g.o('Mul',y,r2)),un)),h);x=g.o('Add',x,lin(g,y,d[p+'mlp.c_proj.weight'],d[p+'mlp.c_proj.bias']))
    return x
def ecrit(g,f,i,o):
    g.n.append(H.make_node('Identity',[o],['e']));m=H.make_model(H.make_graph(g.n,'clip',[i],[H.make_tensor_value_info('e',T.FLOAT,[None,512])],list(g.i.values())),opset_imports=[H.make_opsetid('',17)]);m.ir_version=8;onnx.save(m,f)
g=G();x=g.o('Conv','x',g.c(d['visual.conv1.weight'].astype('f4')),kernel_shape=[16,16],strides=[16,16]);x=g.o('Transpose',g.o('Reshape',x,g.c(np.array([0,768,-1],'i8'))),perm=[0,2,1]);x=g.o('Concat',g.c(d['visual.class_embedding'].astype('f4').reshape(1,1,-1)),x,axis=1);x=ln(g,g.o('Add',x,g.c(d['visual.positional_embedding'].astype('f4')[None])),'visual.ln_pre')
x=tour(g,x,'visual.',768,12);x=g.o('Gather',x,g.c(np.array(0,'i8')),axis=1);x=g.o('MatMul',ln(g,x,'visual.ln_post'),g.c(d['visual.proj'].astype('f4')));ecrit(g,'img.onnx',H.make_tensor_value_info('x',T.FLOAT,[1,3,224,224]),x)
g=G();x=g.o('Add',g.o('Gather',g.c(d['token_embedding.weight'].astype('f4')),'t'),g.c(d['positional_embedding'].astype('f4')[None]));x=tour(g,x,'',512,8,g.c(np.triu(np.full((77,77),-1e9,'f4'),1)[None,None]));x=ln(g,x,'ln_final')
e=g.o('ArgMax','t',axis=1,keepdims=1);x=g.o('MatMul',g.o('Squeeze',g.o('GatherND',x,g.o('Concat',g.c(np.array([[0]],'i8')),e,axis=1)),g.c(np.array([],'i8'))) if 0 else g.o('GatherND',x,g.o('Concat',g.c(np.array([[0]],'i8')),e,axis=1)),g.c(d['text_projection'].astype('f4')));ecrit(g,'txt.onnx',H.make_tensor_value_info('t',T.INT64,[1,77]),x)
from onnxruntime.quantization import quantize_dynamic,QuantType
quantize_dynamic('img.onnx','img8.onnx',weight_type=QuantType.QUInt8,per_channel=False,op_types_to_quantize=['MatMul'],extra_options={'MatMulConstBOnly':True})
import os;print({f:os.path.getsize(f)//1000000 for f in('img.onnx','txt.onnx','img8.onnx')})
