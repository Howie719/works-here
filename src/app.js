const safeStorage={
 get(k){try{return localStorage.getItem(k)}catch{localOK=false;return null}},
 put(k,v){if(typeof Pause34!=='undefined'&&Pause34.restarting)return;try{localStorage.setItem(k,v)}catch{localOK=false}}
}
const play=event=>{if(!muted)window.HarborSound?.play(event)}
function updateSound(){
 $('#audio').innerHTML=icon(muted?'mute':'sound',21)+'<span>Sound '+(muted?'off':'on')+'</span>'
 $('#audio').setAttribute('aria-label',muted?'Enable sound':'Mute sound')
 $('#audio').setAttribute('aria-pressed',!muted)
 if (Coast.onFoot()) {Coast.restoreSound();return}
 window.HarborSound?.scene(passage?{chapter:passage.chapter,night:passage.round,location:passage.chapter===2?'ferry':'radio',staffed:true,city:chapterTheme(passage)==='city'}:{chapter:1,night:s.night,staffed:s.cover||!s.departed,location:s.leung==='walking'?'station':'market',city:variant(s.live)==='city'})
}
function clearNotice(){
 clearTimeout(noticeTimer)
 $('#notice').textContent=''
}
function notify(text){
 clearTimeout(noticeTimer)
 $('#notice').textContent=text
 noticeTimer=setTimeout(()=>{$('#notice').textContent=''},3200)
}
function save(){
 safeStorage.put(storeKey,JSON.stringify({first:s.commands,after:passage?.commands??null}))
 if(!localOK)notify('Local saving is unavailable. Keep this tab open.')
}
function commit(op,arg){
 if(!Coast.checkShift())return
 const c=arg===undefined?[op]:[op,arg]
 const old=s
 const next=Ledger.apply(s,c)
 dismiss()
 s=next
 clearNotice()
 save()
 render(true)
 const latest=s.events.at(-1)
 if(op==='handover'){
  scrollTo(0,0)
  if(localOK)clearNotice()
 }else if(op==='publish')notify(s.edition+' published · '+clock(s.time))
 else if(op==='repair')notify(s.repairResult)
 else if(op==='check')notify('Market 04 · Locked for Ah Min')
 else if(op==='ask')notify(s.changed?'Ah Min agreed · scan before 23:30':'Ah Min declined · paper terms still apply')
 else if(op==='book')notify(arg==='S'?'Station 12 reserved · arrival '+clock(s.arrival):'Market 04 · Locked for Mr Leung')
 else if(op==='wait')notify(clock(s.time)+' · '+latest.note)
 else if(op==='pass')notify('Callback added for the morning shift.')
 else if(op==='call')notify('Mei has the book. You can check the slip now.')
 const moving=old.leung==='walking'&&s.leung==='stored'
 play(moving?'lock':op==='book'?(arg==='M'?'lock':'step'):({publish:'publish',check:'lock',skipShift:'drawer',sample:'handoff',lastBus:'leave',equip:'fit',print:technique[s.method]?.sound,match:'verify',explain:'handoff',repair:'write',shelf:'fit',teach:'handoff',call:'hand',ask:'hand',pass:'hand',handover:'handoff',close:'bell',read:'edit',wait:'step'})[op])
 if(op==='check'||op==='book'||op==='print'||op==='handover')$('#desk').classList.add('animate')
 Coast.transfer(op)
}
function restart(all){
 if(all)Coast.restart?.()
 clearNotice()
 if(!all&&passage)return rewindLater()
 passage=null
 const cut=all?0:s.commands.findLastIndex(c=>c[0]==='handover'||c[0]==='skipShift')+1
 dismiss()
 s=Ledger.restore(s.commands.slice(0,cut))
 save()
 render()
 scrollTo(0,0)
 $('#menu').focus({preventScroll:true})
 play('hand')
}
async function handle(x){
 const [act,arg]=x.split('-')
 switch(act){
 case 'sound':{
  const h=window.HarborSound
  if(!h){notify('Sound unavailable. All cues are shown in text.');return}
  if(muted){h.volume(level);muted=!await h.enable();if(muted)notify('Audio unavailable. The desk works without it.')}
  else {h.disable();muted=true}
  updateSound()
  if(dialogName==='menu'){$('#dialog [data-act=sound]').textContent=muted?'Enable sound':'Mute sound'}
  return
 }
 case 'menu':return menu()
 case 'closeEarly':return dialog('skip','Leave the shutters down?',
  '<p>Ah Min will take the prawns away. No slip, no saved door. The city will open its own counter tomorrow.</p>'+
  row(action('skipShift','Leave for tonight')+btn('dismiss','Stay at the stall','secondary')),'Market 04 / Night 01')
 case 'skipShift':return commit('skipShift')
 case 'leaveEarly':return dialog('leaving','Close with a slip outstanding?',
  '<p>The bus leaves at 23:30. Ah Min’s box is still outside. She will take it away, and the next shift will have to call her.</p>'+
  row(action('lastBus','Leave now')+btn('dismiss','Keep working','secondary')),'Unfinished order / M-017')
 case 'lastBus':return commit('lastBus')
 case 'credits':return credits()
 case 'ledger':return ledger()
 case 'versions':return versions()
 case 'history':return sources(s.versions.find(v=>v.night===Number(arg)).live,'',Number(arg))
 case 'imprint':return imprint(Number(arg))
 case 'field':return fieldDialog()
 case 'guide':return passage?laterGuide():guide()
 case 'rule':return sources(s.live,arg)
 case 'sources':return sources()
 case 'receipt':if(!s.book)return ledger();play('hand');return receipt()
 case 'online':play('hand');return receipt(false)
 case 'dismiss':return dismiss()
 case 'update':return newCounter()
 case 'inspect':play('hand');return receipt(true,true)
 case 'read':commit('read');return startEdit()
 case 'edit':return startEdit()
 case 'backedit':return startEdit(false)
 case 'borrowed':draft={...branch.r};redrawEditor();play('edit');return
 case 'preset':draft={...sets[arg]};redrawEditor();play('edit');return
 case 'borrow':draft={...sets.market};play('edit');return startEdit(false)
 case 'try':play('edit');return testDraft()
 case 'actual':staff=s.until;$('#staff').value=staff;redrawResults();$('#testActions button').focus();return
 case 'publish':
  if(dialogName!=='test'||trialKey!==JSON.stringify(draft)||staff!==s.until)throw Error('Test the draft against tonight’s staffing first.')
  return commit('publish',draft)
 case 'print':case 'check':case 'call':return commit(act)
 case 'book':return commit('book',arg)
 case 'arrival':return commit('wait',s.arrival-s.time)
 case 'wait':return waitDialog()
 case 'delay':return commit('wait',Number(arg))
 case 'ask':return ask()
 case 'agree':return commit('ask')
 case 'pass':return dialog('pass','Leave a callback?','<p>'+people[arg]+' will take the stock away. The morning shift gets a number to call, with no locker promised.</p>'+row(action('defer-'+arg,'Leave callback',1)+goBack()),'Unresolved request')
 case 'defer':return commit('pass',arg)
 case 'handover':return s.skipped?commit('handover','open'):handover()
 case 'handoff':if(!$('#dialog input[name=hold]:checked'))return;return commit('handover',$('input[name=hold]:checked').value)
 case 'closeStory':return commit('close')
 case 'replay':return Pause34.open(true)
 case 'pause34':return Pause34.open()
 case 'retry':return confirmReset(false)
 case 'restart':return Pause34.open(true)
 case 'rewind':return restart(false)
 default:return handleChapter(act,arg,x)
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]')
 if(!b||b.disabled)return
 handle(b.dataset.act).catch(error=>{console.error(error);notify(error.message)})
})
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
dlg.addEventListener('click',e=>{if(e.target===dlg){
 const r=dlg.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
}})
document.addEventListener('change',e=>{
 const k=e.target.dataset.field,id=e.target.id,v=e.target.value
 if(e.target.dataset.part){
  plan[e.target.dataset.part]=v;drawPlan();$('#'+id).focus({preventScroll:true});play('chalk')
 }else if(id==='reference'){
  referencePlan=Number(v);laterResults()
 }else if(k){
  draft[k]=v
  redrawEditor()
  $('#choose-'+k).focus({preventScroll:true})
  play('edit')
 }else if(['priority','staff','compare'].includes(id)){
  if(id==='staff')staff=Number(v)
  if(id==='priority')priority=v
  if(id==='compare')compare=v
  redrawResults()
 }else if(id==='reduce'){
  reduce=e.target.checked;document.body.classList.toggle('reduce',reduce);safeStorage.put('wh-reduce',String(reduce))
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='volume'){
  level=Number(e.target.value)/100
  window.HarborSound?.volume(level)
  safeStorage.put('wh-volume',level)
 }
})
function boot(){
 // Choose one version for all three records. An empty hand is meaningful.
 if(!safeStorage.get('wh-imported-34')){
  const coast=v=>'works-here:coast:'+v, shore=v=>'works-here:shore:'+v
  const current=[storeKey,shore('34'),'wh-hand-'+storeKey]
  if(current.every(k=>safeStorage.get(k)===null)){
   const version=['33','32','31','30','21','2'].find(v=>safeStorage.get(shore(v))||safeStorage.get(coast(v)))
   if(version){
    const old=coast(version), keys=[old,shore(version),'wh-hand-'+old]
    keys.forEach((key,i)=>{
     const value=safeStorage.get(key)
     if(value!==null)safeStorage.put(current[i],i===2?value.replace(old+'|',storeKey+'|'):value)
    })
   }
  }
  safeStorage.put('wh-imported-34','1')
 }
 const data=safeStorage.get(storeKey)??safeStorage.get('works-here:chapter-1:desk-v1')
 if(data)try{resumeProgress(data)}catch{notify('Could not read this save. Opening a fresh desk.')}
 const r=safeStorage.get('wh-reduce')
 if(r!==null)reduce=r==='true'
 level=Number(safeStorage.get('wh-volume')??0.55)
 document.body.classList.toggle('reduce',reduce)
 document.body.classList.toggle('guidePins',safeStorage.get('wh-pins')==='yes')
 $('#mark').innerHTML=chop()
 render()
 if(typeof checkImport==='function')checkImport()
}
boot()
