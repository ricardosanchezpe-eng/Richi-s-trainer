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
function verify(html){
 assert(!html.includes('[object Object]'))
 for(const m of html.matchAll(/on(?:click|input|change)="(.*?)"/g)) new Function(m[1].replaceAll('&amp;','&').replaceAll('&#39;',"'"))
}
if(snapshot){
 const initial=structuredClone(snapshot);data=migrateState(snapshot);save(false);
 const restored=JSON.parse(localStorage.getItem(KEY));
 assert.deepEqual(restored.history,initial.history);assert.deepEqual(restored.settings,initial.settings);assert.equal(restored.next,initial.next);
 assert.deepEqual(chooseStoredState(fresh(),restored),restored);
 console.log('Backup',restored.history.length,'sesiones, ajustes y rotación OK')
}
for(const t of ['home','settings','sports','library','history']){go(t);verify($('app').innerHTML)}
for(const view of ['consistency','strength','sports','coverage','tolerance','calendar','report','fatigue']){progressView=view;verify(history())}
assert.equal(Object.keys(E).length,210)
for(const e of Object.values(E)){
 assert(visual(e).includes('img')||visual(e).includes('svg'),e.id)
 detail={id:e.id,name:e.name,part:'execution'};verify(detailHTML());detail=null;
 const it={id:e.id,variant:e.name,sets:seededSets(e,e.name,e.sets)};
 data.draft={items:[it],plan:'A'};const html=sheet(it,0);verify(html);
 if(e.unit==='min'){assert(!html.includes('aria-label="kg'));assert(html.includes('m opc.'));assert(!html.includes('aria-label="RIR'))}
}
console.log('210 fichas y formularios OK')
let total=0
for(mode of ['gym','hotel','home'])for(minutes of [20,30,45,60])for(chosen=0;chosen<plans.length;chosen++){
 data.draft=null;verify(home());start();assert(data.draft);assert(valid(data));verify(workout());assert(data.draft.items.every(it=>!['land','lib_048'].includes(it.id)&&available(E[it.id],mode)));total++
}
console.log(total,'combinaciones OK')
data=fresh();mode='gym';chosen=0;minutes=45;start();edit(0,0,'kg','60');edit(0,0,'rir',2);mark(0,0);
data=migrateState(JSON.parse(localStorage.getItem(KEY)));assert(data.draft.items[0].sets[0].done);assert.equal(data.draft.items[0].sets[0].kg,60);finish();assert.equal(data.next,1);assert.equal(data.history.length,1)
chosen=4;start();data.draft.modality='Remo ergómetro';data.draft.meters=2000;finish();assert.equal(data.history[1].meters,2000);assert(history().includes('2000 m'))
assert.equal(effectiveLoad(E.chin,{kg:25},{bodyWeight:75}),50)
assert.equal(approximation(E.bench,{kg:60,reps:8},75).kg,30)
assert.equal(setVolume(E.unirow,{kg:10,reps:8,side:'ambos'},{}),160)
assert.equal(setVolume(E.lib_179,{kg:99,reps:8},{}),null)
for(const e of [E.bench,E.chin]){
 data=fresh()
 const it={id:e.id,variant:e.name,plannedSets:2,sets:[1,2].map(()=>({kg:30,reps:e.hi,rir:2,pain:0,done:true}))};
 data.history=[1,2].map(n=>({id:'s'+n,date:new Date(Date.now()-n*86400000).toISOString(),plan:'A',items:[structuredClone(it)]}));
 data.draft={items:[{...it,sets:seededSets(e,e.name,2)}]};let testItem=data.draft.items[0]
 assert.equal(Math.sign(progressionAdvice(testItem).delta),e.id==='chin'?-1:1)
 data.history[0].items[0].sets[0].pain=5;assert(!progressionAdvice(testItem).delta)
}
console.log('Borrador, cierre, volumen, asistencia, cardio, progresión y molestias OK')
`)
const callbacks={},cached=new Map()
const swContext={URL,Request,self:{location:'https://example.test/gym/sw.js',clients:{claim(){}},addEventListener:(k,fn)=>callbacks[k]=fn},caches:{open:async()=>({async addAll(reqs){for(const r of reqs)cached.set(r.url,fs.readFileSync(dir+new URL(r.url).pathname.slice(5)))},match:key=>cached.get(key)}),keys:async()=>[]},fetch:()=>{throw Error('offline')}}
vm.runInNewContext(fs.readFileSync(dir+'sw.js','utf8'),swContext)
async function checkOffline(){
 await new Promise(resolve=>callbacks.install({waitUntil:resolve}))
 await new Promise(resolve=>callbacks.activate({waitUntil:resolve}))
 const answer=await new Promise(resolve=>callbacks.fetch({request:{url:'https://example.test/gym/',method:'GET',mode:'navigate'},respondWith:resolve}))
 assert(answer.toString().startsWith('<!doctype html>'))
 for(const [,asset] of answer.toString().matchAll(/(?:src|href)="([^"]+)"/g))assert(cached.has('https://example.test/gym/'+asset))
 console.log(cached.size,'recursos en caché simulada. Navegación sin red OK')
}
checkOffline().catch(e=>{console.error(e);process.exitCode=1})
vm.runInThisContext(`
data=fresh();chosen=0;mode='gym';start();edit(0,0,'kg',55);mark(0,0);skipExercise(0);assert(data.draft.items[0].stopped);finish()
chosen=4;start();data.draft.modality='Remo ergómetro';data.draft.meters=2200;finish()
let csv;download=(name,payload)=>{csv=payload};exportCSV();assert(csv.includes('2200'));assert(csv.includes('Remo ergómetro'))
assert(csv.split('\\n').every(row=>row.split('","').length===23))
const v1={...fresh(),schema:1,custom:42};assert.equal(migrateState(v1).custom,42);assert.equal(migrateState(v1).schema,2)
assert.throws(()=>migrateState({...fresh(),schema:99}))
console.log('CSV, interrupción y esquemas OK')
`)
vm.runInThisContext(`
data=fresh();mode='gym';energy=4;minutes=45;
data.settings.allowCurl=false;
chosen=1;start();assert(data.draft.items.some(i=>i.id==='legcurl'));
let curlIndex=data.draft.items.findIndex(i=>i.id==='legcurl');askSkip(curlIndex);assert($('swapDialog').innerHTML.includes('Molestia'));skipExercise(curlIndex,'pain');mark(0,0);finish();
chosen=1;start();const curlAgain=data.draft.items.find(i=>i.id==='legcurl');assert(curlAgain.caution);assert(!progressionAdvice(curlAgain)?.delta);
const copy=structuredClone(data);assert.deepEqual(migrateState(copy).draft,data.draft);
data=fresh();chosen=2;start();assert(data.draft.items.some(i=>i.id==='lib_044'));assert(data.draft.items[0].role==='Potencia');
data=fresh();data.settings.power=false;chosen=2;start();assert(!data.draft.items.some(i=>i.role==='Potencia'));
data=fresh();data.settings.plannedSports=[{name:'Tenis',date:day(new Date(Date.now()+86400000))}];chosen=1;start();assert(data.draft.light);
console.log('Curl, avisos, borrador, press, potencia y calendario OK');
`)
if(snapshot)vm.runInThisContext(`
(async()=>{
 const source=structuredClone(snapshot);
 localStorage.setItem(KEY,JSON.stringify(source));
 openDB=async()=>({transaction(){return {objectStore(){return {put(){}}},set oncomplete(fn){queueMicrotask(fn)}}}});
 readDB=async()=>fresh();
 await initializeStorage();
 assert.deepEqual(data.history,source.history);assert.deepEqual(data.settings,source.settings);assert.equal(data.next,source.next);
 assert.deepEqual(JSON.parse(localStorage.getItem(KEY+'-before-v41')).history,source.history);
 console.log('Arranque simulado con copia anterior OK')
})()`).catch(e=>{console.error(e);process.exitCode=1})
