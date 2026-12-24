/* 0.66 — club navigation and kit editing. Uses the existing sections rather than duplicating their actions. */
let clubTab066='Visão geral';
function selectClub066(tab){if(!['Visão geral','Estádio','Finanças'].includes(tab))return;clubTab066=tab;fmDraw()}
const club066old=club25Panel;
club25Panel=function(){
 let h=club066old().replace(/class="box25"><div class="bh25"><h2>([^<]+)<\/h2>/g,(m,t)=>'class="box25" data-club066="'+(t==='Ingresso'||t==='Obras no estádio'?'Estádio':t==='Patrocínio master'||t.startsWith('Balanço')?'Finanças':'Visão geral')+'"><div class="bh25"><h2>'+t+'</h2>');
 return '<div class="clubnav066" data-tab066="'+clubTab066+'"><header><h2>Administração do clube</h2><div>'+['Visão geral','Estádio','Finanças'].map(t=>'<button aria-pressed="'+(clubTab066===t)+'" onclick="selectClub066(\''+t+'\')">'+t+'</button>').join('')+'</div></header>'+h+'</div>';
};
const draw066=fmDraw;fmDraw=function(){let r=draw066.apply(this,arguments);if(!fm||fm.half||fm.challenge||fm.unemployed14||page!=='fm')return r;if(ft==='Copas'&&fm.post064&&!view.querySelector('.press059')){let h=pressPanel059();if(h)view.insertAdjacentHTML('beforeend',h)}return r};
const oldEditor066=kitEditor32;kitEditor32=function(){return oldEditor066().replace('class="kp32"','class="kp32 kitpreview066"').replace(/<input type="color" value="(#[0-9a-f]{6})"/gi,'<span class="hex066">$1</span><input type="color" value="$1"')};
const catalog066=__CREST_INDEX__;
const crest066old=crestSource54;
crestSource54=function(n,cs){let r=crest066old(n,cs);if(r||cs)return r;if(Object.hasOwn(catalog066,n))return 'https://a.espncdn.com/i/teamlogos/soccer/500/'+catalog066[n]+'.png';return ''};
const mark066old=clubMark062;clubMark062=function(n){let t=team17(n);if(t&&(t.custom||t.custom8))return mark066old(n);let url=crestSource54(n,false);return url?'<span class="clubid62">'+portraitHTML54(url,backupPhoto54(['team:'+n,'crest:'+n]),n,'realcrest')+'</span>':mark066old(n)};
function aiAnchor066(m,v,team){
 if(!m.anchors066){let S=formationSlots056('4-4-2'),players=assign056(S,team,tacticalScore056);m.anchors066=Object.fromEntries(players.flatMap((p,i)=>p?[[p.id,S[i]]]:[]))}
 return m.anchors066[v.id]||formationSlots056('4-4-2').find(x=>x.s===pos40(v))||null;
}
