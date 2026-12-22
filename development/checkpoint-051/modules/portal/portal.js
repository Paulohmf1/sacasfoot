// Catálogo permanente. Os jogos retirados do catálogo continuam no código e os saves não são apagados.
const FIXED52=[
 ['dado','Dado de Craques','Escolha os jogadores, monte sua seleção e dispute uma copa.','Dado e draft · Futebol','Futebol','openFixedDado52()'],
 ['trajetoria','Trajetória','Descubra o jogador pelos clubes da sua carreira.','Adivinhação · Futebol','Futebol','careerStart()'],
 ['carreira','Da Base ao Topo','Conduza uma carreira de atleta, temporada após temporada.','Carreira individual','Futebol E-sports Basquete','quickOpen11()']
];
const fixedArt52=__CURATED_ART__;
function fixedCards52(filtered=false){
 const q=filtered?norm(search.value||''):'';
 const entries=FIXED52.filter(x=>!filtered||((filter==='Todos'||x[4].includes(filter))&&norm(x[1]+' '+x[2]).includes(q)));
 return '<section class="fixed52"><div class="fixed-head52"><h2>Minigames</h2><span>Disponíveis a qualquer momento</span></div><div class="fixed-grid52">'+entries.map(([id,name,desc,type,category,action])=>
 '<button class="fixed-card52" onclick="'+action+'"><img src="'+fixedArt52[id]+'" alt="" draggable="false"><div class="fixed-content52"><small>'+type+'</small><strong>'+name+'</strong><p>'+desc+'</p><span>Jogar <b>→</b></span></div></button>').join('')+'</div>'+(entries.length?'':'<p>Nenhum jogo encontrado.</p>')+'</section>';
}
hub36=function(){return fixedCards52(page==='games')};
const oldHub52=hub;
hub=function(){return oldHub52().replace(/<h2>Para jogar em grupo<\/h2>[\s\S]*?(?=<p class="hint">)/,'')};
const oldPortalRender52=render;
render=function(){
 oldPortalRender52();
 if(page==='games'&&SACAS12.target==='portal'){
  view.innerHTML='<h1>Biblioteca</h1><div class="filters">'+['Todos','Futebol','E-sports','Basquete'].map(f=>'<button class="'+(filter===f?'active':'')+'" onclick="filter=\''+f+'\';render()">'+f+'</button>').join('')+'</div>'+fixedCards52(true);
 }
};
const DADO_KEY52='sacas.dado.permanente52';
let dadoMeta52=null;
function dadoRead52(){
 const x=readStore(DADO_KEY52);
 if(!x||x.v!==1||typeof x.seed!=='string'||!Number.isInteger(x.calls)||x.calls<0||x.calls>100000||!x.state||!Array.isArray(x.state.deck)||!x.state.deck.length||!Array.isArray(x.state.filled)||x.state.filled.length!==11||!['setup','draft','done'].includes(x.state.phase))return null;
 return x;
}
function dadoRng52(seed,calls=0){
 let r=seed17(seed);for(let i=0;i<calls;i++)r();
 dadoMeta52={v:1,seed,calls};
 return ()=>{dadoMeta52.calls++;return r()};
}
function startFixedDado52(force=false){
 let x=!force?dadoRead52():null;
 if(page==='es'){esStop();esSave()}
 stop();document.body.classList.remove('library','match','trailMode');
 D36.g='dado';D36.daily=false;
 D36.r=dadoRng52(x?.seed||'dado-fixo-'+Date.now()+'-'+Math.random(),x?.calls||0);
 D36.s=x?x.state:newDado36(D36.r);D36.s.daily=false;
 page='d36';window.scrollTo(0,0);draw36();
}
function openFixedDado52(){startFixedDado52(false)}
const oldOpen36fixed52=open36;
open36=function(k,daily){if(k==='dado'){return startFixedDado52(D36.g==='dado'&&D36.s?.phase==='done')}return oldOpen36fixed52(k,false)};
const oldDraw36fixed52=draw36;
draw36=function(){
 oldDraw36fixed52();
 if(D36.g==='dado'&&D36.s&&dadoMeta52){storeLocal(DADO_KEY52,{...dadoMeta52,state:D36.s})}
};
const oldCareerNew52=careerNew6;
careerNew6=function(mode,key){return oldCareerNew52(mode==='daily'?'casual':mode,key)};
const oldCareerDraw52=careerDraw;
careerDraw=function(){if(cs?.mode6==='daily')cs.mode6='casual';return oldCareerDraw52()};
