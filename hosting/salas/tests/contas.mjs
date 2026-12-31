// 2.0.24: contas, níveis, votos com conta e painel, sem a Cloudflare (objetos simulados; ppnomes local).
import fs from 'fs';import assert from 'node:assert/strict';
let src=fs.readFileSync(new URL('../worker.js',import.meta.url),'utf8').replace('import { DurableObject } from "cloudflare:workers";','class DurableObject{constructor(c,e){this.ctx=c;this.env=e}}');
src=src.replace("let PPN=null;","let PPN=JSON.parse(globalThis.__PPN);");globalThis.__PPN=fs.readFileSync(new URL('../ppnomes.json',import.meta.url),'utf8');
fs.writeFileSync('/tmp/w_contas.mjs',src);const {Sala}=await import('/tmp/w_contas.mjs');
const objs=new Map();const env={SALAS:{idFromName:n=>n,get:n=>{if(!objs.has(n)){const store=new Map();const ctx={storage:{get:async k=>store.get(k),put:async(k,v)=>store.set(k,JSON.parse(JSON.stringify(v))),delete:async k=>store.delete(k),list:async({prefix})=>new Map([...store].filter(([k])=>k.startsWith(prefix))),setAlarm:async()=>{},getAlarm:async()=>null,deleteAll:async()=>store.clear()},blockConcurrencyWhile:f=>f()};const o=new Sala(ctx,env);o._store=store;objs.set(n,o)}return objs.get(n)}}};
const CT=env.SALAS.get('contas:global'),VO=env.SALAS.get('votos:posicoes');await CT.ready;await VO.ready;
const api=(a,b,t,ip='ip1')=>CT.contaApi(a,'POST',b||{},t||'',ip,{});
const r1=await api('conta/registrar',{email:'Paulo@Teste.com',senha:'segredo123',apelido:'Paulo'});assert.ok(r1.token&&r1.recuperacao&&r1.conta.nivel==='Bronze');
await assert.rejects(api('conta/registrar',{email:'paulo@teste.com',senha:'segredo123',apelido:'x2'}),/já existe/);
await assert.rejects(api('conta/entrar',{email:'paulo@teste.com',senha:'errada000'}),/errados/);
const r2=await api('conta/entrar',{email:'paulo@teste.com',senha:'segredo123'});assert.ok(r2.token);
const r3=await api('conta/recuperar',{email:'paulo@teste.com',codigo:r1.recuperacao,senha:'nova12345'});assert.ok(r3.token&&r3.recuperacao!==r1.recuperacao);
await assert.rejects(api('conta/entrar',{email:'paulo@teste.com',senha:'segredo123'}),/errados/);
const s=await CT.sessao(r3.token);assert.equal(s.nivel,'Bronze');assert.equal(s.vota,false);
// voto sem conta e como Bronze (vira sugestão)
assert.match((await VO.votoPut({k:'ruud gullit',pos:['MEI']},'ip1',null)).error,/entre/);
const sg=await VO.votoPut({k:'ruud gullit',pos:['MEI']},'ip1',s);assert.ok(sg.ok&&sg.sugestao);assert.equal(sg.votantes,0);assert.equal(sg.sugestoes.MEI,1);
// admin: dá Fundador a 6 contas
const adm=CT._store.get('a:'+s.id);adm.admin=true;CT._store.set('a:'+s.id,adm);
const toks=[];for(let i=0;i<6;i++){const r=await api('conta/registrar',{email:'f'+i+'@t.com',senha:'segredo123',apelido:'F'+i},'', 'ipx'+i);toks.push(r);await api('adm/conta',{id:r.conta.id,fundador:true},r3.token)}
const ss=await Promise.all(toks.map(r=>CT.sessao(r.token)));assert.ok(ss.every(x=>x.vota&&x.nivel==='Diretoria'&&x.fund));
for(let i=0;i<4;i++){const v=await VO.votoPut({k:'ruud gullit',pos:['MEI']},'ipx'+i,ss[i]);assert.ok(v.ok&&!v.sugestao);assert.deepEqual(v.aprovadas,[])}
const dupIp=await VO.votoPut({k:'ruud gullit',pos:['MEI']},'ipx0',ss[5]);assert.match(dupIp.error,/outra conta/);
const v5=await VO.votoPut({k:'ruud gullit',pos:['MEI','CA']},'ipx4',ss[4]);assert.deepEqual(v5.aprovadas,['MEI']);
assert.deepEqual((await VO.votoAprovados()).ap['ruud gullit'],['MEI']);
assert.match((await VO.votoPut({k:'ruud gullit',pos:['MEI']},'ipx4',ss[4])).error,/já marcou/);
assert.match((await VO.votoPut({k:'barbosa',pos:['CA']},'ipx4',ss[4])).error,/impossível/);
// painel
const L=await api('adm/sugestoes',{},r3.token);assert.equal(L.lista[0].k,'ruud gullit');
const m=await api('adm/posicao',{k:'ruud gullit',pos:'VOL',acao:'add'},r3.token);assert.deepEqual(m.aprovadas.sort(),['MEI','VOL']);
await assert.rejects(api('adm/sugestoes',{},toks[0].token),/administração/);
// níveis: partidas online, desafio e tempo
await CT.contaPartida([{acc:toks[0].conta.id,ip:'a'},{acc:toks[1].conta.id,ip:'b'}]);await CT.contaDesafio(toks[0].conta.id,new Date(Date.now()-3*3600e3).toISOString().slice(0,10));
const e0=await api('conta/eu',{},toks[0].token);assert.equal(e0.medidas.partidas,1);assert.equal(e0.medidas.rivais,1);assert.equal(e0.medidas.desafios,1);assert.equal(e0.medidas.dias,1);
const a0=CT._store.get('a:'+toks[0].conta.id);a0.criado=Date.now()-20*86400e3;a0.dias=[...Array(8)].map((_,i)=>'2026-12-0'+(i+1));a0.desafios=a0.dias.slice(0,5);a0.partidas=3;CT._store.set('a:'+a0.id,a0);
assert.equal((await api('conta/eu',{},toks[0].token)).nivel,'Prata');
a0.criado=Date.now()-70*86400e3;a0.dias=[...Array(30)].map((_,i)=>'d'+i);a0.desafios=a0.dias.slice(0,16);a0.partidas=16;a0.opp=['a','b','c','d','e'];CT._store.set('a:'+a0.id,a0);
assert.equal((await api('conta/eu',{},toks[0].token)).nivel,'Prata','sem verificação não chega a Ouro');a0.emailOk=true;CT._store.set('a:'+a0.id,a0);assert.equal((await api('conta/eu',{},toks[0].token)).nivel,'Ouro');
// apagar
await assert.rejects(api('conta/apagar',{confirmar:'nao'},toks[5].token),/APAGAR/);assert.ok((await api('conta/apagar',{confirmar:'APAGAR'},toks[5].token)).ok);assert.equal(await CT.sessao(toks[5].token),null);
console.log('OK contas e votos');
// 2.0.42: sessão pela mensagem 'auth' do WebSocket (e não pelo endereço) e nomes sem aspas/marcação
{const SA=env.SALAS.get('SALA42');await SA.ready;await SA.criar('velha','SALA42');SA.S.people.push({pid:'abcdefgh1',nome:'X',on:true});SA.push=()=>{};
 await SA.auth('abcdefgh1',r3.token);assert.ok(SA.S.people[0].acc,'auth liga a conta');await SA.auth('abcdefgh1','curto');
 SA.xMsg('abcdefgh1',{t:'nome',nome:'<b>D\'Ale"x</b>'});assert.equal(SA.S.people[0].nome,'bD’Ale”x/b');
 console.log('OK auth por mensagem e nomes limpos')}
