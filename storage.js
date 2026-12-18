const KEY='richis-trainer-data';const fresh=()=>({schema:2,history:[],draft:null,next:0,settings:{days:5,phase:1},updated:null});let data=fresh(),tab='home',mode='gym',minutes=45,energy=4,chosen=null,timerEnd=0;let db;const $=id=>document.getElementById(id);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const day=d=>{let x=new Date(d);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
function openDB(){return new Promise((resolve,reject)=>{let r=indexedDB.open('richis-trainer',1);r.onupgradeneeded=()=>r.result.createObjectStore('state');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}function readDB(){return new Promise((resolve,reject)=>{let r=db.transaction('state').objectStore('state').get(KEY);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}const DATA_SCHEMA=2;
let saveQueue=Promise.resolve();
let storageReadOnly=false,rawCopies={};
function exportRaw(){download('richis-recuperacion.json',JSON.stringify(rawCopies),'application/json')}
function valid(x){
  const validItems=(items,legacyDraft=false)=>Array.isArray(items)&&items.every(i=>i&&Object.hasOwn(E,i.id)&&(typeof i.variant==='string'||legacyDraft&&i.variant==null)&&Array.isArray(i.sets)&&i.sets.every(set=>set&&typeof set==='object'&&(set.kg==null||Number.isFinite(set.kg))&&(set.reps==null||Number.isFinite(set.reps))));
  return Boolean(x&&[1,DATA_SCHEMA].includes(x.schema)&&x.settings&&typeof x.settings==='object'&&!Array.isArray(x.settings)&&[4,5].includes(x.settings.days)&&Number.isInteger(x.next)&&x.next>=0&&x.next<5&&Array.isArray(x.history)&&x.history.every(h=>h&&typeof h.id==='string'&&/^[\w.-]+$/.test(h.id)&&typeof h.name==='string'&&Number.isFinite(Date.parse(h.date))&&validItems(h.items))&&(!x.draft||validItems(x.draft.items,true)));
}
function migrateState(source){
  if(!valid(source)) throw Error('Formato incompatible');
  const migrated=source.schema===1?{...source,schema:DATA_SCHEMA}:source;
  if(migrated.draft?.items.some(item=>item.variant==null)){
    return {...migrated,draft:{...migrated.draft,items:migrated.draft.items.map(item=>item.variant==null?{...item,variant:E[item.id].name}:item)}};
  }
  if(!valid(migrated)) throw Error('Error al comprobar la migración');
  return migrated;
}
function chooseStoredState(local,indexed){
  if(!valid(local)) return valid(indexed)?indexed:null;
  if(!valid(indexed)) return local;
  // Empty replicas can result from an interrupted initial load or an older browser.
  const baseline=x=>x.history.length||x.draft;
  if(!baseline(local)&&baseline(indexed)) return indexed;
  if(!baseline(indexed)&&baseline(local)) return local;
  const stamp=x=>Date.parse(x.updated)||0;
  if(stamp(local)!==stamp(indexed)) return stamp(local)>stamp(indexed)?local:indexed;
  return local.history.length>=indexed.history.length?local:indexed;
}
async function initializeStorage(){
  let local,indexed,localRaw,unreadable=false;
  try{localRaw=localStorage.getItem(KEY);local=JSON.parse(localRaw||'null')}catch{unreadable=true}
  try{db=await openDB();indexed=await readDB()}catch(e){console.warn(e)}
  const selected=chooseStoredState(local,indexed); rawCopies={local:localRaw,indexed};
  if(selected) data=migrateState(selected);
  storageReadOnly=[local,indexed].some(x=>Number(x?.schema)>DATA_SCHEMA)||(!selected&&Boolean(localRaw||indexed));
  if(!storageReadOnly&&selected&&(!unreadable||db)){try{if(!selected.version41&&!localStorage.getItem(KEY+'-before-v41'))localStorage.setItem(KEY+'-before-v41',JSON.stringify(selected))}catch{}
    // Copy the chosen snapshot to both stores only after successful validation.
    save(false);
    await saveQueue;
  }
}
function save(touch=true){
  if(storageReadOnly) return;
  if(touch){data.version4=true;data.version41=true}if(touch) data.updated=new Date().toISOString();
  const snapshot=structuredClone(data);
  let localSaved=false;
  try{localStorage.setItem(KEY,JSON.stringify(snapshot));localSaved=true}catch{}
  if(!db){if(!localSaved) alert('No se pudo guardar. Exporta una copia.');return}
  saveQueue=saveQueue.catch(()=>{}).then(()=>new Promise((resolve,reject)=>{
    const transaction=db.transaction('state','readwrite');
    transaction.objectStore('state').put(snapshot,KEY);
    transaction.oncomplete=resolve;
    transaction.onabort=transaction.onerror=()=>reject(transaction.error);
  })).catch(error=>{console.warn(error);if(!localSaved)alert('No se pudo guardar. Exporta una copia.');});
}
async function restore(f){
  if(!f) return;
  try{
    const x=migrateState(JSON.parse(await f.text()));
    if(!confirm('¿Reemplazar todos los datos locales? Exporta antes si necesitas conservarlos.')) return;
    if(storageReadOnly)return alert('Datos protegidos. Comprueba la versión antes de restaurar.');localStorage.setItem(KEY+'-before-restore',JSON.stringify(data));data=x;storageReadOnly=false;save();render();
  }catch(e){alert('No se pudo restaurar: '+e.message)}
}
