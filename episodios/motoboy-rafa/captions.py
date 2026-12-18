import json, re
segs=json.load(open('work/words.json'))
W=[{'w':w['w'].strip(),'s':w['s'],'e':w['e']} for s in segs for w in s['words']]
# merge split numbers: "4"+".800", "10"+",5"+"%", "25"+"%"
out=[]
i=0
while i<len(W):
    w=dict(W[i])
    while i+1<len(W) and re.match(r'^[.,%]', W[i+1]['w']) :
        w['w']+=W[i+1]['w']; w['e']=W[i+1]['e']; i+=1
    out.append(w); i+=1
fix={'Nade':'Neide','CNPosha,':'CNPJ,','nano-empreendedor.':'nanoempreendedor.','para':'pra','está':'tá','PIX,':'Pix,','Motoboy,':'motoboy,','Motoboy':'motoboy'}
res=[]
for k,w in enumerate(out):
    t=w['w']
    t=fix.get(t,t)
    t=t.replace('-empreendedor','empreendedor')
    core=re.sub(r'[.,?]$','',t); punct=t[len(core):]
    money={'4.800':'R$ 4.800','57.600':'R$ 57.600','55.000':'R$ 55 mil','14.400':'R$ 14.400','220.000':'R$ 220 mil'}
    if core in money: t=money[core]+punct
    if core=='500':
        t='R$ 500'+punct
    res.append({'t':t,'s':w['s'],'e':w['e']})
# drop "reais" after R$ 500, merge "nano"+"empreendedor"
fin=[]
for w in res:
    if w['t'].startswith('reais') and fin and fin[-1]['t'].startswith('R$ 500'):
        fin[-1]['e']=w['e']; continue
    if fin and fin[-1]['t']=='pra' and w['t']=='o':
        fin[-1]['t']='pro'; fin[-1]['e']=w['e']; continue
    if fin and fin[-1]['t']=='nano':
        fin[-1]['t']='nano'+w['t']; fin[-1]['e']=w['e']; continue
    fin.append(w)
fin[0]['t']='Motoboy'
# capitalize sentence starts after . ? and first of last hook
for k in range(1,len(fin)):
    if re.search(r'[.?]$',fin[k-1]['t']): fin[k]['t']=fin[k]['t'][0].upper()+fin[k]['t'][1:]
# chunk into 1-3 words, break on punctuation or gap
chunks=[];cur=[]
for w in fin:
    if cur and (len(cur)>=3 or re.search(r'[.,?]$',cur[-1]['t']) or w['s']-cur[-1]['e']>0.35 or sum(len(x['t']) for x in cur)+len(w['t'])>16):
        chunks.append(cur);cur=[]
    cur.append(w)
chunks.append(cur)
C=[]
for c in chunks:
    C.append({'s':round(c[0]['s']-0.05,2),'e':round(c[-1]['e']+0.05,2),'words':[{'t':re.sub(r'[,]$','',x['t']).rstrip('.') if not x['t'].endswith('?') else x['t'],'s':round(x['s'],2)} for x in c]})
for a,b in zip(C,C[1:]): a['e']=min(max(a['e'],a['s']+0.4),b['s'])
json.dump(C,open('app/src/captions.json','w'),ensure_ascii=False,indent=0)
for c in C: print(f"{c['s']:6.2f} {' '.join(x['t'] for x in c['words'])}")
