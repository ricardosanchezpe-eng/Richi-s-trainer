function recent(id,variant){
  return comparableSessions(id,variant)[0]?.item;
}
function suggest(e,variant){
  const last=recent(e.id,variant)?.sets.filter(workSet).at(-1);
  return last?{kg:last.kg,reps:last.reps}:{kg:0,reps:e.lo};
}
function seededSets(e,variant,count){
  const previous=recent(e.id,variant)?.sets.filter(workSet)||[];
  const defaults=suggest(e,variant);
  return Array.from({length:count},(_,index)=>{
    const prior=previous[index]||defaults;
    return {kg:prior.kg??0,reps:prior.reps??e.lo,rir:null,pain:0,done:false,side:prior.side||'ambos',...(prior.loadBasis?{loadBasis:prior.loadBasis}:{})};
  });
}
function loadStep(e,load){return isAssisted(e)?2.5:/mancuern/i.test(e.name)?1:load>=20?2.5:1}
function approximation(e,set,weight){
  const type=exerciseLoadType(e);
  if(!set||unitFor(e)!=='rep.'||!['external','assisted'].includes(type)||!set.kg&&type!=='assisted') return null;
  let kg;
  if(type==='assisted'){
    if(!Number.isFinite(weight)||weight<=set.kg) return null;
    kg=Math.min(weight,Math.round((weight+set.kg)/2/2.5)*2.5);
    if(kg<=set.kg) return null;
  } else {
    const step=loadStep(e,set.kg);
    kg=Math.round(set.kg*.5/step)*step;
    if(kg<=0||kg>=set.kg) return null;
  }
  return {...set,kg,reps:Math.min(8,set.reps||e.lo),rir:null,kind:'warmup',done:false};
}
function withApproximation(e,sets,weight){
  const first=approximation(e,sets[0],weight);
  return first?[first,...sets]:sets;
}
function progressionAdvice(item){
  const e=E[item.id];
  if(item.caution||item.sets.some(s=>s.pain>0))return {text:'Sin subida sugerida. Si molesta, interrumpe o cambia el ejercicio.'};
  if(item.role==='Potencia'||movement(e).includes(13))return {text:'Prioriza velocidad y control. Termina la serie si baja la velocidad.'};
  if(e.g==='mobility')return {text:'Avanza en control y recorrido cómodo.'};
  if(e.id==='lib_126')return {text:'Busca estabilidad a ambos lados antes de prolongar el equilibrio.'};
  if(e.unit==='min')return {text:'Compara el tiempo a esfuerzo similar antes de aumentar la intensidad.'};
  if(e.unit==='s'||e.unit==='m')return {text:'Consolida la técnica antes de añadir segundos o metros.'};
  if(data.draft?.light)return {text:'Sesión de volumen moderado. Sin subida de carga sugerida.'};
  const [last,prior]=comparableSessions(item.id,item.variant);
  if(!['external','assisted','weightedBody'].includes(exerciseLoadType(e))) return null;
  if(!last||!prior)return null;
  const current=last.sets.at(-1),target=last.item.plannedSets??last.item.sets.filter(set=>set.kind!=='warmup').length;
  const assisted=isAssisted(e),step=loadStep(e,current.kg);
  if(last.sets.some(set=>set.pain>=4)) return {text:'Mantén o cambia el ejercicio según tolerancia. Hay molestias registradas.'};
    if(item.sets.some(s=>s.pain>0)||recentDiscomfort(e))return {text:'Hay molestias registradas. Revisa la variante antes de continuar.'};
  if(fatigueSignals().length)return {text:'Varias señales de fatiga. Hoy no se propone subir la carga.'};
  if([last,prior].some(x=>x.sets.length<(x.item.plannedSets||1)||x.item.stopped||x.sets.some(s=>!Number.isFinite(s.rir)||s.pain>0||s.kg!==current.kg||(s.side||'ambos')!==(current.side||'ambos')||(s.loadBasis||'total')!==(current.loadBasis||'total'))))return {text:'Faltan dos sesiones comparables sin molestias y con RIR. Mantén la referencia si te resulta cómoda.'};
  if(item.sets.some(s=>s.kind!=='warmup'&&(s.kg!==current.kg||s.done)))return null;
  const comparable=current.kg===prior.sets.at(-1).kg;
  if(last.sets.every(s=>s.reps>=e.hi)&&prior.sets.some(s=>s.reps<e.hi||s.rir<2))return {text:'Has llegado al máximo del rango. Confírmalo otra sesión antes de subir.'};

  const low=current.reps<e.lo&&current.rir<=1;
  if(low&&comparable&&prior.sets.at(-1).rir<=1&&current.kg>0){
    return {text:assisted?'Aumenta un escalón de asistencia para recuperar margen.':'Reduce un escalón de carga si quieres recuperar margen.',delta:assisted?step:-step};
  }
  if(last.sets.length<target||last.sets.some(set=>set.rir<2||set.pain>0)) return {text:'Mantén la carga registrada y consolida las series previstas.'};
  if(!last.sets.every(set=>set.reps>=e.hi)) return {text:'Intenta una repetición más dentro del rango con la misma carga.',reps:1};
  if(e.g==='lateral'&&current.reps<e.hi+2)return {text:'Añade una repetición controlada antes de subir el peso.',reps:1};
  if(!current.kg) return {text:'Mantén la variante y consolida el rango con control.'};
  return {text:assisted?'Puedes probar un escalón menos de asistencia.':'Puedes probar un escalón pequeño de carga.',delta:assisted?-step:step,restart:true};
}
function applyProgression(index){
  const draft=data.draft,item=draft?.items[index];
  const advice=item&&progressionAdvice(item);
  if(!advice||item.adviceUsed)return;item.adviceUsed=true;
  const e=E[item.id];
  for(const set of item.sets){
    if(set.done||set.kind==='warmup') continue;
    if(advice.delta) set.kg=Math.max(0,set.kg+advice.delta);
    if(advice.restart) set.reps=e.lo;
    if(advice.reps&&set.reps<e.hi+(e.g==='lateral'?2:0)){set.reps++;break}
  }
  const warmup=item.sets.findIndex(set=>set.kind==='warmup'&&!set.done);
  if(warmup>=0){
    const first=approximation(e,item.sets.find(set=>set.kind!=='warmup'),draft.bodyWeight);
    item.sets.splice(warmup,1,...(first?[first]:[]));
  }
  save();render();
}
function progressionControl(item,index){
  const advice=progressionAdvice(item);
  if(!advice||item.adviceUsed) return '';
  const usable=!item.adviceUsed&&item.sets.some(set=>!set.done&&set.kind!=='warmup');
  return `<p class="muted">${advice.text}</p>${usable&&(advice.reps||advice.delta)?btn('Aplicar sugerencia',`applyProgression(${index})`,'wide'):''}`;
}
function isAssisted(e){return e.load==='assisted'}

