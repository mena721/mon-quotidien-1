# otf vers ttf, pour que le PDF contienne de vraies polices et pas des dessins
import sys,os,glob
from fontTools.ttLib import TTFont,newTable
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
d,o=sys.argv[1:3];os.makedirs(o,exist_ok=True)
for n in "lmroman10-regular lmroman10-bold lmroman10-italic lmroman10-bolditalic lmromancaps10-regular lmroman17-regular lmmonolt10-regular lmmonolt10-bold".split():
    f=TTFont(f'{d}/{n}.otf');gs=f.getGlyphSet();G={}
    for g in f.getGlyphOrder():
        p=TTGlyphPen(gs);gs[g].draw(Cu2QuPen(p,.5,reverse_direction=True));G[g]=p.glyph()
    f['loca']=newTable('loca');t=f['glyf']=newTable('glyf');t.glyphOrder=f.getGlyphOrder();t.glyphs=G
    c=f.getBestCmap()
    if 0xa0 in c and 32 in c:f['hmtx'][c[0xa0]]=f['hmtx'][c[32]]
    m=f['maxp'];m.tableVersion=0x10000
    for k in 'maxZones maxTwilightPoints maxStorage maxFunctionDefs maxInstructionDefs maxStackElements maxSizeOfInstructions maxComponentElements'.split():setattr(m,k,0)
    m.maxZones=1;m.maxComponentDepth=0;del f['CFF ']
    if 'VORG' in f:del f['VORG']
    f['post'].formatType=2.0;f['post'].extraNames=[];f['post'].mapping={};f.sfntVersion='\0\1\0\0';f.save(f'{o}/{n}.ttf');print(n)
