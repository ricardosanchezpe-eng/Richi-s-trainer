function historicalCalendar(now=new Date()) {
  const logged=new Set(data.history.map(h=>day(h.completed||h.date)));
  const dates=Array.from({length:14},(_,index)=>{
    const date=new Date(now);
    date.setDate(now.getDate()-13+index);
    return `<div class="day ${logged.has(day(date))?'done':''}">${date.getDate()}/${date.getMonth()+1}</div>`;
  });
  return `<section><h3>Últimos 14 días</h3><div class="days">${dates.join('')}</div></section>`;
}
const sportActivities=['Tenis','Golf','Surf','Yoga','Cardio','Paseo','Bicicleta','Carrera','Caminata','Natación','Movilidad','Otro deporte'];
const durationRanges=[[4,'4 semanas'],[8,'8 semanas'],[26,'6 meses'],[52,'12 meses']];
let progressWeeks=8,progressView='consistency',progressExercise='bench',strengthMeasure='load';
const isStrength=h=>Boolean(h.plan&&h.plan!=='E');
const sessionDate=h=>h.completed||h.date;
const optionalNumber=(field,min,max)=>{
  const raw=$(field).value;
  const n=Number(raw);
  return raw!==''&&Number.isFinite(n)&&n>=min&&n<=max?n:null;
};
const weekStart=date=>{
  const d=new Date(date);
  d.setHours(0,0,0,0);
  d.setDate(d.getDate()-(d.getDay()+6)%7);
  return d;
};
function progressBuckets(count,now=new Date()){
  const last=weekStart(now);
  return Array.from({length:count},(_,index)=>{
    const start=new Date(last);start.setDate(start.getDate()-(count-1-index)*7);
    const end=new Date(start);end.setDate(end.getDate()+7);
    return {start,items:data.history.filter(h=>day(sessionDate(h))>=day(start)&&day(sessionDate(h))<day(end)&&day(sessionDate(h))<=day(now))};
  });
}
function dateShort(date){return new Intl.DateTimeFormat('es-ES',{day:'numeric',month:'short'}).format(new Date(date))}
function eventKind(h){
  if(isStrength(h)) return 'Fuerza';
  return h.plan==='E'||['Cardio','Paseo','Bicicleta','Carrera','Caminata','Natación'].includes(h.name)?'Cardio':'Deporte';
}
let progressUnits='sessions';
function consistencyChart(buckets){
  const kinds=['Fuerza','Deporte','Cardio'];
  const rows=buckets.map(({start,items})=>[start,kinds.map(k=>items.filter(h=>eventKind(h)===k).reduce((total,h)=>total+(progressUnits==='sessions'?1:displayMinutes(h)),0))]);
  const max=Math.max(1,...rows.map(([,counts])=>counts.reduce((a,b)=>a+b)));
  return `<section><h3>Constancia por semana</h3>${select('progressUnits',[['sessions','Sesiones'],['minutes','Minutos']],progressUnits,'progressUnits=this.value;render()')}
    <div class="chart-legend">${kinds.map((k,i)=>`<span><i class="kind-${i}"></i>${k}</span>`).join('')}</div>
    ${progressUnits==='minutes'?`<p class="muted">Las sesiones antiguas muestran los minutos previstos cuando falta la duración real.</p>`:''}
    <div class="trend-rows">${rows.map(([start,counts])=>`<div class="trend-row"><small>${dateShort(start)}</small><div class="stack-track" role="img" aria-label="${counts.map((n,i)=>kinds[i]+' '+n).join(', ')}">${counts.map((n,i)=>`<span class="kind-${i}" style="width:${n/max*100}%" title="${kinds[i]}: ${n}"></span>`).join('')}</div><b>${counts.reduce((a,b)=>a+b)}</b></div>`).join('')}</div></section>`;
}
const coveragePatterns={
  Empuje:['push','press','shoulder','chest','triceps'],Tracción:['pull','row','rear','biceps'],Rodilla:['quad'],Bisagra:['hinge','hip'],Unilateral:[],Tronco:['core','rotation']
};
function patternMatch(e,key){
  if(key==='Unilateral') return /unilateral|dividid|zancad|step.up|una (pierna|mano)|por lado/i.test(e.name+' '+e.tip);
  return coveragePatterns[key].includes(e.g);
}
function coverageChart(buckets){
  const keys=Object.keys(coveragePatterns);
  return `<section><h3>Cobertura por patrones</h3><p class="muted">Series de trabajo completadas por semana. Una serie puede contar en varios patrones.</p><div class="table-scroll"><table class="coverage-table"><thead><tr><th>Semana</th>${keys.map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${buckets.map(({start,items})=>{
    const counts=keys.map(k=>items.flatMap(h=>h.items||[]).filter(i=>E[i.id]&&patternMatch(E[i.id],k)).reduce((n,i)=>n+i.sets.filter(workSet).length,0));
    return `<tr><th scope="row">${dateShort(start)}</th>${counts.map(c=>`<td class="coverage-${Math.min(c,3)}">${c||'·'}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div></section>${muscleCoverageProgress(buckets.flatMap(week=>week.items))}`;
}
function muscleCoverageProgress(entries){
  const {families}=coverageAnalysis(entries);
  return `<section><h3>Cobertura muscular</h3><p class="muted">Una serie directa cuenta como 1 y una indirecta como 0,5. Las aproximaciones quedan fuera.</p>
    ${Object.keys(muscleFamilies).map(key=>{const row=families.get(key);return `<p><b>${key}</b> · ${row?.direct||0} directas + ${row?.indirect||0} indirectas · ${row?.days.size||0} días</p>`}).join('')}</section>`;
}
function strengthChart(entries){
  const anchors=['bench','row','press','rdl','legcurl','chin','hip','lib_044'];
  const ordered=[...anchors,...Object.keys(E).filter(id=>!anchors.includes(id))];
  const e=E[progressExercise];
  if(!canLoad(e))strengthMeasure='reps';
  const variants=new Map();
  for(const entry of entries){
    for(const item of entry.items||[]){
      if(item.id!==e.id) continue;
      const sets=item.sets.filter(workSet);
      if(!sets.length) continue;
      const [best]=sets.slice().sort((a,b)=>(isAssisted(e)?a.kg-b.kg:b.kg-a.kg)||b.reps-a.reps||b.rir-a.rir);
      if(!variants.has(item.variant)) variants.set(item.variant,[]);
      variants.get(item.variant).push({date:sessionDate(entry),entry,sets,best});
    }
  }
  return `<section><h3>Fuerza por ejercicio</h3><div class="chips">${anchors.map(id=>btn(esc(E[id].name),`progressExercise='${id}';render()`,id===progressExercise?'active':'')).join('')}</div>
  ${select('chartEx',ordered.map(id=>[id,E[id].name]),progressExercise,'progressExercise=this.value;render()')}
  ${canLoad(e)?select('strengthMeasure',[['load','Carga o asistencia'],['reps','Repeticiones o duración'],['e1rm','1RM estimada'],['relative','Carga / peso corporal']],strengthMeasure,'strengthMeasure=this.value;render()'):''}
  <p class="muted">${!canLoad(e)?'Mejor serie por sesión en '+unitFor(e):isAssisted(e)?'Menos kg indican menos asistencia.':'Consulta peso y repeticiones juntos para interpretar la mejora.'}</p>
  ${[...variants].map(([name,points])=>strengthSeries(e,name,points)).join('')||'<p class="muted">Sin series de trabajo registradas en este periodo.</p>'}</section>`;
}
function sessionMetric(point,metric){const values=point.sets.map(metric).filter(Number.isFinite);return values.length?Math.max(...values):null;}
function strengthSeries(e,name,points){
  points.sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
  const hasLoad=canLoad(e)&&strengthMeasure==='load'&&(points.some(p=>p.best.kg>0)||isAssisted(e));
  const valueFor=point=>{
    if(strengthMeasure==='e1rm') return sessionMetric(point,set=>estimate1RM(e,set,point.entry));
    if(strengthMeasure==='relative') return point.entry.bodyWeight>0?sessionMetric(point,set=>{const load=effectiveLoad(e,set,point.entry);return load===null?null:load/point.entry.bodyWeight}):null;
    return hasLoad?point.best.kg:Math.max(...point.sets.map(set=>set.reps));
  };
  const metrics={e1rm:'kg · Epley (2–10 rep.)',relative:'× peso corporal'};
  const maxVolume=points.map(p=>{const values=p.sets.map(set=>setVolume(e,set,p.entry)).filter(Number.isFinite);return values.length?values.reduce((a,b)=>a+b,0):null}).filter(Number.isFinite);
  const loadRecords=new Map();
  for(const point of points)for(const set of point.sets){
    if(!canLoad(e)||!Number.isFinite(set.kg)||!Number.isFinite(set.reps))continue;
    loadRecords.set(set.kg,Math.max(set.reps,loadRecords.get(set.kg)||0));
  }
  const recordLines=[...loadRecords].sort((a,b)=>isAssisted(e)?a[0]-b[0]:b[0]-a[0]).map(([kg,reps])=>`<li>${kg} kg${isAssisted(e)?' de ayuda':''} · ${reps} ${unitFor(e)}</li>`);
  points=points.filter(p=>Number.isFinite(valueFor(p)));
  if(!points.length) return `<article class="strength-series"><h4>${esc(name)}</h4><p>Sin datos comparables para esta métrica.</p></article>`;
  const values=points.map(valueFor);
  const record=hasLoad&&isAssisted(e)?Math.min(...values):Math.max(...values);
  const unit=metrics[strengthMeasure]||(hasLoad?(isAssisted(e)?'kg de asistencia':'kg de carga'):unitFor(e));
  const min=Math.min(...values),max=Math.max(...values);
  const first=Date.parse(points[0].date),span=Math.max(1,Date.parse(points.at(-1).date)-first);
  const coords=values.map((v,i)=>[points.length===1?150:12+(Date.parse(points[i].date)-first)/span*276,82-(max===min?34:(v-min)/(max-min)*66)]);
  return `<article class="strength-series"><h4>${esc(name)}</h4><small>${unit}</small><p>Récord en el periodo <b>${record.toFixed(2).replace(/\.?0+$/,'')}</b>${maxVolume.length?` · Mejor volumen por sesión ${Math.round(Math.max(...maxVolume))} kg·rep.`:''}</p><svg class="trend-svg" viewBox="0 0 300 94" role="img" aria-label="Evolución de ${esc(name)}">
    <path d="M12 82 H288" stroke="#496756"/><polyline fill="none" stroke="#c9f39d" stroke-width="2" points="${coords.map(p=>p.join(',')).join(' ')}"/>${coords.map(([x,y],i)=>{const label=dateShort(points[i].date)+' · '+values[i].toFixed(2)+' '+unit+' · '+setSummary(e,points[i].best)+rirText(e,points[i].best);return `<circle cx="${x}" cy="${y}" r="6" fill="#c9f39d" tabindex="0" role="button" aria-label="${esc(label)}" data-point="${esc(label)}" onclick="selectTrendPoint(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();selectTrendPoint(this)}"><title>${esc(label)}</title></circle>`}).join('')}</svg>
    <p class="muted trend-point" aria-live="polite">Toca un punto para ver la serie.</p>${recordLines.length?`<details><summary>Mejores repeticiones por carga</summary><ul>${recordLines.join('')}</ul></details>`:''}<details><summary>${points.length} ${points.length===1?'sesión':'sesiones'} · ${setSummary(e,points.at(-1).best)}${rirText(e,points.at(-1).best)}</summary>${points.slice().reverse().map(({date,sets})=>`<p><b>${dateShort(date)}</b> · ${sets.map(s=>setSummary(e,s)+rirText(e,s)).join(' / ')}</p>`).join('')}</details></article>`;
}
function selectTrendPoint(point){point.closest('article').querySelector('.trend-point').textContent=point.dataset.point;}
function nextSport(){
  return (data.settings.plannedSports||[]).filter(item=>item.date>=day(new Date())).slice().sort((a,b)=>a.date.localeCompare(b.date))[0];
}
function sportForm(){
  return `<section><h3>Registrar deporte</h3>
    <label for="sport">Actividad</label>${select('sport',sportActivities.map(x=>[x,x]),'Tenis','sportFields()')}
    <div class="row"><label for="sportmin">Minutos<input id="sportmin" type="number" value="45" min="1"></label>
    <label for="sportdate">Fecha<input id="sportdate" type="date" value="${day(new Date())}"></label></div>
    <label for="sportRpe">Intensidad percibida (1–10, opcional)<input id="sportRpe" type="number" min="1" max="10" inputmode="numeric"></label>
    <label id="sportExtraLabel"><span></span><input id="sportExtra" type="number" step="any" min="0"></label>
    <label>Notas (opcional)<textarea id="sportNotes" rows="2"></textarea></label>
    <label>Distancia (km, opcional)<input id="sportDistance" type="number" min="0" step="0.01"></label>
    <label id="sportMetricLabel" for="sportMetric" hidden><span></span><input id="sportMetric" type="number" step="any" min="0"></label>
    <label id="sportSpeedUnitLabel" for="sportSpeedUnit" hidden>Unidad de velocidad ${select('sportSpeedUnit',[['km/h','km/h'],['mph','mph']],'km/h','')}</label>
    ${btn('Guardar actividad','addSport()','primary wide')}
    <details><summary>Planificar próxima actividad</summary><label for="plannedDate">Fecha prevista</label><input id="plannedDate" type="date" min="${day(new Date())}" value="${day(new Date())}">
    ${btn('Añadir al calendario','planSport()','wide')}
    ${(data.settings.plannedSports||[]).filter(x=>x.date>=day(new Date())).map(x=>`<p>${esc(x.name)} · ${dateShort(x.date+'T12:00:00')} <button class="danger" data-planned-id="${esc(x.id)}" onclick="removePlannedSport(this.dataset.plannedId)">Quitar</button></p>`).join('')}</details></section>`;
}
function sportFields(){
  const sport=$('sport').value;
  const extra=$('sportExtraLabel');extra.hidden=!['Tenis','Golf','Surf'].includes(sport);
  extra.querySelector('span').textContent=({Golf:'Distancia media de drive (m)',Tenis:'Agilidad percibida (0–10)',Surf:'Minutos de remada'})[sport]+' · opcional';$('sportExtra').value='';
  const label=$('sportMetricLabel');
  label.hidden=!['Golf','Surf'].includes(sport);
  label.querySelector('span').textContent=sport==='Golf'?'Mediana de velocidad de palo (opcional)':'Fatiga al remar (0–10, opcional)';
  $('sportSpeedUnitLabel').hidden=sport!=='Golf';
  $('sportMetric').value='';
}
function addSport(){
  const minutes=optionalNumber('sportmin',1,1440),date=$('sportdate').value,name=$('sport').value;
  if(minutes===null||!date||!sportActivities.includes(name)) return;
  const raw=optionalNumber('sportMetric',name==='Golf'?1:0,name==='Golf'?400:10);
  const metric=name==='Golf'&&raw!==null?{value:raw,unit:$('sportSpeedUnit').value}:name==='Surf'&&raw!==null?{value:raw,unit:'/10'}:null;
  data.history.push({id:uid(),date:new Date(date+'T12:00:00').toISOString(),name,minutes,realMinutes:minutes,rpe:optionalNumber('sportRpe',1,10),metric,extra:optionalNumber('sportExtra',0,name==='Tenis'?10:1440),notes:$('sportNotes').value,distanceKm:optionalNumber('sportDistance',0,2000),items:[]});
  data.settings.plannedSports=(data.settings.plannedSports||[]).filter(x=>x.date!==date||x.name!==name);
  save();render();
}
function planSport(){
  const date=$('plannedDate').value,name=$('sport').value;
  if(!date||date<day(new Date())||!sportActivities.includes(name)) return;
  const events=data.settings.plannedSports??=[];
  if(events.some(x=>x.date===date&&x.name===name)) return;
  events.push({id:uid(),date,name});save();render();
}
function removePlannedSport(id){
  data.settings.plannedSports=(data.settings.plannedSports||[]).filter(x=>x.id!==id);save();render();
}
function sportsProgress(entries){
  const names=[...sportActivities,'Cardio y movilidad'];
  const totals=names.map(name=>[name,entries.filter(h=>h.plan==='E'?name==='Cardio y movilidad':!h.plan&&h.name===name)]);
  return `<section><h3>Deporte y carga</h3>${totals.filter(([,rows])=>rows.length).map(([name,rows])=>`<article class="strength-series"><h4>${name}</h4>
    <b>${rows.length} sesiones · ${rows.reduce((n,h)=>n+displayMinutes(h),0)} min</b>
    ${sportMetricChart(name,rows)}${extraTrend(name,rows)}<details><summary>Ver registros</summary>${rows.slice().reverse().map(h=>`<p>${dateShort(h.date)} · ${displayMinutes(h)} min · Intensidad ${h.rpe??'sin dato'}${h.metric?` · ${esc(h.metric.value)} ${esc(h.metric.unit)}`:''}</p>`).join('')}</details></article>`).join('')||'<p class="muted">Sin deportes registrados en este periodo.</p>'}
    <h4>Pierna y deporte en el calendario</h4>${entries.filter(h=>!h.plan||(h.items||[]).some(i=>E[i.id]&&['quad','hinge','hip','kneeflexion'].includes(E[i.id].g)&&i.sets.some(workSet))).slice().reverse().slice(0,20).map(h=>`<p>${dateShort(sessionDate(h))} · ${h.plan?'Fuerza de pierna · ':''}${esc(h.name)}</p>`).join('')||'<p class="muted">Sin actividad en el periodo.</p>'}</section>`;
}
function sportMetricChart(name,entries){
  const config={Golf:['Velocidad de palo','km/h',h=>h.metric?Number(h.metric.value)*(h.metric.unit==='mph'?1.609344:1):null],Tenis:['Intensidad percibida','/10',h=>h.rpe],Surf:['Fatiga al remar','/10',h=>h.metric?.value]};
  if(!config[name]) return '';
  const [label,unit,read]=config[name];
  const rows=entries.map(h=>[h.date,read(h)]).filter(([,n])=>Number.isFinite(n)).sort((a,b)=>Date.parse(a[0])-Date.parse(b[0]));
  if(!rows.length) return '';
  const values=rows.map(([,n])=>n),min=Math.min(...values),max=Math.max(...values);
  const points=rows.map(([,n],index)=>[rows.length===1?150:12+index/(rows.length-1)*276,60-(min===max?20:(n-min)/(max-min)*50)]);
  return `<p class="muted">${label} · Último: ${values.at(-1).toFixed(1)} ${unit}</p><svg class="trend-svg" viewBox="0 0 300 68" role="img" aria-label="${label}"><polyline fill="none" stroke="#8ac8ec" stroke-width="2" points="${points.map(p=>p.join(',')).join(' ')}"/>${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3" fill="#8ac8ec"><title>${dateShort(rows[i][0])} · ${values[i].toFixed(1)} ${unit}</title></circle>`).join('')}</svg>`;
}
const discomfortZones=['Rodilla','Tobillo','Cadera','Lumbar','Hombro','Codo','Muñeca','Otra'];
function reviewTolerance(entries){
  const rows=entries.flatMap(h=>(h.items||[]).filter(i=>i.stopped||i.sets.some(s=>s.pain>0||s.discomfortLogged)).map(i=>[h,i]));
  const logged=rows.flatMap(([h,i])=>i.sets.filter(s=>s.pain>0||s.discomfortLogged));
  const affected=logged.filter(s=>s.pain>0);
  const weekly=progressBuckets(progressWeeks).map(w=>({start:w.start,count:w.items.filter(h=>h.items?.some(i=>i.sets.some(s=>s.pain>0))).length}));
  return `<section><h3>Tolerancia y cambios</h3><p>${affected.length} series con molestia · ${logged.length-affected.length} registros de 0/10</p>
  <div class="chips">${weekly.map(w=>`<span>${dateShort(w.start)} · ${w.count}</span>`).join('')}</div><small>Sesiones con molestia por semana. Las actividades del mismo día aparecen como contexto.</small>${rows.slice().reverse().map(([h,i])=>{
    const notes=i.sets.filter(s=>s.pain>0||s.discomfortLogged).map(s=>`${esc(s.pain)}/10 (${esc(s.zone||'sin zona')} · ${esc(s.side||'sin lado')})`);
    const sport=entries.filter(a=>!a.plan&&sportActivities.includes(a.name)&&day(sessionDate(a))===day(sessionDate(h))).map(a=>a.name);
    return `<p>${dateShort(sessionDate(h))} · <b>${esc(i.variant)}</b> · ${i.stopped?'Cambiado u omitido · ':''}${notes.join(', ')||'Sin dato de molestia'}${sport.length?' · Ese día '+esc(sport.join(', ')):''}</p>`;
  }).join('')||'<p class="muted">Sin cambios ni molestias registradas en este periodo.</p>'}</section>`;
}
function history(){
  const buckets=progressBuckets(progressWeeks);
  const entries=buckets.flatMap(week=>week.items);
  const views={consistency:['Constancia',()=>consistencyChart(buckets)],strength:['Fuerza',()=>strengthChart(entries)],coverage:['Cobertura',()=>coverageChart(buckets)],sports:['Deporte',()=>sportsProgress(entries)],tolerance:['Tolerancia',()=>reviewTolerance(entries)],calendar:['Calendario',advancedCalendar],report:['Informe',reportPanel],fatigue:['Recuperación',fatiguePanel]};
  return `<h2>Tu progreso</h2>${patternPanel()}${weekTrend()}<label for="progressRange">Periodo</label>${select('progressRange',durationRanges,progressWeeks,'progressWeeks=Number(this.value);render()')}
    <div class="chips progress-tabs">${Object.entries(views).map(([key,[label]])=>btn(label,`progressView='${key}';render()`,key===progressView?'active':'')).join('')}</div>
    ${views[progressView][1]()}
    ${historicalCalendar()}${sportForm()}
    <section><h3>Histórico</h3>${data.history.slice().reverse().map(h=>`<details><summary>${day(sessionDate(h))} · ${esc(h.name)}</summary><p>${displayMinutes(h)} min${h.plan&&h.realMinutes==null?' previstos':''} ${h.plan==='E'?esc(h.modality||'Cardio')+' · '+esc(h.cardio)+' min activos '+(h.meters?esc(h.meters)+' m':''):''} · ${esc(h.notes||'')}</p>${(h.items||[]).map(i=>`<p>${esc(i.variant)}: ${i.sets.filter(workSet).map(x=>setSummary(E[i.id],x)).join(' / ')}</p>`).join('')}${btn('Eliminar',`removeHistory('${esc(h.id)}')`,'danger')}</details>`).join('')||'<p>Aún no hay entrenamientos.</p>'}</section>`;
}
function removeHistory(id){if(confirm('¿Eliminar este registro?')){data.history=data.history.filter(h=>h.id!==id);save();render()}}
