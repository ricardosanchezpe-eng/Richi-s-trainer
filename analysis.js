function go(t){detail=null;tab=t==='workout'&&!data.draft?'home':t;render();window.scrollTo(0,0)}function btn(s,fn,cls=''){return `<button class="${cls}" onclick="${fn}">${s}</button>`}function select(id,opts,val,fn){return `<select id="${id}" onchange="${fn}">${opts.map(([v,n])=>`<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(n)}</option>`).join('')}</select>`}function stat(n,v){return `<div class="stat"><small>${n}</small><b>${v}</b></div>`}const muscleFamilies={
  Pecho:['pec','pecUp','pecLow'],Espalda:['dorsal','rhomb','traps','trapUp'],
  Hombros:['deltA','deltM','deltP','cuff','serr'],Brazos:['tri','bi','brach','fore'],
  Cuádriceps:['quad'],Isquiotibiales:['ham'],Glúteos:['gl','glmed','add','hipflex'],
  Pantorrilla:['gas','sol','tibP','tibA','foot'],Tronco:['abs','ob','deep','erector','lumbar']
};
function windowHistory(days,offset=0,now=new Date()){
  const end=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1-offset);
  const start=new Date(end);start.setDate(start.getDate()-days);
  return data.history.filter(entry=>day(sessionDate(entry))>=day(start)&&day(sessionDate(entry))<day(end));
}
function muscleTarget(days){return (data.settings.planMode==='full'?3:4)*days/7}
function isUnilateral(e){return e.single}


function exerciseLoadType(e){return e.load}






