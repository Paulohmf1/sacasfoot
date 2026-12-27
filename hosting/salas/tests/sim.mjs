// Simulação do servidor de salas sem a Cloudflare: 2 humanos + bots, leilão, mercado, escalação e campeonato.
import fs from 'fs';
const src=fs.readFileSync(new URL('../worker.js',import.meta.url),'utf8').replace('import { DurableObject } from "cloudflare:workers";','class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}');
fs.writeFileSync('/tmp/w_test.mjs',src);const {Sala}=await import('/tmp/w_test.mjs');
const store=new Map(),ctx={storage:{get:async k=>store.get(k),put:async(k,v)=>store.set(k,JSON.parse(JSON.stringify(v))),setAlarm:async()=>{},deleteAll:async()=>store.clear()},blockConcurrencyWhile:f=>f()};
let T=Date.now();Date.now=()=>T;const timers=[];globalThis.setInterval=(f,ms)=>{const t={f,ms,next:T+ms,iv:1};timers.push(t);return t};globalThis.clearInterval=t=>{if(t)t.dead=1};globalThis.setTimeout=(f,ms)=>{const t={f,ms,next:T+ms};timers.push(t);return t};globalThis.clearTimeout=t=>{if(t)t.dead=1};
const run=ms=>{const end=T+ms;while(true){const live=timers.filter(t=>!t.dead).sort((a,b)=>a.next-b.next);const t=live[0];if(!t||t.next>end)break;T=t.next;if(t.iv)t.next+=t.ms;else t.dead=1;t.f()}T=end};
const D=new Sala(ctx,{});await D.ready;await D.criar('leilao','ABCDEF');
const msgs={a:[],b:[]};const sock=who=>({send:s=>msgs[who].push(JSON.parse(s)),close(){}});
D.S.people.push({pid:'aaaaaaaa1',nome:'Paulo',on:true},{pid:'bbbbbbbb2',nome:'Amigo',on:true});D.S.host='aaaaaaaa1';D.socks.set(sock('a'),'aaaaaaaa1');D.socks.set(sock('b'),'bbbbbbbb2');
D.onMsg('aaaaaaaa1',{t:'cfg',cfg:{league:'bra',size:5,format:'ambos',bots:4,market:'sim',overall:'show'}});
const F5={'2-1-1':['GOL','DEF','DEF','MEI','ATA'],'1-2-1':['GOL','DEF','MEI','MEI','ATA']},POS={GOL:'G',DEF:'D',MEI:'M',ATA:'F'},fit=g=>g==='G'?['GOL']:g==='D'?['DEF']:g==='M'?['MEI','ATA']:['ATA','MEI'];
const P=JSON.parse(fs.readFileSync('/tmp/pools110.json','utf8')).bra.map(([n,t])=>({n,t,g:'GDMF'[Math.floor(Math.random()*4)],r:60+Math.floor(Math.random()*30)}));
const lots=P.slice(0,40).map(p=>({...p,fit:fit(p.g)})),filler=P.slice(40,90).map(p=>({...p,fit:fit(p.g)}));
D.onMsg('aaaaaaaa1',{t:'start',lots,filler,forms:F5,pos:POS});
let g=0;while(D.S.phase==='auction'&&g++<3000){run(500);const L=D.S.lot;if(L&&!L.sold&&Math.random()<.2)D.onMsg('aaaaaaaa1',{t:'bid',v:L.price+1})}
console.log('fase',D.S.phase,'times',D.S.parts.map(p=>[p.name,p.budget,p.xi.filter(Boolean).length,p.auto?'auto':'']));
// mercado: Paulo propõe troca ao Amigo, Amigo aceita
const me=D.S.parts[0],fr=D.S.parts[1];const ka=me.xi.findIndex((x,k)=>x&&D.fits(D.slots(fr)[k],x)&&D.fits(D.slots(me)[k],fr.xi[k]));
D.onMsg('aaaaaaaa1',{t:'offer',b:1,ka,kb:ka,cash:0});const off=D.S.offers[0];console.log('oferta',off&&off.txt);if(off)D.onMsg('bbbbbbbb2',{t:'answer',id:off.id,ok:true});console.log('negócios',D.S.deals.slice(0,2));
D.onMsg('aaaaaaaa1',{t:'ready',v:true});D.onMsg('bbbbbbbb2',{t:'ready',v:true});console.log('após mercado',D.S.phase);
D.onMsg('aaaaaaaa1',{t:'style',s:'Ofensivo'});D.onMsg('aaaaaaaa1',{t:'ready',v:true});D.onMsg('bbbbbbbb2',{t:'ready',v:true});console.log('fase',D.S.phase);
D.onMsg('aaaaaaaa1',{t:'tac',a:'lat',m:'alta'});if(D.S.parts[0].tac.a!=='lat')throw new Error('tática');
run(900000);const lvs=msgs.a.filter(m=>m.t==='lv');const ht=lvs.some(m=>m.live.ht),pk=D.S.rounds.some(r=>r.res&&r.res.some(x=>x[2]));console.log('ao vivo',lvs.length,'intervalo',ht,'pênaltis',pk,'pênalti em pontos corridos',D.S.rounds.some(r=>!r.ko&&r.res&&r.res.some(x=>x[2])));if(!ht||D.S.phase!=='done')throw new Error('campeonato ao vivo');if(D.S.rounds.some(r=>!r.ko&&r.res&&r.res.some(x=>x[2])))throw new Error('pênalti em pontos corridos');console.log('fim',D.S.phase,'campeão',D.S.parts[D.S.champ]?.name,'rodadas',D.S.rounds.length,'msgs',msgs.a.length,'tamanho',JSON.stringify(msgs.a.at(-1)).length);
if(D.S.phase!=='done'||!D.S.parts.every(p=>p.xi.filter(Boolean).length===5))process.exit(1);console.log('OK servidor de salas');
