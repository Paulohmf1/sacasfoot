/* 0.85 — Mundo: lista de ligas mais limpa. Busca por liga, país ou clube, filtro por continente e grupos por país com a divisão indicada. */
(function(){
const CTRY085={ger:'Alemanha',arg:'Argentina',ksa:'Arábia Saudita',aus:'Austrália',bol:'Bolívia',bra:'Brasil',bel:'Bélgica',chi:'Chile',chn:'China',col:'Colômbia',crc:'Costa Rica',den:'Dinamarca',ecu:'Equador',sco:'Escócia',esp:'Espanha',usa:'Estados Unidos',fra:'França',gre:'Grécia',ned:'Holanda',eng:'Inglaterra',ita:'Itália',jpn:'Japão',mex:'México',nga:'Nigéria',nor:'Noruega',par:'Paraguai',per:'Peru',por:'Portugal',rus:'Rússia',swe:'Suécia',sui:'Suíça',tur:'Turquia',uru:'Uruguai',ven:'Venezuela',rsa:'África do Sul',aut:'Áustria',ind:'Índia',kor:'Coreia do Sul',egy:'Egito',mar:'Marrocos'};
let MW085={c:'Todos'};
const country=l=>WORLD23?.leagues?.find(x=>x.code===l.code)?.country||CTRY085[l.code.split('.')[0]]||'Outros';
const tier=l=>WORLD23?.leagues?.find(x=>x.code===l.code)?.tier||(/\.2$|usl/.test(l.code)?2:1);
window.mwCont085=function(c){MW085.c=c;fmDraw()};
window.mwFind085=function(q){wq079=q;const n=norm(q);document.querySelectorAll('.ml085 [data-n]').forEach(b=>{b.hidden=!!n&&!norm(b.dataset.n).includes(n)});document.querySelectorAll('.ml085 .cg085').forEach(g=>{g.hidden=![...g.querySelectorAll('[data-n]')].some(b=>!b.hidden)})};
const old085=mundo079;mundo079=function(){const h=old085.apply(this,arguments);try{const L=wLeagues079();if(!L.length)return h;const i=h.indexOf('<div class="lv079">');if(i<0)return h;
 const conts=['Todos',...[...new Set(L.map(leagueRegionOf063))].sort()];if(!conts.includes(MW085.c))MW085.c='Todos';
 const vis=L.filter(l=>MW085.c==='Todos'||leagueRegionOf063(l)===MW085.c),byC={};for(const l of vis)(byC[country(l)]??=[]).push(l);
 const n=norm(wq079||''),side='<div class="ls079 ml085"><input type="search" placeholder="Buscar liga, país ou clube" value="'+esc(wq079||'')+'" oninput="mwFind085(this.value)"><div class="mc085">'+conts.map(c=>'<button class="'+(c===MW085.c?'on':'')+'" onclick="mwCont085(\''+c+'\')">'+esc(c)+'</button>').join('')+'</div><div class="mg085">'+
  Object.keys(byC).sort((a,b)=>a.localeCompare(b)).map(c=>{const items=byC[c].sort((a,b)=>tier(a)-tier(b)).map(l=>{const key=c+' '+l.name+' '+l.teams.map(t=>t.name).join(' ');const hide=n&&!norm(key).includes(n);return '<button data-n="'+esc(key)+'" '+(hide?'hidden ':'')+'class="'+(l.code===wl079?'on':'')+'" onclick="wl079=\''+l.code+'\';wr079=null;fmDraw()"><span>'+esc(l.name)+'</span><em>'+tier(l)+'ª</em></button>'});
   const any=!n||byC[c].some(l=>norm(c+' '+l.name+' '+l.teams.map(t=>t.name).join(' ')).includes(n));return '<div class="cg085" '+(any?'':'hidden')+'><small>'+esc(c)+'</small>'+items.join('')+'</div>'}).join('')+'</div></div>';
 const cur=L.find(x=>x.code===wl079);let rest=h.slice(i);if(cur)rest=rest.replace(/<small>[^<]*<\/small><h2>/,'<small>'+esc(country(cur))+' · '+tier(cur)+'ª divisão · '+esc(leagueRegionOf063(cur))+'</small><h2>');
 return '<section class="mundo079 m085">'+side+rest}catch(e){console.warn('mundo085',e);return h}};
})();
