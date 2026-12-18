const places = {gym:'Gimnasio',hotel:'Hotel gym',home:'Sin material'};
const dayLabels = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const sportKeys = Object.fromEntries(Object.entries(sportNames).map(([key,name])=>[name,key]));
function calendarDays(start,count) {
  const days=Array.from({length:count},(_,index)=>{
    const date=new Date(start.getFullYear(),start.getMonth(),start.getDate()+index);
    return {date,key:day(date),entries:[]};
  });
  const calendar=new Map(days.map(entry=>[entry.key,entry]));
  for(const entry of data.history) calendar.get(day(entry.completed||entry.date))?.entries.push(entry);
  return days;
}
function sessionWeek(now) {
  return calendarDays(new Date(now.getFullYear(),now.getMonth(),now.getDate()-6),7);
}
function sessionMonth(now) {
  return calendarDays(new Date(now.getFullYear(),now.getMonth(),1),new Date(now.getFullYear(),now.getMonth()+1,0).getDate());
}
function calendarDay({date,key,entries},today) {
  const recorded=entries.map(e=>plans.find(p=>p[0]===e.plan)?.[1]||e.name);
  const sports=[...new Set(entries.map(h=>sportKeys[h.name]).filter(Boolean))];
  const codes=[...new Set(entries.map(h=>h.plan))].filter(code=>plans.some(p=>p[0]===code));
  const other=entries.some(h=>!h.plan&&!sportKeys[h.name]);
  const label=new Intl.DateTimeFormat('es-ES',{dateStyle:'full'}).format(date);
  return `<button class="week-day ${key===today?'today':''}" ${key===today?'aria-current="date"':''}
    data-calendar-day="${key}" aria-label="${esc(label+(recorded.length?' · '+recorded.join(', '):''))}"
    aria-pressed="false" onclick="showCalendarDay(this)">
    <b>${date.getDate()}</b><span class="week-marks">${codes.map(code=>`<span class="plan-mark plan-${code[0]}" title="${esc(plans.find(p=>p[0]===code)[1])}">${code}</span>`).join('')}
    ${sports.map(sport=>`<span title="${sportNames[sport]}">${sportIcon(sport)}</span>`).join('')}${other?`<span title="Actividad">${uiIcon('history')}</span>`:''}</span></button>`;
}
function showCalendarDay(button) {
  const panel=button.closest('.calendar-card');
  for(const cell of panel.querySelectorAll('[data-calendar-day]')) cell.setAttribute('aria-pressed',String(cell===button));
  const key=button.dataset.calendarDay;
  const entries=data.history.filter(h=>day(h.completed||h.date)===key);
  const heading=new Intl.DateTimeFormat('es-ES',{dateStyle:'long'}).format(new Date(key+'T12:00:00'));
  panel.querySelector('.calendar-detail').innerHTML=`<b>${heading}</b>`+(entries.length?`<ul>${entries.map(entry=>{
    const route=plans.find(p=>p[0]===entry.plan);
    return `<li>${route?route[0]+' · ':''}${esc(entry.name||route?.[1])} <small>· ${esc(displayMinutes(entry))} min</small></li>`;
  }).join('')}</ul>`:'<p>Sin actividad registrada.</p>');
}
function calendarOverview(days,now,monthly=false) {
  const sessions=days.flatMap(d=>d.entries).filter(h=>plans.some(p=>p[0]===h.plan));
  const strength=sessions.filter(h=>h.plan!=='E').length;
  const strengthGoal=mainRotation().length;
  const goal=data.settings.planMode==='split'||!data.settings.planMode?data.settings.days:strengthGoal;
  const total=sessions.length;
  const start=(days[0].date.getDay()+6)%7;
  const labels=monthly?dayLabels:days.map(d=>dayLabels[(d.date.getDay()+6)%7]);
  const monthLabel=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric'}).format(now);
  return `<section class="calendar-card ${monthly?'month-card':'week-card'}">
    <div class="dash-heading"><h3>${monthly?'Tu mes':'Tu semana'}</h3><span>${monthly?monthLabel:'Últimos 7 días'}</span></div>
    ${monthly?`<small>${strength} ${strength===1?'sesión':'sesiones'} de fuerza · ${total} del plan</small>`:
    `<div class="week-meter" aria-label="${total} de ${goal} sesiones del plan"><span style="width:${Math.min(100,total/goal*100)}%"></span></div>
      <small>${strength} de ${strengthGoal} sesiones de fuerza · ${total} de ${goal} del plan</small>`}
    <div class="week-grid calendar-labels" aria-hidden="true">${labels.map(label=>`<small>${label}</small>`).join('')}</div>
    <div class="week-grid calendar-grid${monthly?' month-grid':''}">
      ${monthly?'<span class="calendar-blank" aria-hidden="true"></span>'.repeat(start):''}
      ${days.map(date=>calendarDay(date,day(now))).join('')}
    </div><div class="calendar-detail" aria-live="polite"></div></section>`;
}
function discardWorkout() {
  if(!data.draft||!confirm('¿Descartar la sesión en curso? Las series de esta sesión no se añadirán al historial.')) return;
  data.draft=null;
  timerEnd=0;
  save();
  go('home');
}
function priorPlanSet(plan) {
  const entries=data.history.filter(h=>h.plan===plan).sort((a,b)=>Date.parse(b.completed||b.date)-Date.parse(a.completed||a.date));
  for(const entry of entries){
    for(const item of entry.items||[]){
      const set=item.sets.find(s=>workSet(s)&&s.reps>0);
      if(set) return `<div class="last-set"><small>Última sesión de esta rutina</small><span><b>${esc(item.variant)}</b> · ${setSummary(E[item.id],set)}</span></div>`;
    }
  }
  return '';
}
function workoutEffective(e,set,entry){
  if(!['assisted','body','weightedBody'].includes(exerciseLoadType(e)))return '';
  const kg=effectiveLoad(e,set,entry);
  return kg===null?'Añade el peso corporal para estimar la carga.':`Carga efectiva estimada ${Math.round(kg*10)/10} kg`;
}
function setSummary(e,set) {
  if(!e) return `${esc(set.kg??0)} kg · ${esc(set.reps??0)}`;
  const unit=unitFor(e);
  return `${canLoad(e)&&set.kg>0?`${esc(set.kg)} kg${isAssisted(e)?' de ayuda':''} × `:''}${esc(set.reps)} ${unit}${set.meters?' · '+esc(set.meters)+' m':''}${set.rpe?' · esfuerzo '+esc(set.rpe)+'/10':''}`;
}
function expressPair(draft){
  const canPair=item=>!item.stopped&&!item.block&&item.plannedSets<=3&&E[item.id].rest<=120&&unitFor(E[item.id])==='rep.';
  const group=g=>draft.items.find(item=>canPair(item)&&g.includes(E[item.id].g));
  const push=group(['push','fly','shoulder','triceps']);
  const pull=group(['row','rear','biceps']);
  if(push&&pull) return [push.id,pull.id];
  const support=group(['calf','abd']),core=group(['core']);
  return support&&core?[support.id,core.id]:null;
}
function toggleExpressPair(){
  const draft=data.draft;
  if(!draft||draft.minutes>30)return;
  draft.expressPair=draft.expressPair?null:expressPair(draft);
  save();render();
}
function expressTools(draft){
  if(draft.minutes>30||draft.plan==='E')return '';
  const count=draft.items.filter(i=>!i.stopped).reduce((n,i)=>{
    const e=E[i.id];
    const sets=i.sets.filter(s=>s.kind!=='warmup').length;
    return n+60+sets*(unitFor(e)==='min'?e.lo*60:40)+Math.max(0,sets-1)*e.rest+(i.sets.some(s=>s.kind==='warmup')?60:0);
  },draft.minutes<=20?180:300);
  const proposed=expressPair(draft);
  const active=draft.expressPair?.every(id=>draft.items.some(i=>i.id===id&&!i.stopped))?draft.expressPair:null;
  const pair=active||proposed;
  const estimate=Math.round(count/60);
  return `<section class="sport-block"><h3>Modo exprés</h3><p class="muted">Estimación inicial · ${draft.estimate||estimate} min con descansos y cambios de ejercicio.</p>
    ${pair?`<p><b>A1</b> · ${esc(E[pair[0]].name)}<br><b>A2</b> · ${esc(E[pair[1]].name)}</p><p>Haz A1 y después A2. Descansa ${Math.max(...pair.map(id=>E[id].rest))} s por ronda. Completa ${Math.min(...pair.map(id=>draft.items.find(i=>i.id===id&&!i.stopped).plannedSets))} rondas y registra cada ejercicio por separado.</p>${btn(active?'Deshacer superserie':'Usar superserie','toggleExpressPair()','wide')}`:''}</section>`;
}
let mapWindow=7;
function setMapWindow(value){mapWindow=Number(value);render()}
function dashboardMap(){
  const trained=coverageAnalysis(windowHistory(mapWindow)).muscles;
  const target=muscleTarget(mapWindow);
  const heat=new Map([...trained].map(([key,row])=>[key,{...row,days:{size:row.sets>=target?3:row.sets>=target/2?2:1}}]));
  const records=[...trained].sort((a,b)=>b[1].sets-a[1].sets);
  return `<section class="dash-map"><div class="dash-heading"><h3>Músculos trabajados</h3>${select('mapWindow',[[7,'7 días'],[14,'14 días'],[28,'28 días']],mapWindow,'setMapWindow(this.value)')}</div>
    ${detailMap([...trained.keys()],[],false,'week',heat)}
    <div class="muscle-legend"><span><i class="swatch worked-1"></i> Menos del 50 %</span><span><i class="swatch worked-2"></i> 50–99 %</span><span><i class="swatch worked-3"></i> Objetivo</span></div>
    <output class="map-readout" aria-live="polite">${trained.size?'Toca un músculo para ver sus series.':'Sin series efectivas en el periodo.'}</output>
    <details><summary>Ver registro por músculo</summary>${records.map(([key,row])=>{
      const last=dateShort(row.last);
      const activity=`${row.direct} directas + ${row.indirect} indirectas · ${Math.round(row.sets/target*100)} % · ${[...row.exercises].join(', ')}`;
      return `<div class="map-date"><button data-muscle="${key}" aria-pressed="false" onclick="selectMuscle(this)">${muscleNames[key]}</button><small data-last="${key}" data-activity="${esc(activity)}">${last}</small><small>${esc(activity)}</small></div>`;
    }).join('')||'<p class="muted">Sin registros.</p>'}</details></section>`;
}
let calendarOffset=0,calendarSelection='';
function advanceCalendar(delta){calendarOffset+=delta;calendarSelection='';render()}
function selectAdvancedDay(key){calendarSelection=key;render()}
function advancedCalendar(){
  const now=new Date(),date=new Date(now.getFullYear(),now.getMonth()+calendarOffset,1);
  const days=sessionMonth(date), entries=days.flatMap(day=>day.entries);
  const selected=days.find(day=>day.key===calendarSelection);
  const offset=(date.getDay()+6)%7;
  const minutes=entries.reduce((n,h)=>n+(displayMinutes(h)||0),0);
  return `<section><div class="dash-heading"><h3>Calendario de actividad</h3><span>${date.toLocaleDateString('es-ES',{month:'long',year:'numeric'})}</span></div>
    <div class="row">${btn('‹ Mes anterior','advanceCalendar(-1)')}${btn('Mes siguiente ›','advanceCalendar(1)')}</div>
    <p>${entries.length} registros · ${minutes} min · ${entries.filter(isStrength).length} de fuerza</p>
    <p class="muted">${[...new Set(entries.map(h=>h.plan||h.name))].map(k=>esc(k)+': '+entries.filter(h=>(h.plan||h.name)===k).length).join(' · ')}</p>
    <div class="week-grid calendar-labels">${dayLabels.map(label=>`<small>${label}</small>`).join('')}</div>
    <div class="week-grid calendar-grid month-grid">${'<span aria-hidden="true"></span>'.repeat(offset)}${days.map(cell=>`<button class="week-day" data-day="${cell.key}" aria-pressed="${cell.key===calendarSelection}" onclick="selectAdvancedDay(this.dataset.day)"><b>${cell.date.getDate()}</b><span class="week-marks">${[...new Set(cell.entries.map(h=>h.plan||h.name))].map(code=>`<small class="plan-mark plan-${esc(code[0])}" title="${esc(code)}">${esc(code.length<=2?code:code.slice(0,3))}</small>`).join('')}</span></button>`).join('')}</div>
    ${selected?`<div class="calendar-detail"><b>${dateShort(selected.date)}</b>${selected.entries.map(h=>`<details><summary>${esc(h.plan?h.plan+' · '+h.name:h.name)} · ${displayMinutes(h)} min</summary><label>Duración real en minutos <input id="calendarMinutes-${esc(h.id)}" type="number" min="1" value="${displayMinutes(h)}"></label><label>Notas <textarea id="calendarNote-${esc(h.id)}">${esc(h.notes||'')}</textarea></label><button data-history-id="${esc(h.id)}" onclick="editCalendarEntry(this.dataset.historyId)">Guardar cambios</button></details>`).join('')||'<p>Sin actividad registrada.</p>'}</div>`:''}</section>`;
}
function editCalendarEntry(id){
  const entry=data.history.find(h=>h.id===id);
  if(!entry) return;
  const time=optionalNumber('calendarMinutes-'+id,1,1440);
  if(time!==null)entry.realMinutes=time;
  entry.notes=$('calendarNote-'+id).value;
  save();render();
}
function volumeSummary(entries){
  let total=0,samples=0;
  for(const entry of entries) for(const item of entry.items||[]) for(const set of item.sets.filter(workSet)){
    const value=setVolume(E[item.id],set,entry);
    if(value!==null&&value>0){total+=value;samples++}
  }
  return {total,samples};
}
function periodSummary(entries){
  const strength=entries.filter(isStrength);
  const minutes=entries.reduce((n,h)=>n+(displayMinutes(h)||0),0);
  const sets=strength.flatMap(h=>h.items||[]).filter(i=>!['cardio','mobility','agility'].includes(E[i.id].g)).reduce((n,i)=>n+i.sets.filter(workSet).length,0);
  return {strength:strength.length,minutes,sets,volume:volumeSummary(strength),coverage:coverageAnalysis(strength).families};
}
function monthReport(){
  const current=windowHistory(28),previous=windowHistory(28,28);
  if(!current.length) return 'Últimos 28 días\nSin registros en el periodo.';
  const a=periodSummary(current),b=periodSummary(previous);
  const strengths=Object.keys(muscleFamilies).map(key=>[key,a.coverage.get(key)?.sets||0]);
  const gaps=strengths.filter(([,score])=>score<muscleTarget(28)).map(([key])=>key);
  const signals=fatigueSignals();
  const notes=current.flatMap(h=>(h.items||[]).flatMap(i=>i.sets.filter(s=>s.discomfortLogged||s.pain>0)));
  const pastNotes=previous.flatMap(h=>(h.items||[]).flatMap(i=>i.sets.filter(s=>s.discomfortLogged||s.pain>0)));
  const reference=['bench','row','press','rdl'];
  const performance=reference.flatMap(id=>{
    const e=E[id],trail=comparableSessions(id,e.name);
    const latest=trail.find(r=>current.includes(r.entry)),baseline=trail.find(r=>previous.includes(r.entry));
    if(!latest) return [];
    const top=r=>r.sets.slice().sort((x,y)=>y.kg-x.kg||y.reps-x.reps)[0];
    const best=top(latest);
    const record=trail.filter(r=>!current.includes(r.entry)&&Date.parse(sessionDate(r.entry))<Date.parse(sessionDate(latest.entry))).every(r=>top(r).kg<best.kg||top(r).kg===best.kg&&top(r).reps<best.reps);
    return [e.name+' · '+setSummary(e,best)+(baseline?' frente a '+setSummary(e,top(baseline)):' · sin comparación anterior')+(trail.length>1&&record?' · mejor marca registrada':'')];
  });
  const sports=[...new Set(current.filter(h=>!h.plan||h.plan==='E').map(h=>h.name))].map(name=>name+': '+current.filter(h=>h.name===name&&(!h.plan||h.plan==='E')).reduce((n,h)=>n+displayMinutes(h),0)+' min');
  return ['Últimos 28 días',a.strength+' entrenamientos de fuerza · '+new Set(current.filter(isStrength).map(h=>day(sessionDate(h)))).size+' días · '+a.sets+' series efectivas',
    a.minutes+' min totales · '+Math.round(a.minutes/current.length)+' min medios por registro · '+current.filter(h=>h.plan&&h.realMinutes==null).length+' sesiones con duración prevista',
    a.volume.samples?'Volumen estimado con carga disponible: '+Math.round(a.volume.total)+' kg·rep ('+a.volume.samples+' series)':'Sin volumen cuantificable.',
    previous.length?'Periodo anterior: '+b.strength+' sesiones, '+b.sets+' series, '+b.minutes+' min'+(b.volume.samples?' y '+Math.round(b.volume.total)+' kg·rep estimados.':'.'):'Sin periodo anterior comparable.',
    'Fuerza y marcas: '+(performance.join('\n')||'sin series de referencia en el periodo.'),
    'Cobertura ponderada: '+strengths.map(([k,n])=>k+' '+n).join(' · '),
    'Actividad: '+(sports.join(' · ')||'sin actividad deportiva registrada.'),
    'Molestias: '+(notes.length?notes.filter(s=>s.pain>0).length+' de '+notes.length+' series valoradas'+(pastNotes.length?' frente a '+pastNotes.filter(s=>s.pain>0).length+' de '+pastNotes.length+' en el periodo anterior.':'.'):'sin valoraciones en el periodo.'),
    'Fatiga: '+(signals.join(' ')||'sin señales múltiples detectadas.'),
    gaps.length?'Próximo periodo: revisa '+gaps.slice(0,3).join(', ')+' y usa Z si tienes margen de recuperación.':'Próximo periodo: mantén la rotación y compara tus ejercicios de referencia.'
  ].join('\n\n');
}
function reportPanel(){
  const text=monthReport();
  return `<section><h3>Informe de 28 días</h3><textarea id="monthlySummary" readonly rows="17">${esc(text)}</textarea>
    ${btn('Seleccionar informe',"$('monthlySummary').select()",'wide')}
    ${btn('Exportar informe',"download('richis-informe-28-dias.txt',monthReport(),'text/plain')",'wide')}</section>`;
}
function fatiguePanel(){
  const signals=fatigueSignals();
  return `<section><h3>Recuperación y carga</h3>${signals.length?`<p>Posibles señales de fatiga acumulada</p><ul>${signals.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><p>Valora una reducción temporal de series o intensidad y vuelve a comprobar cómo respondes. Estimación basada en tus registros.</p>`:'<p class="muted">Sin varias señales consistentes en el historial disponible.</p>'}</section>`;
}
function selectMuscle(node) {
  const scope=node.closest('.dash-map,#detailPane,dialog');
  if(!scope) return;
  const key=node.dataset.muscle;
  for(const target of scope.querySelectorAll('[data-muscle]')){
    const selected=target.dataset.muscle===key;
    target.classList.toggle('muscle-selected',selected);
    if(target.hasAttribute('aria-pressed')) target.setAttribute('aria-pressed',String(selected));
  }
  const mapOutput=scope.querySelector('.map-readout');
  if(mapOutput){
    const date=scope.querySelector('[data-last="'+key+'"]');
    mapOutput.textContent=muscleNames[key]+(date?' · '+date.dataset.activity+' · último registro: '+date.textContent:' · sin series registradas');
  }
}
function muscleHotkey(event) {
  if(event.key==='Enter'||event.key===' '){event.preventDefault();selectMuscle(event.currentTarget);}
}
