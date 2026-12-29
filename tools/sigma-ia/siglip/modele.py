# SigLIP 2 ViT-B/16 224 (Google, Apache 2.0) : reconstruit en torch à partir des poids officiels big_vision
import numpy as np, torch, torch.nn as nn, torch.nn.functional as F
class Att(nn.Module):
    def __init__(s, d, h): super().__init__(); s.h = h; s.q = nn.Linear(d, d); s.k = nn.Linear(d, d); s.v = nn.Linear(d, d); s.o = nn.Linear(d, d)
    def forward(s, x, y=None):
        y = x if y is None else y; f = lambda a: a.view(a.shape[0], a.shape[1], s.h, -1).transpose(1, 2)
        z = F.scaled_dot_product_attention(f(s.q(x)), f(s.k(y)), f(s.v(y))); return s.o(z.transpose(1, 2).flatten(2))
class Mlp(nn.Module):
    def __init__(s, d, m): super().__init__(); s.a = nn.Linear(d, m); s.b = nn.Linear(m, d)
    def forward(s, x): return s.b(F.gelu(s.a(x), approximate='tanh'))
class Bloc(nn.Module):
    def __init__(s, d, m, h): super().__init__(); s.n1 = nn.LayerNorm(d, 1e-6); s.at = Att(d, h); s.n2 = nn.LayerNorm(d, 1e-6); s.ml = Mlp(d, m)
    def forward(s, x): x = x + s.at(s.n1(x)); return x + s.ml(s.n2(x))
class Tete(nn.Module):
    def __init__(s, d, m, h): super().__init__(); s.p = nn.Parameter(torch.zeros(1, 1, d)); s.at = Att(d, h); s.n = nn.LayerNorm(d, 1e-6); s.ml = Mlp(d, m)
    def forward(s, x): y = s.at(s.p.expand(x.shape[0], -1, -1), x); return (y + s.ml(s.n(y)))[:, 0]
class Oeil(nn.Module):
    def __init__(s, d=768, n=12, m=3072, h=12, p=16, g=14):
        super().__init__(); s.e = nn.Conv2d(3, d, p, p); s.pos = nn.Parameter(torch.zeros(1, g*g, d)); s.b = nn.ModuleList(Bloc(d, m, h) for _ in range(n)); s.n = nn.LayerNorm(d, 1e-6); s.t = Tete(d, m, h)
    def tronc(s, x, a=0, z=None):
        if a == 0: x = s.e(x).flatten(2).transpose(1, 2) + s.pos
        for b in s.b[a:z]: x = b(x)
        return x
    def forward(s, x): return s.t(s.n(s.tronc(x)))
class Mots(nn.Module):
    def __init__(s, d=768, n=12, m=3072, h=12, V=256000, L=64):
        super().__init__(); s.e = nn.Embedding(V, d); s.pos = nn.Parameter(torch.zeros(1, L, d)); s.b = nn.ModuleList(Bloc(d, m, h) for _ in range(n)); s.n = nn.LayerNorm(d, 1e-6); s.o = nn.Linear(d, d)
    def forward(s, t):
        x = s.e(t) + s.pos
        for b in s.b: x = b(x)
        return s.o(s.n(x)[:, -1])
def charge(f='b16.npz', mots=True):
    z = np.load(f); T = lambda a: torch.from_numpy(np.array(a, 'f4'))
    def lin(l, w, b): l.weight.data = T(w).T.contiguous(); l.bias.data = T(b)
    def att(a, g):
        for n, l in (('query', a.q), ('key', a.k), ('value', a.v)): w = g(n+'/kernel'); lin(l, w.reshape(w.shape[0], -1), g(n+'/bias').reshape(-1))
        w = g('out/kernel'); lin(a.o, w.reshape(-1, w.shape[-1]), g('out/bias'))
    def ln(l, g, p): l.weight.data = T(g(p+'/scale')); l.bias.data = T(g(p+'/bias'))
    def blocs(B, p):
        c = {k[len(p):]: z[k] for k in z.files if k.startswith(p)}
        for i, b in enumerate(B):
            g = lambda k: c[k][i]
            ln(b.n1, g, 'LayerNorm_0'); ln(b.n2, g, 'LayerNorm_1'); att(b.at, lambda k: g('MultiHeadDotProductAttention_0/'+k))
            for j, l in ((0, b.ml.a), (1, b.ml.b)): lin(l, g(f'MlpBlock_0/Dense_{j}/kernel'), g(f'MlpBlock_0/Dense_{j}/bias'))
    P = 'params/img/'; o = Oeil(); o.e.weight.data = T(z[P+'embedding/kernel']).permute(3, 2, 0, 1).contiguous(); o.e.bias.data = T(z[P+'embedding/bias']); o.pos.data = T(z[P+'pos_embedding'])
    blocs(o.b, P+'Transformer/encoderblock/'); g = lambda k: z[P+k]; ln(o.n, g, 'Transformer/encoder_norm')
    M = P+'MAPHead_0/'; g = lambda k: z[M+k]; o.t.p.data = T(g('probe')); att(o.t.at, lambda k: g('MultiHeadDotProductAttention_0/'+k)); ln(o.t.n, g, 'LayerNorm_0')
    for j, l in ((0, o.t.ml.a), (1, o.t.ml.b)): lin(l, g(f'MlpBlock_0/Dense_{j}/kernel'), g(f'MlpBlock_0/Dense_{j}/bias'))
    if not mots: return o.eval()
    P = 'params/txt/'; t = Mots(); t.e.weight.data = T(z[P+'Embed_0/embedding']); t.pos.data = T(z[P+'pos_embedding']); blocs(t.b, P+'Encoder_0/encoderblock/'); g = lambda k: z[P+k]; ln(t.n, g, 'Encoder_0/encoder_norm'); lin(t.o, g('head/kernel'), g('head/bias'))
    return o.eval(), t.eval(), float(np.exp(z['params/t'].reshape(-1)[0])), float(z['params/b'].reshape(-1)[0])
