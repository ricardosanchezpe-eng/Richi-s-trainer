const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const nodes={},store=new Map(), get=id=>nodes[id]??={value:'',focus(){},close(){},showModal(){},addEventListener(){},querySelector(){return {}}}
Object.assign(global,{matchMedia:()=>({matches:false,addEventListener(){}}),window:{scrollTo(){}},document:{getElementById:get,body:{dataset:{}},querySelector:()=>null},localStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)},alert:msg=>{throw Error(msg)},confirm:()=>true,assert,fs})
const dir=''
global.snapshot=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):null
for(let [,file] of fs.readFileSync(dir+'index.html','utf8').matchAll(/script src="(.*?)"/g)){
 if(file==='boot.js')break;
 vm.runInThisContext(fs.readFileSync(dir+file,'utf8'),{filename:file})
}
vm.runInThisContext(`
function tick(){}
render=()=>{};save=()=>{};
const Clock=Date;
let now=Date.UTC(2027,0,4,10);
globalThis.Date=class extends Clock{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}};
const startDay=now;
const weekSizes=[4,4,3,5,2,4,3,4,5,4,2,4,3];
const mix=[45,45,30,45,60,45,20,45,30,45,45,60,45,30,45,20,45];
const results=[],all=new Set(),distinct={},counts={},frequency={},perWeek=[],benchmarks={};
let number=0,lightCount=0,changes=0,held=0,short=0,curls=0,warnings=0,missing=0;
function activity(name,minutes,rpe){
 data.history.push({name,minutes,realMinutes:minutes,rpe,date:new Date().toISOString(),items:[],id:uid()})
}
for(let w=0;w<52;w++){
 const size=weekSizes[w%13],days=size===2?[0,4]:size===3?[0,2,5]:[0,1,3,4];
 data.settings.planMode=size===2?'full':size===3?'three':'split';
 const from=data.history.length;
 for(let d=0;d<7;d++){
  now=startDay+(7*w+d)*86400000;
  data.settings.plannedSports=[];
  if(d===1&&w%3!==2)data.settings.plannedSports.push({name:'Tenis',date:day(new Date(now+86400000))});
  if(d===2&&w%3!==2)activity('Tenis',75,7);
  if(d===6&&w%2===0)activity('Golf',125,4);
  if(d===6&&w%8===3)activity('Surf',60,7);
  if(!days.includes(d)&&!(size===5&&d===5))continue;
  const cardio=d===5&&size===5;
  mode=w%13===4?'home':w%13===6?'hotel':'gym';
  chosen=cardio?4:null;minutes=cardio?30:mix[number%mix.length];energy=number%19===8?2:4;
  const plan=plans[chosen??nextStrength()],preview=generateSession(plan,minutes,mode);
  start();const h=data.draft;
  assert.deepEqual(h.items.map(i=>i.id),preview.items.map(i=>i.id));
  assert(h.estimate<=minutes);assert.equal(new Set(h.items.map(i=>i.id)).size,h.items.length);
  assert(h.items.every(i=>available(E[i.id],mode)&&!['land','lib_048'].includes(i.id)));
  if(cardio){h.realMinutes=30;finish();continue}
  number++;if(h.light)lightCount++;
  const combo=h.items.map(i=>i.id).join(' ');
  (distinct[h.plan]??=new Set()).add(combo);
  if(mode==='gym'&&minutes>=45)for(const k of templates[h.plan][0])if(!h.items.some(i=>i.key===k))missing++;
  if(number%11===0&&h.items.length>1){skipExercise(h.items.length-1,'time');short++}
  if(number%23===0&&h.items.length>1){skipExercise(1,'pain');held++}
  for(const [index,i] of h.items.entries()){
   const e=E[i.id];all.add(i.id);counts[i.id]=(counts[i.id]||0)+1;
   if(i.id==='legcurl')curls++;
   if(i.caution)warnings++;
   const advice=progressionAdvice(i);
   if(i.caution||h.light)assert(!advice?.delta);
   if(advice?.delta||advice?.reps){applyProgression(index);changes++}
   for(const s of i.sets){
    if(canLoad(e)&&s.kg===0&&e.id!=='chin')s.kg=e.id==='bench'?60:20;
    if(e.id==='chin'&&!counts.initial){s.kg=30}
    s.done=true;s.rir=number%7===0?1:3;
    if(i.id==='chin')s.kg=Math.max(0,s.kg)
   }
   if(i.id==='chin')counts.initial=1;
  }
  h.realMinutes=Math.round(h.estimate*[1.05,.95,1.08,1.15,.88,1][number%6]);
  const sets=h.items.flatMap(i=>i.sets).filter(workSet).length;
  results.push([w+1,h.plan,mode,minutes,h.estimate,h.realMinutes,sets,h.light?1:0,h.skips.map(s=>s.reason).join(' '),h.items.map(i=>i.id).join(' ')]);
  finish()
 }
 const week=data.history.slice(from),load=coverageAnalysis(week).families;
 const byDay=week.filter(h=>templates[h.plan]).map(h=>coverageAnalysis([h]).families);
 perWeek.push([w+1,size,...Object.keys(cycleTargets).map(k=>load.get(k)?.direct||0)]);
 for(const k in cycleTargets)(frequency[k]??=[]).push(byDay.filter(m=>m.get(k)?.direct).length)
}
const average=a=>+(a.reduce((s,n)=>s+n,0)/a.length).toFixed(2);
console.log({number,lightCount,short,held,curls,warnings,changes,missing,unique:all.size,over:results.filter(x=>x[5]>x[3]).length});
console.log(Object.entries(distinct).map(([k,v])=>[k,v.size]).flat().join(' '));
for(const [i,k] of Object.keys(cycleTargets).entries())console.log(k,average(perWeek.map(w=>w[i+2])),frequency[k].filter(n=>n===0).length,frequency[k].filter(n=>n>=2).length);
for(const m of [20,30,45,60]){
 const a=results.filter(r=>r[3]===m);console.log(m,a.length,average(a.map(r=>r[4])),average(a.map(r=>r[6])))
}
console.log('sport',data.history.filter(h=>!h.plan).length,'cardio',data.history.filter(h=>h.plan==='E').length);
console.log('gym/home/hotel',...['gym','home','hotel'].map(k=>results.filter(r=>r[2]===k).length));
console.log('bench',counts.bench,'shoulder',counts.lib_044,'power',(counts.lib_148||0)+(counts.lib_149||0));
fs.writeFileSync('sesiones.csv',[['semana','plan','entorno','minutos','estimacion','duracion_sintetica','series','moderada','omision','ejercicios'],...results].map(x=>x.join(';')).join('\\n'));
fs.writeFileSync('semanas.csv',[['semana','dias',...Object.keys(cycleTargets)],...perWeek].map(x=>x.join(';')).join('\\n'));
data=fresh();energy=4;mode='gym';minutes=45;
for(let w=0;w<4;w++){
 const n=data.history.length;
 for(let d of [0,1,3,4]){
 now=startDay+(7*w+d)*86400000;chosen=null;start();let h=data.draft;
 if(w<2)console.log(h.plan,h.estimate,h.items.map(i=>i.id+'x'+i.plannedSets).join(' '));
 for(let it of h.items)for(let s of it.sets)s.done=true;
 h.realMinutes=h.estimate;finish()
 }
 console.log('control',w+1,Object.keys(cycleTargets).map(k=>coverageAnalysis(data.history.slice(n)).families.get(k)?.direct||0))
}
`)
