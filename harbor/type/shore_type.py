"""Optional font maintenance. The shipping build uses the two checked-in WOFF files.
Run with fontTools and the Debian fonts-noto-cjk package when adding a new sign.
"""
import re
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter
base=Path(__file__).resolve().parent
letters=sorted(set(re.findall('[\u3400-\u9fff]', ''.join(p.read_text() for p in (base.parent/'src').glob('*.js')))))
for suffix in ('Serif','Sans'):
    original=Path('/usr/share/fonts/opentype/noto')/('Noto'+suffix+'CJK-Bold.ttc')
    face=TTFont(original,fontNumber=4,recalcTimestamp=False)
    assert face['name'].getDebugName(1)=='Noto '+suffix+' CJK HK'
    assert all(ord(g) in face.getBestCmap() for g in letters)
    op=Options()
    op.hinting=False
    op.layout_features=[]
    op.name_IDs=[0,1,2,3,4,5,6,13,14]
    sub=Subsetter(options=op)
    sub.populate(text=''.join(letters))
    sub.subset(face)
    name='Shore'+suffix
    for k,value in [(1,name),(3,name+'-22'),(4,name+' Bold'),(6,name+'-Bold')]:
        face['name'].removeNames(nameID=k)
        face['name'].setName(value,k,3,1,1033)
    cff=face['CFF '].cff
    top=cff.topDictIndex[0]
    cff.fontNames[0]=name+'-Bold'
    top.FullName=name+' Bold'
    top.FamilyName=name
    face.flavor='woff'
    face.save(base/(name+'.woff'))
    print(name,len(letters))
