function icons(e){return [...(e.sports||'')].map(k=>`<span class="sporticon" title="${{G:'Golf',T:'Tenis',S:'Surf'}[k]}">${sportIcon(k)}</span>`).join('')}
function available(e,md){return md==='gym'||md==='hotel'&&e.eq!=='gym'||md==='home'&&e.eq==='home'}
function blocked(e){return (data.settings.blocked||[]).includes(e.id)}
function safe(e){return !blocked(e)}
function optionsFor(e,md){
  return Object.values(E).filter(x=>x.g===e.g&&x.id!==e.id&&available(x,md)&&safe(x));
}
const preferredAlternatives={bench:{hotel:'lib_002',home:'lib_003'},pull:{hotel:'lib_040',home:'lib_043'},pallof:{hotel:'lib_133',home:'lib_132'},rdl:{hotel:'lib_092',home:'lib_094'}};
function pick(e,md){
  const options=optionsFor(e,md);
  const preferred=options.find(option=>option.id===preferredAlternatives[e.id]?.[md]);
  return preferred||options.sort((a,b)=>a.risk-b.risk||Number((data.settings.favorites||[]).includes(b.id))-Number((data.settings.favorites||[]).includes(a.id)))[0];
}
function togglePref(key,id){let a=data.settings[key]||[];data.settings[key]=a.includes(id)?a.filter(x=>x!==id):[...a,id];save();refreshLibrary()}
let libQ='',libMuscle='',libSport='',libMode='gym',libOnly='';
function refreshLibrary(){
  const target=$('libResults');
  if(!target) return;
  const list=libraryList(), button=document.activeElement?.closest?.('.library-entry');
  target.innerHTML=libraryResults(list);
  if(button?.dataset.id) target.querySelector('[data-id="'+button.dataset.id+'"]')?.focus({preventScroll:true});
  const total=Object.keys(E).length;
  $('libCount').textContent=(list.length===total?total:list.length+' de '+total)+' ejercicios';
}



