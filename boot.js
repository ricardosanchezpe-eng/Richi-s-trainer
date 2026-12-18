function tick(){if($('elapsed')&&data.draft)$('elapsed').textContent=elapsedMinutes(data.draft)+' min';if($('timer')){let s=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));$('timer').textContent=s?`Descanso ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'Descanso listo'}}$('visualDialog').addEventListener('cancel',e=>{e.preventDefault();closeVisual();});
setInterval(tick,500);
(async()=>{
  await initializeStorage();timerEnd=data.draft?.restUntil||0;
  render();
  if('serviceWorker'in navigator&&location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(console.warn);
})();
