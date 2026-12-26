import sys,json;sys.path.insert(0,'/tmp/t');sys.argv=['x','no']
from cscut import *
N={'fEAR':('fnatic','Fear_at_Stake_Pulse_Beat_I'),'Brain47':('Betclic','Brain_at_Journey_Winter_2026'),'Demho':('Betclic','Demho_at_CCT_Season_3_Global_Finals'),'ex1st':('Betclic','Ex1st_at_Stake_Pulse_Beat_I'),'Prism':('Betclic','Prism_at_Roman_Imperium_Cup_IV'),'Qlocuu':('Betclic','Qlocuu_at_Stake_Pulse_Beat_I'),'ewjerkz':('SAW','Ewjerkz_at_Roman_Imperium_Cup_VIII'),'krazy':('SAW','Krazy_at_Roman_Imperium_Cup_VIII'),'xeedo':('K27','Xeedo_at_PGL_Astana_2026')}
for n in('cool4st','sk0R','ROUX','fury5k','tikuak'):N[n]=('Chinggis Warriors',(n[0].upper()+n[1:] if n!='ROUX' else n)+'_at_PGL_Major_Singapore_2026')
N['Magisk']=('BC.Game','Magisk_at_PGL_Major_Singapore_2026');N['CacaNito']=('JiJieHao','CacaNito_at_Esports_World_Cup_2026_LCQ')
R=[]
for n,(t,f) in N.items():
  b,ok=bust('/tmp/t/lpn/'+f+'.jpg',ev=True);R.append((n,t,b,ok))
import pickle;pickle.dump(R,open('csn.pkl','wb'));sheet2(R,'csn.png',8,170)
W=Image.new('RGB',(1500,420));x=0
for f,b in (('Xeedo_at_PGL_Astana_2026',(200,150,600,467)),('CacaNito_at_Esports_World_Cup_2026_LCQ',(230,80,630,400)),('Magisk_at_PGL_Major_Singapore_2026',(220,60,560,330)),('Fury5k_at_PGL_Major_Singapore_2026',(230,60,560,330))):
  a=Image.open('lpn/'+f+'.jpg').convert('RGB');a=a.crop(b).resize((370,int(370*(b[3]-b[1])/(b[2]-b[0]))));W.paste(a,(x,0));x+=375
W.save('csz.png')