const poses = {
  "legcurl": [100,47,83,56,51,60,86,70,94,69,76,71,86,71,29,60,32,34,32,60,35,34],
  "stand": [60, 14, 60, 30, 60, 52, 43, 42, 38, 53, 77, 42, 82, 53, 52, 67, 48, 82, 68, 67, 72, 82],
  "bench": [25, 49, 39, 55, 77, 55, 39, 33, 39, 13, 49, 34, 49, 13, 92, 67, 92, 82, 82, 68, 81, 82],
  "inclbench": [33, 22, 44, 35, 70, 59, 39, 18, 40, 5, 55, 19, 55, 5, 87, 68, 87, 82, 76, 70, 76, 82],
  "push": [24, 38, 37, 43, 76, 54, 39, 62, 37, 78, 48, 63, 48, 78, 94, 66, 108, 78, 89, 65, 101, 78],
  "wall": [54, 19, 59, 32, 70, 52, 42, 40, 26, 32, 45, 48, 26, 42, 78, 66, 85, 82, 72, 67, 76, 82],
  "inclpush": [29, 24, 41, 31, 76, 48, 39, 48, 29, 60, 50, 48, 42, 60, 91, 65, 107, 82, 87, 65, 101, 82],
  "chest": [52, 17, 53, 32, 55, 55, 70, 38, 92, 34, 67, 47, 89, 43, 76, 64, 76, 82, 64, 65, 64, 82],
  "fly": [60, 15, 60, 30, 60, 54, 37, 35, 17, 30, 83, 35, 103, 30, 52, 69, 48, 82, 68, 69, 72, 82],
  "flybench": [25, 49, 40, 55, 77, 55, 26, 37, 10, 26, 57, 37, 73, 26, 92, 67, 92, 82, 82, 68, 81, 82],
  "rowbench": [83, 24, 69, 35, 37, 49, 52, 31, 47, 48, 82, 49, 89, 65, 51, 65, 26, 65, 30, 65, 18, 82],
  "supported": [80, 20, 69, 32, 43, 55, 55, 41, 48, 58, 67, 45, 61, 62, 35, 68, 25, 82, 50, 68, 44, 82],
  "row": [41, 20, 44, 35, 48, 58, 31, 43, 53, 46, 35, 50, 56, 51, 78, 63, 99, 70, 75, 69, 98, 76],
  "prone": [29, 52, 43, 57, 76, 62, 32, 39, 17, 35, 54, 39, 69, 35, 94, 66, 108, 69, 91, 71, 105, 75],
  "chin": [60, 23, 60, 37, 60, 58, 39, 29, 31, 8, 81, 29, 89, 8, 52, 70, 53, 83, 68, 70, 67, 83],
  "pull": [60, 25, 60, 39, 60, 60, 39, 33, 31, 13, 81, 33, 89, 13, 78, 69, 78, 83, 48, 69, 48, 83],
  "straightpull": [49, 16, 53, 30, 58, 52, 70, 44, 86, 59, 76, 42, 92, 55, 50, 68, 48, 82, 67, 68, 70, 82],
  "pullover": [25, 49, 40, 55, 77, 55, 26, 31, 10, 22, 32, 30, 16, 20, 92, 67, 92, 82, 82, 68, 81, 82],
  "overhead": [60, 24, 60, 38, 60, 57, 39, 27, 39, 7, 81, 27, 81, 7, 51, 70, 48, 83, 69, 70, 72, 83],
  "seatedpress": [60, 24, 60, 38, 60, 60, 39, 27, 39, 7, 81, 27, 81, 7, 79, 67, 79, 83, 65, 68, 65, 83],
  "land": [52, 23, 55, 37, 58, 58, 70, 31, 83, 14, 66, 39, 78, 22, 48, 70, 43, 83, 69, 70, 74, 83],
  "pike": [32, 50, 44, 45, 65, 20, 36, 61, 27, 79, 46, 61, 38, 79, 85, 48, 104, 79, 80, 49, 96, 79],
  "rear": [80, 23, 67, 35, 45, 52, 42, 27, 22, 23, 87, 37, 106, 32, 40, 68, 33, 82, 57, 68, 55, 82],
  "external": [60, 16, 60, 31, 60, 53, 43, 49, 23, 45, 77, 49, 97, 45, 52, 68, 48, 82, 68, 68, 72, 82],
  "face": [48, 18, 50, 32, 53, 55, 34, 31, 56, 21, 65, 31, 76, 21, 46, 69, 43, 82, 65, 69, 68, 82],
  "lateral": [60, 16, 60, 31, 60, 54, 36, 33, 13, 30, 84, 33, 107, 30, 52, 69, 48, 82, 68, 69, 72, 82],
  "curl": [60, 16, 60, 31, 60, 54, 43, 48, 38, 27, 77, 48, 82, 27, 52, 69, 48, 82, 68, 69, 72, 82],
  "seatedcurl": [48, 19, 50, 33, 54, 58, 65, 52, 73, 35, 57, 51, 65, 34, 79, 63, 79, 82, 66, 65, 66, 82],
  "triceps": [48, 16, 50, 30, 54, 53, 66, 43, 68, 63, 76, 43, 78, 63, 46, 68, 43, 82, 65, 68, 68, 82],
  "legpress": [25, 50, 38, 56, 56, 65, 48, 67, 62, 69, 42, 70, 55, 73, 77, 40, 100, 24, 83, 46, 106, 30],
  "extension": [43, 19, 45, 34, 48, 59, 34, 46, 48, 58, 57, 46, 61, 58, 75, 62, 104, 59, 72, 67, 101, 65],
  "squat": [48, 24, 53, 37, 39, 60, 70, 43, 78, 32, 63, 47, 72, 36, 76, 64, 68, 82, 64, 66, 57, 82],
  "step": [51, 14, 54, 29, 58, 51, 40, 43, 35, 54, 70, 42, 77, 52, 79, 51, 94, 59, 52, 68, 44, 82],
  "lunge": [57, 14, 57, 29, 58, 52, 41, 43, 35, 55, 73, 43, 79, 55, 85, 57, 97, 82, 34, 68, 16, 82],
  "wallsit": [35, 17, 36, 32, 36, 55, 49, 44, 58, 51, 45, 45, 55, 55, 72, 55, 72, 82, 65, 60, 65, 82],
  "hinge": [83, 25, 70, 36, 43, 50, 67, 54, 65, 73, 78, 54, 76, 73, 49, 67, 43, 82, 37, 67, 32, 82],
  "singlehinge": [91, 28, 77, 38, 49, 47, 78, 56, 78, 72, 87, 54, 87, 70, 49, 66, 48, 82, 26, 38, 7, 27],
  "backextension": [87, 26, 73, 39, 48, 56, 58, 37, 46, 33, 79, 48, 68, 55, 32, 68, 16, 80, 38, 71, 23, 82],
  "bridge": [19, 68, 33, 69, 66, 43, 47, 75, 65, 78, 45, 79, 63, 82, 89, 49, 99, 80, 82, 54, 90, 80],
  "singlebridge": [19, 68, 33, 69, 66, 43, 47, 75, 65, 78, 45, 79, 63, 82, 89, 49, 99, 80, 85, 26, 103, 9],
  "thrust": [23, 42, 36, 48, 68, 48, 48, 58, 64, 49, 53, 61, 70, 51, 89, 53, 99, 82, 82, 58, 91, 82],
  "kick": [26, 30, 39, 41, 73, 42, 38, 59, 36, 79, 48, 59, 48, 79, 75, 62, 57, 79, 95, 41, 95, 19],
  "sideleg": [20, 56, 34, 63, 65, 68, 29, 76, 15, 80, 47, 72, 60, 78, 86, 42, 109, 23, 88, 73, 111, 78],
  "clam": [20, 56, 34, 63, 65, 68, 29, 76, 15, 80, 47, 72, 60, 78, 86, 42, 100, 71, 87, 70, 100, 75],
  "sideplank": [24, 29, 38, 40, 72, 55, 32, 63, 18, 79, 45, 21, 48, 5, 93, 66, 110, 79, 90, 70, 106, 82],
  "abdmachine": [60, 18, 60, 33, 60, 57, 44, 45, 42, 59, 76, 45, 78, 59, 29, 65, 17, 82, 91, 65, 103, 82],
  "abduction": [55, 15, 55, 30, 55, 52, 37, 43, 25, 40, 73, 43, 85, 40, 52, 68, 50, 82, 81, 58, 108, 61],
  "calf": [60, 13, 60, 28, 60, 51, 43, 40, 32, 48, 77, 40, 88, 48, 54, 65, 56, 80, 68, 65, 73, 80],
  "seatedcalf": [42, 18, 45, 33, 48, 57, 60, 46, 74, 56, 54, 48, 68, 58, 75, 61, 83, 78, 66, 65, 74, 79],
  "balance": [60, 14, 60, 30, 60, 52, 38, 40, 20, 35, 82, 40, 100, 35, 55, 68, 55, 82, 82, 54, 76, 70],
  "foot": [42, 18, 45, 33, 48, 57, 59, 56, 82, 73, 65, 54, 88, 73, 73, 64, 88, 72, 70, 68, 78, 83],
  "pallof": [47, 16, 49, 31, 49, 54, 65, 34, 91, 34, 66, 42, 91, 38, 40, 68, 35, 82, 61, 68, 67, 82],
  "bird": [24, 33, 39, 43, 72, 45, 20, 35, 4, 30, 43, 61, 43, 80, 72, 63, 54, 80, 93, 44, 116, 43],
  "plank": [23, 43, 37, 49, 76, 57, 37, 70, 17, 78, 47, 70, 29, 78, 95, 67, 110, 79, 90, 69, 104, 82],
  "carry": [60, 14, 60, 30, 60, 53, 43, 47, 40, 65, 77, 47, 80, 65, 49, 67, 43, 82, 72, 67, 79, 82],
  "dead": [19, 69, 33, 72, 65, 72, 35, 47, 35, 20, 49, 55, 65, 38, 70, 43, 93, 43, 88, 68, 112, 62],
  "crunch": [32, 43, 44, 56, 65, 72, 31, 55, 22, 42, 47, 44, 35, 32, 84, 48, 100, 78, 78, 53, 93, 79],
  "twist": [60, 15, 60, 30, 60, 54, 79, 34, 101, 25, 78, 43, 100, 29, 51, 69, 42, 82, 72, 68, 81, 82],
  "twistseat": [60, 17, 60, 32, 60, 58, 80, 36, 99, 28, 42, 44, 29, 39, 82, 69, 90, 82, 40, 69, 31, 82],
  "openbook": [23, 65, 38, 68, 66, 70, 38, 42, 36, 15, 54, 73, 76, 76, 86, 55, 105, 72, 84, 63, 101, 79],
  "jump": [60, 10, 60, 25, 60, 46, 40, 16, 31, 3, 80, 16, 89, 3, 49, 58, 47, 70, 72, 58, 74, 70],
  "walk": [57, 14, 59, 29, 60, 51, 40, 40, 30, 30, 77, 42, 89, 52, 83, 65, 100, 81, 42, 66, 24, 81],
  "bike": [65, 14, 59, 29, 43, 48, 78, 37, 91, 43, 73, 42, 88, 48, 70, 57, 58, 75, 43, 66, 52, 78],
  "extension1": [43, 19, 45, 34, 48, 59, 34, 46, 48, 58, 57, 46, 61, 58, 75, 62, 104, 59, 72, 67, 73, 82],
  "chinwide": [60, 23, 60, 37, 60, 58, 39, 29, 21, 8, 81, 29, 99, 8, 52, 70, 53, 83, 68, 70, 67, 83],
  "chinclose": [60, 23, 60, 37, 60, 58, 39, 29, 48, 8, 81, 29, 72, 8, 52, 70, 53, 83, 68, 70, 67, 83],
  "pullwide": [60, 25, 60, 39, 60, 60, 39, 33, 21, 25, 81, 33, 99, 25, 78, 69, 78, 83, 48, 69, 48, 83],
  "pullclose": [60, 25, 60, 39, 60, 60, 39, 33, 46, 24, 81, 33, 74, 24, 78, 69, 78, 83, 48, 69, 48, 83],
  "pull1": [60, 25, 60, 39, 60, 60, 39, 33, 38, 17, 72, 48, 69, 66, 78, 69, 78, 83, 48, 69, 48, 83],
  "floorpress": [21, 72, 35, 72, 68, 77, 37, 52, 37, 32, 46, 53, 46, 32, 92, 67, 92, 82, 82, 68, 81, 82],
  "floorpress1": [21, 72, 35, 72, 68, 77, 37, 52, 37, 32, 48, 78, 60, 80, 92, 67, 92, 82, 82, 68, 81, 82],
  "bench1": [25, 49, 39, 55, 77, 55, 39, 33, 39, 13, 62, 58, 68, 51, 92, 67, 92, 82, 82, 68, 81, 82],
  "closepush": [24, 38, 37, 43, 76, 54, 39, 62, 41, 78, 48, 63, 45, 79, 94, 66, 108, 78, 89, 65, 101, 78],
  "pushlow": [20, 63, 35, 66, 76, 67, 45, 58, 37, 78, 52, 61, 48, 78, 94, 66, 108, 78, 89, 65, 101, 78],
  "declpress": [52, 17, 53, 32, 55, 55, 70, 38, 95, 51, 67, 47, 89, 55, 76, 64, 76, 82, 64, 65, 64, 82],
  "chest1": [52, 17, 53, 32, 55, 55, 70, 38, 92, 34, 43, 44, 53, 51, 76, 64, 76, 82, 64, 65, 64, 82],
  "flyup": [60, 15, 60, 30, 60, 54, 40, 36, 54, 21, 79, 34, 66, 20, 52, 69, 48, 82, 68, 69, 72, 82],
  "flydown": [60, 15, 60, 30, 60, 54, 38, 44, 54, 57, 82, 44, 65, 57, 52, 69, 48, 82, 68, 69, 72, 82],
  "palms": [60, 15, 60, 30, 60, 54, 40, 51, 60, 38, 80, 51, 60, 38, 52, 69, 48, 82, 68, 69, 72, 82],
  "pecdeck": [60, 15, 60, 30, 60, 59, 41, 35, 51, 23, 79, 35, 69, 23, 40, 66, 39, 82, 80, 66, 81, 82],
  "rowmachine": [41, 20, 44, 35, 48, 58, 29, 46, 61, 43, 36, 50, 63, 51, 70, 64, 72, 82, 67, 65, 67, 82],
  "rowmachine1": [41, 20, 44, 35, 48, 58, 29, 46, 61, 43, 56, 47, 79, 45, 70, 64, 72, 82, 67, 65, 67, 82],
  "row1": [41, 20, 44, 35, 48, 58, 31, 43, 53, 46, 63, 44, 86, 40, 78, 63, 99, 70, 75, 69, 98, 76],
  "rowwide": [41, 20, 44, 35, 48, 58, 27, 35, 56, 40, 33, 46, 65, 49, 78, 63, 99, 70, 75, 69, 98, 76],
  "bentrow1": [83, 25, 70, 36, 43, 50, 52, 32, 56, 51, 78, 54, 69, 56, 49, 67, 43, 82, 37, 67, 32, 82],
  "pronet": [29, 52, 43, 57, 76, 62, 53, 38, 63, 19, 48, 71, 59, 81, 94, 66, 108, 69, 91, 71, 105, 75],
  "proney": [29, 52, 43, 57, 76, 62, 28, 38, 9, 22, 28, 64, 9, 72, 94, 66, 108, 69, 91, 71, 105, 75],
  "selfrow": [47, 16, 49, 31, 49, 54, 35, 42, 55, 43, 69, 37, 55, 43, 40, 68, 35, 82, 61, 68, 67, 82],
  "arnold": [60, 24, 60, 38, 60, 60, 45, 48, 53, 23, 74, 48, 67, 23, 79, 67, 79, 83, 65, 68, 65, 83],
  "seatedpress1": [60, 24, 60, 38, 60, 60, 39, 27, 39, 7, 72, 54, 69, 66, 79, 67, 79, 83, 65, 68, 65, 83],
  "seatedland": [52, 23, 55, 37, 55, 63, 70, 31, 83, 14, 66, 39, 78, 22, 75, 64, 78, 82, 66, 68, 67, 83],
  "pecdeckrear": [60, 15, 60, 30, 60, 59, 37, 35, 16, 34, 83, 35, 105, 34, 42, 64, 38, 82, 78, 64, 82, 82],
  "external1": [60, 16, 60, 31, 60, 53, 43, 49, 23, 45, 71, 48, 74, 66, 52, 68, 48, 82, 68, 68, 72, 82],
  "externalSide": [20, 56, 34, 63, 65, 68, 53, 64, 48, 43, 47, 72, 60, 78, 86, 67, 100, 80, 84, 73, 98, 81],
  "wallslide": [54, 19, 59, 32, 65, 54, 38, 29, 23, 12, 42, 38, 23, 20, 78, 66, 85, 82, 72, 67, 76, 82],
  "highplank": [29, 32, 42, 38, 74, 48, 43, 59, 44, 80, 49, 60, 50, 80, 94, 66, 108, 78, 89, 65, 101, 78],
  "lateral1": [60, 16, 60, 31, 60, 54, 36, 33, 13, 30, 70, 47, 76, 61, 52, 69, 48, 82, 68, 69, 72, 82],
  "latseat": [60, 16, 60, 31, 60, 57, 36, 33, 13, 30, 84, 33, 107, 30, 43, 63, 40, 82, 77, 63, 80, 82],
  "curl1": [60, 16, 60, 31, 60, 54, 43, 48, 38, 27, 76, 48, 79, 67, 52, 69, 48, 82, 68, 69, 72, 82],
  "curlneutral": [60, 16, 60, 31, 60, 54, 43, 48, 42, 33, 77, 48, 78, 33, 52, 69, 48, 82, 68, 69, 72, 82],
  "preacher": [48, 19, 50, 33, 54, 58, 67, 45, 74, 26, 72, 49, 81, 31, 79, 63, 79, 82, 66, 65, 66, 82],
  "inclcurl": [37, 19, 44, 35, 54, 58, 37, 57, 48, 40, 48, 58, 57, 43, 79, 63, 79, 82, 66, 65, 66, 82],
  "triceps1": [48, 16, 50, 30, 54, 53, 66, 43, 68, 63, 51, 47, 51, 63, 46, 68, 43, 82, 65, 68, 68, 82],
  "skull": [25, 49, 39, 55, 77, 55, 36, 30, 25, 40, 46, 29, 31, 38, 92, 67, 92, 82, 82, 68, 81, 82],
  "triover": [60, 24, 60, 38, 60, 57, 51, 12, 55, 29, 69, 12, 65, 29, 51, 70, 48, 83, 69, 70, 72, 83],
  "diamond": [24, 38, 37, 43, 76, 54, 37, 63, 44, 79, 48, 64, 44, 79, 94, 66, 108, 78, 89, 65, 101, 78],
  "selfcurl": [60, 16, 60, 31, 60, 54, 43, 48, 47, 33, 70, 49, 47, 33, 52, 69, 48, 82, 68, 69, 72, 82],
  "selftri": [48, 16, 50, 30, 54, 53, 66, 43, 68, 63, 54, 45, 67, 61, 46, 68, 43, 82, 65, 68, 68, 82],
  "legpressH": [29, 24, 40, 39, 49, 65, 48, 67, 62, 69, 42, 70, 55, 73, 75, 48, 104, 59, 76, 55, 105, 65],
  "legpress1": [25, 50, 38, 56, 56, 65, 48, 67, 62, 69, 42, 70, 55, 73, 77, 40, 100, 24, 64, 65, 68, 82],
  "squatbox": [48, 24, 53, 37, 39, 60, 70, 43, 90, 37, 63, 47, 85, 41, 76, 64, 68, 82, 64, 66, 57, 82],
  "chairsit": [44, 22, 47, 36, 36, 64, 70, 43, 90, 37, 63, 47, 85, 41, 76, 64, 68, 82, 64, 66, 57, 82],
  "split": [60, 15, 57, 29, 58, 52, 41, 43, 35, 55, 73, 43, 79, 55, 81, 64, 97, 82, 44, 76, 27, 81],
  "reverse": [60, 15, 57, 29, 58, 52, 41, 43, 91, 36, 73, 43, 79, 55, 81, 64, 97, 82, 32, 70, 18, 80],
  "quadiso": [21, 72, 35, 75, 65, 72, 47, 76, 63, 80, 47, 75, 62, 77, 85, 77, 110, 77, 87, 74, 108, 75],
  "hack": [43, 20, 49, 34, 62, 60, 70, 43, 57, 27, 63, 47, 65, 31, 81, 61, 77, 82, 75, 63, 69, 82],
  "through": [83, 25, 70, 36, 43, 50, 62, 51, 48, 62, 70, 51, 48, 62, 49, 67, 43, 82, 37, 67, 32, 82],
  "hingefree": [83, 25, 70, 36, 43, 50, 58, 52, 52, 47, 69, 52, 57, 46, 49, 67, 43, 82, 37, 67, 32, 82],
  "goodmorning": [83, 25, 70, 36, 43, 50, 77, 47, 68, 33, 82, 45, 71, 34, 49, 67, 43, 82, 37, 67, 32, 82],
  "kbdead": [48, 24, 53, 37, 39, 60, 60, 51, 67, 70, 68, 50, 67, 70, 76, 64, 68, 82, 64, 66, 57, 82],
  "kickstand": [77, 16, 71, 30, 65, 53, 85, 42, 100, 39, 77, 48, 94, 43, 64, 67, 68, 82, 47, 62, 27, 67],
  "thrust1": [23, 42, 36, 48, 68, 48, 48, 58, 64, 49, 53, 61, 70, 51, 89, 53, 99, 82, 86, 30, 103, 30],
  "sidekneel": [24, 29, 38, 40, 72, 55, 27, 77, 44, 80, 55, 40, 63, 52, 88, 70, 73, 81, 91, 73, 77, 83],
  "calf1": [60, 13, 60, 28, 60, 51, 43, 40, 27, 34, 77, 40, 88, 48, 54, 67, 56, 81, 72, 54, 78, 67],
  "arch": [42, 18, 45, 33, 48, 57, 57, 47, 66, 52, 53, 50, 68, 63, 75, 64, 96, 81, 68, 69, 83, 82],
  "tibwall": [32, 13, 36, 28, 41, 53, 43, 40, 48, 47, 77, 40, 56, 48, 52, 66, 66, 81, 58, 66, 74, 82],
  "anklecircle": [42, 18, 45, 33, 48, 57, 57, 47, 66, 52, 53, 50, 68, 63, 75, 64, 103, 69, 68, 69, 83, 82],
  "tap": [29, 32, 42, 38, 74, 48, 43, 59, 44, 80, 55, 53, 43, 40, 94, 66, 108, 78, 89, 65, 101, 78],
  "carrywalk": [60, 14, 60, 30, 60, 53, 43, 47, 40, 65, 77, 47, 80, 65, 78, 65, 96, 80, 43, 67, 29, 81],
  "pallofseat": [47, 16, 49, 31, 49, 60, 65, 34, 91, 34, 66, 42, 91, 38, 70, 62, 71, 82, 64, 66, 64, 82],
  "supinemarch": [19, 69, 33, 72, 65, 72, 45, 76, 55, 79, 48, 72, 61, 73, 74, 44, 95, 52, 91, 53, 105, 81],
  "wallplank": [54, 19, 59, 32, 70, 52, 42, 35, 24, 31, 47, 45, 24, 40, 78, 66, 85, 82, 72, 67, 76, 82],
  "breath": [19, 69, 33, 72, 65, 72, 45, 76, 61, 65, 48, 72, 62, 60, 86, 49, 102, 80, 91, 53, 105, 81],
  "chopdown": [60, 15, 60, 30, 60, 54, 76, 53, 93, 67, 81, 48, 93, 67, 51, 69, 42, 82, 72, 68, 81, 82],
  "chopup": [60, 15, 60, 30, 60, 54, 75, 25, 92, 11, 81, 31, 92, 11, 51, 69, 42, 82, 72, 68, 81, 82],
  "throw": [60, 15, 60, 30, 60, 54, 74, 35, 98, 37, 78, 41, 99, 42, 51, 69, 42, 82, 72, 68, 81, 82],
  "lateralLunge": [64, 22, 64, 39, 70, 54, 41, 43, 61, 47, 73, 43, 61, 47, 87, 52, 96, 82, 41, 66, 17, 82],
  "sidejump": [59, 13, 62, 26, 72, 45, 40, 16, 31, 3, 80, 16, 89, 3, 68, 57, 54, 74, 82, 59, 75, 77],
  "sidestep": [57, 14, 57, 29, 60, 50, 41, 43, 43, 43, 73, 43, 82, 40, 76, 66, 94, 81, 44, 64, 27, 81],
  "brake": [52, 22, 55, 37, 70, 54, 41, 43, 43, 55, 73, 43, 75, 49, 87, 52, 96, 82, 41, 66, 17, 82],
  "splitjump": [60, 10, 60, 25, 60, 46, 45, 45, 39, 44, 75, 45, 83, 44, 44, 58, 38, 71, 76, 58, 83, 70],
  "march": [57, 14, 59, 29, 60, 51, 45, 47, 59, 40, 79, 45, 69, 33, 80, 48, 87, 68, 53, 69, 52, 82],
  "boxjump": [60, 10, 60, 25, 64, 45, 75, 32, 92, 27, 77, 36, 96, 32, 83, 47, 95, 58, 77, 50, 89, 59],
  "quadrotate": [24, 33, 39, 43, 72, 45, 39, 15, 30, 32, 43, 61, 43, 80, 70, 66, 54, 80, 81, 65, 64, 81],
  "ninety": [60, 17, 60, 32, 57, 65, 73, 48, 80, 69, 42, 44, 37, 70, 82, 69, 97, 80, 38, 71, 23, 58],
  "wrist": [52, 17, 53, 32, 54, 53, 74, 34, 102, 33, 68, 49, 95, 38, 52, 68, 48, 82, 66, 67, 68, 82],
  "door": [54, 19, 59, 32, 70, 52, 28, 44, 25, 20, 65, 44, 75, 55, 85, 66, 93, 82, 72, 67, 76, 82],
  "neck": [60, 17, 60, 32, 60, 58, 49, 51, 51, 65, 72, 51, 70, 65, 82, 69, 90, 82, 40, 69, 31, 82],
  "cat": [26, 55, 40, 43, 73, 45, 40, 61, 40, 80, 43, 61, 43, 80, 72, 63, 54, 80, 80, 65, 63, 81],
  "dorsal": [53, 19, 54, 34, 60, 58, 74, 40, 44, 36, 46, 48, 65, 38, 82, 69, 90, 82, 40, 69, 31, 82],
  "wallsplit": [54, 19, 59, 32, 70, 52, 42, 40, 26, 32, 45, 48, 26, 42, 62, 65, 57, 81, 87, 66, 104, 81],
  "scap": [60, 14, 60, 30, 60, 52, 47, 42, 45, 62, 73, 42, 75, 62, 52, 67, 48, 82, 68, 67, 72, 82],
  "reachseat": [66, 33, 61, 44, 60, 58, 76, 43, 101, 40, 77, 48, 102, 45, 82, 69, 90, 82, 40, 69, 31, 82],
  "elliptic": [61, 14, 62, 31, 60, 51, 71, 43, 88, 30, 73, 47, 97, 39, 78, 62, 87, 75, 47, 61, 35, 73],
  "recumbent": [30, 29, 37, 42, 52, 56, 47, 48, 51, 57, 49, 49, 54, 59, 78, 52, 95, 65, 74, 62, 88, 72],
  "erg": [47, 24, 51, 37, 47, 60, 35, 45, 64, 44, 39, 51, 65, 49, 77, 50, 92, 64, 78, 57, 95, 67],
  "stair": [59, 15, 59, 30, 58, 51, 40, 43, 84, 34, 70, 42, 88, 40, 78, 51, 90, 59, 58, 69, 70, 75],
  "walkslow": [57, 14, 59, 29, 60, 51, 40, 40, 30, 30, 77, 42, 89, 52, 75, 67, 86, 82, 52, 67, 37, 81],
  "p_lib_005": [29, 24, 41, 31, 76, 48, 45, 46, 41, 59, 44, 47, 44, 59, 91, 65, 107, 82, 87, 65, 101, 82],
  "p_lib_140": [29, 24, 41, 31, 76, 48, 42, 45, 42, 59, 52, 47, 52, 59, 91, 65, 107, 82, 87, 65, 101, 82],
  "p_lib_043": [29, 52, 43, 57, 76, 62, 54, 42, 72, 28, 58, 72, 77, 77, 94, 66, 108, 69, 91, 71, 105, 75],
  "p_lib_059": [27, 52, 43, 57, 76, 62, 35, 38, 12, 28, 53, 68, 69, 57, 94, 66, 108, 69, 91, 71, 105, 75],
  "p_lib_109": [20, 56, 34, 63, 65, 68, 29, 76, 15, 73, 47, 72, 60, 78, 85, 49, 111, 31, 88, 73, 111, 78],
  "p_lib_122": [42, 18, 45, 33, 48, 57, 58, 51, 83, 65, 60, 56, 84, 66, 73, 64, 84, 66, 70, 68, 82, 82],
  "p_lib_091": [83, 25, 68, 38, 42, 49, 67, 54, 62, 67, 78, 54, 72, 66, 49, 67, 43, 82, 37, 67, 32, 82],
  "p_lib_131": [19, 69, 33, 72, 65, 72, 35, 47, 35, 20, 49, 55, 65, 38, 74, 49, 94, 57, 88, 70, 111, 71],
  "p_lib_163": [54, 19, 59, 32, 65, 54, 39, 34, 23, 19, 42, 44, 25, 27, 78, 66, 85, 82, 72, 67, 76, 82],
  "p_lib_160": [23, 65, 38, 68, 66, 70, 44, 47, 46, 22, 50, 66, 76, 74, 86, 55, 105, 72, 84, 63, 101, 79],
  "p_lib_171": [19, 69, 33, 72, 65, 72, 45, 75, 52, 66, 49, 77, 54, 67, 86, 49, 102, 80, 91, 53, 105, 81],
  "p_lib_172": [19, 69, 33, 72, 65, 72, 52, 52, 72, 49, 59, 61, 76, 50, 69, 43, 90, 55, 91, 53, 105, 81],
  "p_lib_181": [57, 14, 59, 29, 60, 51, 44, 46, 54, 35, 79, 45, 69, 33, 76, 56, 79, 76, 53, 69, 52, 82],
  "p_lib_118": [60, 13, 60, 28, 60, 51, 43, 40, 30, 33, 77, 40, 88, 48, 54, 67, 56, 81, 70, 59, 82, 67],
  "p_lib_136": [45, 16, 49, 31, 49, 54, 65, 34, 91, 34, 66, 42, 91, 38, 39, 68, 35, 83, 54, 68, 57, 83],
  "p_lib_095": [91, 26, 77, 38, 49, 47, 72, 53, 74, 66, 88, 50, 96, 57, 49, 66, 48, 82, 26, 38, 7, 27]
};
const guides = {
  "v30_external": ["rear", "band", "Sujeta la banda con el brazo más alejado del anclaje y flexiona el codo a 90° junto al costado.", "Gira el antebrazo hacia fuera manteniendo el codo quieto y regresa despacio."],
  "v30_face": ["rear", "band", "Ancla la banda a la altura de los ojos, prueba el anclaje y da un paso atrás.", "Lleva las manos junto a las sienes con codos abiertos y regresa manteniendo tensión en la banda."],
  "v30_floor": ["floorpress", "onedb", "Túmbate con rodillas flexionadas, muñeca recta y la pesa alineada sobre el hombro.", "Baja el brazo hasta tocar suavemente el suelo con el tríceps y empuja hacia arriba sin girar el tronco."],
  "v30_suitcase": ["carry", "onedb", "Coloca la pesa a un lado, sujétala con una mano y ponte en pie sin inclinarte.", "Camina con pasos cortos, hombros nivelados y la pesa quieta. Después cambia de lado."],
  "v30_skillmill": ["legpress", "treadmill", "Entra con la cinta detenida y usa los apoyos hasta estabilizar la marcha.", "Desplázate hacia delante para acelerar de forma gradual y retrocede ligeramente para reducir el ritmo."],
  "v30_pendulum": ["legpress", "pressmachine", "Ajusta los topes, apoya la espalda y coloca los pies firmes en la plataforma.", "Flexiona las rodillas siguiendo la dirección de los pies y empuja la plataforma sin rebotar al fondo."],
  "legcurl": ["legcurl", "curlmachine", "túmbate boca abajo con la pelvis apoyada; alinea las rodillas con el eje de la máquina y ajusta el rodillo por detrás de los tobillos", "flexiona las rodillas para acercar los talones hacia los glúteos; baja el rodillo de forma controlada"],
  "bench": ["bench", "bar", "apoya pies, glúteos y parte alta de la espalda en el banco; sujeta la barra con antebrazos verticales", "baja a la parte media-baja del pecho y empuja hacia arriba y ligeramente hacia el soporte"],
  "row": ["supported", "db", "apoya el pecho en un banco inclinado con una mancuerna en cada mano", "lleva los codos hacia las costillas y extiende sin despegar el pecho"],
  "incline": ["inclbench", "bar", "ajusta el respaldo a una inclinación moderada y fija los pies", "desciende la barra hacia la parte alta del pecho y presiónala sobre los hombros"],
  "pull": ["pull", "pulley", "ajusta el soporte de muslos y sujeta las asas con palmas enfrentadas", "baja los codos hacia los costados hasta acercar el agarre al pecho"],
  "face": ["face", "rope", "coloca una cuerda a la altura de los ojos y toma un extremo con cada mano", "tira hacia la frente separando las manos con los codos abiertos"],
  "press": ["legpress", "sled", "coloca los dos pies en la plataforma y apoya toda la pelvis", "flexiona ambas rodillas dentro del recorrido tolerado y empuja con todo el pie"],
  "quad": ["extension1", "roller", "alinea la rodilla con el eje de la máquina y coloca el rodillo delante del tobillo", "estira solo una pierna y baja el rodillo despacio"],
  "abd": ["sideleg", "mat", "túmbate de lado con la pelvis apilada y la pierna superior recta", "sube la pierna superior sin girar el tronco ni adelantar el pie"],
  "soleus": ["seatedcalf", "calfmachine", "siéntate con las almohadillas sobre los muslos y los antepiés sobre el borde", "eleva los talones manteniendo las rodillas flexionadas y baja sin rebote"],
  "tib": ["foot", "mat", "siéntate y sujeta el antepié con la mano, manteniendo quieta la tibia", "lleva la planta hacia dentro contra la resistencia suave de la mano"],
  "chin": ["chin", "assist", "agarra las asas y apoya las rodillas en la plataforma acolchada", "tira hasta acercar la barbilla a las asas y baja sin balancearte"],
  "land": ["land", "landmine", "coloca el extremo libre de la barra junto al hombro con un pie adelantado", "empuja la barra en diagonal y deja subir la escápula sin arquear el tronco"],
  "unirow": ["rowbench", "onedb", "apoya una mano y la rodilla del mismo lado en el banco, con el otro pie en el suelo; deja que la mancuerna cuelgue bajo el hombro", "tira del codo hacia la cadera sin rotar el pecho; baja hasta estirar el brazo y repite"],
  "pallof": ["pallof", "cable", "ponte de lado a una polea ajustada a la altura del esternón", "aleja el agarre del pecho con ambas manos y vuelve sin girar el tronco"],
  "lat": ["lateral", "db", "parte con una mancuerna a cada lado y flexiona ligeramente los codos", "eleva los brazos hacia los lados hasta aproximadamente la altura de los hombros"],
  "rdl": ["hinge", "barlow", "sujeta la barra delante de los muslos con las rodillas ligeramente flexionadas", "lleva la pelvis atrás y desliza la barra cerca de las piernas hasta notar tensión en los isquios"],
  "hip": ["thrust", "hipbar", "apoya la parte alta de la espalda en el banco y protege la cadera bajo la barra", "sube la pelvis contrayendo los glúteos y detente cuando el tronco quede horizontal"],
  "unirdl": ["singlehinge", "supportdb", "sujétate al soporte con una mano y carga la contraria", "lleva la pierna libre atrás mientras inclinas el tronco y mantén la pelvis nivelada"],
  "calf": ["calf1", "support", "sujétate a un soporte y carga el antepié de una sola pierna", "eleva el talón de apoyo manteniendo la rodilla casi extendida"],
  "dead": ["dead", "mat", "túmbate boca arriba con los brazos arriba y las rodillas sobre las caderas", "aleja a la vez un brazo y la pierna contraria sin perder el control lumbar"],
  "lib_001": ["chest", "chestmachine", "ajusta el asiento para que los agarres queden a mitad del pecho", "empuja las dos asas siguiendo su recorrido convergente y controla la apertura"],
  "lib_002": ["bench", "db", "túmbate con las mancuernas a los lados del pecho y antebrazos verticales", "empuja ambas hacia arriba y acércalas sobre el esternón sin chocarlas"],
  "lib_003": ["push", "mat", "coloca las manos algo más abiertas que los hombros y estira las piernas", "acerca el pecho al suelo manteniendo en línea hombros, pelvis y tobillos"],
  "lib_004": ["floorpress", "db", "túmbate en el suelo con rodillas dobladas y mancuernas junto al pecho", "baja hasta que los brazos toquen suavemente el suelo y vuelve a presionar"],
  "lib_005": ["p_lib_005", "box", "apoya las manos en un banco firme y separa los pies del banco", "acerca el esternón al borde sin dejar que la pelvis caiga"],
  "lib_006": ["closepush", "mat", "coloca las manos aproximadamente al ancho de los hombros", "flexiona los codos cerca del tronco y empuja desde las palmas"],
  "lib_007": ["declpress", "chestmachine", "ajusta el asiento para que las asas partan frente a la parte baja del pecho", "empuja hacia delante y abajo por la trayectoria de la máquina"],
  "lib_008": ["chest1", "cable", "coloca una polea detrás del hombro y adelanta el pie contrario", "presiona el agarre con una mano evitando que la carga gire el tronco"],
  "lib_009": ["bench1", "onedb", "túmbate y afirma los pies; coloca una sola mancuerna sobre el hombro", "desciende junto a ese lado del pecho sin levantar el hombro contrario"],
  "lib_010": ["wall", "wall", "pon ambas manos en la pared a la altura del pecho y retrasa los pies", "acerca el pecho a la pared doblando los codos y vuelve a separarte"],
  "lib_011": ["inclbench", "chestmachine", "regula el asiento de la máquina para arrancar con las asas frente al pecho alto", "empuja en diagonal ascendente y baja hasta una posición cómoda de hombros"],
  "lib_012": ["inclbench", "db", "coloca dos mancuernas sobre el pecho alto en un banco inclinado", "desciende los codos bajo las muñecas y empuja hacia arriba"],
  "lib_013": ["pushlow", "mat", "adopta una posición de flexión con manos simétricas", "detente justo antes de tocar el suelo durante un instante y empuja sin perder la alineación"],
  "lib_014": ["floorpress1", "onedb", "túmbate con pies apoyados y una mancuerna sobre un hombro", "baja hasta que el tríceps toque el suelo y presiona sin girar la pelvis"],
  "lib_015": ["fly", "twincable", "sitúa dos poleas a la altura de los hombros y ponte entre ellas", "dibuja un arco con ambos brazos hasta juntar las manos frente al pecho"],
  "lib_016": ["pecdeck", "chestmachine", "regula el asiento para que brazos y hombros queden alineados", "cierra las alas de la máquina delante del pecho sin encoger los hombros"],
  "lib_017": ["flybench", "db", "túmbate con mancuernas sobre el pecho y codos ligeramente flexionados", "abre hasta el rango cómodo del hombro y vuelve juntando los brazos en arco"],
  "lib_018": ["flyup", "twincablelow", "sitúa los agarres en las poleas bajas y adelanta un pie", "traza un arco de abajo hacia arriba hasta unir las manos a la altura del pecho alto"],
  "lib_019": ["flydown", "twincablehigh", "coloca las poleas arriba y sujeta ambas asas", "cierra los brazos en arco hacia delante y abajo sin modificar el ángulo de los codos"],
  "lib_020": ["palms", "none", "une las palmas frente al esternón con los codos separados", "presiona una palma contra la otra manteniendo la posición y respirando"],
  "lib_021": ["row", "cablelow", "siéntate frente a la polea baja con pies apoyados y rodillas blandas", "lleva el asa hacia el abdomen acercando los codos al tronco"],
  "lib_022": ["rowmachine", "backmachine", "apoya el pecho en la almohadilla y alcanza las dos asas", "lleva los codos hacia atrás dejando que las asas se separen según su guía"],
  "lib_023": ["rowbench", "onedb", "apoya una rodilla y la mano del mismo lado en un banco", "sube la mancuerna hacia las últimas costillas y baja hasta extender el brazo"],
  "lib_024": ["supported", "db", "coloca el pecho contra un banco inclinado y deja colgar dos mancuernas", "tira de ambas hacia los costados manteniendo el respaldo como apoyo"],
  "lib_025": ["row1", "cablelow", "siéntate frente a una polea baja y sujeta el asa con una mano", "lleva el agarre hacia el costado sin seguirlo con una rotación del pecho"],
  "lib_026": ["rowmachine1", "backmachine", "regula el asiento y apoya el pecho en el cojín", "tira de un solo brazo de la máquina sin despegar el hombro contrario"],
  "lib_027": ["supported", "tbar", "apoya el pecho en el soporte de la barra T y planta ambos pies", "lleva el agarre hacia el pecho sin despegarte de la almohadilla"],
  "lib_028": ["rowwide", "cablelow", "siéntate con pies firmes y toma una barra ancha", "tira hacia las costillas con los codos abiertos y el pecho alto"],
  "lib_029": ["bentrow1", "onedb", "inclina el tronco en bisagra con una mancuerna y palma hacia dentro", "tira con el codo cerca del cuerpo y deja que el brazo vuelva a colgar"],
  "lib_030": ["prone", "mat", "túmbate boca abajo y coloca los brazos en W con los codos doblados", "eleva manos y codos ligeramente sin tirar de la cabeza hacia arriba"],
  "lib_031": ["pronet", "mat", "túmbate boca abajo y abre ambos brazos formando una T", "levanta los brazos rectos con pulgares hacia arriba sin arquear la espalda"],
  "lib_032": ["selfrow", "none", "agarra la muñeca del brazo que va a remar con la mano libre", "tira del codo hacia atrás mientras la otra mano impide el movimiento"],
  "lib_033": ["pullwide", "pulley", "agarra la barra por encima y algo más ancho que los hombros", "baja la barra hacia el pecho con los codos descendiendo a ambos lados"],
  "lib_034": ["pullclose", "pulley", "sujeta la barra con las palmas hacia ti al ancho de los hombros", "acerca la barra al pecho sin echar el tronco hacia atrás"],
  "lib_035": ["pull1", "pulley", "sujeta con una mano un agarre que parte por encima del hombro", "dirige el codo al costado evitando inclinar el torso"],
  "lib_036": ["chinwide", "assist", "coloca las rodillas en la plataforma y las palmas hacia delante", "sube con los codos hacia abajo hasta acercar la barbilla a la barra"],
  "lib_037": ["chin", "assist", "apoya las rodillas en la plataforma y toma las asas paralelas", "sube tirando con las palmas enfrentadas y baja hasta extender los brazos"],
  "lib_038": ["chinclose", "assist", "apoya las rodillas en la plataforma con las palmas hacia tu cara", "sube con los codos cerca del torso y controla la extensión al bajar"],
  "lib_039": ["straightpull", "cablehigh", "ponte frente a la polea alta con una barra y codos apenas flexionados", "lleva la barra en arco hasta los muslos sin convertirlo en un remo"],
  "lib_040": ["pullover", "onedb", "túmbate en el banco sosteniendo una mancuerna con ambas manos sobre el pecho", "lleva la carga detrás de la cabeza dentro del rango cómodo y vuelve en arco"],
  "lib_041": ["straightpull", "ropehigh", "aléjate un paso de la polea alta tomando los extremos de la cuerda", "empuja la cuerda hasta los lados de los muslos con los codos casi rectos"],
  "lib_042": ["proney", "mat", "túmbate boca abajo con brazos en diagonal formando una Y", "eleva las manos con pulgares arriba dejando el cuello relajado"],
  "lib_043": ["p_lib_043", "mat", "túmbate boca abajo con los brazos cerca de los muslos", "barre el aire desde las caderas hasta encima de la cabeza sin despegar el pecho"],
  "lib_044": ["seatedpress", "pressmachine", "ajusta el asiento con las empuñaduras junto a los hombros", "empuja arriba siguiendo la guía y baja sin dejar caer la carga"],
  "lib_045": ["seatedpress", "db", "siéntate con respaldo y coloca ambas mancuernas junto a los hombros", "presiona sobre la cabeza con antebrazos verticales y vuelve con control"],
  "lib_046": ["arnold", "db", "siéntate con las mancuernas delante de la cara y palmas hacia ti", "abre y gira las manos mientras presionas arriba y deshaz el giro al bajar"],
  "lib_047": ["seatedpress1", "onedb", "siéntate con los pies firmes y una mancuerna junto al hombro", "presiona con una mano manteniendo los hombros a la misma altura"],
  "lib_048": ["seatedland", "landmine", "siéntate de cara al anclaje con el extremo de la barra junto al hombro", "empuja arriba y adelante siguiendo el arco fijo de la barra"],
  "lib_049": ["pike", "mat", "apoya manos y pies y eleva la pelvis formando una V invertida", "baja la cabeza hacia un punto entre las manos y delante de ellas; vuelve presionando"],
  "lib_050": ["overhead", "cablelow", "ajusta las poleas abajo y parte con las asas junto a los hombros", "empuja encima de la cabeza manteniendo las costillas sobre la pelvis"],
  "lib_051": ["pecdeckrear", "chestmachine", "siéntate mirando al respaldo de la máquina y alcanza las asas", "abre los brazos hacia atrás sin perder el contacto del pecho"],
  "lib_052": ["rear", "db", "inclina el tronco desde las caderas con dos mancuernas", "abre los brazos hacia fuera con codos suaves y baja sin impulso"],
  "lib_053": ["face", "ropehigh", "ajusta la cuerda por encima de los ojos y retrocede para tensarla", "tira hacia las sienes separando las manos y evitando arquear el torso"],
  "lib_054": ["external1", "cable", "coloca la polea a la altura del codo del brazo más alejado", "mantén el codo pegado al costado y rota el antebrazo hacia fuera"],
  "lib_055": ["externalSide", "onedb", "túmbate de lado con la mancuerna en la mano superior y codo apoyado en el costado", "rota el antebrazo hacia arriba sin rodar hacia atrás"],
  "lib_056": ["external1", "none", "flexiona un codo junto al torso y coloca la mano libre contra el antebrazo", "intenta girar la mano hacia fuera contra la resistencia de la otra mano"],
  "lib_057": ["wallslide", "wall", "apoya los antebrazos en la pared con los codos bajos", "deslízalos hacia arriba permitiendo que las escápulas roten sin arquear la cintura"],
  "lib_058": ["highplank", "mat", "adopta una plancha alta con codos rectos", "deja que el pecho baje entre las escápulas y vuelve empujando el suelo sin doblar los brazos"],
  "lib_059": ["p_lib_059", "mat", "túmbate boca abajo con cuello neutro", "eleva los brazos sucesivamente en Y, T y W, bajándolos entre cada posición"],
  "lib_060": ["lateral1", "cablelow", "sujeta la polea baja con la mano más alejada de la torre", "eleva el brazo por el lado sin inclinarte hacia el contrapeso"],
  "lib_061": ["lateral", "pressmachine", "apoya los brazos contra las almohadillas de la máquina con codos flexionados", "separa los codos hasta la altura de los hombros y baja las almohadillas lentamente"],
  "lib_062": ["latseat", "db", "siéntate con una mancuerna a cada lado y los pies en el suelo", "eleva ambos brazos sin impulso de piernas ni elevación de hombros"],
  "lib_063": ["lateral1", "none", "apoya la mano libre sobre el antebrazo del brazo que va a subir", "eleva ese brazo mientras la otra mano opone una resistencia graduable"],
  "lib_064": ["curl", "ez", "agarra las secciones oblicuas de la barra EZ con las palmas arriba", "flexiona ambos codos sin adelantarlos ni balancear el cuerpo"],
  "lib_065": ["curl1", "onedb", "sujeta dos mancuernas a los lados y empieza con una sola", "flexiona ese codo girando la palma hacia arriba, baja y alterna"],
  "lib_066": ["curlneutral", "db", "sujeta las mancuernas con pulgares hacia delante", "flexiona ambos codos conservando las palmas enfrentadas"],
  "lib_067": ["curl", "cablelow", "sujeta la barra corta de una polea baja con palmas arriba", "flexiona los codos hasta acercar la barra manteniendo el torso quieto"],
  "lib_068": ["preacher", "curlmachine", "ajusta el asiento y apoya la parte posterior de ambos brazos en el cojín", "flexiona los codos sin despegar los brazos y desciende sin soltar el peso"],
  "lib_069": ["seatedcurl", "onedb", "siéntate e inclínate apoyando el codo de trabajo contra el muslo interior", "sube la mancuerna manteniendo el brazo anclado y baja lentamente"],
  "lib_070": ["inclcurl", "db", "apoya la espalda en un banco inclinado y deja colgar las mancuernas", "flexiona los codos manteniéndolos detrás del torso y sin mover los hombros"],
  "lib_071": ["selfcurl", "none", "coloca una mano sobre la muñeca de la otra con la palma de trabajo hacia arriba", "flexiona ese codo contra la resistencia de la mano opuesta"],
  "lib_072": ["triceps", "ropehigh", "toma la cuerda de una polea alta y fija los codos a los costados", "extiende los codos separando las puntas de la cuerda al final"],
  "lib_073": ["triceps", "cablehigh", "sujeta la barra corta de una polea alta con palmas hacia abajo", "empuja la barra hacia los muslos moviendo solo los antebrazos"],
  "lib_074": ["triceps1", "cablehigh", "sujeta un solo agarre con el codo cerca del cuerpo", "estira el brazo hasta acercar la mano al muslo sin girar el hombro"],
  "lib_075": ["skull", "onedb", "túmbate y sujeta la mancuerna sobre el pecho con brazos apuntando arriba", "flexiona los codos para llevar la carga cerca de la frente y vuelve a estirarlos"],
  "lib_076": ["triover", "onedb", "sostén una mancuerna con ambas manos sobre la cabeza", "bájala detrás de la nuca doblando los codos y vuelve sin abrirlos en exceso"],
  "lib_077": ["diamond", "mat", "coloca las manos juntas bajo el pecho con índices y pulgares próximos", "baja con los codos cerca del torso y presiona manteniendo el abdomen firme"],
  "lib_078": ["selftri", "none", "coloca la mano libre debajo de la muñeca del brazo de trabajo", "extiende ese codo contra la mano que empuja hacia arriba"],
  "lib_079": ["legpressH", "sledH", "ajusta el asiento de la prensa horizontal con los pies en el centro de la plataforma", "desplaza la plataforma hacia delante sin levantar la pelvis"],
  "lib_080": ["legpress1", "sled", "coloca un pie centrado en la plataforma y mantén el otro fuera del recorrido", "empuja con una pierna sin que la cadera se desplace lateralmente"],
  "lib_081": ["squat", "gobletbox", "sostén una mancuerna junto al pecho con el banco alto detrás", "lleva las caderas atrás hasta tocar el banco suavemente y vuelve a subir"],
  "lib_082": ["squatbox", "boxbehind", "colócate delante de un banco alto con los pies firmes", "desciende hasta rozar el banco sin descargar el peso y ponte de pie"],
  "lib_083": ["chairsit", "boxbehind", "siéntate cerca del borde de una silla estable con los pies bajo las rodillas", "inclina un poco el pecho y empuja el suelo hasta ponerte de pie; vuelve a sentarte"],
  "lib_084": ["step", "step", "apoya todo un pie en un escalón firme y bajo", "sube empujando principalmente con el pie elevado y baja sin dejarte caer"],
  "lib_085": ["split", "support", "separa los pies hacia delante y atrás y toma un apoyo lateral", "desciende en vertical flexionando las dos rodillas y empuja con el pie delantero"],
  "lib_086": ["extension", "roller", "regula el respaldo y coloca los dos tobillos detrás del rodillo", "estira las dos rodillas a la vez sin despegar los muslos del asiento"],
  "lib_087": ["quadiso", "mat", "coloca la pierna en la posición indicada por el fisio", "contrae el cuádriceps sin mover la rodilla durante el tiempo pautado"],
  "lib_088": ["wallsit", "wall", "apoya la espalda en la pared y adelanta los pies", "desliza la espalda solo hasta una flexión superficial y mantén la posición"],
  "lib_089": ["hack", "hackmachine", "coloca los hombros bajo las almohadillas y los pies en la plataforma", "baja el trineo doblando caderas y rodillas con toda la espalda apoyada"],
  "lib_090": ["reverse", "support", "sujétate a un apoyo con los pies juntos", "da un paso atrás, flexiona ambas rodillas y vuelve empujando con el pie que quedó delante"],
  "lib_091": ["p_lib_091", "barlow", "agarra la barra al ancho de los hombros delante de los muslos", "desciende rozando las piernas con la barra mientras llevas las caderas atrás"],
  "lib_092": ["hinge", "db", "coloca las mancuernas cerca de la parte delantera de los muslos", "haz la bisagra dejando que las pesas sigan las piernas y vuelve extendiendo las caderas"],
  "lib_093": ["through", "cablelowback", "da la espalda a la polea baja y sostén la cuerda entre las piernas", "lleva la pelvis atrás dejando pasar la cuerda; extiende después las caderas"],
  "lib_094": ["hingefree", "none", "coloca las manos en los pliegues de las caderas con rodillas suaves", "empuja las caderas hacia atrás manteniendo las espinillas casi verticales"],
  "lib_095": ["p_lib_095", "supportdb", "afírmate con una mano y sostén una mancuerna en la otra", "lleva la pierna que no carga hacia atrás mientras bajas la mancuerna hacia el pie de apoyo"],
  "lib_096": ["singlehinge", "support", "agarra un soporte y transfiere el peso a una pierna", "inclina el tronco y extiende la pierna libre hacia atrás manteniendo la pelvis de frente"],
  "lib_097": ["goodmorning", "none", "cruza los brazos sobre el pecho y flexiona un poco las rodillas", "lleva las caderas atrás dejando inclinar el torso y vuelve con la espalda estable"],
  "lib_098": ["kbdead", "kbblock", "coloca la kettlebell sobre un alza firme entre ambos pies", "agarra el asa llevando la pelvis atrás y ponte de pie empujando el suelo"],
  "lib_099": ["backextension", "backbench", "ajusta el cojín justo debajo del pliegue de la cadera y fija los pies", "flexiona las caderas para bajar y extiéndelas hasta alinear tronco y piernas"],
  "lib_100": ["thrust", "hipmachine", "coloca el cinturón o cojín de la máquina sobre la pelvis y afirma los pies", "empuja la carga con las caderas sin terminar arqueando la espalda"],
  "lib_101": ["bridge", "hipdb", "túmbate con pies apoyados y fija la mancuerna sobre la pelvis con ambas manos", "eleva la pelvis apretando los glúteos y vuelve hasta cerca del suelo"],
  "lib_102": ["bridge", "mat", "túmbate con los pies al ancho de la cadera y brazos en el suelo", "levanta la pelvis hasta alinear hombros, caderas y rodillas"],
  "lib_103": ["singlebridge", "mat", "túmbate con un pie apoyado y mantén el otro separado del suelo", "sube la pelvis con el pie de apoyo manteniendo ambas crestas ilíacas niveladas"],
  "lib_104": ["kickstand", "ankleback", "engancha la tobillera a una polea baja frente a ti y apóyate en el poste", "empuja el talón hacia atrás sin girar la cadera ni arquear la espalda"],
  "lib_105": ["kick", "mat", "empieza en cuadrupedia con manos debajo de hombros y rodillas debajo de caderas", "eleva un muslo manteniendo la rodilla flexionada y detente antes de arquearte"],
  "lib_106": ["thrust", "hipdb", "apoya los omóplatos en el banco y sujeta una mancuerna sobre las caderas", "presiona con ambos pies hasta elevar la mancuerna con la pelvis"],
  "lib_107": ["thrust1", "bench", "apoya los hombros en un banco estable y despega un pie del suelo", "empuja con el pie restante conservando la pelvis horizontal"],
  "lib_108": ["abdmachine", "abdmachine", "siéntate con las almohadillas por fuera de las rodillas", "abre los muslos contra los cojines y controla el cierre"],
  "lib_109": ["p_lib_109", "mat", "túmbate de lado y forma una línea con el tronco y la pierna superior", "sube esa pierna sin llevar la punta del pie hacia el techo"],
  "lib_110": ["abduction", "support", "sujétate con una mano y apoya el peso en la pierna interior", "separa lateralmente la pierna libre con el pie mirando al frente"],
  "lib_111": ["clam", "mat", "túmbate de lado con talones juntos y caderas y rodillas flexionadas", "abre la rodilla superior manteniendo unidos los pies y quieta la pelvis"],
  "lib_112": ["abduction", "anklecable", "coloca una tobillera en la pierna más lejana de la polea baja", "aleja el pie del poste hacia el lado sin inclinar el tronco"],
  "lib_113": ["sidekneel", "mat", "apoya el antebrazo y las dos rodillas dobladas con el codo bajo el hombro", "eleva la cadera hasta hacer línea entre hombro, pelvis y rodillas"],
  "lib_114": ["calf", "calfstand", "coloca antepiés sobre el borde y coloca almohadillas encima de los hombros", "eleva los talones sin flexionar las rodillas para ganar altura"],
  "lib_115": ["legpress", "sledcalf", "coloca solo los antepiés sobre la zona segura del borde de la plataforma", "mueve la plataforma con los tobillos manteniendo las rodillas casi inmóviles"],
  "lib_116": ["calf", "onedb", "sostén una mancuerna a un lado con el otro brazo libre para estabilizarte", "eleva ambos talones de forma simultánea sin balancear la carga"],
  "lib_117": ["calf", "none", "ponte de pie con ambos pies paralelos y separados al ancho de la pelvis", "levanta los dos talones y baja sin dejar que los tobillos caigan hacia fuera"],
  "lib_118": ["p_lib_118", "support", "agarra un soporte y levanta un pie del suelo", "sube y baja con el talón de la pierna de apoyo sin inclinar la pelvis"],
  "lib_119": ["seatedcalf", "hipdb", "siéntate y apoya una mancuerna sobre el muslo cerca de la rodilla", "eleva el talón manteniendo el antepié fijo y sujeta la carga al bajar"],
  "lib_120": ["seatedcalf", "bench", "siéntate con las rodillas flexionadas y ambos antepiés apoyados", "levanta los talones sin desplazar las rodillas ni trasladar el peso hacia atrás"],
  "lib_121": ["calf", "supportstep", "coloca los antepiés sobre un escalón firme y sujétate", "eleva los talones y mantén la altura elegida respirando con normalidad"],
  "lib_122": ["p_lib_122", "mat", "siéntate y toma el antepié con la mano sin mover la rodilla", "gira la planta hacia dentro mientras la mano resiste suavemente"],
  "lib_123": ["arch", "footinset", "apoya talón y bases del primer y quinto dedo en el suelo", "acerca suavemente la base de los dedos al talón elevando el arco sin encogerlos"],
  "lib_124": ["arch", "toeinset", "apoya la planta sin cargar todo el peso sobre ese pie", "separa los dedos entre sí manteniéndolos largos y después relájalos"],
  "lib_125": ["tibwall", "wall", "apoya la espalda en la pared y adelanta ambos talones", "eleva los antepiés sin despegar los talones y bájalos con control"],
  "lib_126": ["balance", "support", "sitúate cerca de un apoyo firme y desplaza el peso a un pie", "eleva el otro pie y mantén el equilibrio con presión repartida en la planta"],
  "lib_127": ["anklecircle", "footinset", "siéntate y separa un pie del suelo dejando la rodilla quieta", "dibuja círculos pequeños con el pie en ambos sentidos"],
  "lib_128": ["bird", "mat", "coloca manos bajo hombros y rodillas bajo caderas", "estira un brazo y la pierna contraria sin abrir la cadera; cambia de lado"],
  "lib_129": ["plank", "mat", "apoya antebrazos con codos bajo hombros y puntas de los pies", "sostén la línea desde la cabeza a los talones respirando sin hundir la pelvis"],
  "lib_130": ["sideplank", "mat", "apoya el antebrazo con codo bajo hombro y apila los pies", "levanta la pelvis hasta alinear hombros y tobillos mientras respiras"],
  "lib_131": ["p_lib_131", "mat", "coloca rodillas y manos sobre las caderas y los hombros respectivamente", "extiende brazo y pierna contrarios y haz una pausa antes de regresar al centro"],
  "lib_132": ["tap", "mat", "empieza en plancha alta con pies separados", "toca el hombro contrario con una mano sin que rote la pelvis; alterna"],
  "lib_133": ["carry", "onedb", "sostén una mancuerna pesada a un solo lado con los pies inmóviles", "mantente erguido sin inclinarte hacia el peso ni hacia el lado opuesto"],
  "lib_134": ["carrywalk", "onedb", "sostén una mancuerna a un lado y deja el otro brazo libre", "camina con pasos regulares sin dejar caer el hombro cargado"],
  "lib_135": ["carrywalk", "db", "toma una mancuerna con cada mano y ponte erguido", "camina con ambas cargas cerca del cuerpo sin encoger los hombros"],
  "lib_136": ["p_lib_136", "cable", "colócate de lado a una polea con el agarre junto al pecho", "extiende ambos brazos y conserva la posición sin dejar que el tronco gire"],
  "lib_137": ["pallofseat", "cable", "siéntate de lado a la polea con pies firmes y agarre frente al pecho", "aleja el agarre en línea recta y resiste el giro mientras vuelves"],
  "lib_138": ["supinemarch", "mat", "túmbate con las dos plantas en el suelo y rodillas flexionadas", "eleva un pie manteniendo la rodilla doblada y la pelvis quieta, baja y alterna"],
  "lib_139": ["wallplank", "wall", "pon las manos o antebrazos contra la pared y retrocede con los pies", "mantén el cuerpo recto en diagonal presionando la pared sin hundir las caderas"],
  "lib_140": ["p_lib_140", "box", "coloca ambas manos en el banco con los brazos largos", "retrocede hasta formar una línea recta y mantén esa inclinación"],
  "lib_141": ["crunch", "mat", "túmbate con los pies apoyados y las manos ligeras cerca de la cabeza", "acerca las costillas a la pelvis levantando solo cabeza y escápulas"],
  "lib_142": ["breath", "mat", "túmbate con rodillas flexionadas y una mano en el abdomen", "inspira sin forzar dejando que se expanda el abdomen y exhala de forma pausada"],
  "lib_143": ["chopdown", "cablehigh", "ponte de lado a la polea alta y toma el agarre con ambas manos", "lleva el agarre en diagonal hacia la cadera opuesta siguiendo el movimiento con el tórax"],
  "lib_144": ["chopup", "cablelow", "ponte de lado a la polea baja y sujeta el agarre cerca de la cadera interior", "lleva ambas manos en diagonal hacia el hombro opuesto y controla la vuelta"],
  "lib_145": ["twist", "cable", "coloca la polea a la altura del pecho y toma el asa con ambas manos", "gira el tórax en el plano horizontal sin tirar únicamente con los brazos"],
  "lib_146": ["twistseat", "bench", "siéntate con pies firmes y cruza los brazos sobre el pecho", "gira el esternón a un lado manteniendo quietas las rodillas; alterna"],
  "lib_147": ["openbook", "mat", "túmbate de lado con rodillas juntas y brazos delante del pecho", "lleva el brazo superior hacia atrás dejando que gire la caja torácica"],
  "lib_148": ["twist", "ballwall", "sujeta el balón a un lado del cuerpo de perfil a un muro apto para lanzamientos", "gira caderas y tronco y lanza el balón lateralmente hacia el muro"],
  "lib_149": ["throw", "ballwall", "sujeta el balón delante del pecho con ambos pies firmes", "extiende los dos brazos simultáneamente para lanzarlo hacia un muro apto"],
  "lib_150": ["twist", "ballDB", "sostén una mancuerna ligera cerca del esternón con ambas manos", "rota el pecho de forma lenta en un rango corto volviendo al centro cada vez"],
  "lib_151": ["lateralLunge", "none", "da un paso amplio hacia un lado con ambos pies orientados al frente", "lleva la pelvis atrás sobre la pierna que se dobló y regresa empujando ese pie"],
  "lib_152": ["sidejump", "none", "parte de pie con flexión suave de cadera y rodillas", "salta lateralmente y absorbe la recepción antes de invertir la dirección"],
  "lib_153": ["jump", "none", "parte con pies al ancho de la cadera y una breve flexión de piernas", "impúlsate verticalmente y aterriza flexionando tobillos, rodillas y caderas"],
  "lib_154": ["sidestep", "none", "coloca los pies separados y baja ligeramente el centro de gravedad", "abre hacia un lado y acerca el pie contrario sin cruzar los pies"],
  "lib_155": ["brake", "none", "realiza un desplazamiento lateral corto con el pecho hacia delante", "carga el pie exterior y flexiona cadera y rodilla para desacelerar"],
  "lib_156": ["splitjump", "none", "parte en posición de espera con rodillas flexibles", "haz un salto pequeño y aterriza con la base ancha listo para salir hacia un lado"],
  "lib_157": ["march", "none", "mantén el tronco erguido y los codos flexionados", "alterna apoyos rápidos elevando rodilla y brazo opuesto"],
  "lib_158": ["boxjump", "step", "colócate frente a un cajón bajo y estable con pies separados", "salta con ambos pies, aterriza sobre el cajón y baja caminando"],
  "lib_159": ["quadrotate", "mat", "colócate en cuadrupedia y lleva una mano detrás de la cabeza", "abre ese codo hacia el techo sin desplazar la pelvis y vuelve al centro"],
  "lib_160": ["p_lib_160", "mat", "acuéstate de lado con las rodillas dobladas y las palmas juntas delante", "abre la mano superior en arco hasta donde llegue el tórax con las rodillas juntas"],
  "lib_161": ["ninety", "mat", "siéntate con ambas rodillas flexionadas, una delante y otra hacia un lado", "deja caer las dos rodillas hacia el otro lado coordinando el giro de las caderas"],
  "lib_162": ["split", "none", "coloca un pie delante y el otro detrás, con el tronco erguido", "recoge la pelvis ligeramente hacia atrás y desplázala hacia delante hasta notar la cadera posterior"],
  "lib_163": ["p_lib_163", "wall", "colócate frente a la pared y apoya ambas manos", "deslízalas hacia arriba hasta donde puedas manteniendo las costillas sobre la pelvis"],
  "lib_164": ["wrist", "none", "extiende un brazo delante del pecho con el codo suave", "mueve la muñeca hacia flexión y extensión sin forzar con la mano contraria"],
  "lib_165": ["door", "wall", "apoya el antebrazo en el marco a una altura cómoda", "gira el torso alejándolo del apoyo hasta sentir tensión suave en el pecho"],
  "lib_166": ["neck", "none", "siéntate erguido con la mirada al frente y hombros sueltos", "gira la cabeza de forma lenta a cada lado dentro del rango cómodo"],
  "lib_167": ["cat", "mat", "apoya manos bajo hombros y rodillas bajo caderas", "alterna redondear suavemente la columna con extenderla sin empujar el cuello"],
  "lib_168": ["dorsal", "bench", "siéntate con pies firmes y cruza los brazos sobre el pecho", "eleva el esternón sobre la parte alta del respaldo sin forzar la zona lumbar"],
  "lib_169": ["wallsplit", "wall", "apoya las manos en una pared y lleva un pie atrás", "conserva el talón posterior en el suelo y la rodilla posterior recta mientras avanzas el pecho"],
  "lib_170": ["scap", "none", "permanece erguido con brazos largos a los lados", "lleva las escápulas arriba, atrás, abajo y adelante en círculos controlados"],
  "lib_171": ["p_lib_171", "mat", "túmbate de espaldas con las manos en las costillas inferiores", "inspira sintiendo cómo se expanden hacia los lados y exhala relajando el abdomen"],
  "lib_172": ["p_lib_172", "mat", "túmbate y acerca una rodilla al pecho sujetando detrás del muslo", "describe un círculo corto con la cadera manteniendo la otra pierna apoyada"],
  "lib_173": ["reachseat", "bench", "siéntate y apoya ambos pies con las manos en un soporte delante", "aleja la pelvis de las manos hasta sentir un estiramiento suave por los lados de la espalda"],
  "lib_174": ["bike", "bike", "ajusta el sillín para que quede una pequeña flexión en la rodilla al bajar el pedal", "pedalea a una cadencia regular con resistencia moderada"],
  "lib_175": ["elliptic", "elliptic", "coloca ambos pies sobre los pedales y toma las asas", "lleva los pies en ciclos continuos sin despegar los talones a propósito"],
  "lib_176": ["walk", "treadmill", "sube con la cinta parada y selecciona una velocidad baja", "camina erguido con paso natural y ajusta la velocidad de forma gradual"],
  "lib_177": ["walk", "none", "elige una ruta que permita caminar a ritmo regular", "avanza con zancadas cómodas y brazos relajados"],
  "lib_178": ["recumbent", "recumbent", "ajusta el asiento con la espalda apoyada y rodillas suaves al alejar el pedal", "pedalea hacia delante con resistencia que puedas sostener sin balancearte"],
  "lib_179": ["erg", "erg", "inicia con rodillas flexionadas, brazos largos y pies sujetos", "empuja primero con piernas, abre un poco el tronco y termina tirando del asa"],
  "lib_180": ["stair", "stairmachine", "sube a los escalones con velocidad baja y agarre ligero", "alterna los pies dejando el peso sobre las piernas, con el cuerpo erguido"],
  "lib_181": ["p_lib_181", "none", "colócate erguido con espacio para balancear los brazos", "eleva un pie y luego el otro sin desplazarte, coordinando los brazos"],
  "lib_182": ["bike", "roadbike", "ajusta el sillín y comprueba el alcance del manillar", "pedalea con una marcha que permita mantener el movimiento continuo"],
  "lib_183": ["walkslow", "none", "empieza sobre terreno llano con el pecho relajado", "mantén un paso conversacional y acorta la zancada si hace falta"]
};

