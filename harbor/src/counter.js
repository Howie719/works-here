// One continuous 3D space. No scene geometry owns a claim.
let port=null,walking=true,lastScene=''
const stage=$('#harbor')
const unloaded=who=>passage?['archive','locked','sailed','carried','iced','stored'].includes(passage.status[who]):s[who]==='stored'
const flag3=()=>({
 ...fieldFlags(),
 doorNote:passage?null:doorInk(s),
 minEmpty:unloaded('min'),leungEmpty:unloaded('leung'),
 hold:!passage&&protectedNow(s),dry:passage?.chapter===2&&passage.dry>passage.t,
 station:s.lock.S?(s.leung==='walking'?'RESERVED':'STORED'):s.live.route==='cross'?'8 MIN WALK':'UNLINKED',
 night:s.night,round:passage?.round||1,yan:!s.departed&&!s.cover,mei:s.cover,
 leung:passage?passage.chapter===2||passage.round===2:['online','waiting'].includes(s.leung),
 printed:passage?passage.chapter===2?passage.phase!=='draft':passage.checked:!!s.book,
 stored:passage?passage.chapter===2?!!passage.slot:!!passage.lock.F:!!s.lock.M,
 reduce
})
function portAction(key){
 const b=$('#main .work [data-act="'+key+'"]')
 if(b&&!b.disabled){b.click();return}
 if(['receipt','sources','ledger','field','versions','guide'].includes(key))handle(key)
 else showPage()
}
function showPage(){
 const v=passage?Passage.view(passage):null
 const head=v?descriptionOf(passage):title(s.live)
 dialog('edition',head,(v?chapterSheet(v):ruleSheet())+(v?fieldSheet(v):counterNote())+
  row((v?passage.phase==='draft':s.stage==='update'||s.stage==='draft')?(v?action('compose','Borrow & test'):s.night===1?'':editorButton()):'')+row(goBack()),'In use here / '+(v?.edition||s.edition))
 play('hand')
}
function targetsFor(v,f){
 const a=[],c=passage?.chapter||1,first=c===1,dock=c===2
 const add=(id,name,point,size,cam,info,verb,go,hit)=>a.push({id,name,point,size,cam,info,verb,go,hit})
 const editing=first?(s.stage==='draft'||s.stage==='update'):passage.phase==='draft'
 const choice=first?s.stage==='update'?'update':s.night===1?'learn':'edit':'compose'
 const press=first&&!s.skipped&&s.stage==='live'&&!s.book&&(!s.prepared||s.prepared==='roller')
 const task=press?'crank':editing?choice:first&&s.book?'receipt':first?'sources':'field'
 add('press',first?'Slip printer':dock?'Gate tags':'Carbon press',[-1.56,1.49,2.05],[.89,1.6,.81],[-.38,1.46,3.4,-1.61,1.23,2.09],
   first?f.printed?'M-017 · Offline original.':s.prepared&&s.prepared!=='roller'?'The book is open at the other end of the counter.':'The paper feed has a hand crank.':dock?'Check the departures against the line.':'Two desks use the same numbers.',
   press?'Print slip · +1 min':editing?choice==='update'?'City update':choice==='learn'?'Try Mei’s slip':'Borrow a rule':first?!s.book?'Current rules':'Read M-017':sheetName(),()=>press?playHere('crank'):portAction(task),[-1.62,.82,2.06])
 const taskAt=(...actions)=>actions.map(k=>$('#main .work [data-act="'+k+'"]')).find(el=>el&&!el.disabled)
 const verb=b=>{
  if(b.dataset.act==='check'&&first&&s.night===1)return 'Check & store · +3 min'
  return b.textContent.trim().replace('+',' · +')
 }
 const speak=(who,whois)=>{
  const person=v?.people.find(p=>p.id===who)
  const msg=person?.quote||(who==='min'?s.night===1?s.book?lines.pending:lines.one:s.night===2?lines.returned:lines.early:lines.leung)
  const hold=first&&who==='min'&&s.book
  dialog('person',names[who],'<div class="lastWords"><p>'+ (person?msg:'“'+msg+'”')+'</p></div>'+
   note(person?person.status+' · '+person.role:who==='min'?s.min==='stored'?'Her trays are in Market 04.':'Counter check by 23:30.':who==='leung'?'He needs a locker by 23:40.':'')+
   row((hold?btn('receipt','Unfold M-017','secondary','receipt'):!first?btn('field',sheetName(),'secondary','book'):'')+goBack()),whois)
 }
 const talk=first?taskAt('ask'):dock?(passage.queue[0]==='min'&&taskAt('do-swap','do-ice','do-return')):taskAt('do-trace','do-lockmin','do-passmin')
 const cart=dock?(passage.queue[0]==='leung'&&taskAt('do-swap','do-ice','do-return')):taskAt('do-lockleung','do-passleung')
 const help=dock?taskAt('do-carry','do-relief'):taskAt('do-lockmei','do-passmei')
 if(!v||v.people.some(person=>person.id==='min'))add('min','Ah Min',[-.94,1.62,.39],[.62,1.84,.72],[-.37,1.56,1.58,-1.23,1.32,.33],first?f.minEmpty?'Stored · Market 04':'Prawn trays · Stall 07':dock?'See her sailing mark.':'She recognises the chipped M.',talk?verb(talk):first&&s.book?'Read M-017':'Her request',()=>talk?talk.click():first&&s.book?portAction('receipt'):speak('min','Stall 07'),[-1.24,.94,.33])
 if(f.leung)add('leung','Mr Leung',[1.39,1.72,-1.14],[.85,1.95,1.54],[.1,1.48,.8,1.1,1.15,-1.14],'Packing yard · one cart.',cart?verb(cart):'His request',()=>cart?cart.click():speak('leung','Packing yard'),[1.09,.91,-.9])
 if(!first&&((c===3&&f.round===1)||dock))add('mei','Mei',dock?[-1.38,1.84,-1.61]:[1.64,1.68,.28],[.65,1.83,.61],dock?[-.43,1.5,-.19,-1.59,1.33,-1.61]:[.52,1.48,1.65,1.4,1.29,.24],dock?'One pair of hands between stall and ramp.':'The print came through twice.',help?verb(help):sheetName(),()=>help?help.click():portAction('field'),dock?[-1.64,.9,-1.6]:[1.4,.91,.3])
 if(first){
  const helper=taskAt('call')
  const on=f.yan?'Yan':f.mei?'Mei':'Duty desk'
  const caption=f.yan?'Book here until '+clock(s.until)+'.':f.mei?'Holding the counter book.':'Yan left at '+clock(s.until)+'.'
  add('clerk',on,[-2.61,1.87,-.93],[.72,1.72,.79],[-.94,1.58,-.34,-2.72,1.33,-.94],
   caption,helper?verb(helper):'Read the book',()=>helper?helper.click():noteOnDoor(),[-2.73,.98,-.94])
  a.at(-1).unmarked=true
 }
 if(c<3){
  const able=first?taskAt('check','call','handover','closeStory','book-M'):taskAt('do-load','do-gate','do-next')
  const slot=v?v.slots[0].status:$('#main .stat span').textContent
  add('locker',dock?'Dock 08':'Market 04',[1.97,1.65,.76],[2.46,3.55,1.95],[.33,1.57,2.31,2.32,1.65,-.06],
   slot+(first?' · '+(s.cover?'Mei at the desk.':s.departed?'Yan has gone.':'Yan until '+clock(s.until)+'.'):' · Dry for 3 min after pickup.'),
   able?verb(able):f.stored?'Ledger':first?'View rules':'Tide sheet',()=>able?able.click():f.stored?ledger():first?showPage():fieldDialog(),[2.71,1.7,-.16])
 }else {
  const run=taskAt('do-call','do-scan','do-split','do-file','do-next','do-finish')
  add('tower','Exchange',[2.9,2.36,-.85],[2.6,3.4,2.8],[.65,1.61,1.63,2.74,1.84,-.75],'Print runs and retransmissions.',run?verb(run):'Inspect slips',()=>run?run.click():fieldDialog(),[3.35,1.67,-.8])
 }
 const station=taskAt('book-S','arrival')
 if(first)add('station','Station 12',[1.31,2.38,-3.64],[1.42,2.29,.21],[.29,1.64,-1.85,1.26,1.97,-3.63],
  s.arrival?'Mr Leung · '+(s.leung==='stored'?'stored at ':'due at ')+clock(s.arrival):s.live.route==='cross'?'8 min on foot after booking.':'Unlinked · needs Both lockers.',
  station?verb(station):'View rules',()=>station?station.click():showPage(),[1.33,1.11,-3.68])
 add('bay',dock?'Sailings':first?'Ferry kiosk':'Harbor',[0,.46,-6.23],[5.8,2.4,1],[0,1.65,-5.11,0,.27,-15],
  first?'The ferry uses a hand roller.':dock?'One locker for both sailings.':'Each copy keeps a history.',
  first?'Rule sources':dock?'Tide sheet':'Page history',()=>portAction(first?'sources':dock?'field':'versions'),[0,.68,-6.43])
 return moreTargets(a,f)
}
// The work in hand, the dock map and an object close-up never compete for space.
function foldWork(fold,focus=false){
 const button=$('[data-where=orders]')
 document.body.classList.toggle('folded',fold)
 button.setAttribute('aria-expanded',!fold)
 button.setAttribute('aria-label',fold?'Show requests (Q)':'Look around (Q)')
 button.innerHTML=fold?brush('notes',24)+'<span>Requests</span>':reach22('look')
 port?.invalidate()
 if(focus)(fold?button:$('#desk')).focus({preventScroll:true})
}
function mapOpen(show){
 if($('#places').hidden===show)port?.invalidate()
 $('#places').hidden=!show
 $('#watch').setAttribute('aria-expanded',show)
}
function toggleWork(){
 const folded=document.body.classList.contains('folded')
 if(folded&&task?.pick)port?.frame('tray')
 else if(folded&&stage.classList.contains('near'))port?.home()
 mapOpen(false);foldWork(!folded,true)
}
function drawPort(v,panel,focus){
 const cardFocus=document.activeElement?.matches('.paperPin:focus-visible')?document.activeElement.dataset.point:null
 const first=!passage,stageName=passage?.phase||s.stage,one=first&&s.night===1
 task=makeTask(v,panel)
 if(task)panel=fieldMarkup()
 const mode=task?'solo':stageName==='live'?first?'orders':'decide':['draft','update'].includes(stageName)?first?'brief':'brief2':stageName==='end'?'finish':'review'
 const chapter=passage?.chapter||1,edition=v?.edition||s.edition
 const sceneId=chapter+'/'+(passage?.round||s.night)
 const at=v?.location||'Salt Pier'
 const round=passage?.round||s.night
 const branchName=branch?'<div class="copyName">Copy · '+escapeText(branch.chain.at(-1)[2]||'Unsigned')+btn('home','Original game','text','back')+'</div>':''
 const place=first?('Market 04 · '+(s.lock.M?'Stored':protectedNow(s)?'Held':'1 free')):v.slots[0].label+' · '+v.slots[0].status
 const duty=first?s.cover?'Mei':s.departed?'Desk empty':'Yan to '+clock(s.until):passage.chapter===2?(passage.bag?'Ice × 1':'No ice'):'Dock 08 · '+v.slots[1].status
 $('#watch').setAttribute('aria-label',[at,'Shift '+round,v?.time||clock(s.time),place,duty].join(' · '))
 $('#watch').dataset.site=chapter
 $('#clockRail').innerHTML='<span class="now"><time>'+(v?.time||clock(s.time))+'</time><span class="hours"><b class="night">'+(first?'Night ':'Shift ')+'0'+round+'</b><span>'+(branch?'<b class="copyMark">COPY</b> ':'')+at+'</span></span></span>'+
 '<span class="where">'+place+' <i></i> '+duty+icon('down',14)+'</span>'
 document.title='Works Here 3.0 • '+titles[chapter]+' / Salt Pier 3D'
 document.body.classList.toggle('opening',first&&s.night===1&&s.stage==='draft')
 document.body.dataset.mode=mode
 $('#main').innerHTML='<section id="places" class="rail" hidden>'+branchName+label('0'+chapter+' / '+titles[chapter])+
 statusBar(v)+(v?btn('field',sheetName(),'text','book'):'')+
 '<button data-where="rules" class="ticket">'+icon('receipt',18)+'<span>'+(v?descriptionOf(passage):title(s.live))+'</span> '+edition+icon('more',14)+'</button>'+
 '<button data-where="map" class="quiet">Walking controls</button></section>'+
 '<div id="desk" tabindex="-1"><section class="work '+mode+'" aria-label="On shift">'+panel+'</section></div>'
 wireRail(v)
 if(mode==='review'&&first&&s.night===1)$('#desk .report li:nth-child(2)')?.remove()
 if(mode==='finish'&&passage){
  const end=$('#desk .lastWords')
  if(end){
   const voice=passage.archive?'Ah Min':'Yan'
   end.innerHTML='<b>'+voice+'</b><p>'+(passage.archive?'Keep this half. I know where mine goes.':'T-017? I was testing the stamp.')+'</p>'
  }
 }
 if(mode!=='solo')$('#desk').insertAdjacentHTML('afterbegin','<button class="tuck" data-where="tuck" aria-label="Put the sheet away">'+brush('fold',20)+'</button>')
 $('#watch').setAttribute('aria-expanded','false')
 foldWork(false)
 if(focus)($('#desk .primary')||$('#desk .active button.secondary')||$('#desk')).focus({preventScroll:true})
 $('#desk').scrollTop=0
 if(focus&&document.activeElement?.closest('#desk')&&document.activeElement.matches(':focus-visible')){
  const el=document.activeElement,r=el.getBoundingClientRect(),rect=$('#desk').getBoundingClientRect()
  if(r.bottom>rect.bottom||r.top<rect.top)el.scrollIntoView({block:'nearest'})
 }
 updateSound()
 const f=flag3()
 if(port){
  if(stage.classList.contains('near'))port.home(true)
  port.refresh(chapter,targetsFor(v,f),f)
  const cam=nextView||(task?.pick?'tray':'')
  nextView=''
  if(cam&&task)port.frame(cam,!focus||cam==='min'&&s.matched||cam==='seal'&&hand.seal)
  else if(focus&&lastScene===sceneId)port.frame('')
  else if(!focus)port.home(true)
 }
 foldWork(false)
 if(task?.pick&&cardFocus)stage.querySelector('[data-point="'+cardFocus+'"]')?.focus({preventScroll:true})
 lastScene=sceneId
}
function beginPort(){
 if(!port)port=makeWalk(stage)
 render()
 if(!passage&&s.night===1&&s.stage==='draft')port.frame('min',true)
 port.invalidate()
}
function exploreGuide(){
 dialog('walking','Around the pier','<p class="lead">The shift clock waits while you look. The town keeps moving.</p>'+
 '<p>Drag to look. Tap an object to approach. Only actions marked + min use shift time.</p>'+
 '<div class="terms"><p><b>Clock</b> · Lockers and rules</p><p><b>Eye / Q</b> · Fold or unfold</p><p><b>H</b> · Show labels</p>'+
 '<p><b>W A S D / Esc</b> · Step away</p><p><b>Arrows</b> · Turn &nbsp; <b>Tab</b> · Choose &nbsp; <b>E</b> · Use</p><p><b>Home / R</b> · Entrance</p></div>'+
 row(btn('guide','Shift rules','secondary','info')+goBack()),'Salt Pier / 3D')
}
document.addEventListener('click',e=>{
 const k=e.target.closest('[data-where]')?.dataset.where
 if(k==='watch'){mapOpen($('#places').hidden);if(e.detail===0&&!$('#places').hidden)$('#places button')?.focus({preventScroll:true});return}
 if(!e.target.closest('#places')||k||e.target.closest('button'))mapOpen(false)
 if(k==='map')exploreGuide()
 if(k==='rules')showPage()
 if(k==='reset'){
  port?.home()
  if(!e.detail)$('#desk').focus({preventScroll:true})
  return
 }
 if(k==='orders'||k==='tuck')toggleWork()
 if(k==='full'){
  const change=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
  change.then(()=>dismiss()).catch(()=>notify('Use your browser’s full screen command.'))
 }
 if(e.target.closest('.skip')){
  e.preventDefault();port?.home(true);foldWork(false,true)
 }
})
document.addEventListener('keydown',e=>{
 if(!document.body.classList.contains('walking'))return
 if(dlg.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select'))return
 if(e.key.toLowerCase()==='q'&&!e.repeat)toggleWork()
 if(e.key==='Escape'&&!$('#places').hidden){mapOpen(false);$('#watch').focus();e.stopImmediatePropagation()}
})
document.addEventListener('change',e=>{if(e.target.id==='reduce')port?.invalidate()})
