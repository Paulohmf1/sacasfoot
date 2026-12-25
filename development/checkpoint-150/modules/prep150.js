/* 1.5 — preparação da partida: cabe em qualquer tela, título e Fechar de volta, táticas salvas na aba Tática, rendimento real por vaga. */
(function(){if(typeof renderPrep057!=='function')return;const r0=renderPrep057;
renderPrep057=function(){const old=document.getElementById('preflight057'),y=old?.querySelector('.sc150')?.scrollTop||0,fx=old?.querySelector('.formcontrols063 .chips072')?.scrollLeft||0,same=old?.dataset.tab150===(PRE057?.tab058||'Elenco')&&old?.dataset.f150===String(PRE057?.focus058??0);
 const r=r0.apply(this,arguments),d=document.getElementById('preflight057');if(!d||!PRE057)return r;
 try{d.querySelectorAll('.fixtureteam058').forEach((b,i)=>{if(b.firstElementChild?.tagName==='B')b.insertAdjacentHTML('afterbegin','<span class="nb150">'+esc(b.firstElementChild.textContent.split(/\s+/).map(x=>x[0]).slice(0,2).join(''))+'</span>')});
  d.querySelectorAll('.fixtureteam058 .chips072 button').forEach(b=>b.dataset.n150=b.textContent.replace(/\D/g,''));
  const tab=PRE057.tab058||'Elenco',side=d.querySelector('.side058'),nav=side.querySelector('nav'),sc=document.createElement('div');sc.className='sc150';while(nav.nextSibling)sc.append(nav.nextSibling);side.append(sc);
  const sv=d.querySelector(':scope>.saved068'),ed=[...d.children].filter(x=>x.tagName==='DETAILS');if(tab==='Tática'){if(sv)sc.append(sv);ed.forEach(e=>sc.append(e))}else{sv?.remove();ed.forEach(e=>e.remove())}
  const auto=d.querySelector('.boardtools058>button');if(auto){auto.classList.add('auto150');auto.textContent='Escalar automático';d.querySelector('.formcontrols063')?.append(auto)}
  const S=prepSlots063(PRE057),xi=prepXI057();let sum=0,raw=0,n=0;
  d.querySelectorAll('.pitchslot058').forEach((b,i)=>{const p=xi[i],s=S[i];if(s?.y>84)b.classList.add('low150');if(!p||!s)return;const e=TAT150.eff(p,s.s);sum+=e;raw+=p.skill;n++;const sm=b.querySelector('small');if(sm)sm.innerHTML=esc(s.s)+' · '+(e<p.skill?'<span class="sub150">'+p.skill+'→'+e+'</span>':p.skill);const nm=b.querySelector('b');if(nm&&typeof shortName==='function')nm.textContent=shortName(p);b.title=p.name+' · '+positionList056(p).join('/')});
  const fs=S[Math.min(PRE057.focus058??0,S.length-1)];if(tab==='Elenco'&&fs)d.querySelectorAll('.candidate058').forEach(c=>{const p=own().find(x=>String(x.id)===c.dataset.pid);if(!p)return;const e=TAT150.eff(p,fs.s),st=c.querySelector('strong');if(st&&e<p.skill){st.innerHTML='<span class="dn150">'+e+'</span>';st.title=p.skill+' na posição dele; '+e+' como '+fs.s}});
  const sp=d.querySelector('footer>span');if(sp&&n){sp.className='st150';sp.innerHTML=n+'/11 titulares · força em campo <b>'+Math.round(sum/n)+'</b>'+(raw>sum?' <span class="dn150">(−'+Math.max(1,Math.round((raw-sum)/n))+' por improvisos)</span>':'')}
  if(same)sc.scrollTop=y;const ch=d.querySelector('.formcontrols063 .chips072');if(ch){ch.scrollLeft=fx;const on=ch.querySelector('.on');if(on&&(on.offsetLeft-ch.offsetLeft<ch.scrollLeft||on.offsetLeft-ch.offsetLeft+on.offsetWidth>ch.scrollLeft+ch.clientWidth))ch.scrollLeft=on.offsetLeft-ch.offsetLeft-20}
  d.dataset.tab150=tab;d.dataset.f150=String(PRE057.focus058??0)}catch(e){console.warn('prep150',e)}
 return r}})();
