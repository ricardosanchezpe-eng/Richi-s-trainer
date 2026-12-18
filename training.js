const warmupMobility = {T1:[['lib_127','5 círculos por pie'],['lib_163','6 movimientos']],T2:[['lib_094','6 bisagras'],['lib_170','6 movimientos']],T3:[['lib_102','6 repeticiones'],['lib_160','5 por lado']],
  R:[['lib_127','5 círculos por pie'],['lib_170','6 repeticiones']],
  Z:[['lib_160','5 repeticiones por lado'],['lib_170','6 repeticiones']],
  A1:[['lib_127','5 círculos por pie'],['lib_163','6–8 repeticiones']],
  B1:[['lib_094','6–8 bisagras suaves'],['lib_160','5 repeticiones por lado']],
  A: [['lib_170','6 círculos por sentido'],['lib_163','6–8 repeticiones']],
  B: [['lib_127','5 círculos por sentido y pie'],['lib_110','6 repeticiones por lado']],
  C: [['lib_160','5 repeticiones por lado'],['lib_057','6–8 repeticiones']],
  D: [['lib_094','6–8 bisagras suaves'],['lib_102','6–8 repeticiones']],
  E: [['lib_167','6 repeticiones lentas'],['lib_160','5 repeticiones por lado']]
};
function warmup(draft) {
  const short=draft.minutes<=20;
  const cardio=draft.plan==='E';
  const lower=['B','D','E','A1','B1'].includes(draft.plan);
  const raise=lower && draft.mode!=='home'
    ? ['lib_174','Pedalea muy suave si tienes bici. Si está ocupada, camina a ritmo cómodo.']
    : ['lib_183','Camina a ritmo cómodo y aumenta un poco el paso.'];
  const first=draft.items?.find(item=>!item.stopped&&item.role==='Base')||draft.items?.find(item=>!item.stopped&&!item.block);
  const exercise=first&&E[first.id];
  const firstSets=exercise
    ? `<div class="warmup-ramp"><b>Aproximación · ${esc(first.variant||exercise.name)}</b><p>${short?'Haz 1 serie fácil de 5–8 repeticiones.':'Haz 1 serie de 6–8 repeticiones con poca carga y otra de 3–5 acercándote al peso de trabajo. Si es sin carga, ensaya el gesto con un recorrido cómodo.'} Dedica el tiempo que necesites antes de la primera serie de trabajo.</p></div>`
    : '';
  const row=([id,dose])=>{
    const e=E[id];
    return `<li><button class="warmup-move" onclick="showVisual('${id}')">${visual(e)}<span><b>${esc(e.name)}</b><small>${esc(dose)}</small></span>${uiIcon('next')}</button></li>`;
  };
  return `<section class="warmup-section"><div class="dash-heading"><h3>Calentamiento</h3><span>${short?'3':'5'} min aprox.${firstSets?' + aproximación':''}</span></div>
    <ol class="warmup-list">${row([raise[0],(short?'1':'2')+' min · '+raise[1]])}${(warmupMobility[draft.plan]||[]).map(row).join('')}</ol>
    ${cardio?'<p class="muted">Empieza el cardio a ritmo fácil y sube gradualmente a tu ritmo de sesión.</p>':''}
    ${firstSets}</section>`;
}
function openExercisePicker(){
  if(!data.draft) return;
  const dialog=$('exercisePicker');
  $('extraSearch').value='';
  $('extraEquipment').value=Object.hasOwn(places,data.draft.mode)?data.draft.mode:'gym';
  filterExtraExercises();
  dialog.showModal();
}
function extraExercises(){
  const active=new Set(data.draft.items.filter(item=>!item.stopped).map(item=>item.id));
  const query=searchKey($('extraSearch').value.trim());
  const mode=$('extraEquipment').value;
  return Object.values(E).filter(e=>safe(e)&&!active.has(e.id)&&available(e,mode)&&searchKey(e.name).includes(query));
}
function filterExtraExercises(){
  const matches=extraExercises();
  const results=$('extraResults');
  results.innerHTML=matches.slice(0,20).map(e=>`<button class="swap-choice" onclick="appendExercise('${e.id}')"><span>${visual(e)}</span><span><b>${esc(e.name)}</b><small>${e.sets} series · ${e.lo}–${e.hi} ${unitFor(e)}</small></span>${uiIcon('next')}</button>`).join('')
    ||'<p class="muted">No hay ejercicios disponibles con esta búsqueda.</p>';
  $('extraCount').textContent=matches.length>20?`Mostrando 20 de ${matches.length}. Escribe para acotar la búsqueda.`:'';
}
function appendExercise(id){
  const draft=data.draft;
  if(!draft) return;
  const exercise=extraExercises().find(e=>e.id===id);
  if(!exercise) return;
  draft.items.push({id,slot:id,variant:exercise.name,plannedSets:exercise.sets,sets:withApproximation(exercise,seededSets(exercise,exercise.name,exercise.sets),draft.bodyWeight)});
  save();
  $('exercisePicker').close();
  render();
  $('workoutExercise'+(draft.items.length-1))?.focus();
}
const sportBlocks=[
  {name:'Golf',ids:['lib_148','lib_145','lib_160'],dose:'2 × 4 por lado',reps:4},
  {name:'Tenis',ids:['lib_155','lib_154'],dose:'2 × 4 por lado',reps:4},
  {name:'Surf',ids:['lib_170'],dose:'2 × 6 círculos por sentido',reps:6}
];
function sportBlockExercise(block,draft){
  return block.ids.map(id=>E[id]).find(e=>safe(e)&&available(e,draft.mode));
}
function optionalSportBlocks(draft){
  return `<details class="sport-block"><summary>Bloque deportivo opcional</summary>
  ${sportBlocks.map((block,index)=>{
    const exercise=sportBlockExercise(block,draft);
    return exercise?`<p><b>${block.name}</b> · ${esc(exercise.name)} · ${block.dose}</p>
      ${draft.items.some(item=>item.block===block.name)?'<small>Añadido</small>':btn('Añadir '+block.name,`addSportBlock(${index})`,'wide')}`:
      `<p class="muted">${block.name} · requiere otro equipamiento.</p>`;
  }).join('')}</details>`;
}
function addSportBlock(index){
  const draft=data.draft, block=sportBlocks[index];
  if(!draft||!block||draft.items.some(item=>item.block===block.name)) return;
  const e=sportBlockExercise(block,draft);
  if(!e) return;
  const item={id:e.id,slot:e.id,variant:e.name,block:block.name,plannedSets:2,sets:seededSets(e,e.name,2).map(set=>({...set,reps:block.reps}))};
  const started=draft.items.some(item=>item.sets.some(set=>set.done));
  if(started) draft.items.push(item);
  else draft.items.unshift(item);
  save();render();
}
function addWarmupSet(i){
  const item=data.draft?.items[i];
  if(!item||item.stopped) return;
  const index=item.sets.findIndex(set=>!set.done&&set.kind!=='warmup');
  const e=E[item.id];
  const set=item.sets.find(s=>!s.done&&s.kind!=='warmup');
  item.sets.splice(index<0?item.sets.length:index,0,approximation(e,set,data.draft.bodyWeight)||{kg:0,reps:e.lo,rir:null,pain:0,done:false,side:'ambos',kind:'warmup'});
  save();render();
}
function removeApproximation(i,j){
  const sets=data.draft?.items[i]?.sets,set=sets?.[j];
  if(set?.kind!=='warmup'||set.done) return;
  sets.splice(j,1);save();render();
}
function setBodyWeight(value){
  const draft=data.draft;
  if(!draft) return;
  const weight=value&&Number(value)>0?Number(value):null;
  draft.bodyWeight=weight;
  if(weight) data.settings.bodyWeight=weight;
  for(const item of draft.items){
    const e=E[item.id];
    if(!isAssisted(e)||item.sets.some(set=>set.done)) continue;
    const pending=item.sets.findIndex(set=>set.kind==='warmup');
    const proposed=approximation(e,item.sets.find(set=>set.kind!=='warmup'),weight);
    if(pending>=0) item.sets.splice(pending,1,...(proposed?[proposed]:[]));
    else if(proposed) item.sets.unshift(proposed);
  }
  save();render();
}
function supplementalKnee(){
  const draft=data.draft;
  if(!draft) return;
  const plan=plans.find(([id])=>id==='R');
  for(const id of plan[2]){
    if(draft.items.some(item=>item.id===id&&!item.stopped)||!safe(E[id]))continue;
    const e=E[id];
    const reps=id==='lib_126'?20:id==='lib_087'?15:Math.min(e.lo,10);
    draft.items.push({id,slot:id,variant:e.name,plannedSets:1,sets:[{kg:0,reps,rir:null,pain:0,done:false,side:'ambos'}]});
  }
  save();render();
}
function cardioForm(d){return `<section><h3>Cardio moderado</h3><p>${select('modality',['Bicicleta','Cinta','Elíptica','Remo ergómetro','Caminata','Otro'].map(x=>[x,x]),d.modality||'Otro','data.draft.modality=this.value;save()')}<label>Distancia (m, opcional)<input type="number" min="0" value="${esc(d.meters||'')}" onchange="data.draft.meters=Math.max(0,+this.value);save()"></label> Ritmo conversacional. 5 min de vuelta a la calma y 5 de movilidad.</p><label>Minutos efectivos</label><input type="number" min="1" value="${d.cardio}" onchange="data.draft.cardio=Math.max(0,+this.value);save()"><label for="cardioRpe">Intensidad percibida (1–10, opcional)</label><input id="cardioRpe" type="number" min="1" max="10" value="${d.rpe??''}" onchange="data.draft.rpe=optionalNumber('cardioRpe',1,10);save()"><label>FC media (opcional)</label><input type="number" value="${d.hr}" onchange="data.draft.hr=Math.max(0,+this.value);save()"></section>`}