function visualHead(e,name=e.name) {
  return `<div class="exercise-head"><button class="art-button" aria-label="Ver ficha de ${esc(name)}" onclick="showVisual('${e.id}',this.dataset.variant)" data-variant="${esc(name)}">${visual(e,name)}</button><div><h3>${esc(name)} ${icons(e)}</h3><small>${esc(e.m.join(' · '))}</small></div></div>`;
}
const sportNames = {G:'Golf', T:'Tenis', S:'Surf'};
const sportMarks = {
  G:'<path fill="#c6f773" d="M10 3v18H8V2l14 5-12 5"/><ellipse fill="#c6f773" cx="9" cy="21" rx="8" ry="2"/>',
  T:'<circle cx="12" cy="12" r="10" fill="#a9d737" stroke="#f1ffce"/><path d="M6 4c7 3 2 10 5 17M21 7c-5 0-5 7-2 10" fill="none" stroke="#f1ffce" stroke-width="2"/>',
  S:'<path d="M2 19c7 0 7-14 16-14 3 0 5 2 4 5-5-4-7 4-2 6l3 2c-7 3-13 3-21 1Z" fill="#45b9d1" stroke="#baf7ff" stroke-width="1.2"/>'
};
function sportIcon(k) {
  return `<svg class="sport-mark" viewBox="0 0 24 24" aria-hidden="true">${sportMarks[k]}</svg>`;
}
const originalArt = {
  v30_external:'v30_external',
  v30_face:'v30_face',
  v30_floor:'v30_floor',
  v30_suitcase:'v30_suitcase',
  v30_skillmill:'v30_skillmill',
  v30_pendulum:'v30_pendulum',
  legcurl:'v20_legcurl',
  lib_006:'v17_lib_006', lib_007:'v17_lib_007', lib_008:'v17_lib_008', lib_011:'v17_lib_011', lib_013:'v17_lib_013',
  lib_014:'v17_lib_014', lib_015:'v17_lib_015', lib_016:'v17_lib_016', lib_017:'v17_lib_017', lib_020:'v17_lib_020',
  lib_022:'v17_lib_022', lib_023:'v17_lib_023', lib_026:'v17_lib_026', lib_027:'v17_lib_027', lib_028:'v17_lib_028',
  lib_029:'v17_lib_029', lib_031:'v17_lib_031', lib_032:'v17_lib_032', lib_033:'v17_lib_033', lib_034:'v17_lib_034',
  lib_035:'v17_lib_035', lib_036:'v17_lib_036', lib_037:'v17_lib_037', lib_038:'v17_lib_038', lib_040:'v17_lib_040',
  lib_041:'v17_lib_041', lib_042:'v17_lib_042', lib_043:'v17_lib_043', lib_044:'v17_lib_044', lib_046:'v17_lib_046',
  lib_047:'v17_lib_047', lib_048:'v17_lib_048', lib_049:'v17_lib_049', lib_050:'v17_lib_050', lib_051:'v17_lib_051',
  lib_053:'v17_lib_053', lib_054:'v17_lib_054', lib_056:'v17_lib_056', lib_057:'v17_lib_057', lib_058:'v17_lib_058',
  lib_059:'v17_lib_059', lib_060:'v17_lib_060', lib_061:'v17_lib_061', lib_062:'v17_lib_062', lib_063:'v17_lib_063',
  lib_064:'v17_lib_064', lib_065:'v17_lib_065', lib_066:'v17_lib_066', lib_067:'v17_lib_067', lib_068:'v17_lib_068',
  lib_071:'v17_lib_071', lib_073:'v17_lib_073', lib_074:'v17_lib_074', lib_075:'v17_lib_075', lib_078:'v17_lib_078',
  lib_079:'v17_lib_079', lib_083:'v17_lib_083', lib_085:'v17_lib_085', lib_087:'v17_lib_087', lib_088:'v17_lib_088',
  lib_089:'v17_lib_089', lib_090:'v17_lib_090', lib_091:'v17_lib_091', lib_095:'v17_lib_095', lib_096:'v17_lib_096',
  lib_097:'v17_lib_097', lib_098:'v17_lib_098', lib_100:'v17_lib_100', lib_104:'v17_lib_104', lib_106:'v17_lib_106',
  lib_107:'v17_lib_107', lib_108:'v17_lib_108', lib_110:'v17_lib_110', lib_114:'v17_lib_114', lib_115:'v17_lib_115',
  lib_118:'v17_lib_118', lib_120:'v17_lib_120', lib_121:'v17_lib_121', lib_122:'v17_lib_122', lib_123:'v17_lib_123',
  lib_124:'v17_lib_124', lib_131:'v17_lib_131', lib_133:'v17_lib_133', lib_135:'v17_lib_135', lib_136:'v17_lib_136',
  lib_137:'v17_lib_137', lib_139:'v17_lib_139', lib_140:'v17_lib_140', lib_141:'v17_lib_141', lib_142:'v17_lib_142',
  lib_143:'v17_lib_143', lib_144:'v17_lib_144', lib_145:'v17_lib_145', lib_146:'v17_lib_146', lib_147:'v17_lib_147',
  lib_148:'v17_lib_148', lib_149:'v17_lib_149', lib_150:'v17_lib_150', lib_152:'v17_lib_152', lib_153:'v17_lib_153',
  lib_155:'v17_lib_155', lib_159:'v17_lib_159', lib_162:'v17_lib_162', lib_163:'v17_lib_163', lib_164:'v17_lib_164',
  lib_165:'v17_lib_165', lib_166:'v17_lib_166', lib_167:'v17_lib_167', lib_168:'v17_lib_168', lib_169:'v17_lib_169',
  lib_170:'v17_lib_170', lib_171:'v17_lib_171', lib_172:'v17_lib_172', lib_173:'v17_lib_173', lib_177:'v17_lib_177',
  lib_178:'v17_lib_178', lib_181:'v17_lib_181', lib_182:'v17_lib_182', lib_183:'v17_lib_183',
  incline:'v16_incline', lib_002:'v16_002', lib_004:'v16_004', lib_005:'v16_005', lib_018:'v16_018',
  lib_019:'v16_019', lib_039:'v16_039', lib_025:'v16_025', lib_080:'v16_080', lib_084:'v16_084',
  lib_117:'v16_117', lib_125:'v16_125', lib_111:'v16_111', lib_024:'v16_024', lib_045:'v16_045',
  lib_052:'v16_052', lib_055:'v16_055', lib_109:'v16_109', lib_030:'v16_030', lib_101:'v16_101',
  lib_010:'v16_010', lib_009:'v16_009', lib_077:'v16_077', lib_082:'v16_082', lib_119:'v16_119',
  lib_103:'v16_103', lib_105:'v16_105', lib_129:'v16_129', lib_113:'v16_113', lib_132:'v16_132',
  lib_134:'v16_134', lib_070:'v16_070', lib_072:'v16_072', lib_076:'v16_076', lib_069:'v16_069',
  lib_161:'v16_161', lib_160:'v16_160', lib_138:'v16_138', lib_175:'v16_175', lib_176:'v16_176',
  lib_179:'v16_179', lib_180:'v16_180', lib_094:'v16_094', lib_093:'v16_093', lib_099:'v16_099',
  lib_154:'v16_154', lib_156:'v16_156', lib_158:'v16_158', lib_157:'v16_157', tib:'v16_tib',
  lib_126:'v16_126', lib_127:'v16_127',
  calf:'v15_calf', pull:'v15_pull', quad:'v15_quad', rdl:'v15_rdl', hip:'v15_hip', abd:'v15_abd',
  bench:'bench', row:'supported', face:'face', press:'press', soleus:'seatedcalf', chin:'assisted',
  land:'landmine', unirow:'row', pallof:'pallof', lat:'lateral', unirdl:'singleRdl', dead:'deadbug',
  lib_081:'gobletBench', lib_001:'machine', lib_003:'pushup', lib_012:'inclinedb', lib_021:'cableRow', lib_086:'extension',
  lib_092:'rdl', lib_102:'bridge', lib_112:'abduction', lib_116:'calf', lib_128:'birddog',
  lib_130:'sideplank', lib_151:'lunge', lib_174:'bike'
};
const cap = text => text[0].toUpperCase()+text.slice(1);
const legacyArtAliases={'Remo polea':'lib_021','Remo mancuerna':'lib_023','Press máquina':'lib_001','Press mancuernas':'lib_002','Flexiones':'lib_003','Jalón al pecho':'lib_033','Isométrico pautado por fisio':'lib_087','Máquina glúteo':'lib_100','Puente de glúteos':'lib_102'};
function resolveGuide(e, name) {
  if (!name || name === e.name) return e;
  const exact = Object.values(E).find(x => x.g === e.g && x.name === name);
  return exact || (Object.hasOwn(legacyArtAliases,name)?E[legacyArtAliases[name]]:null);
}
function visual(e, name=e.name, large=false) {
  const match=resolveGuide(e,name);
  if (!match) return '<div class="legacy-art">Variante del historial</div>';
  if (originalArt[match.id]) return `<img class="exercise-art comic ${large?'large':''}" src="${comicArt[originalArt[match.id]]}" alt="${esc(name)}" ${large?'':'loading="lazy"'}>`;
  return comicPose(match, large);
}
const explicitPoseBase = {"lib_005":"inclpush","lib_043":"pronet","lib_059":"proney","lib_091":"hinge","lib_095":"singlehinge","lib_109":"sideleg","lib_118":"calf1","lib_122":"foot","lib_131":"dead","lib_136":"pallof","lib_140":"inclpush","lib_160":"openbook","lib_163":"wallslide","lib_171":"breath","lib_172":"supinemarch","lib_181":"march"};
function comicPose(e, large) {
  const [artPose,gear]=guides[e.id];
  const pose=explicitPoseBase[e.id] || artPose;
  const [head,sh,hip,el,ha,er,hb,k,f,kr,fr]=Array.from({length:11},(_,i)=>poses[artPose].slice(i*2,i*2+2));
  const angle=Math.atan2(sh[1]-hip[1],sh[0]-hip[0])*180/Math.PI+90;
  const p=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const x=(a,i)=>a[i].toFixed(1);
  const pt=a=>a.map(v=>v.toFixed(1)).join(' ');
  const path=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(a,b,c,w)=>path(`M${pt(a)} ${pt(b)}`,c,w);
  const shape=(d,c,w=0.85)=>`<path d="${d}" fill="${c}" stroke="#061512" stroke-width="${w}" stroke-linejoin="round"/>`;
  const rect=(a,b,w,h,c)=>`<rect x="${a}" y="${b}" width="${w}" height="${h}" rx="1.4" fill="${c}" stroke="#091411" stroke-width=".8"/>`;
  const circle=(a,b,r,c)=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}" stroke="#091411" stroke-width=".85"/>`;
  const metal='#78928a', light='#acbfb3', dark='#415d53';
  const pipe=(a,b,w=3)=>line(a,b,'#081613',w+1.5)+line(a,b,metal,w)+line(p(a,b,.12),p(a,b,.87),light,.65);
  const support=(a,b)=>pipe(a,b,4);
  const bench=(a,b,y)=>support([a+3,y],[a+3,83])+support([b-3,y],[b-3,83])+rect(a,y,b-a,4,'#667b71');
  const plate=(at,w=4,h=12)=>rect(at[0]-w/2,at[1]-h/2,w,h,'#5d7269')+line([at[0],at[1]-h/3],[at[0],at[1]+h/3],'#a0b0a7',.65);
  const db=(at,span=7)=>pipe([at[0]-span,at[1]],[at[0]+span,at[1]],2)+plate([at[0]-span+1,at[1]],3,9)+plate([at[0]+span-1,at[1]],3,9);
  let frame=path('M4 84H116','#466459',.7), foreground='', load='';
  if (gear==='mat') frame+=shape('M10 80H111L118 86H3Z','#26564a');
  if (['bench','bench1','flybench','pullover','skull','rowbench','thrust','thrust1','seatedcalf','twistseat','anklecircle','arch','foot','neck','dorsal','reachseat','pallofseat','latseat','seatedland','seatedcurl','seatedpress','seatedpress1','arnold','extension','extension1','recumbent','chest','chest1','declpress','pecdeck','pecdeckrear','pull','pull1','pullwide','pullclose','rowmachine','rowmachine1','preacher','abdmachine'].includes(pose)) {
    const top=pose==='rowbench'?70:pose.startsWith('thrust')?52:hip[1]+3;
    const broad=/bench|pullover|skull|thrust/.test(pose);
    frame+=bench(broad?Math.max(7,Math.min(sh[0],hip[0])-13):hip[0]-12,broad?Math.max(sh[0],hip[0])+20:hip[0]+16,top);
  }
  if (/inclbench|supported|inclcurl/.test(pose)) frame+=support([hip[0],hip[1]+4],[hip[0],83])+support([sh[0]-4,sh[1]+6],[hip[0]+5,hip[1]+7]);
  if (/pressmachine|chestmachine|backmachine|curlmachine|abdmachine|calfmachine|calfstand|hipmachine|roller/.test(gear)) {
    const xx=pose.startsWith('rowmachine')?78:gear==='roller'?29:gear==='calfmachine'?30:19;
    frame+=pipe([xx,82],[xx,14],4)+pipe([xx,82],[xx+16,82])+rect(xx-4,38,10,26,dark)+line([xx-2,46],[xx+4,46],light,1)+line([xx-2,52],[xx+4,52],light,1)+line([xx-2,58],[xx+4,58],light,1);
    if(gear==='roller') foreground+=pipe([52,63],[f[0]-6,f[1]-4])+plate([f[0]-6,f[1]-4],11,6);
    else if(gear==='calfmachine') foreground+=pipe([xx,26],[k[0],k[1]-4])+rect(k[0]-12,k[1]-7,21,6,dark);
    else if(gear==='calfstand') foreground+=rect(40,sh[1]-4,40,6,dark);
    else if(gear==='hipmachine') foreground+=rect(hip[0]-10,hip[1]-5,20,7,dark);
    else if(gear==='abdmachine') foreground+=plate(p(k,hip,.22),8,11)+plate(p(kr,hip,.22),8,11);
    else frame+=pipe([xx,54],[ha[0],ha[1]],2)+pipe([xx,52],[hb[0],hb[1]],2);
  }
  if (/sled/.test(gear)) {
    const h=gear==='sledH';
    frame+=support([18,h?69:73],[63,73])+support([51,82],[109,h?82:31])+support([101,h?43:13],[115,h?70:36])+plate([105,h?54:31],7,17);
  }
  if (gear==='hackmachine') frame+=support([24,15],[69,82])+support([35,12],[82,82])+rect(60,79,34,6,metal)+pipe([36,34],[sh[0]+9,sh[1]],5);
  if (gear==='backbench') frame+=support([18,78],[51,53])+rect(41,52,15,7,dark)+rect(13,75,12,8,dark);
  if (gear==='tbar') frame+=pipe([18,83],ha)+plate([ha[0],ha[1]+6],12,5);
  if (/wall/.test(gear.toLowerCase())) {
    const xx=gear==='ballwall'?114:25;
    frame+=rect(xx-3,5,4,79,dark)+line([xx,8],[xx,83],light,1);
  }
  if (/support/.test(gear)) {
    const xx=/hinge/.test(pose)?91:pose==='kickstand'?102:ha[0];
    frame+=pipe([xx,83],[xx,Math.min(ha[1],46)],3)+pipe([xx-7,83],[xx+7,83],2);
  }
  if (/box|step/.test(gear.toLowerCase())) {
    const xx=gear==='boxbehind'||gear==='gobletbox'?17:gear==='box'?25:gear==='kbblock'?57:gear==='supportstep'?48:81;
    const yy=gear==='box'?60:gear==='kbblock'?78:gear==='supportstep'?79:gear==='boxbehind'||gear==='gobletbox'?65:60;
    frame+=rect(xx,yy,gear==='box'?26:28,84-yy,dark)+line([xx+1,yy+1],[xx+22,yy+1],light,1);
  }
  if (/cable|rope|pulley|ankleback/.test(gear)&&gear!=='footinset') {
    const low=/low|ankle/i.test(gear), high=/high|pulley/i.test(gear), twin=/twin/.test(gear), back=/back/.test(gear);
    const tower=(xx,target,yy)=>pipe([xx,10],[xx,82],3)+rect(xx-4,48,8,24,dark)+circle(xx,yy,2.4,metal)+line([xx,yy],target,'#b4c6bf',.85);
    const target=/ankle/.test(gear)?fr:ha;
    const yy=low?77:high?10:/rope/.test(gear)?23:35;
    if (gear==='pulley') {
      frame+=tower(108,[60,12],12)+line([60,12],ha,light,1);
      if (pose!=='pull1') foreground+=line(ha,hb,light,2);
    }
    else if(twin) frame+=tower(8,ha,yy)+tower(112,hb,yy);
    else frame+=tower(back?12:112,target,yy);
  }
  if (gear==='assist') frame+=pipe([21,5],[21,84],4)+pipe([99,5],[99,84],4)+pipe([21,7],[99,7])+rect(45,76,30,6,dark);
  if (e.id==='lib_041'||e.id==='lib_072'||e.id==='lib_053'){
    foreground+=line(p(ha,[112,10],.18),ha,light,1.3)+line(p(ha,[112,10],.18),hb,light,1.3);
  }
  if (e.id==='lib_073'||e.id==='lib_067') foreground+=line(ha,hb,light,2.1);
  if (gear==='landmine') frame+=pipe([112,83],ha,3)+plate(p(ha,[112,83],.16),9,7);
  if (gear.includes('bike')||gear==='elliptic'||gear==='erg'||gear==='treadmill'||gear==='stairmachine'||gear==='recumbent') {
    if (gear==='roadbike'||gear==='bike') {
      frame+=circle(29,70,13,'#17372e')+circle(97,70,13,'#17372e')+pipe([29,70],[45,48])+pipe([45,48],[76,69])+pipe([76,69],[90,42])+pipe([90,42],[97,70])+pipe([29,70],[76,69]);
    } else if(gear==='elliptic') frame+=circle(80,76,10,dark)+pipe([23,77],[96,74])+pipe([90,76],[94,20])+pipe([82,28],[62,21]);
    else if(gear==='treadmill') frame+=rect(17,81,91,5,metal)+pipe([102,80],[103,34])+rect(94,31,20,5,dark);
    else if(gear==='erg') frame+=rect(25,65,68,4,metal)+circle(101,65,14,dark)+line([98,55],ha,light,1);
    else if(gear==='recumbent') frame+=circle(90,69,12,dark)+pipe([29,38],[56,67])+pipe([35,83],[95,83]);
    else frame+=shape('M47 84V75H60V68H74V60H90V52H107V84Z',dark)+pipe([105,83],[105,28])+pipe([105,29],[75,30],2);
  }
  if (/^(db|onedb|supportdb)$/.test(gear)) load+=db(ha)+(gear==='db'?db(hb):'');
  if (e.id==='lib_065') load+=db(hb);
  if (/bar|ez/.test(gear)&&gear!=='tbar') {
    const a=gear==='hipbar'?hip:ha, b=gear==='hipbar'?hip:hb;
    const dx=Math.abs(a[0]-b[0])<13?16:10;
    const left=[Math.max(4,Math.min(a[0],b[0])-dx),a[1]], right=[Math.min(116,Math.max(a[0],b[0])+dx),b[1]];
    load+=pipe(left,right,2)+plate(left,5,15)+plate(right,5,15);
  }
  if (/goblet|hipdb|ballDB/.test(gear)) load+=db(/hip/.test(gear)&&pose!=='seatedcalf'?hip:ha,6);
  if (gear==='kbblock') load+=circle(ha[0],ha[1]+6,4.7,dark)+path(`M${ha[0]-3} ${ha[1]+4}q-2-7 6-7l1 7`,light,1.5);
  if (gear==='cablelow'&&e.id==='lib_050') frame+=line([112,77],hb,light,1);
  if (gear==='ballwall') load+=circle((ha[0]+hb[0])/2+7,(ha[1]+hb[1])/2,7,'#b6da6e');
  const ink='#071512', warm='#f4a45d', bright='#ffcd89', shadow='#bc683e', lime='#c8f477';
  const limb=(a,b,c,w,far=false)=>{
    const d=`M${pt(a)} Q${pt(p(a,b,.72))} ${pt(b)} Q${pt(p(b,c,.25))} ${pt(c)}`;
    return path(d,ink,w+1.9)+path(d,far?shadow:warm,w)+line(p(a,b,.26),p(a,b,.74),far?warm:bright,1);
  };
  const shoe=(foot,knee)=>{
    let dir=Math.abs(foot[0]-knee[0])<3?1:Math.sign(foot[0]-knee[0]);
    return `<g transform="translate(${pt(foot)}) scale(${dir} 1)">${shape('M-3 -3Q0-5 3-2L7 0Q9 1 7 3H-4Z','#eae9d5')}${path('M-3 1H7','#809188',1)}${path('M0-2 3-1','#235246',1.8)}</g>`;
  };
  let body=limb(hip,kr,fr,6,true)+shoe(fr,kr)+limb(sh,er,hb,5,true)+limb(hip,k,f,7)+shoe(f,k);
  for (const [j,far] of [[kr,true],[k,false]]) {
    body+=line(hip,p(hip,j,.67),ink,11)+line(hip,p(hip,j,.66),far?'#113d32':'#1c5a45',9)+line(p(hip,j,.59),p(hip,j,.67),lime,3.8);
  }
  const len=Math.hypot(sh[0]-hip[0],sh[1]-hip[1]);
  body+=`<g transform="translate(${pt(sh)}) rotate(${angle.toFixed(1)})">${shape(`M-11-3Q0-9 11-3Q12 4 8 9L7 ${len}Q0 ${len+3} -7 ${len}L-9 8Z`,'#1d5140')}${shape(`M2-4Q10-4 10 0L6 ${len-1} 1 ${len} 3 8Z`,'#102e25',0)}${path(`M-8 1Q-6 10-5 ${len-2}`,lime,1.25)}${path('M-6 5Q-1 8 3 6','#367761',1)}</g>`;
  body+=limb(sh,el,ha,5.7)+line(sh,p(sh,el,.32),ink,8.7)+line(sh,p(sh,el,.32),'#245a45',6.9)+line(p(sh,el,.26),p(sh,el,.31),lime,4);
  body+=line(sh,head,shadow,5);
  body+=`<g transform="translate(${pt(head)}) rotate(${Math.max(-55,Math.min(55,angle*.45)).toFixed(1)})">${shape('M-9-2Q-10-6-5-9Q-2-9-2-11Q0-9 4-10L4-12Q6-8 9-9Q12-6 8-3L7 3H-7Z','#69401f')}${path('M-8-5Q-5-8-1-8M0-7Q5-6 8-8','#edac60',1)}${shape('M-6-3Q0-6 7-3L7 0 9 2 7 3 6 6 3 8-2 7-5 4-7 3Z',warm)}${shape('M-8-4Q0-8 8-5L8-3Q0-5-8-1Z','#fff2d5')}${path('M-6 0Q0-3 8-2L7 1Q5 3 2 1L0 0-4 2','#0c1c18',1.5)}${path('M3 4Q5 5 7 4','#7d4227',.8)}${path('M-1 5 1 6',bright,1)}</g>`;
  let inset='';
  if(/toe|footInset/i.test(gear)){
    inset=shape('M87 9Q85 13 88 17L96 21Q100 24 98 31Q100 35 105 33Q109 27 107 20L101 12Q96 8 87 9Z',warm)+path(gear==='toeinset'?'M87 12 82 8M90 10 88 5M94 10 95 5':'M87 27Q94 18 103 29',lime,1.3);
  }
  return `<svg class="exercise-art drawn ${large?'large':''}" viewBox="0 -5 120 94" role="img" aria-label="${esc(e.name)}"><path d="M11 69C17 23 43 2 74 5c27 2 44 31 35 65Z" fill="#153c31"/><path d="M8 70C17 31 34 15 54 11M73 9c15 2 28 11 34 27" fill="none" stroke="#275448" stroke-width=".7"/>${frame}${body}${load}${foreground}${inset}</svg>`;
}

