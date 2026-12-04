import csv,io,re,json
import os
U=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','fuentes','quran')+'/'
def rows(fn):
    t=open(U+fn,encoding='utf8').read()
    i=t.index('id,sura,aya,translation')
    return list(csv.DictReader(io.StringIO(t[i:])))
def hafs():
    r=list(csv.DictReader(open(U+'hafsData_v18.csv',encoding='utf8')))
    return {(int(x['sora']),int(x['aya_no'])):x for x in r}
H=hafs()
ES={(int(x['sura']),int(x['aya'])):x['translation'] for x in rows('spanish_garcia_v1.0.2.csv')}
EN={(int(x['sura']),int(x['aya'])):x['translation'] for x in rows('english_hilali_khan_v1.1.3.csv')}
FR={(int(x['sura']),int(x['aya'])):x['translation'] for x in rows('french_rashid_v1.0.3.csv')}
def clean(s,es=False):
    s=re.sub(r'\s*\[\d+\]','',s)
    if es: s=re.sub(r'^\d+\.\s*','',s)
    return s.strip()
if __name__=='__main__':
    print(len(H),len(ES),len(EN),len(FR))
    for k in [(26,80),(1,1),(2,255)]: print(k,H[k]['aya_text'],'|',clean(ES[k],True),'|',clean(EN[k]),'|',clean(FR[k]))
