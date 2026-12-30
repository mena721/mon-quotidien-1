import sys,json;from PIL import Image,ImageDraw
n=sys.argv[1];K='aube matin midi gouter soir veille nuit fa fb'.split();c=json.load(open(f'monts/dw/{n}/ch.json'));C={'veille':'#24365f','nuit':'#101c33','fa':'#0a1120','fb':'#3a2018'}
w=800;h=round(w*c['r']);o=Image.new('RGB',(w*3,h*3))
for i,k in enumerate(K):
    a=Image.open(f's10/{n}/{k}.webp' if __import__('os').path.exists(f's10/{n}/{k}.webp') else f's8/{n}/{k}.webp').resize((w,h),1);b=Image.new('RGB',(w,h),C.get(k,'#8fb3d3'));b.paste(a,(0,0),a);d=ImageDraw.Draw(b);d.line([(x*w,y*h) for x,y in c['ch']],fill='#ff7a30',width=3) if i in(1,2,6) else 0;o.paste(b,(i%3*w,i//3*h))
o.save('n/pl.png');print(o.size,c['b'],c['ch'][0],c['sx'],c['sy'])