function effectiveLoad(e,set,entry){
  const type=exerciseLoadType(e);
  const weight=entry?.bodyWeight;
  if(!Number.isFinite(set.kg)) return null;
  if(type==='assisted'||type==='body'||type==='weightedBody'){
    if(!Number.isFinite(weight)||weight<=0) return null;
    return type==='assisted'?Math.max(0,weight-set.kg):weight+(type==='weightedBody'?set.kg:0);
  }
  return type==='external'?set.kg:null;
}
function setVolume(e,set,entry){
  const load=effectiveLoad(e,set,entry);
  if(load===null||!Number.isFinite(set.reps)||unitFor(e)!=='rep.') return null;
  const multiplier=(isUnilateral(e)&&set.side==='ambos')||set.loadBasis==='perHand'?2:1;
  return load*set.reps*multiplier;
}
function estimate1RM(e,set,entry){
  if(unitFor(e)!=='rep.'||set.reps<2||set.reps>10||!/(press banca|rumano barra|peso muerto rumano|sentadilla con barra|dominad|fondos)/i.test(e.name)) return null;
  const load=effectiveLoad(e,set,entry);
  return load>0&&exerciseLoadType(e)!=='assisted'?load*(1+set.reps/30):null;
}
function comparableSessions(id,variant){
  return data.history.slice().sort((a,b)=>Date.parse(sessionDate(b))-Date.parse(sessionDate(a))).flatMap(entry=>(entry.items||[]).filter(i=>i.id===id&&i.variant===variant&&i.sets.some(workSet)).map(item=>({entry,item,sets:item.sets.filter(workSet)})));
}
function coverageAnalysis(entries){
  const muscles=new Map(), families=new Map();
  function record(map,key,sets,direct,stamp,e){
    const value=map.get(key)||{direct:0,indirect:0,sets:0,days:new Set(),last:0,exercises:new Set(),rirTotal:0,rirCount:0};
    value[direct?'direct':'indirect']+=sets.length;
    value.sets=value.direct+value.indirect*.5;
    value.days.add(day(stamp));value.last=Math.max(value.last,Date.parse(stamp));value.exercises.add(e.name);
    for(const set of sets) if(Number.isFinite(set.rir)){value.rirTotal+=set.rir;value.rirCount++}
    map.set(key,value);
  }
  for(const entry of entries){
    for(const item of entry.items||[]){
      const e=resolveGuide(E[item.id],item.variant)||E[item.id];
      const sets=item.sets.filter(workSet);
      if(!sets.length||['cardio','mobility','agility'].includes(e.g)) continue;
      const [primary,secondary]=anatomy(e);
      for(const key of new Set([...primary,...secondary]))record(muscles,key,sets,primary.includes(key),sessionDate(entry),e);
      for(const [name,keys] of Object.entries(muscleFamilies)){
        const direct=primary.some(key=>keys.includes(key));
        if(direct||secondary.some(key=>keys.includes(key)))record(families,name,sets,direct,sessionDate(entry),e);
      }
    }
  }
  return {muscles,families};
}
function fatiguingSports(entries){
  return entries.filter(h=>!h.plan&&(h.rpe>=7||h.minutes>=75&&['Tenis','Surf','Carrera','Natación'].includes(h.name)));
}
function fatigueSignals(){
  const recent=windowHistory(7),previous=windowHistory(7,7),signals=[];
  const sets=entries=>entries.flatMap(h=>(h.items||[]).flatMap(i=>i.sets.filter(workSet)));
  const newer=sets(recent),older=sets(previous);
  if(older.length>=6&&newer.length>=older.length*1.35&&recent.filter(isStrength).length>=2) signals.push('Subieron las series de trabajo frente a los 7 días anteriores.');
  if(newer.filter(s=>s.pain>=3).length>=2&&newer.filter(s=>s.pain>=3).length>=older.filter(s=>s.pain>=3).length+2) signals.push('Hay más series con molestias registradas.');
  if(fatiguingSports(recent).length>=2&&recent.filter(isStrength).length>=3) signals.push('Coincidieron varias actividades exigentes con sesiones de fuerza.');
  const decline=[...new Set([...recent,...previous].flatMap(h=>h.items.map(i=>i.id)))].map(id=>E[id]).some(e=>{
    const comparable=comparableSessions(e.id,e.name).slice(0,3);
    if(comparable.length<3||Date.now()-Date.parse(sessionDate(comparable[1].entry))>14*86400000) return false;
    const [a,b,c]=comparable.map(x=>x.sets[0]);
    return a.kg===b.kg&&b.kg===c.kg&&((a.reps<c.reps&&b.reps<c.reps)||([a,b,c].every(s=>Number.isFinite(s.rir))&&a.rir<c.rir&&b.rir<c.rir));
  });
  if(decline) signals.push('Dos sesiones comparables muestran menos repeticiones o margen.');
  return signals.length>=2?signals:[];
}
function recentDiscomfort(e){
  const recent=windowHistory(28).flatMap(h=>h.items||[]);
  return recent.some(i=>i.id===e.id&&i.sets.some(s=>s.pain>=4));
}
function zSelection(duration,mode){
  const {families}=coverageAnalysis(windowHistory(7));
  const recentSport=fatiguingSports(windowHistory(2));
  if(fatigueSignals().length) return {ids:lightSession(mode),reason:'Varias señales recientes sugieren bajar la exigencia. Se propone movilidad.'};
  const targets=Object.keys(muscleFamilies).map(key=>({key,deficit:muscleTarget(7)-(families.get(key)?.sets||0),last:families.get(key)?.last||0})).filter(x=>x.deficit>0&&Date.now()-x.last>27*3600000);
  const anchors=['bench','row','press','rdl','hip','lib_085','lib_052','lat','lib_088','lib_023','lib_029','lib_003','lib_082','lib_094','lib_102','lib_111','lib_117','lib_132','lib_129','legcurl','lib_065','lib_077','lib_031','lib_042'];
  const candidates=Object.values(E).filter(e=>anchors.includes(e.id)&&safe(e)&&available(e,mode)&&
    !recentSport.some(h=>['Tenis','Carrera'].includes(h.name)&&['quad','hinge','calf'].includes(e.g)||h.name==='Surf'&&['pull','shoulder','row'].includes(e.g)));
  const ids=[],reasons=[];
  while(targets.length&&ids.length<(duration<=20?2:duration<=30?3:4)){
    const scored=candidates.filter(e=>!ids.includes(e.id)).map(e=>{
      const primary=anatomy(e)[0];
      const matches=targets.filter(t=>muscleFamilies[t.key].some(key=>primary.includes(key)));
      return {e,matches,score:matches.reduce((n,t)=>n+t.deficit,0)+(matches.length&&(data.settings.favorites||[]).includes(e.id)?.35:0)};
    }).sort((a,b)=>b.score-a.score);
    if(!scored[0]?.matches.length) break;
    const {e,matches}=scored[0];ids.push(e.id);
    for(const match of matches){reasons.push(match.key);targets.splice(targets.indexOf(match),1)}
  }
  return ids.length?{ids,reason:'Prioridad según los últimos 7 días: '+reasons.join(', ')+'.'}:{ids:lightSession(mode),reason:'La cobertura o el descanso reciente aconsejan una sesión ligera.'};
}
function lightSession(mode){
  return ['lib_160','lib_161','lib_170'].filter(id=>safe(E[id])&&available(E[id],mode));
}
