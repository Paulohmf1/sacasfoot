"""Tradução de posições (Wikipédia/Wikidata em inglês) para as vagas do Placar. Só posições específicas viram vaga."""
import re
SEC={'G':['GOL'],'D':['LD','ZAG','LE'],'M':['VOL','MC','MEI','MD','ME'],'F':['PD','CA','PE']}
FJ={'GK':'GOL','RB':'LD','LB':'LE','RWB':'LD','LWB':'LE','CB':'ZAG','SW':'ZAG','DM':'VOL','CM':'MC','AM':'MEI','RM':'MD','LM':'ME','RW':'PD','LW':'PE','RF':'PD','LF':'PE','CF':'CA','SS':'CA'}
def wd_slots(labels):
  s=set()
  L=[]
  for x in labels:L+=re.split(r'\s*(?:,|/|<br\s*/?>|;|\band\b|\bor\b|\n)\s*',x)
  for p in L:
    p=p.lower().strip()
    if not p or '=' in p or '{{' in p:continue
    if 'goalkeeper' in p:s.add('GOL')
    elif re.search(r'left[- ](back|wing[- ]back|defender|full)',p):s.add('LE')
    elif re.search(r'right[- ](back|wing[- ]back|defender|full)',p):s.add('LD')
    elif 'full-back' in p or 'fullback' in p or 'wing-back' in p or 'wing back' in p:s|={'LD','LE'}
    elif any(k in p for k in ['centre-back','center-back','center back','centre back','central defender','sweeper','libero','stopper']):s.add('ZAG')
    elif 'centre half' in p or 'centre-half' in p or 'center half' in p or 'center-half' in p:s.add('ZAG')
    elif 'inside forward' in p or 'inside left' in p or 'inside right' in p or 'inside-forward' in p:s.add('MEI')
    elif 'defensive midfield' in p or 'holding midfield' in p or 'half-back' in p or 'half back' in p or 'wing half' in p or 'wing-half' in p or 'left half' in p or 'right half' in p or 'left-half' in p or 'right-half' in p or 'halfback' in p:s.add('VOL')
    elif 'central midfield' in p or 'box-to-box' in p:s.add('MC')
    elif 'attacking midfield' in p or 'playmaker' in p:s.add('MEI')
    elif 'left midfield' in p:s.add('ME')
    elif 'right midfield' in p:s.add('MD')
    elif 'wide midfield' in p:s|={'MD','ME'}
    elif 'left wing' in p or 'outside left' in p or 'outside-left' in p:s.add('PE')
    elif 'right wing' in p or 'outside right' in p or 'outside-right' in p:s.add('PD')
    elif 'outside forward' in p:s|={'PD','PE'}
    elif 'winger' in p:s|={'PD','PE'}
    elif any(k in p for k in ['centre-forward','center forward','centre forward','striker','second striker','inside forward','false nine','target man']):s.add('CA')
  return s
PROJ={'PD':'MD','PE':'ME','MD':'PD','ME':'PE','MEI':'CA','CA':'MEI'}
