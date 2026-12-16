function finished34(){
 return !branch&&passage?.chapter===3&&passage.phase==='end'&&!!saltGround?.journey?.gone
}
const Pause34=(()=>{
 let panel,original,phase='',caller,animations=[],heldFrame
 let restarting=false
 function stop(on){
  clock34.pause(on)
  window.HarborSound?.hold34?.(on)
  if(on){
   heldFrame=document.querySelector('#whActivity:not([hidden]) iframe')
   animations=document.getAnimations().filter(a=>a.playState==='running')
   animations.forEach(a=>a.pause())
   Coast.walk?.halt()
  }else{
   animations.forEach(a=>{if(a.playState==='paused')a.play()})
   animations=[]
  }
  heldFrame?.contentWindow?.postMessage({cabinet:'hold34',value:on},'*')
  if(!on)heldFrame=null
 }
 function close(){
  if(!phase||restarting)return
  panel.close();phase=''
  document.body.classList.remove('frozen34')
  stop(false)
  if(original?.isConnected)original.focus({preventScroll:true})
  else document.querySelector('#salt:not([hidden]) #whEyes')?.focus({preventScroll:true})
 }
 function page(next){
  phase=next
  const reset=phase==='erase',d=saltGround
  panel.dataset.step=phase
  panel.innerHTML='<form method="dialog"><div class="stillStamp34"><span>'+Almanac33.here(d)+'</span><span>'+calendar21.text(d.minute)+'</span></div>'+
   '<h2 id="pauseTitle34">'+(reset?'Start over?':'Paused')+'</h2>'+
   '<button type="button" data-still="back">'+(reset?'Cancel':'Resume')+'</button>'+
   '<button type="button" data-still="'+(reset?'erase':'ask')+'">'+(reset?'Erase progress & restart':'Start over')+'</button></form>'
  if(!panel.open)panel.showModal()
  panel.querySelector('button').focus({preventScroll:true})
 }
 function clearGame(){
  if(phase!=='erase'||restarting)return
  restarting=true
  const d=saltGround
  // Only the current edition is erased. Never sweep the user's storage,
  // other editions, or the accessibility and mixer controls.
  const fresh={version:34,minute:1090,cityDay:1,started:false,ashore:false,voyage:0,
    ambient:d.ambient,effects:d.effects}
  try{
   localStorage.setItem('wh-imported-34','1')
   const keys=['works-here:shore:34','works-here:coast:34','wh-hand-works-here:coast:34']
   for(const key of Object.keys(localStorage)){
    if(keys.includes(key)||keys.slice(1).some(base=>key.startsWith(base+'#')))localStorage.removeItem(key)
   }
   localStorage.setItem(keys[0],JSON.stringify(fresh))
  }catch{}
  if(location.hash){const bare=new URL(location.href);bare.hash='';location.replace(bare.href);if(location.hash)return}
  location.reload()
 }
 function back(){
  if(phase==='erase'&&caller==='pause')return page('pause')
  close()
 }
 function open(confirm=false){
  if(phase||!Coast.walk||restarting)return
  if(!panel){
   panel=document.createElement('dialog');panel.id='whStill34';panel.setAttribute('aria-labelledby','pauseTitle34')
   document.body.append(panel)
   panel.addEventListener('cancel',e=>{e.preventDefault();back()})
   panel.onclick=e=>{
    const k=e.target.closest('[data-still]')?.dataset.still
    if(k==='back')back()
    if(k==='ask'){caller='pause';page('erase')}
    if(k==='erase')clearGame()
   }
  }
  caller='game';original=document.activeElement
  stop(true)
  document.body.classList.add('frozen34')
  page(confirm?'erase':'pause')
 }
 window.addEventListener('keydown',e=>{
  const toggle=(e.code==='KeyP'||e.key==='Pause')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.isComposing&&!e.target.closest?.('textarea,input:not([type=range]):not([type=checkbox]),select,[contenteditable=true]')
  if(!phase&&!toggle)return
  e.stopImmediatePropagation()
  if(e.key==='Escape'||toggle){
   e.preventDefault()
   if(!e.repeat){if(phase)back();else open()}
  }
 },true)
 window.addEventListener('keyup',e=>{if(phase)e.stopImmediatePropagation()},true)
 return {open,close,get active(){return !!phase},get restarting(){return restarting}}
})()