const muscleNames = {
  pec:'Pectoral mayor', pecUp:'Porción clavicular del pectoral', pecLow:'Porción esternocostal del pectoral',
  deltA:'Deltoides anterior', deltM:'Deltoides medio', deltP:'Deltoides posterior', tri:'Tríceps braquial',
  bi:'Bíceps braquial', brach:'Braquial', fore:'Braquiorradial y antebrazo', dorsal:'Dorsal ancho',
  rhomb:'Romboides', traps:'Trapecio medio e inferior', trapUp:'Trapecio superior',
  cuff:'Manguito rotador posterior', serr:'Serrato anterior', erector:'Erectores espinales',
  abs:'Recto abdominal', ob:'Oblicuos', deep:'Transverso abdominal', lumbar:'Cuadrado lumbar',
  gl:'Glúteo mayor', glmed:'Glúteos medio y menor', hipflex:'Flexores de cadera', add:'Aductores',
  quad:'Cuádriceps', ham:'Isquiotibiales', gas:'Gastrocnemio', sol:'Sóleo',
  tibP:'Tibial posterior', tibA:'Tibial anterior', foot:'Intrínsecos del pie',
  neck:'Rotadores cervicales', dia:'Diafragma', wrist:'Flexores y extensores de muñeca'
};
const routineMuscles = {
  push:'pec/tri deltA', fly:'pec/deltA', row:'dorsal rhomb/traps bi deltP', pull:'dorsal/bi brach traps',
  shoulder:'deltA deltM/tri serr trapUp', rear:'deltP/rhomb traps', lateral:'deltM/trapUp cuff',
  biceps:'bi brach/fore', triceps:'tri/', quad:'quad gl/add deep', hinge:'ham gl/erector deep',
  hip:'gl/ham deep', abd:'glmed/deep', calf:'gas sol/foot', foot:'tibP/tibA foot',
  core:'ob deep/abs', rotation:'ob/deep gl', agility:'quad gl gas/ham glmed sol',
  mobility:'erector/ob', cardio:'quad gl/ham gas sol'
};
const muscleOverrides = {
  v30_external:"cuff/deltP rhomb",
  v30_face:"deltP cuff/rhomb traps",
  v30_floor:"pec/tri deltA ob",
  v30_suitcase:"ob deep/fore trapUp glmed",
  v30_skillmill:"quad gas/sol gl ham",
  v30_pendulum:"quad/gl add",
  legcurl:'ham/gas',
  incline:'pecUp/deltA tri', face:'deltP cuff/traps rhomb', press:'quad gl/add', quad:'quad/', soleus:'sol/gas',
  chin:'dorsal/bi brach traps', land:'deltA pecUp/tri serr ob', unirow:'dorsal rhomb/bi deltP ob',
  pallof:'ob deep/glmed serr', lat:'deltM/trapUp cuff', unirdl:'ham gl/glmed erector ob',
  dead:'abs deep/ob hipflex', calf:'gas sol/tibP foot',
  5:'pec/tri deltA serr',6:'pec tri/deltA serr',7:'pecLow/tri deltA',8:'pec/tri deltA ob',
  9:'pec/tri deltA ob',10:'pec/tri deltA serr',11:'pecUp/deltA tri',12:'pecUp/deltA tri',
  13:'pec/tri deltA deep',14:'pec tri/deltA ob',18:'pecUp/deltA',19:'pecLow/deltA',20:'pec/deltA',
  24:'dorsal rhomb/traps bi deltP',25:'dorsal rhomb/bi deltP ob',26:'dorsal rhomb/bi deltP ob',27:'dorsal rhomb/traps bi deltP',
  28:'rhomb traps/deltP bi dorsal',29:'dorsal/bi rhomb erector',30:'traps cuff/rhomb deltP',31:'traps rhomb/deltP',
  34:'dorsal bi/brach traps',35:'dorsal/bi brach ob',38:'dorsal bi/brach traps',
  39:'dorsal/tri abs',40:'dorsal pec/tri serr',41:'dorsal/tri deep',42:'traps/serr deltP',43:'traps deltP/rhomb cuff',
  46:'deltA deltM/tri serr',47:'deltA deltM/tri ob serr',48:'deltA pecUp/tri serr',49:'deltA/tri serr trapUp',
  52:'deltP/rhomb traps erector',53:'deltP cuff/traps rhomb',54:'cuff/deltP',55:'cuff/deltP',56:'cuff/deltP',
  57:'serr traps/trapUp',58:'serr/deep pec',59:'traps rhomb/deltP cuff',
  66:'brach fore/bi',68:'bi brach/fore',70:'bi/brach fore',
  77:'tri pec/deltA serr deep',
  79:'quad gl/add',80:'quad gl/add glmed',81:'quad gl/add deep',82:'quad gl/add',83:'quad gl/erector',
  84:'quad gl/glmed gas',85:'quad gl/add glmed',86:'quad/',87:'quad/',88:'quad/gl add',89:'quad gl/add',90:'quad gl/glmed add',
  93:'gl ham/erector',94:'gl ham/erector',95:'ham gl/glmed erector',96:'ham gl/glmed erector',98:'gl quad/ham erector',
  99:'gl ham/erector',103:'gl/ham ob glmed',104:'gl/ham deep',105:'gl/ham deep',107:'gl/ham ob glmed',
  111:'glmed/gl',113:'ob glmed/lumbar serr',115:'gas sol/foot',119:'sol/gas',120:'sol/gas',
  122:'tibP/sol',123:'foot/tibP',124:'foot/',125:'tibA/',126:'foot tibP/glmed sol',127:'tibA gas sol/tibP',
  128:'erector gl/ob deep deltA',129:'abs deep/ob serr gl',130:'ob lumbar/glmed serr',131:'abs deep/ob hipflex',
  132:'ob deep/serr deltA gl',133:'ob lumbar/fore glmed',134:'ob lumbar/fore glmed',135:'fore deep/trapUp glmed',
  136:'ob deep/glmed serr',137:'ob deep/serr',138:'deep hipflex/ob',139:'deep serr/ob deltA',
  140:'deep serr/ob deltA',141:'abs/ob',142:'dia/abs',143:'ob/deep gl serr',144:'ob/deep gl deltA',
  145:'ob/deep gl',146:'ob/erector',147:'ob/pec',148:'ob gl/pec serr',149:'pec tri/deltA ob',150:'ob/deep deltA',
  151:'quad gl add/glmed gas',152:'quad gas gl/glmed add',153:'quad gl gas/sol ham',
  154:'glmed quad/add gas',155:'quad gl/glmed add',156:'gas quad/sol glmed',157:'hipflex gas/quad ob',158:'quad gl gas/ham sol',
  159:'ob erector/rhomb',160:'ob/pec',161:'glmed cuffHip/add gl',162:'hipflex/quad',
  163:'serr traps/deltA',164:'wrist/',165:'pec/deltA',166:'neck/',167:'erector abs/ob',
  168:'erector/traps',169:'gas/sol',170:'traps serr/rhomb trapUp',171:'dia/abs',172:'hipflex glmed/add',
  173:'dorsal/traps',174:'quad gl/ham sol',175:'quad gl/ham gas deltA',176:'quad gl/gas tibA',
  177:'quad gl/gas tibA',178:'quad gl/ham sol',179:'quad gl dorsal/ham bi erector',180:'quad gl/gas sol',
  181:'hipflex quad/sol tibA',182:'quad gl/ham sol',183:'quad gl/gas tibA'
};
muscleNames.cuffHip='Rotadores profundos de la cadera';
const regions = {
  front:{
    neck:'M1 17 6 18 7 24 2 24Z', deltA:'M8 24Q15 22 17 27L16 34 10 30Z', deltM:'M15 25 19 29 18 36 15 33Z',
    pec:'M1 25 9 25 13 32 9 37 1 36Z',pecUp:'M1 25 9 25 12 30 1 30Z',pecLow:'M1 31 12 31 9 37 1 36Z',
    bi:'M14 35 18 36 20 48 16 48Z',brach:'M14 41 16 42 17 49 15 48Z',fore:'M17 49 21 49 24 60 21 62Z',
    wrist:'M20 53 24 57 25 62 22 63Z', serr:'M10 34 13 34 11 41 8 42Z',abs:'M1 38 6 38 6 55 1 58Z',
    ob:'M7 39 11 41 10 55 7 57Z',deep:'M1 53 7 51 9 57 2 61Z',dia:'M1 38Q7 34 11 39L10 42Q5 39 1 41Z',
    hipflex:'M4 57 10 55 11 62 5 65Z',quad:'M6 62 12 60Q15 74 9 89L5 88 4 77Z',add:'M2 62 6 65 6 77 3 82Z',
    tibA:'M5 92 8 93 7 110 4 112Z',foot:'M4 114 8 114 10 120 3 120Z'
  },
  back:{
    neck:'M1 16 5 17 7 22 1 22Z',trapUp:'M1 20 8 23 14 25 8 29 1 26Z',traps:'M1 24 8 28 5 41 1 47Z',
    rhomb:'M3 29 7 27 9 30 6 38 3 38Z',deltP:'M9 25Q15 22 18 29L15 34 10 31Z',deltM:'M15 26 19 29 18 36 15 33Z',
    cuff:'M7 31 13 30 13 34 8 37Z',dorsal:'M10 35 14 35 11 47 7 52 3 45Z',tri:'M15 35 19 37 21 48 16 49Z',
    fore:'M17 49 21 49 24 60 21 62Z',erector:'M1 40 4 40 4 57 1 59Z',lumbar:'M5 47 8 48 8 57 5 57Z',
    glmed:'M3 57 10 54 12 59 10 63 3 62Z',cuffHip:'M4 61 10 60 10 65 4 66Z',gl:'M2 62 11 60 13 69 8 73 2 70Z',
    ham:'M3 72 12 71 11 81 8 89 4 86Z',gas:'M4 92 9 90 10 97 7 105 4 103Z',
    sol:'M7 98 10 98 8 111 5 113 5 106Z',tibP:'M3 97 5 100 5 113 3 113Z',foot:'M3 114 8 114 9 119 3 120Z'
  }
};
function anatomy(e) {
  return (muscleOverrides[e.id.replace(/^lib_0*/,'')] || routineMuscles[e.g]).split('/').map(group=>group.split(' ').filter(Boolean));
}
const weeklyRegions = {
  front:{
    pec:'M1 25Q7 24 11 27Q14 29 12 33Q10 37 7 37Q3 37 1 36Z',
    deltA:'M8 24Q15 22 17 27Q19 30 16 34Q14 34 10 30Z',
    bi:'M14 35Q16 34 18 36Q21 39 20 48Q17 50 16 47Q16 41 14 35Z',
    abs:'M1 38Q4 37 6 39L6 55Q4 57 1 58Z',
    ob:'M7 39Q10 39 11 42Q11 47 10 54L7 57Q8 49 7 39Z',
    quad:'M6 62Q9 60 12 61C14 65 14 78 9 89Q7 91 5 88Q3 79 5 73Z',
    add:'M2 62Q5 62 6 66Q6 76 3 82Q1 75 2 62Z',
    tibA:'M5 92Q7 91 8 94C8 102 7 108 4 112Q4 101 5 92Z'
  },
  back:{
    traps:'M1 24Q5 25 8 28Q7 35 5 41L1 47Z',
    dorsal:'M10 35Q12 34 14 35C14 41 11 48 7 52Q6 50 3 45Q7 40 10 35Z',
    deltP:'M9 25Q15 22 18 29Q17 33 15 34Q11 33 10 31Z',
    tri:'M15 35Q18 34 19 37Q21 41 21 48Q18 50 16 49Q17 42 15 35Z',
    gl:'M2 62Q7 58 11 60Q14 64 13 69Q11 72 8 73Q3 72 2 70Z',
    glmed:'M3 57Q7 54 10 54Q12 56 12 59Q10 63 8 62L3 62Z',
    ham:'M3 72Q7 75 12 71Q12 78 10 83L8 89Q5 88 4 86Q3 80 3 72Z',
    gas:'M4 92Q8 89 9 91Q12 96 10 100Q8 105 4 103Q3 99 4 92Z',
    sol:'M7 98Q9 97 10 98Q11 106 8 111L5 113Q5 105 7 98Z'
  }
};
function detailMap(primary, secondary, range, context='exercise', frequency=new Map()) {
  const level = m => Number(secondary.includes(m))+2*Number(primary.includes(m));
  const silhouette='M-5 18Q-4 22-13 24Q-17 23-19 31C-22 40-20 45-23 51L-26 63Q-26 67-24 67L-22 62-18 54Q-15 44-12 37L-11 45-11 53Q-15 64-14 75L-10 91Q-12 97-9 105L-8 113-11 118Q-11 122-3 121L-2 117-2 103-1 94-2 88 0 74 2 88 1 94 2 103 2 117 3 121Q11 122 11 118L8 113 9 105Q12 97 10 91L14 75Q15 64 11 53L11 45 12 37Q15 44 18 54L22 62 24 67Q26 67 26 63L23 51Q20 45 22 40L19 31Q17 23 13 24Q4 22 5 18Z';
  const lines={
    front:'M-5 19Q0 24 5 19M0 26V58M-7 42Q0 44 7 42M-6 47Q0 49 6 47M-5 52Q0 54 5 52M-15 36L-13 43M15 36L13 43M-11 92Q-7 90-4 92M11 92Q7 90 4 92',
    back:'M0 19V58M-12 25Q-8 29-8 35M12 25Q8 29 8 35M-9 41Q-5 47-3 49M9 41Q5 47 3 49M-11 63Q-10 68-4 69M11 63Q10 68 4 69M-8 93L-6 111M8 93L6 111'
  };
  return `<svg class="anatomy-map ${context==='week'?'weekly-map':''}" viewBox="0 0 130 147" role="group" aria-label="Mapa muscular, anterior y posterior">
  ${Object.entries(regions).map(([side,pts],i)=>`<g transform="translate(${33+i*64} 4)">
    <path d="M-23 134H23" class="map-base-line"/>
    <path d="M-7 11Q-8 3 0 2Q8 3 7 11L5 17Q0 21-5 17Z" class="map-body"/>
    <path d="${silhouette}" class="map-body"/>
    ${[1,-1].map(n=>`<g transform="scale(${n} 1)">${Object.entries(pts).sort(([a],[b])=>level(a)-level(b)).map(([m,d])=>{
      const active=level(m)>0;
      const style=level(m)===2?(context==='week'?'week-muscle worked-'+Math.min(3,frequency.get(m)?.days.size||1):range?'stretch':'main-muscle'):active?'secondary-muscle':'map-inactive';
      const control=active?` data-muscle="${m}" role="button" aria-label="${muscleNames[m]}" aria-pressed="false" ${n===1?'tabindex="0"':''} onclick="selectMuscle(this)" onkeydown="muscleHotkey(event)"`:'';
      return `<path d="${context==='week'?weeklyRegions[side][m]||d:d}" class="map-region ${style}"${control}>${active?`<title>${muscleNames[m]}</title>`:''}</path>`;
    }).join('')}</g>`).join('')}
    <path d="${lines[side]}" class="map-detail-lines"/>
    <text class="map-view-label" y="142">${i?'Posterior':'Anterior'}</text>
  </g>`).join('')}</svg>`;
}

