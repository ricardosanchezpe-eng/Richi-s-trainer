function home(){
 const d=data.draft, today=new Date(), idx=chosen??nextStrength(), [code,name,list]=plans[idx];
 const days=sessionWeek(today), entries=days.flatMap(day=>day.entries);
 const generated=d||generateSession(plans[idx],minutes,mode);
 const ids=generated.items.filter(i=>!i.stopped).map(i=>i.id);
 const pic=E[ids[0]]||E.lib_179, sport=nextSport();
 const count=entries.filter(isStrength).length, goal=mainRotation().length;
 const stats=entries.reduce((a,h)=>a+Number(displayMinutes(h)||0),0);
 const sets=entries.flatMap(h=>h.items||[]).filter(i=>!['cardio','agility','mobility'].includes(E[i.id].g)).flatMap(i=>i.sets).filter(workSet).length;
 return `<div class="today"><div class="between"><div><div class="eyebrow">${today.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</div><h1>Hola, Richi</h1></div><div class="ring" style="--pct:${Math.min(100,count/goal*100)}%"><b>${count}/${goal}</b></div></div>
 <section class="launch">
 <div class="poster"><div><span class="eyebrow">${d?'En curso':idx===nextStrength()?'Siguiente':'Sesión'} · ${esc(d?.plan||code)}</span><h2>${esc(d?.name||name)}</h2><small>${d?.minutes||minutes} min · ${esc(places[d?.mode||mode])}</small></div><div class="heroArt">${visual(pic,pic.name,true)}</div></div>
 ${d?'':`<div class="planline">${selectablePlans().map(([n])=>btn(plans[n][0],`chosen=${n};render()`,idx===n?'on':'')).join('')}</div>
 <div class="timebar">${[20,30,45,60].map(m=>btn(m+' min',`minutes=${m};render()`,minutes===m?'on':'')).join('')}</div>`}
 ${generated.estimate&&code!=='E'?`<p class="muted">≈ ${generated.estimate} min · ${generated.items.filter(i=>!i.stopped).reduce((a,i)=>a+(i.plannedSets||0),0)} series · ${generated.light?'Volumen reducido':'Plan de hoy'}</p>`:''}
 ${btn(d?'Continuar sesión  →':'Empezar sesión  →','start()','primary wide launchBtn')}
 ${d?btn('Descartar sesión','discardWorkout()','danger wide'):`<div class="duo">${select('mode',Object.entries(places),mode,'mode=this.value;render()')}${select('planMode',[['split','4 sesiones'],['three','3 sesiones'],['full','2 sesiones']],data.settings.planMode||'split','data.settings.planMode=this.value;chosen=null;save();render()')}</div>`}
 <details><summary>${ids.length?ids.length+' ejercicios':(d?.plan||code)==='E'?'Cardio y movilidad':'Sin ejercicios disponibles'} · Ver plan</summary><p>${esc(generated.reason||generated.adaptiveReason||'')}</p>${ids.map(id=>`<button class="line" onclick="showVisual('${id}')">${esc(E[id].name)} →</button>`).join('')}${!d?'<label>Energía opcional (1–5)'+select('energy',[1,2,3,4,5].map(x=>[x,x]),energy,'energy=Number(this.value);render()')+'</label>':''}</details></section>
 ${sport?`<p>Próximo · ${esc(sport.name)} · ${dateShort(sport.date+'T12:00:00')}</p>`:''}
 ${fatigueSignals().length?btn('Revisar señales de recuperación →',"progressView='fatigue';go('history')",'wide'):''}
 <div class="numbers"><div><b>${count}</b> Fuerza</div><div><b>${sets}</b> Series</div><div><b>${stats}</b> Minutos</div></div>
 ${calendarOverview(days,today)}${dashboardMap()}${calendarOverview(sessionMonth(today),today,true)}</div>`
}
function mark(i,j){
 const item=data.draft.items[i], s=item.sets[j], e=E[item.id];
 if(!s.done&&(!(s.reps>0)||s.rir>10||s.rpe>10||s.rpe===0||s.pain>10||e.unit==='rep.'&&!Number.isInteger(s.reps)))return alert('Revisa la cantidad, el esfuerzo y las molestias.');
 s.done=!s.done;
 timerEnd=s.done&&e.unit!=='min'?Date.now()+e.rest*1000:0;
 data.draft.restUntil=timerEnd;save();render();
}
function addSet(i){
 const item=data.draft.items[i],e=E[item.id],prev=item.sets.filter(s=>s.kind!=='warmup').at(-1);
 item.sets.push({kg:prev?.kg||0,reps:prev?.reps||e.lo,rir:null,pain:0,done:false,side:prev?.side||'ambos',loadBasis:prev?.loadBasis});
 item.plannedSets=item.sets.filter(s=>s.kind!=='warmup').length;save();render()
}
function sheet(item,i){
 const e=E[item.id],load=canLoad(e),card=e.unit==='min',rir=e.unit==='rep.';
 const fields=[...(load?[['kg',isAssisted(e)?'Ayuda kg':'kg']]:[]),['reps',e.unit],...(card?[['meters','m opc.'],['rpe','RPE']]:rir?[['rir','RIR']]:[])];
 const last=recent(e.id,item.variant)?.sets.filter(workSet);
 let n=0;
 return `<section class="lift" id="workoutExercise${i}" tabindex="-1"><div class="eyebrow">${data.draft.expressPair?.includes(item.id)?'A'+(1+data.draft.expressPair.indexOf(item.id))+' · ':''}${i+1} / ${data.draft.items.length} · ${item.role==='Potencia'?'4':e.lo+'–'+e.hi} ${e.unit} ${card?'':' · '+e.rest+' s descanso'}</div>
 ${visualHead(e,item.variant)}<small>${esc(item.role||'')} · ${esc(movement(e).map(i=>patternNames[i]).join(' · ')||'Complemento')}</small>${item.caution?'<p class="warning">Molestias previas. Cambia o quita el ejercicio si reaparece el dolor.</p>':''}${item.stopped?'<small>Interrumpido · '+item.sets.filter(workSet).length+' series guardadas</small></section>':`
 ${isUnilateral(e)?'<p>Una serie incluye ambos lados. Anota por lado.</p>':''}
 ${isAssisted(e)?'<p>Menos ayuda implica más carga efectiva.</p>':''}
 ${card?'<p>Distancia y esfuerzo percibido (1–10) opcionales.</p>':''}
 ${last?.length?`<small>Anterior · ${last.map(s=>setSummary(e,s)).join(' / ')}</small>`:''}
 ${progressionControl(item,i)}
 <div class="matrix" style="--cols:${fields.length}"><div class="record"><span>#</span>${fields.map(f=>'<span>'+f[1]+'</span>').join('')}<span>Listo</span></div>
 ${item.sets.map((s,j)=>{
 const warm=s.kind==='warmup', num=warm?'A':++n;
 const input=(k,label)=>`<input aria-label="${label} serie ${num}" type="number" min="0" inputmode="${k==='kg'||k==='reps'&&card?'decimal':'numeric'}" step="any" placeholder="–" value="${esc(s[k]??'')}" onfocus="this.select()" oninput="edit(${i},${j},'${k}',this.value)" ${s.done?'readonly':''}>`;
 return `<div class="record ${s.done?'checked':''}"><b>${num}</b>${fields.map(f=>input(...f)).join('')}${btn(s.done?'✓':'○',`mark(${i},${j})`,s.done?'primary':'mark')}</div>
 ${isAssisted(e)?`<small id="effective-${i}-${j}">${workoutEffective(e,s,data.draft)}</small>`:''}
 <details class="meta"><summary>${warm?'Aproximación':'Detalles'} · Molestia ${s.discomfortLogged||s.pain?esc(s.pain)+'/10':'–'} ${s.side!=='ambos'?esc(s.side):''}</summary>
 <div class="duo"><label>Molestia 0–10${input('pain','Molestia').replace('readonly','').replace('oninput','onchange').replace('this.value)','this.value);render()')}</label>
 <label>Zona${select('zone'+i+'-'+j,['',...discomfortZones].map(x=>[x,x||'Sin zona']),s.zone,`edit(${i},${j},'zone',this.value)`)}</label>
 ${card?'':`<label>Lado${select('side'+i+'-'+j,[['ambos','Ambos'],['izq','Izquierdo'],['der','Derecho']],s.side,`edit(${i},${j},'side',this.value);render()`)}</label>
 <label>Tipo${select('kind'+i+'-'+j,[['work','Trabajo'],['warmup','Aproximación']],s.kind,`edit(${i},${j},'kind',this.value);render()`)}</label>`}
 ${!e.single&&load&&/mancuerna|kettlebell/i.test(e.name)?select('basis'+i+'-'+j,[['total','Total'],['perHand','Por mano']],s.loadBasis,`edit(${i},${j},'loadBasis',this.value)`):''}
 ${!s.done&&item.sets.length>1?btn('Quitar fila',`dropSet(${i},${j})`,'danger'):''}</div></details>`
 }).join('')}</div>
 <div class="duo">${btn(card?'+ Intervalo':'+ Serie',`addSet(${i})`)}${load&&rir?btn('+ Aprox.',`addWarmupSet(${i})`):''}</div>
 <div class="between">${item.sets.every(s=>s.done)?'<small>Completado</small>':`<button class="line" id="changeExercise${i}" onclick="swapOptions(${i})">Cambiar</button>`}${btn('Quitar',`askSkip(${i})`,'line danger')}</div></section>`}`
}
function dropSet(i,j){
 const it=data.draft.items[i];
 if(it.sets[j].done||it.sets[j].pain>0||it.sets[j].discomfortLogged)return alert('Se conserva la fila porque tiene datos registrados.');
 if(it.sets[j].kind!=='warmup'&&it.sets.filter(s=>s.kind!=='warmup').length===1)return alert('Usa Quitar para retirar el ejercicio.');
 it.sets.splice(j,1);it.plannedSets=it.sets.filter(s=>s.kind!=='warmup').length;save();render()
}
function workout(){
 const d=data.draft;if(!d)return home();
 const all=d.items.flatMap(it=>it.sets.filter(s=>s.kind!=='warmup'&&(!it.stopped||s.done))),done=all.filter(workSet).length;
 return `<h2>${esc(d.plan)} · ${esc(d.name)}</h2>
 <div class="clock between"><b id="elapsed"></b><span>${done}/${all.length} series</span><button id="timer" onclick="timerEnd=0;data.draft.restUntil=0;save();tick()"></button></div>
 ${d.adaptiveReason?'<p>'+esc(d.adaptiveReason)+'</p>':''}
 ${d.unavailable?.length?'<small>Fuera de la sesión · '+d.unavailable.map(id=>esc(E[id]?.name||id)).join(', ')+'</small>':''}
 <details class="fold"><summary>Calentamiento · ${d.minutes===20?3:5} min</summary>${warmup(d)}</details>
 <details class="fold"><summary>Opciones · peso corporal y complementos</summary><label>Peso corporal (kg)<input type="number" value="${esc(d.bodyWeight??'')}" onchange="setBodyWeight(this.value)"></label>${optionalSportBlocks(d)}${d.plan!=='R'?btn('Añadir complemento de rodilla','supplementalKnee()','wide'):''}</details>
 ${d.minutes<=30&&expressPair(d)?expressTools(d):''}${d.plan==='E'?cardioForm(d):''}
 ${d.items.map(sheet).join('')}<button id="addWorkoutExercise" class="wide" onclick="openExercisePicker()">+ Añadir ejercicio</button>
 <section><h3>Cierre de sesión</h3><p>Vuelta a la calma · 5 min de movilidad suave.</p>
 <label>Duración real en minutos<input id="realMinutes" type="number" min="1" placeholder="${elapsedMinutes(d)}" value="${esc(d.realMinutes??'')}" oninput="data.draft.realMinutes=+this.value>0?Math.round(+this.value):null;save()"></label><label>Notas<textarea oninput="data.draft.notes=this.value;save()">${esc(d.notes)}</textarea></label>
 ${btn('Finalizar y guardar','finish()','primary wide')}${btn('Descartar sesión','discardWorkout()','danger wide')}</section>`
}
function rirText(e,s){return e.unit==='rep.'&&Number.isFinite(s.rir)?' · RIR '+s.rir:''}
function weekTrend(){
 const recent=windowHistory(7),before=windowHistory(7,7);
 const metrics=[['Fuerza',a=>a.filter(isStrength).length],['Series',a=>a.flatMap(h=>h.items||[]).filter(i=>!['cardio','agility','mobility'].includes(E[i.id].g)).flatMap(i=>i.sets).filter(workSet).length],['Minutos',a=>a.reduce((n,h)=>n+Number(displayMinutes(h)||0),0)]];
 return '<section><h3>Últimos 7 días</h3><small>Comparativa con los 7 días anteriores</small>'+metrics.map(([name,fn])=>{
 const a=fn(recent),b=fn(before),base=Math.max(1,a,b);
 return `<div class="trendrow"><b>${name}</b><div><i style="width:${100*a/base}%"></i><i style="width:${100*b/base}%"></i></div><b>${a} <small>/ ${b}</small></b></div>`
 }).join('')+'</section>'
}
function localBackup(){
 try{const copy=localStorage.getItem(KEY+'-before-v41');if(copy)download('richis-previo-v41.json',copy,'application/json');else alert('No hay copia previa guardada en este dispositivo.')}catch{alert('Copia local no disponible.')}
}
