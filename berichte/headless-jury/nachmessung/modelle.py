A={'einfach':(14,4,476),'eingabe':(4,6,1117),'overlay':(5,4,806),'struktur':(9,3,490),'sammlung':(2,7,1487),'datum':(1,1,302),'ruhe':(15,22,2857)}
M={'react-aria':{'einfach':86,'eingabe':229,'overlay':37,'struktur':77,'sammlung':102,'datum':205},
   'lion':{'einfach':88,'eingabe':239,'overlay':50,'struktur':96,'sammlung':131,'datum':195},
   'ark':{'einfach':78,'overlay':46,'struktur':78,'sammlung':132,'datum':228},
   'base-ui':{'einfach':78,'overlay':48,'struktur':78,'sammlung':132}}
ein=round((229*10+239*10)/2)  # 2340
ruhe_ad=round(2857*15/22)
def mod(lib,variant):
  t=0
  for art,(a,e,F) in A.items():
    n=a+e; m=M[lib].get(art)
    if art=='ruhe':
      t+= F + (ruhe_ad if variant!='C' else 15*M[lib]['einfach']); continue
    if m is None:
      t+= ein if art=='eingabe' else F  # datum fehlt -> KoliBri-Eigenbau
      continue
    if variant=='B' and art in ('einfach','overlay','struktur','sammlung'):
      t+= m*a + F
    else: t+= m*n
  return t
fink=7535
for v in 'ABC':
  r={l:mod(l,v) for l in M}; print(v,r,'min',min(r.values())-fink,'max',max(r.values())-fink)
print('mit Fink-Overrides +173 auf KoliBri-Seite:', fink+173)