let detail = null;
const detailTabs = [['execution','Ejecución'],['variants','Variantes'],['alternatives','Alternativas'],['notes','Notas']];
function fitnessOptions(e, md) {
  const options=optionsFor(e,md);
  if(md==='gym') return options;
  const [main]=anatomy(e);
  const score=x=>Number(x.eq===md)*2+anatomy(x)[0].filter(m=>main.includes(m)).length;
  return options.sort((a,b)=>score(b)-score(a));
}
function detailOptions(e, md) {
  const options=fitnessOptions(e,md).slice(0,8);
  const legacy=md==='gym'?e.alt:md==='hotel'?e.hotel:e.home;
  const note=baseIds.includes(e.id)&&legacy!==e.name&&!options.some(x=>x.name===legacy)?`<p class="muted">Alternativa del plan original · ${esc(legacy)}</p>`:'';
  return (options.length?options.map(x=>`<button class="detail-option" onclick="showVisual('${x.id}',E['${x.id}'].name)">${visual(x)}<span>${esc(x.name)} ${icons(x)}</span></button>`).join(''):'<p class="muted">Sin sustitución directa compatible en este entorno.</p>')+note;
}
const phaseComics = {rdl:['De pie','En bisagra'],pallof:['Agarre cerca del pecho','Brazos extendidos']};
function phaseStrip(e) {
  const labels=phaseComics[e.id];
  if(!labels) return '';
  return `<div class="exercise-sequence">${labels.map((label,i)=>{
    const image=comicArt['v16_'+e.id+(i?'_end':'_start')];
    return `<figure><img src="${image}" alt="${esc(e.name+' · '+label)}" loading="lazy"><figcaption>${label}</figcaption></figure>`;
  }).join('')}</div>`;
}
function execution(e) {
  const [, , setup, move] = guides[e.id];
  const steps=[...setup.split('; '),...move.split('; ')];
  const tip=baseIds.includes(e.id)?e.tip:'';
  const unit=unitFor(e);
  return `${phaseStrip(e)}<ol class="steps">${steps.map(step=>`<li>${esc(cap(step))}.</li>`).join('')}</ol>
    ${tip?`<p class="tech-tip">${esc(tip)}</p>`:''}
    ${unit==='rep.'&&e.g!=='mobility'?`<p class="muted">${e.sets} series · ${e.lo}–${e.hi} ${unit} · ${e.rest} s de descanso</p>`:''}`;
}
function detailHTML() {
  const {id,name,part}=detail;
  const base=E[id], e=resolveGuide(base,name), target=e||base;
  const [primary,secondary]=e?anatomy(e):[[],[]], range=e?.g==='mobility';
  const sports=[...target.sports].map(k=>`<span>${sportIcon(k)}${sportNames[k]}</span>`).join('');
  const muscles=keys=>keys.map(k=>`<button class="muscle-name" data-muscle="${k}" aria-pressed="false" onclick="selectMuscle(this)">${muscleNames[k]}</button>`).join(' ')||'—';
  const fav=(data.settings.favorites||[]).includes(id);
  const panes={
    execution:()=>e?execution(e):'<p>Esta variante pertenece al historial. Conserva su nombre y registro original.</p>',
    variants:()=>detailOptions(target,'gym'),
    alternatives:()=>[['gym','Gimnasio'],['hotel','Hotel'],['home','Sin equipamiento']].map(([m,label])=>`<h3>${label}</h3>${detailOptions(target,m)}`).join(''),
    notes:()=>`<label for="exerciseNote">Notas personales</label><textarea id="exerciseNote" oninput="data.settings.exerciseNotes??={};data.settings.exerciseNotes['${id}']=this.value;save()">${esc(data.settings.exerciseNotes?.[id]||'')}</textarea>${btn(blocked(base)?'Desbloquear':'Bloquear',`togglePref('blocked','${id}');this.textContent=blocked(E['${id}'])?'Desbloquear':'Bloquear'`)}`
  };
  return `<div class="detail-top"><button class="icon-btn" onclick="closeVisual()" aria-label="Volver">${uiIcon('back')}</button><h2>${esc(name)}</h2><button class="icon-btn heart ${fav?'favorite':''}" aria-label="Favorito" aria-pressed="${fav}" onclick="togglePref('favorites','${id}');this.classList.toggle('favorite');this.setAttribute('aria-pressed',String(this.classList.contains('favorite')))">${uiIcon('heart')}</button></div>
    <div class="detail-hero"><div>${visual(base,name,true)}</div>${e?`<div>${detailMap(primary,secondary,range)}</div>`:''}</div>
    ${sports?`<div class="sports-line">Útil para ${sports}</div>`:''}
    ${e?.id==='unirow'?'<p class="exercise-summary">Tracción a una mano para trabajar la espalda y estabilizar el tronco con apoyo en banco.</p>':''}
    ${e?`<section class="muscle-info"><div><small><i class="swatch ${range?'stretch':'main-muscle'}"></i>${range?'Regiones implicadas':'Músculos principales'}</small><b>${muscles(primary)}</b></div><div><small><i class="swatch secondary-muscle"></i>Secundarios</small><b>${muscles(secondary)}</b></div></section>`:''}
    <section class="detail-box"><div class="detail-tabs" aria-label="Ficha del ejercicio">${detailTabs.map(([k,t])=>`<button aria-pressed="${part===k}" class="${part===k?'selected':''}" onclick="changeDetailTab('${k}')">${t}</button>`).join('')}</div>
    <div class="detail-content">${panes[part]()}</div></section>`;
}
const desktopDetail = matchMedia('(min-width: 1000px)');
function showVisual(id, name=E[id]?.name, part='execution') {
  if(!E[id]) return;
  detail={id,name,part};
  paintDetail();
  selectLibraryEntry();
}
function paintDetail() {
  if(!detail) return;
  const d=$('visualDialog'), aside=$('detailPane');
  if (tab==='library' && desktopDetail.matches && aside) {
    if(d.open) d.close();
    d.innerHTML='';
    aside.innerHTML=detailHTML();
    aside.scrollTop=0;
  } else {
    if(aside) aside.innerHTML='';
    d.innerHTML=detailHTML();
    if(!d.open) d.showModal();
    d.scrollTop=0;
  }
}
function changeDetailTab(part) {
  detail.part=part;
  const active=$('visualDialog').open?$('visualDialog'):$('detailPane');
  const next=document.createElement('template');
  next.innerHTML=detailHTML();
  active.querySelector('.detail-box').replaceWith(next.content.querySelector('.detail-box'));
  active.querySelector('.detail-tabs .selected')?.focus({preventScroll:true});
}
function selectLibraryEntry() {
  $('libResults')?.querySelector('[aria-current=true]')?.setAttribute('aria-current','false');
  if(detail) $('libResults')?.querySelector('[data-id="'+detail.id+'"]')?.setAttribute('aria-current','true');
}
function closeVisual() {
  detail=null;
  if($('visualDialog').open) $('visualDialog').close();
  if($('detailPane')) $('detailPane').innerHTML='';
  selectLibraryEntry();
}
desktopDetail.addEventListener('change',()=>{
  if(tab==='library'&&detail) paintDetail();
});

