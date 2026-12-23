/* The official reference and playable shorthand are separate. No synthetic official third shirt. */
const CUSTOM_KITS062=[{model:'vertical',c1:'#c4161c',c2:'#111111',c3:'#ffffff'},{model:'lisa',c1:'#ffffff',c2:'#111111',c3:'#c4161c'},{model:'gola',c1:'#19232d',c2:'#ffc400',c3:'#ffffff'}];
const EXTRA_MODELS062=[['peito','Faixa no peito'],['v','Chevron'],['mangas','Mangas contrastantes'],['duasfaixas','Duas faixas finas'],['central','Faixa central'],['pinstripe','Listras finas'],['ombros','Ombros e laterais']];
KITS32.push(...EXTRA_MODELS062);
function isCustom062(t){return !!(t?.custom||t?.custom8)}
function customKits062(t,draft=false){
 let k=t.kits062;
 if(!Array.isArray(k)||k.length!==3){k=CUSTOM_KITS062.map((x,i)=>({...x,...(i===0?t.kit32:i===1?t.kitAway057:null)}));t.kits062=k}
 t.kit32=k[0];t.kitAway057=k[1];return k;
}
function realKit062(t,n){return !isCustom062(t)&&t?.name?KITS_REAL062[t.name]?.[n-1]||null:null}
function kitAvailable062(t,n){return isCustom062(t)||n<=2||!!realKit062(t,n)}
function matchKit062(t,n){
 n=Number(n)||1;
 if(isCustom062(t))return customKits062(t)[n-1]||customKits062(t)[0];
 return realKit062(t,n)|| (n===2?awayKit057(t):baseKit057(t));
}
teamKit057=matchKit062;
const kitRenderBase062=kit37;
kit37=function(t){let m=fm?.half;if(m?.kits057){let mine=t?.name===fm.teams[fm.club]?.name;return teamKit057(t,mine?m.kits057.us:m.kits057.them)}return isCustom062(t)||realKit062(t,1)?teamKit057(t,1):kitRenderBase062(t)};
selectKits057=function(me,opp,home){
 let nums=t=>[1,2,3].filter(n=>kitAvailable062(t,n)),opts=nums(me).flatMap(us=>nums(opp).map(them=>({us,them})));
 let value=x=>contrastKit057(teamKit057(me,x.us),teamKit057(opp,x.them))+(x.us===(home?1:2)?8:0)+(x.them===(home?2:1)?8:0);
 return opts.sort((a,b)=>value(b)-value(a))[0];
};
kitChoose057=function(which,v){if(!PRE057)return;let t=which==='us'?fm.teams[fm.club]:PRE057.opp;let n=Number(v);if([1,2,3].includes(n)&&kitAvailable062(t,n)){PRE057.kits[which]=n;renderPrep057()}};
function kitOptions062(t,n){return [1,2,3].map(i=>'<option value="'+i+'" '+(n===i?'selected ':'')+(!kitAvailable062(t,i)?'disabled ':'')+'>Camisa '+i+(!kitAvailable062(t,i)?' — não verificada':!isCustom062(t)&&!realKit062(t,i)?' — referência antiga':'')+'</option>').join('')}
function kitSource062(t,n){let k=realKit062(t,n);return isCustom062(t)?'<small class="kit62-source">Personalizada</small>':k?'<small class="kit62-source">'+(k.photo?'<img class="kit62-photo" src="'+esc(k.photo)+'" alt="Foto oficial do uniforme" onerror="this.hidden=true">':'')+'<a href="'+esc(k.source)+'" target="_blank" rel="noopener">Uniforme '+k.season+' · fonte</a> · representação tática</small>':'<small class="kit62-source">Cores da base anterior · uniforme real não verificado</small>'}
let editorKit062=0;
function draftSetKit062(slot,key,value){
 let k=customKits062(clubDraft,true)[slot];if(!k)return;
 if(key==='model'&&KITS32.some(x=>x[0]===value)||['c1','c2','c3'].includes(key)&&/^#[0-9a-f]{6}$/i.test(value))k[key]=value;
 clubDraftView();
}
function draftKitTab062(i){editorKit062=i;clubDraftView()}
kitEditor32=function(){
 let ks=customKits062(clubDraft,true),i=editorKit062,k=ks[i];
 return '<section class="kit62-editor"><h3>Uniformes do clube</h3><div class="kit62-summary">'+ks.map((x,j)=>'<button type="button" aria-pressed="'+(j===i)+'" onclick="draftKitTab062('+j+')">'+kitSvg32(x,78)+'<b>Camisa '+(j+1)+'</b></button>').join('')+'</div><div class="kp32">'+kitSvg32(k,150)+'<div class="kc32"><small>Modelo · camisa '+(i+1)+'</small><div class="km32">'+KITS32.map(([m,n])=>'<button class="'+(k.model===m?'on':'')+'" onclick="draftSetKit062('+i+',\'model\',\''+m+'\')">'+kitSvg32({...k,model:m},48)+'<span>'+n+'</span></button>').join('')+'</div>'+['c1','c2','c3'].map((c,j)=>'<label class="kcu32">'+['Cor principal','Cor secundária','Cor de detalhe'][j]+' <input type="color" value="'+(k[c]||'#ffffff')+'" onchange="draftSetKit062('+i+',\''+c+'\',this.value)"></label>').join('')+'</div></div></section>';
};
const oldFound062=foundClub;foundClub=function(){let kits=clubDraft?customKits062(clubDraft,true).map(k=>({...k})):null;let ok=oldFound062.apply(this,arguments);if(ok&&kits){let t=fm.teams[fm.club];t.kits062=kits;t.kit32=kits[0];t.kitAway057=kits[1];fmSave();fmDraw()}return ok};
function existingKitEdit062(slot,key,val){let t=fm.teams[fm.club];if(!isCustom062(t))return;let k=customKits062(t)[slot];if(!k)return;if(key==='model'&&KITS32.some(x=>x[0]===val)||['c1','c2','c3'].includes(key)&&/^#[0-9a-f]{6}$/i.test(val))k[key]=val;fmSave();renderPrep057()}
function matchKitEditor062(t){if(!isCustom062(t))return '';let ks=customKits062(t);return '<details><summary>Editar os três uniformes personalizados</summary>'+ks.map((k,i)=>'<div class="kit62-tabs"><b>Camisa '+(i+1)+'</b>'+kitSvg32(k,48)+'<select aria-label="Modelo camisa '+(i+1)+'" onchange="existingKitEdit062('+i+',\'model\',this.value)">'+KITS32.map(([m,n])=>'<option value="'+m+'" '+(k.model===m?'selected':'')+'>'+n+'</option>').join('')+'</select>'+['c1','c2','c3'].map((x,j)=>'<label>'+['Principal','Secundária','Detalhe'][j]+' <input type="color" value="'+(k[x]||'#ffffff')+'" onchange="existingKitEdit062('+i+',\''+x+'\',this.value)"></label>').join('')+'</div>').join('')+'</details>'}
function clubMark062(n){let t=team17(n),crest=t&&!t.extra17?clubBadge8(t,'realcrest'):asset('team:'+n,n,'realcrest')||asset('crest:'+n,n,'realcrest');let cty=fm.cont27?.cty?.[n];return '<span class="clubid62">'+(crest||'<span class="fc27">'+esc(cty||'—')+'</span>')+'</span>'}
Object.keys(TI24).forEach(k=>TI24[k]='');
