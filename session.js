function start(){
  if(data.draft){go('workout');return}
  const plan=plans[chosen===null?nextStrength():chosen];
  const generated=generateSession(plan,minutes,mode);
  const items=generated.items;
  if(plan[0]!=='E'&&!items.length){alert('No hay ejercicios compatibles. Elige otra sesión.');return}
  data.draft={id:uid(),date:new Date().toISOString(),plan:plan[0],name:plan[1],mode,minutes,energy,items,bodyWeight:data.settings.bodyWeight??null,adaptiveReason:generated.reason,unavailable:generated.unavailable,estimate:generated.estimate,engine:41,light:generated.light,week:generated.week,skips:[],notes:'',cardio:Math.max(5,minutes-15),hr:0};
  save();go('workout');
}
function changeVariant(i,v,md=data.draft?.mode) {
  const item=data.draft?.items[i];
  if(!item||item.stopped||item.sets.every(set=>set.done)) return;
  const e=optionsFor(E[item.id],md).find(exercise=>exercise.id===v);
  if(!e) return;
  const pending=item.sets.filter(set=>!set.done&&set.kind!=='warmup').length;
  if(!pending) return;
  const replacement={id:e.id,slot:item.slot,variant:e.name,plannedSets:pending,sets:withApproximation(e,seededSets(e,e.name,pending),data.draft.bodyWeight)};
  if(item.sets.some(set=>set.done||set.pain>0)){
    item.stopped=true;
    data.draft.items.splice(i+1,0,replacement);
  } else {
    data.draft.items[i]=replacement;
  }
  save();
  $('swapDialog').close();
  render();
  $('changeExercise'+(item.stopped?i+1:i))?.focus();
}
function askSkip(i){
 const dialog=$('swapDialog');
 dialog.innerHTML=`<h2 id="swapHeading">Quitar ejercicio</h2><p>${esc(data.draft.items[i].variant)}</p>${[['time','Falta de tiempo'],['pain','Molestia'],['other','Otro motivo']].map(([key,title])=>btn(title,`skipExercise(${i},'${key}')`,'wide')).join('')}${btn('Cancelar',"$('swapDialog').close()",'wide')}`;
 if(!dialog.open)dialog.showModal()
}
function skipExercise(i,reason='other'){
  const draft=data.draft;
  const item=draft?.items[i];
  if(!item||item.stopped) return;
  const hasRecord=item.sets.some(set=>set.done||set.discomfortLogged||set.pain>0);
  if(hasRecord){
    if(!confirm('¿Quitar este ejercicio de la parte activa de la sesión? Se conservarán las series completadas y las molestias registradas.')) return;
    item.stopped=true;
  } else {
    draft.items.splice(i,1);
  }
  (draft.skips??=[]).push({id:item.id,reason});
  save();
  const dialog=$('swapDialog');
  if(dialog.open) dialog.close();
  render();
  const next=hasRecord?i+1:i;
  ($('workoutExercise'+next)||$('addWorkoutExercise'))?.focus();
}
function swapOptions(i,md=data.draft?.mode||'gym',all=false) {
  const item=data.draft?.items[i];
  if(!item||item.stopped||item.sets.every(set=>set.done)) return;
  const dialog=$('swapDialog');
  const options=optionsFor(E[item.id],md);
  const [primary]=anatomy(E[item.id]);
  const ranked=options.map(e=>({e,last:recent(e.id,e.name)?.sets.filter(s=>s.done).at(-1),score:anatomy(e)[0].filter(m=>primary.includes(m)).length}));
  ranked.sort((a,b)=>b.score-a.score||Number(Boolean(b.last))-Number(Boolean(a.last)));
  const visible=all?ranked:ranked.slice(0,4);
  dialog.innerHTML=`<div class="detail-top"><button class="icon-btn" onclick="this.closest('dialog').close()" aria-label="Volver">${uiIcon('back')}</button><h2 id="swapHeading">Cambiar ejercicio</h2></div>
    <p class="muted">${esc(item.variant)}</p>
    <div class="chips" aria-label="Equipamiento">${Object.entries(places).map(([place,label])=>`<button class="${place===md?'selected':''}" aria-pressed="${place===md}" onclick="swapOptions(${i},'${place}')">${label}</button>`).join('')}</div>
    <div class="swap-list">${visible.map(({e,last})=>`<button class="swap-choice" onclick="changeVariant(${i},'${e.id}','${md}')"><span>${visual(e)}</span><span><b>${esc(e.name)}</b><small>${last?'Última: '+setSummary(e,last):'Sin series registradas'}</small></span>${uiIcon('next')}</button>`).join('')||'<p>No hay alternativas compatibles con este equipamiento.</p>'}</div>
    ${!all&&ranked.length>visible.length?btn('Ver todas las alternativas',`swapOptions(${i},'${md}',true)`,'wide'):''}
    ${btn('Omitir ejercicio',`skipExercise(${i})`,'wide')}`;
  if(!dialog.open) dialog.showModal();
  else dialog.querySelector('.chips .selected')?.focus();
}
function edit(i,j,k,v){let s=data.draft.items[i].sets[j];s[k]=['side','kind','zone','loadBasis'].includes(k)?v:v===''&&['rir','meters','rpe'].includes(k)?null:Math.max(0,Number(v)||0);if(k==='rir')s.rirLogged=v!=='';if(k==='pain')s.discomfortLogged=v!=='';save();if(k==='kg'){const out=$('effective-'+i+'-'+j);if(out)out.textContent=workoutEffective(E[data.draft.items[i].id],s,data.draft)}}
function finish(){let d=data.draft;if(!d)return;if(d.plan==='E'&&(!d.cardio||d.rpe>10))return alert('Revisa el tiempo y la intensidad.');if(d.plan!=='E'&&!d.items.some(i=>i.sets.some(workSet))){alert('Registra al menos una serie.');return}if(!confirm('¿Guardar sesión y cerrar?'))return;d.realMinutes??=elapsedMinutes(d);d.completed=new Date().toISOString();data.history.push(d);let idx=plans.findIndex(p=>p[0]===d.plan);if(idx>=7&&idx<=9){if(idx===7+(data.nextThree||0)%3)data.nextThree=(idx-6)%3}else if(idx===5||idx===6){if(idx===5+(data.nextFull===1?1:0))data.nextFull=(idx-4)%2}else if(idx>=0&&idx<4&&idx===data.next%4)data.next=(idx+1)%4;data.draft=null;chosen=null;timerEnd=0;save();go('home')}
