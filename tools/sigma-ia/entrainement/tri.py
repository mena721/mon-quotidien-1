import sys,json
M=json.load(open('map.json'));k={m.encode() for m in M};N={b'/m/01g317':'x',b'/m/0k4j':'x',b'/m/0bt9lr':'x',b'/m/01yrx':'x',b'/m/01c648':'x',b'/m/04bcr3':'x',b'/m/025s3q0':'x',b'/m/03scnj':'x',b'/m/0c_jw':'x'}
f=open(sys.argv[1],'w');w=sys.stdin.buffer
for l in w:
    p=l.split(b',')
    if len(p)>3 and p[3][:1]==b'1' and (p[2] in k or p[2] in N): f.write(p[0].decode()+','+p[2].decode()+'\n')
