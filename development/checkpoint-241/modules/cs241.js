/* CS Manager: economia do CS2 decidida pelo time, equipamento de quem sobrevive, leitura do rival à vista e dificuldade. */
(function(){
if(typeof csRound15!=='function')return;
const AR=k=>k>0?1000:650,RIF=2850,CHEIO=RIF+1000+300,E=esc,vazio=()=>({a:false,k:false,u:[false,false,false,false]}),soma=a=>a.reduce((x,y)=>x+y,0),D$=n=>'$'+Math.round(n).toLocaleString('pt-BR');
const pistol=t=>t===0||t===12,extra=t=>t>=24&&(t-24)%3===0,own=(d,s,i)=>d.loadout[s][i].own||vazio();
/* o que o jogador já tem (own) não é cobrado de novo; carry -1 = valor total do equipamento */
csCost15=function(k,carry=0){const o=carry===-1?vazio():k.own||vazio();return (k.kit===carry?0:CS_KITS15[k.kit][1])+(k.armor&&!o.a?AR(k.kit):0)+(k.kitDefuse&&!o.k?400:0)+k.utility.reduce((a,v,i)=>a+(v&&!o.u[i]?CS_UTILITY15[i][1]:0),0)};
const falta=(d,s,i)=>(d.carry[s][i]>=2?0:RIF)+(own(d,s,i).a?0:1000)+300;
/* decisão de compra: 0 economiza, 1 força, 2 completa */
function decide(m,s){const d=m.cs15,t=m.turn,C=d.credits[s],caixa=soma(C),precisa=soma([0,1,2,3,4].map(i=>falta(d,s,i))),perde=lossBonus071(Math.min(5,(d.streak[s]||0)+1)),ult=d.rounds.at(-1),ganhou=ult&&ult.winner===s,med=caixa/5;
 if(pistol(t))return {t:1,k:'pistol',why:'Round de pistola: colete e granadas.'};
 if(extra(t)||caixa>=precisa)return {t:2,k:'cheia',why:ganhou||caixa>precisa*1.25?'O caixa paga rifle, colete e granadas para todos.':'Dá para armar o time inteiro neste round.'};
 if((t===1||t===13)&&ganhou)return {t:1,k:'smg',why:'Pistol vencido: SMG e colete contra um rival sem dinheiro.'};
 if(t===11||t===23)return {t:1,k:'ult',why:'Último round da metade: guardar dinheiro não adianta.'};
 if(m.score[1-s]>=12)return {t:1,k:'mp',why:'O rival pode fechar o mapa: é gastar tudo.'};
 const depois=med+perde;
 const folga=depois-CHEIO;
 if(folga>=700)return {t:1,k:'meia',teto:Math.round(folga),why:'SMG ou pistola com colete, gastando até '+D$(folga)+' cada. Se perderem, ainda dá para comprar tudo no próximo round.'};
 if(depois>=CHEIO*.97)return {t:0,k:'eco',why:'Guardando agora, no próximo round cada um terá cerca de '+D$(depois)+' e dá para comprar tudo.'};
 return {t:1,k:'forca',why:'Nem economizando daria compra completa no próximo round. Melhor forçar agora.'}}
/* quem tem sobra compra a arma de quem não tem */
function drop(d,s){for(let n=0;n<8;n++){const f=[0,1,2,3,4].map(i=>d.credits[s][i]-falta(d,s,i)),p=f.indexOf(Math.min(...f)),r=f.indexOf(Math.max(...f));if(f[p]>=0||f[r]<=0)break;const v=Math.min(-f[p],f[r]);if(v<50)break;d.credits[s][r]-=v;d.credits[s][p]+=v}}
function awper(s){if(s)return 4;const i=esPlayers().findIndex(p=>(typeof role47==='function'?role47(p):p.role)==='AWP');return i<0?4:i}
function monta(m,s,t,teto=1e9){const d=m.cs15,ct=csSideRound15(m)===(s?0:1),pis=pistol(m.turn);if(t===2)drop(d,s);
 return [0,1,2,3,4].map(i=>{const cash=Math.min(d.credits[s][i],teto),c=d.carry[s][i],o=own(d,s,i),v={kit:c,armor:o.a,utility:o.u.slice(),kitDefuse:ct&&o.k,own:o},cabe=()=>csCost15(v,c)<=cash,poe=f=>{const a=JSON.stringify(v);f();if(!cabe())Object.assign(v,JSON.parse(a))};
  if(t===0){if(c>=2)poe(()=>v.armor=true);return v}
  if(pis){if(i%2===0)poe(()=>v.armor=true);else{poe(()=>v.utility[1]=true);poe(()=>v.utility[0]=true);if(ct)poe(()=>v.kitDefuse=true)}return v}
  if(c<2){if(t===2&&i===awper(s)&&cash>=4750+1000)v.kit=3;else if(cash>=RIF+(o.a?0:1000)||t===2&&cash>=RIF)v.kit=2;else if(c<1&&cash>=1200)v.kit=1}
  else if(t===2&&c===2&&i===awper(s)&&cash>=4750+1500)v.kit=3;
  if(teto<1e9&&c<1&&cash<2200)v.kit=c; // parcial curta: colete vale mais que SMG sem colete
  if(v.kit!==c&&!cabe())v.kit=c;
  poe(()=>v.armor=true);if(ct&&i%2===0)poe(()=>v.kitDefuse=true);for(const j of [1,0,3,2])poe(()=>v.utility[j]=true);return v})}
csAutoLoad15=function(m,buy){m.cs15.loadout[0]=monta(m,0,buy);m.cs15.manual=true;(m.cs15.sg241??={}).c=buy};
window.rival241=m=>{const q=decide(m,1);return monta(m,1,q.t,q.teto)};
/* fim do round: sobrevivente leva arma, colete, kit e granadas que sobraram */
window.guarda241=function(m,vivos,reason){const d=m.cs15,L=d.loadout,zera=m.turn===12||m.turn>=24&&(m.turn-24)%3===0,atk=side50(d.side,m.turn-1),h=(d.at241??=[]);h.push({eu:atk===0,site:d.site,p:m.plan,w:d.rounds.length?0:0});if(h.length>30)h.shift();
 return matrix10((s,i)=>{const v=L[s][i],vivo=!zera&&vivos(s).includes(i),o=vivo?{a:!!v.armor&&d.hp[s][i]>0,k:!!v.kitDefuse,u:v.utility.slice()}:vazio();return {kit:d.carry[s][i],armor:o.a,utility:o.u.slice(),kitDefuse:o.k,own:o}})};
/* posicionamento: o seu time usa a mesma distribuição que o rival usa */
const DEF=[[0,0,0,1,2],[0,1,1,1,2],[0,1,2,2,2]];
csPlan15=function(i){const m=es.match;if(!m?.cs15||m.phase!=='prepare'||!ix7(i,3))return;poePlano(m,i);esSave();esDraw()};
function poePlano(m,i){m.cs15.plan=i;m.cs15.calls=csSideRound15(m)===0?[0,1,2,3,4].map(k=>k===4?(i===1?0:(i+2)%3):i):DEF[i].slice()}
/* o rival só se adianta quando você repete o ataque, e isso aparece na tela */
const NP=['A','Meio','B'],seguidos=m=>{const h=(m.cs15.hist35||[]).filter(x=>x.atk===0);let n=0;for(let k=h.length-1;k>=0&&h[k].plan===h.at(-1).plan;k--)n++;return {n,p:h.at(-1)?.plan}};
ai35=function(m,atk,plan){const d=m.cs15,h=(d.hist35||=[]);let r;
 if(atk===0){const q=seguidos(m),conf=(q.n>=4?.55:q.n===3?.45:q.n===2?.3:0)*(d.timeoutBoost?.5:1);r=Math.random()<conf?q.p:rnd(0,2)}
 else{const c=[0,1,2].map(z=>(d.calls||[]).filter(x=>x===z).length),fraco=c[0]===c[2]?(chance6(.5)?0:2):c[0]<c[2]?0:2;r=Math.random()<.4?fraco:rnd(0,2)}
 h.push({atk,plan,ai:r});if(h.length>30)h.shift();return r};
function sugere(m){const d=m.cs15;if(csSideRound15(m)===0){const q=seguidos(m),L=[0,1,2].filter(p=>!(q.n>=2&&p===q.p));return L[rnd(0,L.length-1)]}
 const v=(d.at241||[]).filter(x=>!x.eu).slice(-4),a=v.filter(x=>x.site==='A').length,b=v.length-a;return v.length>=3&&a>=b+2?0:v.length>=3&&b>=a+2?2:1}
function prep(m){const d=m.cs15;if(!d||m.done||m.phase!=='prepare')return;const q=decide(m,0);d.sg241={n:m.turn,k:q.k,t:q.t,why:q.why,c:q.t};d.loadout[0]=monta(m,0,q.t,q.teto);d.manual=true;poePlano(m,sugere(m))}
window.prep241=prep;
const bg=csBeginMap15;csBeginMap15=function(){const r=bg.apply(this,arguments);const m=es?.match;if(m?.cs15&&m.turn===0&&!m.cs15.sg241){prep(m);esSave();esDraw()}return r};
/* dificuldade */
const DIF=[['Fácil',.035],['Normal',.008],['Difícil',-.015]];window.dif241=()=>DIF[es.dif241??1][1];
window.setDif241=v=>{es.dif241=clamp(+v||0,0,2);esSave();esDraw()};
/* painel do round */
const dk=dock35;dock35=function(m){const d=m.cs15;if(d.sg241?.n!==m.turn)prep(m);const g=d.sg241,side=csSideRound15(m),gasto=soma(d.loadout[0].map((k,i)=>csCost15(k,d.carry[0][i]))),sobra=soma(d.credits[0])-gasto,r=decide(m,1),NB=['Eco','Forçada','Completa'],q=seguidos(m),v=(d.at241||[]).filter(x=>!x.eu).slice(-4).map(x=>x.site);
 let h=dk.apply(this,arguments).replace(/(<small>Compra<\/small><div class="seg35">)([\s\S]*?)(<\/div>)/,(x,a,b,c)=>a+NB.map((n,i)=>btn35(n,'csBuyTeam15('+i+')',g.c===i?'on':'')).join('')+btn35('Individual','UI35.buy=true;esDraw()')+c);
 h=h.replace(/<em>\$[^<]*<\/em>/,'<em title="Caixa do time depois da compra">'+D$(sobra)+' sobra</em>');
 const eles={pistol:'pistola',smg:'SMG e colete',cheia:'compra completa',eco:'economizando',ult:'gastando tudo',mp:'gastando tudo',forca:'forçando',meia:'compra parcial'}[r.k];
 const plano=side===0?(q.n>=2?'Vocês foram '+(q.p===1?'pelo Meio':'para '+NP[q.p])+' '+q.n+' vezes seguidas: o rival tende a reforçar esse lado.':'Varie os ataques: repetir o mesmo faz o rival se adiantar.'):v.length?'Últimos ataques deles: '+v.join(', ')+'.':'Ainda sem leitura dos ataques deles.';
 return '<div class="lr241"><p><b>Compra: '+({pistol:'pistola',meia:'parcial'}[g.k]||NB[g.t].toLowerCase())+'</b> '+E(g.why)+(g.c!==g.t?' <em>Você escolheu '+NB[g.c].toLowerCase()+'.</em>':'')+'</p><p><b>Rival: '+eles+'</b> '+plano+'</p><label>Dificuldade<select onchange="setDif241(this.value)">'+DIF.map((x,i)=>'<option value="'+i+'" '+(i===(es.dif241??1)?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></label></div>'+h};
window.cs241={decide,monta,drop,prep,seguidos,CHEIO};
})();
