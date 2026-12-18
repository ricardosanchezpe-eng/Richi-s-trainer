const plans=[
  ['A','Torso fuerza',['bench','row','pull','incline','face']],
  ['B','Pierna · rodilla y estabilidad',['press','abd','lib_085','soleus','tib']],
  ['C','Torso atlético',['chin','lib_044','pallof','unirow','lat']],
  ['D','Pierna · cadena posterior',['rdl','hip','legcurl','calf','dead']],
  ['E','Cardio y movilidad',[]],
  ['A1','Cuerpo completo · empuje',['press','bench','row','legcurl','pallof']],
  ['B1','Cuerpo completo · bisagra',['rdl','lib_044','pull','lib_085','dead','soleus']],
  ['T1','Cuerpo completo · empuje',['press','bench','row','legcurl','pallof']],
  ['T2','Cuerpo completo · tracción',['rdl','pull','lib_044','lib_085','soleus']],
  ['T3','Cuerpo completo · estabilidad',['hip','incline','unirow','abd','dead']],
  ['Z','Equilibrio muscular',[]],
  ['R','Complemento de rodilla',['lib_087','lib_110','lib_120','lib_122','lib_126']]
];
function mainRotation(){
  return data.settings.planMode==='full'?[5,6]:data.settings.planMode==='three'?[7,8,9]:[0,1,2,3];
}
function nextStrength(){
  const sequence=mainRotation();
  const turn=sequence[0]===5?data.nextFull:sequence[0]===7?data.nextThree:data.next;
  return sequence[(turn||0)%sequence.length];
}
function selectablePlans(){
  const sequence=[...mainRotation(),4,10,11];
  return sequence.map(index=>{const [id,name]=plans[index];return [index,id+' · '+name+(id==='E'?' (opcional)':'')]});
}
function workSet(set){return set.done&&set.kind!=='warmup'}
function displayMinutes(entry){return entry.realMinutes??entry.minutes}
function elapsedMinutes(draft){
  const elapsed=(Date.now()-Date.parse(draft.date))/60000;
  return Number.isFinite(elapsed)?Math.max(1,Math.round(elapsed)):draft.minutes;
}

