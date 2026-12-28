"""2.0.24 — posição pela introdução do artigo da Wikipédia em inglês ("played as a striker"), lida em 27/12/2026 pelo navegador do Paulo.
Usada só quando a caixa de informações e a Wikidata não detalham (diziam só Forward/Midfielder/Defender)."""
import re
from posmap220 import wd_slots
PAT=re.compile(r"\b(?:play(?:ed|s|ing)?|operat(?:ed|es|ing)|deployed|featur(?:ed|es|ing)|us(?:ed|ually)|line[sd]? up|start(?:ed|ing))\b[^.;]{0,40}?\bas (?:an? |the )?([^.;()\[\]]{3,90})",re.I)
ROLE=re.compile(r"\b(?:centre[- ]forward|center[- ]forward|striker|second striker|left[- ]winger|right[- ]winger|winger|outside[- ](?:left|right)|inside[- ](?:left|right|forward)|centre[- ]back|center[- ]back|left[- ]back|right[- ]back|full[- ]back|wing[- ]back|sweeper|defensive midfielder|central midfielder|attacking midfielder|playmaker|wing[- ]half|left[- ]half|right[- ]half|half[- ]back)\b",re.I)
def ex_slots(txt):
  if not txt:return set()
  t=re.sub(r'\([^)]*\)','',txt)
  sents=re.split(r'(?<=[a-z0-9\)])\.\s',t)[:3]
  out=set()
  for s in sents:
    for m in PAT.finditer(s):
      ph=re.split(r'\b(?:for|with|at|in|before|until|during|who|which|from|and later|but)\b',m.group(1))[0]
      out|=wd_slots([ph])
    if out:return out
  # sem "jogou como": função citada direto na primeira frase ("is a Belgian striker")
  for r in ROLE.findall(sents[0] if sents else ''):out|=wd_slots([r])
  return out
if __name__=='__main__':
  for x in ['Erwin Vandenbergh (born 26 January 1959) is a Belgian retired professional footballer who played as a striker.','X is a Brazilian former footballer who played as a left winger or forward for Santos.','Y is a former Italian footballer, who played as a midfielder.','Z is an English former footballer and manager who played as a centre-forward and later as a central defender.','W was an Argentine striker who won the cup.']:print(ex_slots(x))