const interfaceIcons = {
  home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z', workout:'M3 9v6m4-8v10m10-10v10m4-8v6M7 12h10M1 12h2m18 0h2',
  library:'M12 5C9 2 5 2 2 4v15c3-2 7-2 10 1 3-3 7-3 10-1V4c-3-2-7-2-10 1zm0 0v15',
  history:'M4 20v-6m5 6V9m5 11V5m5 15V2', sports:'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18',
  settings:'M3 6h18M3 12h18M3 18h18M8 3v6m8 0v6m-7 0v6',
  search:'M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm5-2 5 5',
  filter:'M3 4h18l-7 8v6l-4 2v-8z', back:'M19 12H5m7-7-7 7 7 7',
  heart:'M12 21 3.6 13a5.6 5.6 0 0 1 8.4-7.4 5.6 5.6 0 0 1 8.4 7.4Z',
  next:'m9 5 7 7-7 7'
};
function uiIcon(key) {
  return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${interfaceIcons[key]}"/></svg>`;
}
const featured = ['unirow','bench','lib_081','pallof','lib_151','land'];
const catalogueOrder = new Map([...featured,...Object.keys(E).filter(id=>!featured.includes(id))].map((id,i)=>[id,i]));
const filters = [
  ['','Todos',[]], ['pec','Pecho',['Pectoral']], ['back','Espalda',['Espalda']],
  ['leg','Pierna',['Cuádriceps','Glúteos','Isquios','Gemelos','Tobillo']],
  ['delt','Hombro',['Hombro']], ['core','Core',['Core']], ['arm','Brazos',['Bíceps','Tríceps']],
  ['move','Movilidad',[]], ['cardio','Cardio',[]], ['agility','Agilidad',[]]
];
const searchKey = s=>s.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function matchFilter(e) {
  if(!libMuscle) return true;
  if(['cardio','agility'].includes(libMuscle)) return e.g===libMuscle;
  if(libMuscle==='move') return e.g==='mobility';
  return filters.find(([id])=>id===libMuscle)[2].some(m=>e.m.includes(m));
}
function libraryList() {
  const match=Object.values(E).filter(e=>searchKey(e.name).includes(searchKey(libQ))&&matchFilter(e)&&(!libSport||e.sports.includes(libSport))&&available(e,libMode)&&(!libOnly||(data.settings[libOnly]||[]).includes(e.id)));
  return match.sort((a,b)=>catalogueOrder.get(a.id)-catalogueOrder.get(b.id));
}
function libraryEntry(e) {
  return `<button class="library-entry" aria-current="${detail?.id===e.id?'true':'false'}" data-id="${e.id}" onclick="showVisual('${e.id}')">
   <div class="entry-art">${visual(e)}</div><div class="entry-text"><b>${esc(e.name)}</b><small>${esc(e.m.slice(0,2).join(' · ')||'Cardio')}</small></div>
   <div class="entry-sports">${icons(e)}</div>${uiIcon('next')}</button>`;
}
function libraryResults(list=libraryList()) {
  return list.length?list.map(libraryEntry).join(''):'<p class="muted empty-results">No hay ejercicios con estos filtros.</p>';
}
function setMuscle(button) {
  libMuscle=button.dataset.muscle;
  for(const chip of button.parentElement.querySelectorAll('button')){
    chip.classList.toggle('selected',chip===button);
    chip.setAttribute('aria-pressed',String(chip===button));
  }
  refreshLibrary();
}
function library() {
  const list=libraryList();
  if (desktopDetail.matches && !detail && list.length) detail={id:list[0].id,name:list[0].name,part:'execution'};
  const count=Object.keys(E).length;
  return `<div class="library-layout">
  <div class="library-left">
    <div class="library-heading"><div class="brand"><img src="${iconSource()}" alt=""><b>Richi’s <em>Trainer</em></b></div>
      <div><h2>Biblioteca de ejercicios</h2><small id="libCount" aria-live="polite">${list.length===count?count:list.length+' de '+count} ejercicios</small></div>
    </div>
    <div class="search-row"><div class="search-box">${uiIcon('search')}<input type="search" aria-label="Buscar ejercicio" placeholder="Buscar ejercicio…" value="${esc(libQ)}" oninput="libQ=this.value;refreshLibrary()"></div>
      <button class="icon-btn" onclick="toggleLibraryFilters(this)" aria-label="Filtros" aria-expanded="false" aria-controls="libFilters">${uiIcon('filter')}</button>
      <button class="icon-btn" onclick="go('settings')" aria-label="Ajustes">${uiIcon('settings')}</button>
    </div>
    <div class="chips">${filters.map(([v,n])=>`<button class="${libMuscle===v?'selected':''}" aria-pressed="${libMuscle===v}" data-muscle="${v}" onclick="setMuscle(this)">${n}</button>`).join('')}</div>
    <section id="libFilters" hidden>
      <label for="ls">Deporte</label>${select('ls',[['','Todos'],...Object.entries(sportNames)],libSport,'libSport=this.value;refreshLibrary()')}
      <label for="le">Equipamiento</label>${select('le',[['gym','Todos'],['hotel','Hotel / básico'],['home','Sin equipamiento']],libMode,'libMode=this.value;refreshLibrary()')}
      <label for="lf">Preferencias</label>${select('lf',[['','Todos'],['favorites','Favoritos'],['blocked','Bloqueados']],libOnly,'libOnly=this.value;refreshLibrary()')}
    </section>
    <div id="libResults">${libraryResults(list)}</div>
  </div>
  <aside id="detailPane" aria-label="Ficha del ejercicio">${desktopDetail.matches&&detail?detailHTML():''}</aside></div>`;
}
function toggleLibraryFilters(button) {
  const panel=$('libFilters');
  panel.hidden=!panel.hidden;
  button.setAttribute('aria-expanded',String(!panel.hidden));
}
