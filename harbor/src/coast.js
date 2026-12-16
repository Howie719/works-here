// The island is independent of the counter's replayable ledger. Visiting a
// door, drawing a map or walking a circuit never consumes a minute of work.
const Coast=(()=>{
 const store='works-here:shore:34'
 const d={mode:'street',view:{},fixes:{},gifts:{},game:{},visits:{},day:1,seen:{},post:[],clock:0,nightfall:0,minute:1090,cityDay:1,boat:{},gate:true,journey:{},salvaged:false,ambient:.85,effects:1}
 let base,walk,page,tool,tid,mode='street',lastPin='',got=false,section='',current=''
 const place=id=>saltPlaces.find(x=>x.id===id),text=escapeText
 const button=(id,t,other='')=>'<button type="button" data-salt="'+id+'" '+other+'>'+t+'</button>'
 const saltName=id=>text(id==='wake'&&sailing()?'Binoculars':place(id)?.name||'Salt Pier')
 const free=()=>mode==='street'&&!dlg.open
 let lastWall=null,lastWrite=0,lastLabel='',gateUntil=0,toss=null,meter=null
 const duration=180,nightOpen=()=>calendar21.open(d.minute),sailing=()=>d.sail<1
 const destBook=()=>passage?passage.chapter===3?'exchange':'dock':s.stage==='end'?'dock':'market'
 const aboard=()=>ferryOn(d.view,d.boat)
 const sea=()=>typeof haven3==='undefined'?null:haven3
 const garden=id=>typeof gardens31Places!=='undefined'&&gardens31Places.some(a=>a[0]===id)
 const isUpper=id=>island33(id)||garden(id)||typeof upper3Places!=='undefined'&&upper3Places.some(a=>a[0]===id)
 const north3=()=>!!passage||s.stage==='end'
 const currentLate=()=>!!passage?.rounds?.some(a=>a.chapter===2&&Object.values(a.status).includes('late'))
 function upper(id,cmd=''){
  return (shoreTide33.has(id)?tide33Action:shoreGrove33.has(id)?grove33Action:garden(id)?gardens31Action:upper3Action)(id,d,{glance,button,showHint,play,saveShore,leavePage,passage,reduce,late:currentLate()},cmd)
 }
 const journey=homecoming3(d,{glance,button,play:(...args)=>play(...args),saveShore,showHint,leavePage,story,activity,settle,shift,openMarket,chart,scope,
  deskView(step){
   // Lean over the same physical counter, then look up without moving the
   // visitor's feet. Dropping the paper always restores their own view.
   const up=step===3
   const a=place('exchange'),c=Math.cos(a.ry),s=Math.sin(a.ry)
   const at=(x,y,z)=>[a.x+c*x+s*z,y,a.z-s*x+c*z]
   walk.lean(at(.093,up?1.51:1.65,up?.942:.993),at(-.013,up?1.316:1.112,-.63),up?40:47)
   page._putDown=()=>walk.lean(null)
  },
  street,checkCart(cost){
   // No walking, clock change, glance or idle wait spends ledger time.
   // The marked action at 12 performs the very same wait as the counter.
   if(!journey.cart()||!nightOpen()||cost!==s.arrival-s.time)return false
   commit('wait',cost)
   return s.leung==='stored'&&s.lock.S==='leung'
  },startFerry(){shift();cross(['start'])},get page(){return page},get active(){return mode==='street'&&!section&&got&&!dlg.open&&d.ashore}})

 function canGo(id){
  return (!d.boat.moving||d.boat.call) && (sailing()?deckPlace(place(id)):true)
 }
 // Record a place only once its working side is visible from the pavement.
 function trace(){
  const {x,z}=d.view
  if(d.boat.moving||!Number.isFinite(x+z))return
  for(const a of saltPlaces){
   if(d.traced[a.id]||!canGo(a.id)||Math.hypot(x-a.x,z-a.z)>Math.max(2.45,(a.reach||0)+.23))continue
   if(!eastSight(x,z,a.x,a.z,d.gate)||!lanternSight(x,z,a.x,a.z)||!saltSight(x,z,a.x,a.z))continue
   if(!island33(a.id)&&x>=100.26&&z>=42&&typeof gardens31Sight==='function'&&!gardens31Sight(x,z,a.x,a.z,d.boat))continue
   if(!island33(a.id)&&x>50&&typeof upper3Sight==='function'&&!upper3Sight(x,z,a.x,a.z,d.boat))continue
   if(a.id==='loft'&&lanternHeight(x,z)<2.9)continue
   d.traced[a.id]=true
  }
 }
 function audio(dt=0){
  if(mode==='shift'||mode==='strait3'||mode==='later3'||muted||!window.HarborSound)return
  const {x,z,yaw}=d.view,b=d.boat,p=ferryPosition(b)
  window.HarborSound.roam({x,z,yaw,dt,minute:d.minute,cityDay:d.cityDay,weather:sky34(d),gate:d.gate,room:mode,rising:d.boat?.moving,boat31:d.boat,speed3:d.boat.manual?Math.abs(d.boat.speed||0):undefined,sail:d.sail,...(aboard()?{deckX:x-p.x,deckZ:z-p.z}:{})})
 }
 function flags(){
  const stamp=performance.now()
  return {...flag3(),exchange32:passage?.phase==='end',closing32:section==='desk32',north3:north3(),marketGuest:marketGuest(),late3:currentLate(),printed:!!s.book,stored:!!s.lock.M,doorNote:doorInk(s),minEmpty:s.min==='stored',leungEmpty:s.leung==='stored',
   gatePulse:Math.max(0,Math.min(1,(gateUntil-stamp)/730)),courtReady:section==='court',courtView:section==='court'?d.view:null,court:toss&&{...toss,elapsed:(stamp-toss.time)/1000}}
 }
 function checkShift(){
  if(branch||mode!=='shift'||passage?.chapter===2||passage?.phase==='end'||!passage&&s.stage==='end'||nightOpen())return true
  seal();return false
 }
 function seal(){
  if(mode!=='shift'||branch||passage?.chapter===2||passage?.phase==='end'||!passage&&s.stage==='end')return
  if(passage){if(dlg.open)dismiss();street();showHint('The tray stays here until seven.',4900);return}
  d.parked={night:s.night,key:physicalKey(),minutes:Math.max(0,30-s.time),day:d.cityDay}
  if(dlg.open){
   d.parked.dialog=dialogName
   if(['editor','test','edit'].includes(dialogName)&&draft)Object.assign(d.parked,{draft:{...draft},compare,priority,staff})
   dismiss()
  }
  street()
  showHint('Shutters down. Saved for 19:00 · No shift minutes spent.',7200)
 }
 function updateTown(force=false){
  d.clerk3=north3();trace();Almanac33.record(d)
  base.classList.toggle('carrying32',!!d.journey.supper)
  base.classList.toggle('openShade32',!!d.journey.umbrella)
  base.classList.toggle('wet32',!!d.journey.wetBag)
  const m=d.minute,daylight=calendar21.daylight(m),progress=Math.floor(d.sail*20)
  const label=[Math.floor(m),d.cityDay,progress,aboard(),sea()?.key(d),d.boat.moving,d.boat.side,d.ashore,mode,d.gate,!!toss,d.view.z>=17].join('/')
  if(!force&&lastLabel===label)return
  lastLabel=label
  base.dataset.time=String(d.clock)
  base.style.setProperty('--sun',daylight.toFixed(3))
  base.style.setProperty('--haze',Math.max(0,1-Math.min(Math.abs(m-376),Math.abs(m-1105))/115).toFixed(3))
  const ticker=$('#whTown')
  ticker.innerHTML=windMark34(weather34(d),m<340||m>=1140)+'<span>'+calendar21.text(m)+'</span>'
  ticker.title=skyName34(weather34(d))+' · '+calendar21.name(m)
  const fly=$('#whTravel')
  let content=''
  if(sailing()){
   content=button('arrival',voyageMark23(progress),'class="voyage" aria-label="Passage and controls"')
  }else if(sea())content=sea().buttons(d)
  else if(aboard()&&!d.boat.moving)content=button('depart','↝')
  if(fly.innerHTML!==content)fly.innerHTML=content
  fly.hidden=!content
  const off=$('#whOff')
  off.textContent=calendar21.text(m)+' town'+(!passage&&s.stage!=='end'?' · 00:00 close':'')
  if(page.hidden||['gate','court'].includes(section))walk?.refresh()
 }
 function pulse(now,dt){
  const gap=lastWall===null?0:Math.max(0,now-lastWall)/1000
  lastWall=now
  const playTime=(!['bag','map','notes','rest','ledger','board'].includes(section)&&!(dlg.open&&['menu','guide','contents','reset','walking','ledger','credits'].includes(dialogName)))
  if(!playTime||document.hidden)return false
  const before=nightOpen(),was=sailing(),atDock=d.boat.moving
  const elapsed=got?Math.min(gap,2):0
  calendar21.step(d,elapsed/3)
  if(was){
   d.voyage=Math.min(duration,d.voyage+elapsed)
   d.sail=d.voyage/duration
   if(!sailing()){
    play('ferry');move()
    if(section==='arrival')leavePage()
    showHint('The gangway is down.',4400)
    saveShore()
   }else if(!d.started&&d.voyage>12){move();showHint(controls23(),4800)}
  }
  if(was&&d.started&&d.voyage>5&&!$('#whSaid').textContent&&d.voyage<149&&!d.journey.movingIn&&mode==='street'&&!section){
   d.journey.movingIn=true
   if(!d.journey.met&&!d.journey.photo&&!d.journey.home)showHint('First time here. I’ve rented a room on Fish Street. The photo’s in my pocket.',7900)
   saveShore()
  }
  if(atDock){
   const wasAground=d.boat.aground
   ferryTick(elapsed,d.view,d.boat)
   if(!wasAground&&d.boat.aground)play('bumper3')
   if(!d.boat.moving){play('arrive');showHint(sea()?.ports[d.boat.side]?.name||'Salt Pier');saveShore()}
  }
  if(toss&&now-toss.time>1200&&!toss.heard){toss.heard=true;play(toss.hit?'lift':'step');showHint(toss.hit?'In.':'Off the rim.',1050)}
  if(toss&&now-toss.time>2650){toss=null;$('#whShoot').disabled=false}
  if(before&&!nightOpen())seal()
  if(!before&&nightOpen()&&section==='closed') {leavePage();showHint('Shutters up.')}
  if(mode==='street'&&!sailing()&&!atDock)journey.approach()
  if(now-lastWrite>4700){lastWrite=now;saveShore()}
  updateTown()
  if(mode!=='street'&&mode!=='shift')audio(dt)
  return !!atDock
 }
 function rest(until){
  const n=calendar21.until(d,until)
  calendar21.step(d,n-d.minute%1);leavePage();saveShore();updateTown(true)
  audio();walk.refresh()
 }
 function settle(){
  if(sailing())return incoming()
  sheet('rest','Sit until…','<div class="waitHours34">'+almanac34(d,button)+'</div>','Day '+d.cityDay+'   /   '+calendar21.text(d.minute),'times34')
 }
 function incoming(){
  glance('arrival',controls23(),button('map',reach22('map'),'aria-label="Deck plan"')+'<span class="eta23">'+Math.max(1,Math.ceil((duration-d.voyage)/60))+' min</span>')
 }
 function notebook(){
  const minLeft=Math.max(0,30-s.time)
  const entry=passage?text(Passage.view(passage).time)+' · '+text(passage.phase):s.stage==='end'?'Market pages filed. Ferry 08 is taking over.':(s.book?'M-017 · '+(s.matched?'checked':'paper issued'):'No ticket issued')+' · '+(s.lock.M?'04 is occupied':protectedNow(s)?'04 held':'04 available')+'<br>'+minLeft+' shift minutes to the bus.'
  sheet('ledger','In the margins','<p>'+text(journey.remember())+'</p><p>'+entry+'</p><p class="whFine">Town · '+calendar21.text(d.minute)+' / Market shutters 19:00–24:00. Only work costs shift time. Closing saves your place.</p>'+button('map','Street plan'),status(),'whTale')
 }
 function openMarket(){
  if(nightOpen())return shift()
  glance('closed',d.parked?'19:00  ·  Your work is safe.':'19:00 – 24:00',restMark23(button,'evening','19:00'))
 }
 function gateWork(){
  if(d.salvaged)return journey.salvage()
  walk.halt();move();showHint('');section='gate'
  page.className='cord23';page.hidden=false;base.classList.add('holding')
  page.setAttribute('aria-label','Sling and pulleys');page.dataset.spot='gate'
  playCord23(d,page,walk,saveShore,leavePage,showHint,ms=>{gateUntil=performance.now()+ms})
 }

 function saveShore(){
  if(Pause34.restarting)return
  safeStorage.put(store,JSON.stringify(walk?.posture?{...d,view:{...d.view,...walk.posture}}:d))
  if(!localOK&&base)$('#whSave').hidden=false
 }
 function showHint(t,hold=4700){
  clearTimeout(tid);$('#whSaid').textContent=t
  tid=setTimeout(()=>{$('#whSaid').textContent=''},hold)
 }
 function move(){
  base.classList.remove('boarding')
  if(!d.started){d.started=true;saveShore()}
 }

 function status(){
  return passage?passage.phase==='end'?'Closed ledger':(passage.chapter===2?'Ferry':'Exchange')+' · '+passage.round:s.stage==='end'?'The ferry is boarding':'Market · night '+s.night
 }
 function marketGuest(){return nightOpen()&&!s.skipped&&!passage&&s.stage!=='end'&&!['expired','passed','stored'].includes(s.min)}
 function pin(a,walking){
  const el=$('#whPin')
  if(!a||walking||section==='spy'||section==='court'||base.classList.contains('boarding')||!page.hidden){el.hidden=true;lastPin='';return}
  const shutter=a.id==='boil'&&(d.minute<300||d.minute>=1100)
  const pinKey=a.id+(islandIcon33(a.id,d)||'')+Number(!!a.atPerson3)+(shutter?'Shutter':'')+(a.id==='market'&&marketGuest()?'Guest':'')+(north3()?'North':'')+(d.journey.cartReady?'Cart':'')+(d.journey.atShelter?'At':'')
  if(lastPin!==pinKey){
   const name=a.id==='wake'&&sailing()?'Binoculars':a.id==='mei'&&!north3()?'Mei':a.id==='dock'&&north3()&&a.atPerson3?'Mei at North Quay':a.id==='market'&&marketGuest()?'Ah Min':a.name
   const icon=islandIcon33(a.id,d)||({rings34:'touch',bowls34:'touch',mugs34:'touch',market:marketGuest()?'talk':'read',busker:'talk',mei:north3()?'touch':'talk',sleep:'talk',wake:'look',light:'touch',flat32:'gate',noodles32:'take',back32:'look',shelter32:d.journey.cartReady&&!d.journey.atShelter?'talk':'look',station32:d.journey.cartReady&&d.journey.atShelter?'talk':'read',loweye:'look',loft:'look',shelf:'read',exchange:'read',press:'read',boarding:'gate',gate:'turn',loom:'turn',foundry:'turn',radio:'slide',tides:'touch',oldseat:'look',boil:shutter?'look':'talk',returner:'turn',dryroom:'look',ridge:'look',switchback:'turn',film3:'turn',basin3:'turn',eaves3:'take',measure3:'turn',mist31:'turn',folio31:'read',bowl31:'turn',bay31:'touch',dock:north3()&&a.atPerson3?'talk':'read'})[a.id]
   el.setAttribute('aria-label',shutter?'Read opening hours':name)
   el.innerHTML=reach22(icon);el.classList.toggle('speaker3',icon==='talk');el.dataset.salt='at-'+a.id;lastPin=pinKey
  }
  el.hidden=false
  let [x,y,z]=a.screen
  if(el.classList.contains('speaker3')){
   x+=(x>innerWidth*.63?-1:1)*Math.min(155,Math.max(45,innerHeight*.194/z))
   y-=Math.min(212,innerHeight*.32/z)
  }
  el.style.left=Math.max(el.offsetWidth*.51+6,Math.min(innerWidth-el.offsetWidth*.51-6,x))+'px'
  el.style.top=Math.max(74,Math.min(innerHeight-96,y+(el.classList.contains('speaker3')?0:Math.min(34,92/(z+.26)))))+'px'
 }
 function ready(gl){
  base.dataset.time=String(d.clock)
  if(got)return
  got=true;base.dataset.graphics=gl?'webgl':'cpu';base.classList.add('loaded')
  if((d.mode==='shift'||branch)&&!dlg.open){
   if(branch||!sailing()&&Math.hypot(d.view.x-place(destBook()).x,d.view.z-place(destBook()).z)<5)shift()
   else street()
  }
  updateTown(true)
  if(d.lastRoom==='radio'&&d.game?.radio?.window3==null)d.lastRoom=''
  if(!sailing()&&d.mode==='street'&&d.lastRoom&&['tides','radio','foundry','strait3','later3'].includes(d.lastRoom)&&!dlg.open)activity(d.lastRoom)
 }
 function syncAudio(){
  const btn=$('#whSound')
  if(!btn)return
  btn.innerHTML=brush(muted?'mute':'sound',25)
  btn.title=muted?'Enable sound':'Mute sound'
  btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(!muted))
 }
 function layer(name){
  mode=name;const a=name==='street',b=name==='shift'
  document.body.classList.toggle('walking',b);document.body.classList.toggle('onCoast',!b)
  $('#toQuay').hidden=!b;$('#toQuay').innerHTML=reach22('gate');$('#toQuay').setAttribute('aria-label',branch?'Return to original':'Return to street')
  base.hidden=!a;$('#whActivity').hidden=a||b
  if(base)syncAudio()
  if(a){document.title='Works Here 3.4 • One Ferry Late';syncAudio()}
 }
 function leavePage(restore=true){
  if(section==='court'){toss=null;$('#whCourt').hidden=true;meter=null;Object.assign(d.view,courtLook);courtLook=null}
  page._putDown?.();delete page._putDown
  page.setAttribute('aria-modal','true');page.removeAttribute('tabindex')
  if(section==='spy'){base.classList.remove('spy','seated');walk.zoom(false);showHint('')}
  section='';page.hidden=true;page.replaceChildren();base.classList.remove('holding')
  if(restore)$('#whEyes').focus({preventScroll:true})
  walk?.refresh()
 }
 function sheet(key,title,contents,caption='',style=''){
  if(section&&key!==section)leavePage(false)
  walk.halt();move();showHint('');section=key
  page.className=style;page.hidden=false;base.classList.add('holding')
  page.innerHTML='<section class="whLeaf"><header>'+button('back','×','aria-label="Put down" class="whClose"')+'<small>'+caption+'</small><h2>'+title+'</h2></header>'+contents+'</section>'
  page.setAttribute('aria-label',title)
  page.removeAttribute('tabindex');page.scrollTop=0;page.dataset.spot=current
  page.querySelector('.whClose').focus({preventScroll:true})
  walk.refresh()
 }
 // A short line at hand height. No panel; the first movement releases the object.
 function glance(key,line,actions='',object=''){
  if(section&&section!==key)leavePage(false)
  walk.halt();move();showHint('');section=key
  page.className='glance23'+(object?' inHand23':'')
  page.hidden=false;base.classList.add('holding')
  page.dataset.spot=current
  page.setAttribute('aria-modal','false')
  page.setAttribute('aria-label',line||'In hand')
  page.innerHTML=object+'<div class="handbar23"><p role="status">'+text(line)+'</p><div>'+actions+button('back','×','class="release23" aria-label="Put down"')+'</div></div>'
  page.scrollTop=0
  page.tabIndex=-1;page.focus({preventScroll:true})
  walk.refresh()
 }
 function menuPage(settings=false){
  sheet('bag',settings?'Settings':'Pocket',wallet34(d,button,sailing(),settings),'','wallet34'+(settings?' tuning34':''))
 }
 function chart(){
  Almanac33.record(d);saveShore()
  sheet('map',sailing()?'Passenger deck':'Salt Pier',coastChart(d,sailing()),'','whChart23')
  bindChart23(page,d,saveShore,play)
 }

 function street(){
  layer('street');d.mode='street';d.lastRoom='';leavePage();walk.refresh();audio();updateTown(true);saveShore()
 }
 function shift(practice=false){
  if(!walk||sailing())return
  if(!practice&&!branch&&!nightOpen()&&(passage?.chapter===3&&passage.phase!=='end'||!passage&&s.stage!=='end'))return openMarket()
  const parked=d.parked
  if(parked&&!practice&&!branch&&!passage)delete d.parked
  move();walk.halt();leavePage(false);layer('shift')
  d.mode='shift';d.lastRoom='';saveShore()
  beginPort();updateTown(true)
  if(parked?.key===physicalKey()&&!branch&&!practice){
   if(parked.dialog==='bench'&&hand.bench)seeBench(hand.bench)
   else if(parked.draft){draft={...parked.draft};compare=parked.compare;priority=parked.priority;staff=parked.staff;trialKey='';startEdit(false)}
  }
  if(!dlg.open)$('#harbor canvas')?.focus({preventScroll:true})
 }
 function transfer(op){
  if(!walk||mode!=='shift'||branch)return
  if(d.journey.cartReady&&!journey.cart()){
   d.journey.cartReady=false
   if(!d.journey.cartArrived){delete d.journey.atShelter;delete d.journey.cartSeen}
   saveShore()
  }
  if(!['skipShift','handover','close','start','next','finish'].includes(op))return
  d.day++
  if(op==='handover'||op==='skipShift'){calendar21.step(d,calendar21.until(d,1140)-d.minute%1)}
  if(op==='start'&&Math.hypot(d.view.x-place('dock').x,d.view.z-place('dock').z)>5){
   street();showHint(journey.remember(),6800);return
  }
  if(op==='start'||op==='next'&&passage?.chapter===2){saveShore();return}
  if(op==='finish'){saveShore();return}
  if(op==='close'){saveShore();return}
  street()
  let addr=passage?.chapter===2?'dock':passage?.chapter===3?'exchange':'market'
  if(op==='next'&&passage?.chapter===3&&!d.journey.crossed)return journey.between()
  showHint((op==='skipShift'||op==='handover')?journey.handover():addr==='dock'?'Along the jetty, the first cart is moving.':'Two piles of slips. The same number on top.',6100)
 }
 function continueToDock(){
  if(branch||!walk)return cross(['start'])
  street();showHint(journey.remember(),6800)
 }
 function exitDuty(){
  if(branch){handle('home').then(()=>street());return}
  street()
  if(passage?.phase==='end')return journey.envelope()
  if(s.stage==='end'&&!passage){showHint(journey.remember(),6500);return}
  showHint(status())
 }
 function publish(key,name,detail){
  const item={key,name:String(name).slice(0,80),detail:String(detail).slice(0,350),day:d.day}
  const prior=d.gifts[key]
  d.gifts[key]=item
  if(prior?.detail!==item.detail||prior?.name!==item.name)d.post=[item,...d.post].slice(0,160)
  d.day++;saveShore()
 }
 function activity(id){
  walk.halt();leavePage(false);layer(id)
  const host=$('#whActivity')
  d.mode='street';d.lastRoom=id;saveShore()
  const prior=d.gifts[id]
  tool={id}
  function exit(){
   if(tool?.id!==id)return
   const t=tool;tool=null;t.clean?.();host.replaceChildren();street()
   if(id==='strait3'||id==='later3'||id==='tides')return journey.back(id,prior)
   if(d.gifts[id]&&d.gifts[id]!==prior)showHint('On the line outside   ·   '+d.gifts[id].name)
  }
  try{
   const run=id==='strait3'||id==='later3'?mountReturn3:({foundry:mountFoundry,tides:mountTides,radio:mountWire}[id]||mountArcade)
   tool.clean=run(host,{id,shore:d,complete:()=>journey.complete(id),get minute(){return d.minute},get cityDay(){return d.cityDay},data:d.game[id]??={},save:saveShore,exit,has:k=>!!d.gifts[k],play,reduce,get muted(){return muted},async sound(){await handle('sound');syncAudio();return !muted},level:level*d.effects,day:d.day,publish:(name,detail)=>publish(id,name,detail)})
  }catch(err){exit();showHint('Could not open this worktable.');console.error(err)}
 }
 function journal(){
  const posts=d.post.map(i=>'<article><small>'+saltName(i.key)+' / '+i.day+'</small><h3>'+text(i.name)+'</h3><p>'+text(i.detail)+'</p>'+'</article>').join('')
  sheet('notes','On loan',posts||'<p>Nothing on the shelf.</p>','Repair Club')
 }
 function enter(id){
  if(!free()||!walk||section)return
  current=id;walk.halt();move()
  d.visits[id]=(d.visits[id]||0)+1;saveShore()
  if(typeof quay34Action==='function'&&quay34Action(id,d,{button,glance,play,saveShore,leavePage,showHint}))return
  if(['foundry','radio','tides','crane','pins','skip','caps'].includes(id))return activity(id)
  if(id==='bench')return scope(true)
  if(id==='wake'&&sailing())return scope()
  if(id==='ridge'||id==='loweye')return scope(false,id)
  if(id==='mei'&&north3())return story('mei')
  if(isUpper(id))return upper(id)
  if(journey.enter(id))return
  if(id==='gate')return gateWork()
  if(id==='boarding'){play('stamp');d.stub=true;saveShore();showHint('Six landings. Board at the end of the pier.');return}
  if(id==='selvedge')return dye()
  if(id==='spin'||id==='loft'||id==='light')return settle()
  if(id==='court')return court()
  
  if(id==='bell')walk.ring()
  if(['loom','cat'].includes(id)&&d.visits[id]===1){
   d.seen[id]=true;walk.kick(id);play(id==='loom'?'wind':'catFlick3')
   showHint((id==='loom'?'Three fish follow. One won’t.':'The cat bats the aerial. Both ears turn at once.')+'')
   saveShore();return
  }
  story(id)
 }
 function story(id,cmd=''){
  saltTales({id,cmd,d,sheet,glance,button,showHint,publish,place,walk,leavePage,saveShore,shift,journal,chart,status})
  saveShore();walk.refresh()
 }
 async function press(k){
  if(!walk)return
  if(k.startsWith('wait34-'))return rest(+k.slice(7))
  if(k.startsWith('quay34-')&&typeof quay34Action==='function')return quay34Action(current,d,{button,glance,play,saveShore,leavePage,showHint},k.slice(7))
  if(k.startsWith('sea3-'))return sea()?.press(k,d,{walk,updateTown,saveShore,showHint,play})
  if(k.startsWith('tide33-')&&shoreTide33.has(current))return upper(current,k.slice(7))
  if(k.startsWith('grove33-')&&shoreGrove33.has(current))return upper(current,k.slice(8))
  if(k.startsWith('gardens-'))return upper(current,k.slice(8))
  if(k.startsWith('upper-'))return upper(current,k.slice(6))
  if(k.startsWith('home-'))return journey.press(k.slice(5))
  if(k.startsWith('rag-')){d.boat.rag=k.slice(4);play('rag');saveShore();leavePage();return}
  if(k.startsWith('at-'))return walk.activate(k.slice(3))
  if(k.startsWith('say-'))return story(current,k.slice(4))
  switch(k){
   case 'begin':move();$('#whEyes').focus({preventScroll:true});return
   case 'map':play('folio');return chart()
   case 'pause34':leavePage();return Pause34.open()
   case 'reset34':return Pause34.open(true)
   case 'settings34':return menuPage(true)
   case 'bag':play('drawer');return menuPage()
   case 'back':play('tuck');return leavePage()
   case 'duty':return notebook()
   case 'arrival':return incoming()
   case 'rest':return settle()
   case 'dawn':return rest(360)
   case 'evening':return rest(1140)
   case 'late':return rest(30)
   case 'glass':$('#whGlass').textContent=walk.magnify()===2?'1×':'2×';play('lift');return
   case 'scope':return scope()
   case 'depart':
    walk.halt()
    if(ferrySail(d.view,d.boat)){play('ferry');updateTown(true);saveShore();walk.refresh()}
    return
   case 'shoot':return shoot()
   case 'down':return leavePage()

   case 'sound':await handle('sound');syncAudio();if(section==='bag')menuPage(true);return
   case 'resail':
    if(sailing()||Math.abs(d.view.x)>10||d.view.z<17.28)return
    leavePage();walk.halt();d.voyage=0;d.sail=0;d.started=false;d.ashore=false
    base.classList.add('boarding');showHint('');lastWall=null;updateTown(true);saveShore();return
   case 'journal':return journal()
   case 'credits':if(finished34())return credits();return
   case 'legacy':resumeProgress(safeStorage.get('works-here:harbor:1'));save();resetHand();return notebook()
   case 'fullscreen':return (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>showHint('Try full screen from your browser.'))

  }
 }
 function key(e){
  if(!free()||!walk||e.ctrlKey||e.altKey||e.metaKey)return
  let k=e.key.toLowerCase()
  if(section==='map'&&k==='escape'&&page._atlasEscape?.()){e.preventDefault();return}
  if(section==='map'&&e.target?.tagName==='INPUT'&&k!=='Tab')return
  if(section==='court'||section==='spy'){
   if(k==='escape'){e.preventDefault();leavePage();return}
   if(k===' '&&section==='court'){e.preventDefault();if(!e.repeat)shoot();return}
   if(section==='spy'&&(k==='e'||base.classList.contains('seated')&&['w','s','a','d'].includes(k))){e.preventDefault();leavePage();return}
   if(k==='m'&&section==='spy')leavePage()
   if(section==='court')return
  }
  if(k==='escape'){
   e.preventDefault()
   if(page.hidden&&d.boat.menu){d.boat.menu=false;updateTown(true);return}
   if(section==='bag'&&page.classList.contains('tuning34'))menuPage()
   else if(!page.hidden)leavePage()
   else menuPage()
   return
  }
  if(k==='m'&&!e.repeat){if(section==='map')leavePage();else chart();return}
  if(!page.hidden&&page.classList.contains('glance23')&&['a','s','d','w','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){
   leavePage();walk.key(e);return
  }
  if(!page.hidden){
   if(k==='e'&&!e.repeat&&page.classList.contains('glance23')&&e.target?.tagName!=='BUTTON'){
    const first=page.querySelector('button:not(.release23)')
    if(first){e.preventDefault();e.stopImmediatePropagation();first.click()}
    return
   }
   if(k==='tab'){
    const all=[...page.querySelectorAll('button,input,[tabindex="0"]')].filter(b=>!b.disabled&&b.getClientRects().length),a=document.activeElement
    if(e.shiftKey&&a===all[0]||!e.shiftKey&&a===all.at(-1)){e.preventDefault();all[e.shiftKey?all.length-1:0].focus()}
   }
   return
  }
  
  walk.key(e)
 }
 function scope(seated=false,point=''){
  leavePage()
  base.classList.toggle('seated',seated)
  $('#whScope').setAttribute('aria-label',seated?'Stand up':'Put down')
  section='spy';$('#whGlass').textContent='2×';walk.halt();base.classList.add('spy');walk.zoom(point||(seated?'seat':true))
  if(seated){showHint('');return}
  if(point==='ridge')showHint(d.boat.darkroom?'There’s the half-floor.':'One window between floors.')
  else if(point==='loweye'&&d.boat.exposed)showHint('On the glass, there was water here.')
  else showHint('')
 }
 function dye(){
  const rag=d.boat.rag
  glance('dye',rag?'A strip still on the mast.':'One free peg.',
    swatch23(button,'blue','Indigo')+swatch23(button,'sun','Sun-bleached')+(rag?button('rag-',reach22('take'),'aria-label="Untie"'):''))
 }
 let courtLook
 function court(){
  const dx=-27.6-d.view.x,dz=-28.5-d.view.z
  if(Math.hypot(dx,dz)<1.70||dx>=-.6){showHint('A little farther back.',2200);return}
  courtLook={pitch:d.view.pitch,yaw:d.view.yaw}
  section='court';walk.halt();d.view.pitch=Math.atan2(1.32,Math.hypot(dx,dz));d.view.yaw=Math.atan2(dx,-dz);walk.refresh()
  $('#whCourt').hidden=false;$('#whShoot').disabled=false
  const paint=t=>{
   if(section!=='court')return
   if(!toss)meter=.5+.5*Math.sin(t*.00294)
   $('#whNeedle').style.left=(meter*100)+'%'
   requestAnimationFrame(paint)
  }
  paint(performance.now())
 }
 function shoot(){
  if(toss||section!=='court')return
  const hit=Math.abs(meter-.5)<.085
  toss={hit,arc:meter,time:performance.now()};play('hand');$('#whShoot').disabled=true
  if(hit){d.baskets=(d.baskets||0)+1;saveShore()}
 }
 async function boot(){
  guide22(safeStorage.get('wh-pins')==='yes')
  try{Object.assign(d,JSON.parse(safeStorage.get(store)||'{}'))}catch{}
  if(!Number.isFinite(d.voyage))d.voyage=d.started||s.commands.length||d.ashore?duration:0
  d.sail=Math.max(0,Math.min(1,d.voyage/duration))
  if(!Number.isFinite(d.minute))d.minute=1090
  if(!d.version&&d.sail===1)d.minute=1150
  const oldWater=!!d.version&&d.version<31&&!d.boat?.water
  if(!d.version||d.version<30)d.salvaged=!!d.gate&&d.windlass?.belt==='cross'&&!!d.windlass.near&&!!d.windlass.far
  const oldStory=!d.version||d.version<32
  d.version=34;d.gate=true;delete d.pennant;delete d.quick
  if(!d.journey||typeof d.journey!=='object')d.journey={}
  if(oldStory){
   const j=d.journey
   // The old ledger is authoritative for orders. An earlier ending means a
   // previous visit, never a promise, a dinner or a conversation with Yan.
   d.journey=Object.fromEntries(['met','heard','work','fold','crossed','sprig'].filter(k=>Object.hasOwn(j,k)).map(k=>[k,j[k]]))
   if(j.gone)d.journey.visitedBreakwater31=true
   if(d.game?.later3)delete d.game.later3
   if(d.lastRoom==='later3')d.lastRoom=''
   if(d.game?.strait3?.done||passage?.chapter===3&&(passage.round>1||passage.phase!=='draft'))d.journey.crossed=true
  }
  if(!journey.cart()&&d.journey.cartReady&&!d.journey.cartArrived){
   delete d.journey.cartReady;delete d.journey.cartSeen;delete d.journey.atShelter
  }
  d.clerk3=north3()
  calendar21.step(d,0)
  for(const key of ['view','fixes','traced','visits','seen','gifts','game','boat'])if(!d[key]||typeof d[key]!=='object')d[key]={}
  if(!Array.isArray(d.post))d.post=[]
  if(d.game.tides&&!d.game.tides.pilot3)d.game.tides.pilot3=true
  if(d.visits)delete d.visits.pennant
  sea()?.restore(d,oldWater)
  document.body.insertAdjacentHTML('beforeend','<section id="salt" aria-label="Salt Pier on foot"><canvas id="whEyes" tabindex="0" aria-label="Harbor. WASD or left thumb to walk. Drag to turn. M map. E to use."></canvas><div id="whInk"></div><div id="whLoading">∿</div>'+
   carryArt32()+
   '<div id="whDeck"><small>SOUTHBOUND   /   3.4</small><strong>Works Here</strong><em>One Ferry Late</em></div>'+
   button('rest','','id="whTown" aria-label="Town clock"')+'<div id="whTravel"></div>'+button('glass','2×','id="whGlass" aria-label="Change magnification"')+button('down','×','id="whScope" aria-label="Put down"')+
   '<div id="whCourt" hidden><div><i id="whNeedle"></i></div>'+button('shoot','<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round"><circle cx="12" cy="20" r="9"/><path d="M5 15l14 10M7 27l10-14M3 20q8 0 9-9M12 29q0-9 9-9M19 9l5-5m0 0h-5m5 0v6"/></svg>','id="whShoot" aria-label="Shoot" aria-keyshortcuts="Space"')+button('down','×','aria-label="Leave court"')+'</div>'+
   '<div id="whNav">'+button('map',reach22('map'),'aria-label="Map (M)"')+button('sound','','id="whSound"')+button('bag',reach22('bag'),'aria-label="Pocket menu" title="Pocket menu (Esc)"')+'</div>'+
   '<div id="whSteps">'+button('begin','Step out ↝')+'<span>'+controls23()+'</span></div>'+
   '<button id="whPin" hidden></button><div id="whSaid" role="status"></div>'+
   '<span id="whSave" hidden>Keep this tab open · storage unavailable</span><div id="whPage" role="dialog" aria-modal="true" aria-label="In your hands" hidden></div></section>'+
   '<div id="whActivity" hidden></div><span id="whOff"></span><button id="toQuay" hidden>Street ↗</button>')
  base=$('#salt');page=$('#whPage');layer('street')
  if(!d.started&&sailing())base.classList.add('boarding')
  $('#toQuay').addEventListener('click',exitDuty)
  base.addEventListener('click',e=>{const b=e.target.closest('[data-salt],[data-quay]');if(b)press(b.dataset.salt||b.dataset.quay);else if(e.target===page)leavePage()})
  // The closing tap is consumed by the overlay, never by what was behind it.
  document.addEventListener('keydown',key)
  document.addEventListener('change',()=>walk?.refresh())
  window.addEventListener('pagehide',saveShore)
  document.addEventListener('visibilitychange',()=>{lastWall=null;if(document.hidden)saveShore()})
  const mix=()=>window.HarborSound.mix(d.ambient,d.effects)
  base.addEventListener('input',e=>{const k=e.target.dataset.mixer;if(k){d[k]=Number(e.target.value)/100;mix();saveShore()}})
  mix()
  walk=await saltWalk($('#whEyes'),d,{move,pulse,flags,canGo,audio,marketGuest,north3,blocked(){},flowing:()=>!!toss||gateUntil>performance.now()||(!reduce&&(section==='grove33'&&typeof grove33Touch!=='undefined'&&performance.now()-(grove33Touch[current]??-1e6)<1250||shoreTide33.has(current)&&typeof tide33Motion!=='undefined'&&Object.values(tide33Motion).some(t=>performance.now()-t<1850))),active:free,still:()=>!page.hidden||section==='court',watching:()=>section==='gate'||section==='desk32'&&!d.journey.yanDone,pin,enter,ready,save:saveShore,
    landed(){saveShore();showHint(d.journey.home?'Fish Street':'Fish Street · My room is past the noodle shop.',4200)},
    observe(id){showHint(saltAside(id,d),4350)}})
 }
 return {boot,transfer,shift,meetLeung:journey.meetLeung,restart:journey.restart,continueToDock,checkShift,onFoot:()=>!!base&&mode!=='shift',restoreSound:()=>{syncAudio();audio()},exit:exitDuty,has:id=>!branch&&!!d.gifts[id],get walk(){return walk}}
})()
