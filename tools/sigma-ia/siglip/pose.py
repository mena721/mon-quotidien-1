# range le modèle et les tables dans l'appli
import os,shutil
D='revisions/sigma/ia/';b=open('img8c.onnx','rb').read();n=20000000
for i in range(5): open(f'{D}sig-{i}.bin','wb').write(b[i*n:(i+1)*n])
assert 4*n<len(b)<=5*n
for f in ('tete2.bin','mots2.bin','mots2.json','passe.bin'): shutil.copy(f,D+f)
l=['oeil4.js','tete2.bin','passe.bin','mots2.bin','mots2.json','ort.wasm.min.mjs','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm'];print(len(b),sum(os.path.getsize(D+f) for f in l),len(b)+sum(os.path.getsize(D+f) for f in l))
