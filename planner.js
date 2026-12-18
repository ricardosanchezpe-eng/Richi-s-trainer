'use strict';
// Stable slot names keep programming independent from catalogue translations.
const pools={
 bench:['bench',2,3], row:['row',23,30], press:['press',81,82], curl:['legcurl'],
 chin:['chin',40,43], shoulder:[44,45,49], hinge:['rdl',92,94], hip:['hip',101,102],
 chest:['incline',11,12,1,13,5], rear:['face',53,54,55,56,59], lats:['pull',33,35,41,40,42],
 back:['unirow',21,22,25,24,31], arm:[64,67,66,65,68,71], tri:[72,73,74,75,77,78],
 lateral:['lat',60,61,62,63], knee:[86,85,80,89,83,82], single:[85,90,84,96,103],
 calf:['soleus',114,115,116,119,117,118], ankle:['tib',122,123,125], side:['abd',108,112,110,111],
 brace:['pallof',136,137,132,113], core:['dead',129,131,130,128], carry:[134,135,'v30_suitcase',133,113],
 rotate:[143,144,145,150,146,147], power:[148,149]
};
const catalogueId=x=>typeof x==='number'?'lib_'+String(x).padStart(3,'0'):x;
for(const k in pools)pools[k]=pools[k].map(catalogueId);
const templates={
 A:[['bench','row'],['lats','rear','arm','brace','tri','carry','lateral']],
 B:[['press','curl'],['single','calf','side','ankle','core','brace','carry']],
 C:[['chin','shoulder'],['chest','back','tri','rotate','lateral','arm','rear']],
 D:[['hinge','hip'],['knee','calf','core','carry','brace','rotate','arm','tri']],
 A1:[['press','bench','row','curl'],['brace','calf','arm','rear','single','tri']],
 B1:[['hinge','chin','shoulder'],['knee','chest','calf','core','tri','carry','back']],
 T1:[['press','bench','row','curl'],['brace','calf','arm','rear','single']],
 T2:[['hinge','chin','shoulder'],['knee','calf','rotate','tri','side','carry']],
 T3:[['hip','row'],['chest','single','curl','core','arm','rear','calf','lateral']]
};
const patternNames=['Empuje horizontal','Remo','Empuje vertical','Tracción vertical','Rodilla','Bisagra','Flexión de rodilla','Unilateral','Rotación','Antirrotación','Antiextensión','Estabilidad lateral','Transporte','Potencia','Frenada'];
function movement(e){
 const set=new Set(),id=e.id;
 const inList=(...list)=>list.map(catalogueId).includes(id);
 if(e.g==='push')set.add(0);
 if(e.g==='row'&&!inList(30,31))set.add(1);
 if(e.g==='shoulder'||inList(44,45,46,47,48,49,50))set.add(2);
 if(e.g==='pull'&&!inList(42,43))set.add(3);
 if(e.g==='quad')set.add(4);
 if(e.g==='hinge')set.add(5);
 if(id==='legcurl')set.add(6);
 if(e.single)set.add(7);
 if(inList(143,144,145,148,150))set.add(8);
 if(inList('pallof',136,137,132))set.add(9);
 if(inList('dead',129,131,139,140))set.add(10);
 if(inList(113,130,133,134,'v30_suitcase'))set.add(11);
 if(inList(134,135,'v30_suitcase'))set.add(12);
 if(inList(148,149,152,153,158))set.add(13);
 if(inList(155))set.add(14);
 return [...set];
}
function patternCounts(entries){
 const counts=patternNames.map(()=>0);
 for(const h of entries)for(const it of h.items||[])for(const ix of movement(E[it.id]))counts[ix]+=it.sets.filter(workSet).length;
 return counts
}
const cycleTargets={Pecho:8,Espalda:10,Hombros:6,Cuádriceps:8,Isquiotibiales:6,Glúteos:9,Pantorrilla:6,Tronco:6,Brazos:6};
function workload(){
 const spans=[7,14,28].map(days=>{
  const rows=windowHistory(days);return {days,rows,patterns:patternCounts(rows),...coverageAnalysis(rows)}
 });
 const need=e=>{
  const main=anatomy(e)[0], keys=Object.keys(cycleTargets).filter(k=>muscleFamilies[k].some(m=>main.includes(m)));
  return spans.reduce((s,w,n)=>{
   const deficit=keys.map(k=>Math.max(0,1-(w.families.get(k)?.direct||0)/(cycleTargets[k]*w.days/7)));
   return s+[.55,.3,.15][n]*Math.max(0,...deficit);
  },0)
 };
 return {spans,need}
}
function doseCost(e,n,warm=false){
 const seconds=e.unit==='s'?Math.max(20,e.lo):e.unit==='m'?35:37;
 return 40+n*seconds*(e.single?1.65:1)+Math.max(0,n-1)*e.rest+(warm?75:0)
}
function generateSession(plan,duration,md){
 const code=plan[0],items=[],unavailable=[],why=[];
 if(code==='E')return {items,unavailable,estimate:duration,reason:'Cardio a tu ritmo. Registra el tiempo activo y el esfuerzo percibido.'};
 const prior=data.history.filter(h=>templates[h.plan]&&h.items.some(i=>i.sets.some(workSet)));
 const seen=prior.filter(h=>h.plan===code).length;
 const blockStart=prior.filter(h=>h.engine===41).map(h=>Date.parse(h.date)).sort((a,b)=>a-b)[0]??Date.now();
 const week=Math.max(0,Math.floor((Date.now()-blockStart)/604800000))%6;
 const {spans,need}=workload(),recent=spans[2].rows, patterns=spans[0].patterns;
 const skipped=spans[0].rows.flatMap(h=>h.skips||[]);
 const painful=id=>recent.some(h=>h.skips?.some(s=>s.id===id&&s.reason==='pain')||h.items.some(i=>i.id===id&&i.sets.some(s=>s.pain>0)));
 const timeMiss=id=>!painful(id)&&skipped.some(s=>s.id===id&&s.reason==='time')&&!spans[0].rows.some(h=>h.items.some(i=>i.id===id&&i.sets.some(workSet)));
 const tired=fatigueSignals().length>0||energy<=2;
 const next=(data.settings.plannedSports||[]).filter(s=>s.date>=day(new Date())&&s.date<=day(new Date(Date.now()+86400000)));
 const sports=[...new Set([...next,...fatiguingSports(windowHistory(2))].map(s=>s.name))];
 const lower=['B','D','T1','T2','T3','A1','B1'].includes(code);
 const sportLoad=sports.some(x=>x==='Tenis'||x==='Carrera'&&lower||x==='Surf'&&!['B','D'].includes(code)||x==='Golf'&&code==='C');
 const light=tired||sportLoad;
 const ratios=prior.filter(h=>h.estimate&&h.realMinutes&&h.mode===md&&h.minutes===duration&&!h.skips?.length&&h.items.every(i=>i.sets.filter(workSet).length>=i.plannedSets)).slice(-6).map(h=>h.realMinutes/h.estimate).sort((a,b)=>a-b);
 const speed=ratios.length>=3?Math.max(.92,Math.min(1.23,ratios[Math.floor(ratios.length/2)])):1;
 const reserve=duration===20?5:duration===30?7:duration===45?9:11;
 let remaining=(duration*.92-reserve)*60*(tired?.78:sportLoad?.88:1)/speed;
 const limit=remaining;
 const canUse=id=>E[id]&&available(E[id],md)&&safe(E[id])&&!['land','lib_048'].includes(id)&&!items.some(i=>i.id===id);
 function add(id,role,n,key){
  const e=E[id];if(!canUse(id))return false;
  const sets=seededSets(e,e.name,n);
  if(role==='Potencia')for(const s of sets){s.reps=4;s.rir=null}
  if(code==='R')for(const s of sets){s.kg=0;s.reps=e.unit==='s'?(id==='lib_126'?20:15):Math.min(10,s.reps)}
  const ramp=role==='Base'&&canLoad(e)&&items.filter(i=>i.role==='Base').length<2;
  const list=ramp?withApproximation(e,sets,data.settings.bodyWeight):sets;
  const cost=doseCost(e,n,ramp);
  if(cost>remaining)return false;
  remaining-=cost;
  items.push({id,variant:e.name,slot:id,key,role,plannedSets:n,sets:list,caution:painful(id)});
  return true
 }
 if(code==='R'||code==='Z'){
  const group=code==='Z'?zSelection(duration,md):{ids:plan[2],reason:'Complemento de rodilla, cadera y tobillo.'};
  why.push(group.reason);
  for(const id of group.ids)if(!add(id,'Complemento',duration<=20?1:2,id)&&!add(id,'Complemento',1,id))unavailable.push(id)
 }else{
  const [base,extras]=templates[code];
  const phase=['Adaptación','Consolidación','Progresión','Progresión','Intensificación opcional','Revisión'][week];
  why.push('Semana '+(week+1)+' · '+phase+' · RIR orientativo '+(light?'3–4':['3–4','3','2–3','2','1–2','2–3'][week])+'.');
  if(week===5&&!light)why.push('Revisa tu recuperación. Sin señales de fatiga, continúa sin descarga automática.');
  if(tired)why.push('Menos volumen por energía o señales de fatiga.');
  if(sportLoad)why.push('Volumen moderado por actividad próxima o reciente ('+sports.join(', ')+').');
  if(speed!==1)why.push('Tiempo ajustado con tus últimas sesiones completas.');
  const candidates=(key,stable)=>{
   const eligible=pools[key].filter(canUse);
   const loaded=eligible.filter(id=>canLoad(E[id]));
   const all=md==='gym'&&['arm','tri','chest','back','lats','lateral','rotate','calf','knee','side','carry','rear'].includes(key)&&loaded.length?loaded:eligible;
   if(stable||!all.length)return all;
   const offset=Math.floor(seen/(['lats','chest','back','knee'].includes(key)?3:1))%all.length;
   return [...all.slice(offset),...all.slice(0,offset)]
  };
  if(['C','T2','B1'].includes(code)&&duration>=45&&!light&&data.settings.power!==false){
   const id=candidates('power',false)[0];if(id)add(id,'Potencia',2,'power')
  }
  for(const k of base){
   const id=candidates(k,true)[0];
   if(!id){unavailable.push(pools[k][0]);continue}
   const n=duration<=30||light?2:base.length===2&&(['bench','press','row'].includes(k)||duration===60)?4:3;
   if(!add(id,'Base',n,k)&&!add(id,'Base',2,k))unavailable.push(id)
  }
  // Reserve a short accessory when a compact rotation has left a family untouched.
  if(['T1','T2','T3','A1','B1','D'].includes(code)&&duration>=30){
   const workNow=coverageAnalysis([{date:new Date().toISOString(),items:items.map(i=>({...i,sets:[{done:true}]}))}]).families;
   const gaps=[['Tronco','core'],['Pantorrilla','calf'],['Brazos',seen%2?'arm':'tri']]
    .filter(([name])=>!workNow.get(name)?.direct&&(!spans[0].families.get(name)?.direct||code==='A1'&&name==='Tronco'))
    .sort(([a],[b])=>(spans[1].families.get(a)?.direct||0)-(spans[1].families.get(b)?.direct||0));
   if(code==='A1')gaps.sort(([a],[b])=>Number(b==='Tronco')-Number(a==='Tronco'));
   const cap=duration===30?5:7;
   for(const [name,key] of gaps){
    if(items.length>=cap||remaining<60)break;
    // Keep room for the second lower-body stimulus in longer sessions.
    const options=candidates(key,false).filter(id=>!painful(id)&&anatomy(E[id])[0].some(m=>muscleFamilies[name].includes(m)));
    const choice=options.find(id=>doseCost(E[id],1)<=remaining);
    if(!choice)continue;
    if(add(choice,'Rotatorio',remaining>=390&&key!=='arm'&&key!=='tri'?2:1,key))why.push('Complemento de '+name.toLowerCase()+' según la cobertura reciente.');
    if(duration===30||remaining<280||items.length>=5)break;
   }
  }
  const choices=extras.filter(k=>!items.some(i=>i.key===k)).map((key,pos)=>{
   const list=candidates(key,false);if(!list.length)return null;
   const first=list.find(timeMiss)||list[0];
   const id=recent.some(h=>h.items.some(i=>i.id===first&&i.sets.some(workSet))&&h.plan!==code)&&!timeMiss(first)
     ?list.find(x=>!spans[0].rows.some(h=>h.items.some(i=>i.id===x&&i.sets.some(workSet))))||first:first;
   const e=E[id];
   const missing=movement(e).some(i=>!patterns[i]&&i!==7);
   const times=recent.reduce((n,h)=>n+Number(h.items.some(i=>i.id===id&&i.sets.some(workSet))),0);
   const priority=Number(key==='chest'&&['T3','C','B1'].includes(code)||key==='knee'&&['D','B1','T2'].includes(code)||key==='single'&&code==='B')*3.8;
   const neglected=key==='calf'&&(!spans[0].families.get('Pantorrilla')?.direct||!spans[0].muscles.get('gas')?.direct&&!spans[0].muscles.get('sol')?.direct);
   const gap=(key==='rotate'&&!spans[1].patterns[8]?3:0)+(key==='side'&&!spans[1].muscles.get('glmed')?.direct?2:0)+(key==='ankle'&&!spans[1].muscles.get('tibP')?.direct?1.8:0);
   const extraNeed=gap+(code==='A'&&key==='rear'?1.5:0)+(code==='A'&&key==='lats'?2:0)+(code==='C'&&key==='back'?1.7:0)+(key==='core'&&code==='D'?2:0);
   const boost=key==='calf'?(neglected?3.5:1.2):key==='arm'&&code==='A'||key==='tri'&&code==='C'?1.5:0;
   const score=extraNeed+priority+boost+need(e)*3+(missing?1:0)-pos*.15-Math.min(2,times)*.45+(timeMiss(id)?3:0)+(data.settings.favorites?.includes(id)?.25:0)+(seen%extras.length===pos?.65:0);
   return {id,key,score}
  }).filter(Boolean).sort((a,b)=>b.score-a.score);
  for(const {id,key} of choices){
   if(items.length>=(duration===60?8:duration===45?7:duration===30?5:4))break;
   const n=key==='chest'&&code==='C'&&duration>=45&&!light?4:['knee','chest','lats','calf','curl'].includes(key)&&duration>=45&&!light?3:2;
   if(add(id,'Rotatorio',n,key)||n===4&&add(id,'Rotatorio',3,key)||n>2&&add(id,'Rotatorio',2,key)){
    if(timeMiss(id))why.push('Vuelve '+E[id].name+' tras faltar tiempo.');
   }
  }
  
  const extra=items.find(i=>i.role==='Rotatorio');
  if(extra)why.push('Rotación según las series de 7, 14 y 28 días. '+E[extra.id].name+' · '+spans[0].rows.filter(h=>h.items.some(i=>i.id===extra.id&&i.sets.some(workSet))).length+' sesiones en 7 días.');
 }
 if(templates[code]){
  const work=items.reduce((n,i)=>n+i.plannedSets,0);
  const n=items.filter(i=>i.role==='Base').length;
  why.push(n+' ejercicios de referencia y '+work+' series sin contar aproximaciones.');
  if(md!=='gym')why.push('Las alternativas de viaje no siempre reproducen la carga o el patrón del gimnasio.');
 }
 if(items.some(i=>i.caution))why.push('Hay molestias previas. Revisa los ejercicios señalados antes de empezar.');
 return {items,unavailable,estimate:Math.ceil(reserve+(limit-remaining)*speed/60-1e-6),reason:why.join(' '),light,week:week+1}
}
function patternPanel(){
 const rows=windowHistory(7),windows=[rows,windowHistory(14),windowHistory(28)].map(patternCounts);
 const aerobic=rows.reduce((n,h)=>n+(h.plan==='E'?Number(h.cardio||0):!h.plan&&['Cardio','Bicicleta','Carrera','Caminata','Natación','Paseo'].includes(h.name)?displayMinutes(h):h.items.filter(i=>E[i.id].unit==='min').flatMap(i=>i.sets).filter(workSet).reduce((a,s)=>a+s.reps,0)),0);
 const loads=coverageAnalysis(rows).families;
 return `<section><h3>Patrones y cardio</h3><p>${Math.round(aerobic)} min de cardio · últimos 7 días</p><small>Tenis, golf y surf se desglosan en Deporte.</small><details><summary>Series directas · últimos 7 días</summary>${Object.entries(cycleTargets).map(([name,target])=>`<p class="between"><span>${name}</span><b>${loads.get(name)?.direct||0} / ${target}</b></p>`).join('')}<small>Referencias de cuatro días, no mínimos. Algunos músculos comparten series. En semanas cortas se priorizan los movimientos principales.</small></details><details><summary>Series por patrón · 7 / 14 / 28 días</summary>${patternNames.map((name,i)=>`<p class="between"><span>${name}</span><b>${windows.map(w=>w[i]).join(' / ')}</b></p>`).join('')}<small>Una serie puede trabajar varios patrones. La ausencia de un patrón no obliga a incluirlo.</small></details></section>`
}
function extraTrend(name,rows){
 const title={Golf:'Drive medio (m)',Tenis:'Agilidad percibida sobre 10',Surf:'Minutos de remada'}[name];
 const values=rows.filter(h=>Number.isFinite(h.extra)).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)).slice(-5);
 return title&&values.length?'<p>'+title+' · '+values.map(h=>h.extra).join(' → ')+'</p>':''
}
