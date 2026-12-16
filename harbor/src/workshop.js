// A player's unfinished physical gestures sit alongside the ledger. No rehearsal,
// piece of paper or drag operation can quietly claim a locker.
let task=null,openSheet='',hand={},handKey='',nextView=''
const minute=h=>[Math.floor(h/60),h%60].map(x=>String(x).padStart(2,'0')).join(':')
const physicalKey=()=>[s.night,s.stage,s.commands.length,passage?.chapter,passage?.round,passage?.phase,passage?.commands.length].join('/')
const handSlot=()=> 'wh-hand-'+storeKey
function resetHand(clear=true){
 if(clear)safeStorage.put(handSlot(),'')
 handKey='';hand={};nextView=''
}
function syncHand(){
 const key=storeKey+'|'+physicalKey()
 if(handKey===key)return
 const fresh=!handKey
 handKey=key;hand={}
 if(fresh)try{
  const a=JSON.parse(safeStorage.get(handSlot())||'null')
  if(a?.key===key&&a.data&&typeof a.data==='object'){
   hand=a.data
   nextView=passage?.chapter===3&&hand.seen?(hand.pick?'press':'tray'):
    passage?.chapter===2&&hand.seen?'sails':
    hand.step==='carry'?'roller':hand.step?'press':hand.seal?'seal':''
  }
 }catch{}
 else safeStorage.put(handSlot(),'')
}
function gesture(what,sound,cam=''){
 Object.assign(hand,what)
 safeStorage.put(handSlot(),JSON.stringify({key:handKey,data:hand}))
 nextView=cam;clearNotice();play(sound);render(true)
}
function marketStep(){
 if(s.night!==1)return 'later'
 return s.stage==='draft'?(['find','carry','test'].includes(hand.step)?hand.step:'fault'):
   !s.book?'wind':s.lock.M?'done':hand.seal?'lock':'sign'
}
function fieldFlags(){
 const m=marketStep()
 const key=s.night!==3?'gone':s.cover?'desk':hand.pick==='help'||s.published&&s.live.check==='relay'?'picked':s.published||hand.pick?'gone':'hook'
 const method=s.method||s.prepared||hand.ready||null
 const rig={mode:m,collected:!!hand.collected,key,method,sample:s.sample,shelf:!!s.shelf,matched:!!s.matched,gone:!passage&&(s.skipped||['expired','passed'].includes(s.min)),
  fitted:method==='roller'&&(s.night===1||s.taught!=='none')||m==='test',stamped:!!(s.lock.M==='min'||hand.seal||s.matched),linked:s.live.route==='cross'||hand.pick==='paper',hold:protectedNow(s),crank:+!!s.book}
 const f={rig,crank:rig.crank}
 if(passage?.chapter===2){
  const {round,bag,queue,due,t,status,slot,runner,ice,selected}=passage
  f.dock={round,bag,queue,due,t,status,slot,runner,ice,tide:hand.pick?hand.pick==='tide':selected.queue==='tide',relay:selected.turn==='runner'}
 }
 if(passage?.chapter===3)f.tray={round:passage.round,picked:hand.first??null,stacked:!!(hand.stacked||passage.phase!=='draft'),scanned:passage.checked,paired:passage.selected.match==='pair'||!!hand.stacked}
 return f
}
function goal(key,id,label,tip,icon,go,cost=0){
 return {key,id,label,tip,icon,go,cost}
}
function sceneTask(who,line,goals,extra={}){return {who,line,goals,...extra}}
function liveOrder(key,id,label,tip,art,op,arg,cost){
 return goal(key,id,label,tip,art,()=>{nextView=id;commit(op,arg)},cost)
}
function choice(k,id,title,tip,icon,cam=id){
 return goal(k,id,title,tip,icon,()=>gesture({pick:k},'choice',cam))
}
function firstTrial(r,id,title,tip,icon,orders,ask=false){
 let copy=Ledger.apply(s,['publish',r])
 const namesAt=()=>['min','leung'].filter(n=>copy[n]==='stored').length
 for(const act of orders){
  try{copy=Ledger.apply(copy,act)}catch{break}
 }
 if(copy.leung==='walking')copy=Ledger.apply(copy,['wait',copy.arrival-copy.time])
 const both=namesAt()===2
 const storedAt=id=>clock(copy.events.find(e=>e.night===s.night&&e.who===id&&/^(Confirmed and locked|Stock locked)/.test(e.note)).at)
 const line=both?'Ah Min '+storedAt('min')+' · Leung '+storedAt('leung')+'. '+(ask?'Only if she agrees.':copy.cover?'Mei leaves for 5 min.':'Yan checks for 3 min.')+' Leung walks 8 min.':
   (copy.min!=='stored'?'Ah Min has no code. Leung can use 12.':'Leung still needs a locker.')
 return sceneTask('Test run',line,[
  goal('accept',id,title,tip,icon,()=>{nextView=id;priority='leung';commit('publish',{...r})},1),
  goal('undoPick','press','Try another','Nothing booked yet','return',()=>gesture({pick:''},'undo'))],{carry:'test'})
}
function marketDraft(){
 const bookS=['book','S']
 if(s.night===2)return returnTask()
 if(hand.pick==='help')return firstTrial({...sets.mix,check:'relay'},'roller','Use the spare key','Mei takes the book','key',[['call'],bookS,['check']])
 if(hand.pick==='sms')return firstTrial(sets.city,'min','Use phone codes','Ask before changing','reader',[bookS,['ask'],['check']],true)
 return sceneTask('Yan','“I leave at 23:19. Who’ll check her slip?”',[
  choice('help','roller','Borrow a spare key','Mei can take over','key'),
  choice('sms','min','Try a phone code','Ask Ah Min first','reader')],{carry:'old'})
}
function marketLive(){
 if(s.night===2&&s.lock.M==='leung'&&s.min==='paper')return fullDoor()
 const actions=[],min=pending(s.min),cart=s.leung==='online',walking=s.leung==='walking'
 const issue=min?checkIssue(s):'',canCover=min&&s.live.check==='relay'&&!s.cover&&!s.changed&&!s.lock.M&&s.time+5<=30
 const station=cart&&!stationIssue(s)
 const send=liveOrder('station','station','Send the cart','Station 12 · walk 8 min','cart','book','S',1)
 const store=s.night===2&&!Ledger.matchIssue(s)?
  liveOrder('match','seal','Check her slip','Compare with the book','file','match',undefined,checkCost(s)):
  liveOrder('check','locker',s.matched?'Lock the box':s.changed?'Scan her code':'Stamp & store','Market 04 · Ah Min',s.changed?'reader':'file','check',undefined,checkCost(s))
 const help=liveOrder('call','clerk','Give Mei the key','She leaves her stall','key','call',undefined,3)
 const askMin=liveOrder('ask','min','Ask Ah Min','One night only','reader','ask',undefined,willAccept(s)?Math.max(2,26-s.time):2)
 const market=liveOrder('market','leung','Use 04 for Leung',min?'No door left for Ah Min':'No walk · takes this door','cart','book','M',1)
 market.risk=min
 let who='Mr Leung',line='“Where can I leave my cart?”'
 if(canCover)actions.push(help)
 if(station&&(!min||priority==='leung'))actions.push(send)
 if(min&&!issue)actions.push(store)
 if(station&&!actions.includes(send))actions.push(send)
 if(min&&issue&&!canCover&&canAsk(s))actions.push(askMin)
 if(cart&&!marketIssue(s))actions.push(market)
 if(walking){
  const wait=s.arrival-s.time
  const risk=min&&(s.arrival>30||!issue&&s.arrival+checkCost(s)>30||canCover&&s.arrival+5>30||issue&&canAsk(s)&&willAccept(s)&&s.arrival+3>30)
  const meet=liveOrder('arrive','station',min?'Wait for Leung':'Meet the cart',risk?'Too late for Ah Min':'Arrives at '+clock(s.arrival),'cart','wait',wait,wait)
  if(!branch&&s.night===2&&!min){
   meet.label='Wait at the counter'
   actions.push(goal('goMeet32','station','Walk out to meet him','Station shelter · behind the flats','cart',()=>Coast.meetLeung()))
  }
  meet.risk=risk;actions.push(meet)
 }
 const pass=(n)=>goal('pass'+n,n,'Call '+people[n]+' later','No ice tonight','notes',()=>{play('choice');handle('pass-'+n)})
 if(min&&issue&&!canCover&&!canAsk(s))actions.push(pass('min'))
 if(cart&&stationIssue(s)&&marketIssue(s))actions.push(pass('leung'))
 if(canCover){who='Mei';line='“Bring the key. I’ll shut up shop for Yan.”'}
 else if(min&&issue){
  who='Ah Min'
  line=s.asked&&!s.changed?'“No, I’ll miss my bus. Keep the slip.”':s.lock.M?'“Mine says 04. Where does it go now?”':s.night===3&&canAsk(s)&&s.live.intake==='sync'?'“I can borrow a phone at 23:26. Ask me first.”':issue
 }else if(min&&(!cart||actions[0]===store)){
  who=s.changed?'Ah Min':s.cover?'Mei':'Yan'
  line=s.night===2&&s.matched?'“They match. Go ahead.”':s.night===2?'“Let me see the book.”':s.changed?'“Just tonight. Here’s the code.”':walking?'“He’s walking. Ice the prawns?”':'“It matches. Keep 04 for her.”'
 }else if(walking)line='“Almost there. Meet me at the station at '+clock(s.arrival)+'.”'
 else if(cart&&station)line=s.skipped?'“Eight minutes to 12. Can I leave it here?”':s.lock.M?'“Can I walk there by 23:40?”':protectedNow(s)?'“Keep 04 for her. I can walk to Station 12.”':'“I can walk. That leaves 04 for her.”'
 else if(cart&&marketIssue(s))line='“Full? Call me in the morning.”'
 if(min&&cart&&station&&!marketIssue(s)&&!canCover&&priority==='leung'){
  who='Mr Leung'
  line='“04’s free. I could walk and leave it for her.”'
  market.risk=true
  actions.splice(0,actions.length,send,market)
 }
 return sceneTask(who,line,actions.slice(0,2),{carry:min?s.changed?'code':s.cover?'key':'paper':walking?'cart':''})
}
// A boat tag decides the queue. A pair of hands can empty D8 between horns.
function partTest(plan,id,label,part,art,guide,again){
 const preview=passage.chapter===2?rehearseBoats(passage,plan):Passage.trial(passage,plan)
 const talk=guide(preview)
 return sceneTask('Test run',talk,[
  goal('accept',id,label,part,art,()=>{nextView=plan.queue?'sails':id;cross(['publish',plan])},1),
  goal('undoPick',again,'Change it','No time spent','return',()=>gesture({pick:''},'undo',again))],{carry:'test'})
}
// Rehearse the same first move that is printed on the player's ticket.
// In particular, do not silently ask the first cart to give up its place.
function rehearseBoats(source,plan){
 let sim=Passage.apply(source,['publish',plan])
 const events=[]
 while(sim.phase==='live'){
  const move=dockLive(Passage.view(sim),sim).goals[0].key
  const name=names[sim.queue[0]]
  sim=Passage.apply(sim,[move])
  if(move==='load')events.push(name.replace('Mr ','')+' '+minute(sim.t))
  if(move==='relief'||move==='carry')events.push((move==='relief'?'Yan':'Mei')+' frees 08 at '+minute(sim.t))
  if(move==='ice')events.push(name+' uses the last ice')
 }
 const missed=Object.keys(sim.status).find(id=>sim.status[id]==='late')
 return [...events,...(missed?[names[missed]+' misses the boat']:[])].join(' · ')+'.'
}
function dockDraft(){
 const p=passage,early=names[p.first],late=names[p.last]
 const flag=id=>id==='min'?'sun':'wave'
 if(!hand.seen)return sceneTask(late,'“I was first. Was my boat?”',[
  goal('signs','sails','Read the flags','Sun and wave · two boats','boat',()=>gesture({seen:true},'reveal','sails')),
  ...(Coast.has('tides')?[goal('current','sails','Use your tide chart','Rehearse boat order','boat',()=>gesture({seen:true,pick:'tide'},'wind','sails'))]:[])],{carry:'cart'})
 if(['tide','line'].includes(hand.pick)){
  const tide=hand.pick==='tide'
  return partTest({queue:hand.pick,turn:'runner'},flag(tide?p.first:p.last),tide?'Use boat tags':'Keep the queue',tide?'Mei’s sailing tags':'Arrival order',flag(tide?p.first:p.last),test=>test,'sails')
 }
 return sceneTask('Mei','“One cold locker. Who goes first?”',[
  choice('tide',flag(p.first),'First boat first',early+' · '+minute(p.due[p.first]),flag(p.first),'sails'),
  choice('line',flag(p.last),'First in line',late+' · '+minute(p.due[p.last]),flag(p.last),'sails')],{carry:'flag'})
}
function laterAction(a,key,id,text,hint,art){
 const cost=parseInt(a.cost)||0
 return goal(key,id,text,hint,art,()=>{nextView=id;cross([a.key])},cost)
}
function dockLive(v,p=passage){
 const first=p.queue[0],waiting=names[first],load=names[p.slot],last=p.events.at(-1)
 const opts=[],act=k=>v.actions.find(a=>a.key===k)
 const include=(key,id,label,tip,art)=>{
  const a=act(key)
  if(a)opts.push(laterAction(a,key,id,label,tip,art))
 }
 const risk=a=>first&&a&&(p.t+parseInt(a.cost)+(p.selected.queue==='line'?1:2)>p.due[first])
 const late=!!risk(act('gate'))
 include('load','locker','Load '+(first==='leung'?'Leung':'Ah Min'),'Door 08 · '+minute(p.due[first]),'cart')
 if(act('swap')){
  include('swap',first,'Ask to swap',names[p.first]+' sails first','cart')
 }
 include('relief','mei','Call Yan','He leaves the counter','key')
 if(!risk(act('carry')))include('carry','mei','Ask Mei to carry','She shuts her stall','key')
 if(!late)include('gate','sails',first?'Wait for 08':'See them off',first?'Pickup + 3 min to dry':load+' on board','boat')
 include('ice','ice','Use the ice','Last bag · straight aboard','ice')
 if(late)include('gate','sails','Wait for 08',waiting+' will miss out','boat')
 if(risk(act('carry')))include('carry','mei','Wait for Mei','The other boat will leave','key')
 include('return',first,'Take it back','Miss this crossing','return')
 for(const o of opts)if((o.key==='gate'&&late)||(o.key==='carry'&&risk(act('carry'))))o.risk=true
 let line=p.slot&&first?load+' has 08. Three minutes to dry after pickup.':p.slot?Object.values(p.status).includes('late')?'“One left behind. See the other off?”':'“Both on ice. There’s the boat.”':
  '“My boat leaves at '+minute(p.due[first])+'. Will my box fit?”'
 if(late)line=opts.some(o=>['ice','carry','relief'].includes(o.key))?'“If we wait, '+waiting+' will miss the boat. Can we free 08?”':'“Too late to load '+waiting+'’s box. We’ll take it back to the ice house.”'
 if(act('relief')&&p.t<p.mei)line=p.round===1?'“Still behind after covering the market. Call Yan or use ice.”':'“Still reopening from that run. Call Yan or use ice.”'
 if(!p.bag)line=line.replace('Call Yan or use ice.', 'Call Yan. We’ve used the ice.')
 if(act('swap'))line='“I’m first, but '+names[p.first]+' sails before me.”'
 if(last?.cause.startsWith('Refusal'))line=last.note
 if(act('return')&&opts.length===1)line='“Ramp’s up. Back to the ice house.”'
 return sceneTask(act('swap')||!p.slot?waiting:'Mei',line,opts.slice(0,2),{carry:first==='min'?'sun':first?'wave':'boat'})
}
function chooseTicket(i){
 const a=hand.first
 if(a==null||a===i)return gesture({first:a===i?null:i,bad:false},a===i?'undo':'lift','tray')
 if(a===0||i===0)return gesture({first:null,bad:true},'reject','tray')
 gesture({first:null,bad:false,stacked:true},'stack','tray')
}
function stampDraft(){
 const p=passage,first=p.round===1,num=first?'017':'018',sample=first&&!p.archive
 if(!hand.seen)return sceneTask(first?'Mei':'Mr Leung',first?'“I hit Send twice. One crate, two slips.”':'“Two loads, three slips. Which one’s a copy?”',[
  goal('tray','tray','Spread the slips','Look at the ink marks','notes',()=>gesture({seen:true},'reveal','tray')),
  ...(Coast.has('press')&&saltGround.register3?[goal('echo','tray','Overlay the slips','Use the overprint trick','notes',()=>gesture({seen:true,first:null,bad:false,stacked:true},'folio','tray'))]:[]),
  ...(s.prepared&&s.method!=='relief'?[goal('reuse','press',({roller:'Use the roller',pen:'Line up the stubs',carbon:'Use the carbon press'})[s.method],'From Market 04','file',reuseTool)]:[])],{carry:'paper'})
 if(!hand.stacked){
  const say=hand.bad?'“Different stamps. Triangle for market, circle for ferry.”':
   hand.first===0&&sample?'“T-017? Yan was testing the market stamp.”':
   hand.first===0?'“Triangle’s the market.”':
   hand.first!=null?'“Same stamp, same number.”':
   '“Find the twins. Tap both or stack them.”'
  return sceneTask('Mei',say,[],{pick:true,carry:'match',number:num,sample})
 }
 if(['shared','city'].includes(hand.pick)){
  const shared=hand.pick==='shared'
  return partTest({match:'pair',credit:hand.pick},'press',shared?'Keep both sheets':'Send to the city',shared?'Mei + Yan · sign twice':'Dispatch · one signature','file',t=>
   t.lines.some(line=>/no door/i.test(line))?'Call Mei first. Only time for one load.':(first?'Only the ferry needs a door. ':'Two separate doors. ')+(shared?'Mei and Yan each keep a copy.':'The city can learn to read both marks.'),'tray')
 }
 return sceneTask('Mei',(sample?'“T-017 is a test print. Just one ferry load. ':first?'“M-017 is closed. Just one ferry load. ':'“One market box and one ferry box. ')+'Who keeps the stamp guide?”',[
  choice('shared','tray','Keep it here','Two local signatures','notes','press'),
  choice('city','tower','Let the city copy','Make it the new rule','reader','press')],{carry:'match'})
}
function stampLive(v){
 const p=passage,a=v.actions,rank={passmei:8,passmin:8,passleung:8}
 const opts=[],first=p.round===1
 const sheet={
  call:['tower','Call Mei back','Last shift’s missing box','reader'],
  scan:['press',p.selected.match==='pair'?'Read the stamps':'Scan numbers',first?(p.archive?'M-017 stays closed':'T-017 is a test'):'Check both 018s','file'],
  split:['tray','Sort by hand','Compare both books','notes'],
  trace:['min','Ask for M-017','She’ll miss her bus','paper'],
  lockmin:['min','Lock M-018','Ah Min · 04 by '+minute(p.due.min),'lock'],
  lockleung:['leung','Lock F-018','Leung · 08 by '+minute(p.due.leung),'lock'],
  lockmei:['mei','Lock F-017','Mei · 08 by '+minute(p.due.mei),'lock'],
  file:['tower',p.selected.credit==='shared'?'Sign both copies':'File with the city',p.selected.credit==='shared'?'Mei + Yan':'Dispatch','file']
 }
 for(const e of [...a].sort((x,y)=>(rank[x.key]||0)-(rank[y.key]||0))){
  const key=e.key,who=key.slice(4)
  const [id,label,tip,art]=sheet[key]||[opts.some(o=>o.id===who)?'tower':who,'Call '+names[who]+' later','No ice · leave a call','notes']
  opts.push(laterAction(e,key,id,label,tip,art))
 }
 const lead=opts[0].key
 const urgent=lead==='lockmin'&&p.t+1===p.due.min&&opts.some(o=>o.key==='lockleung')
 if(urgent){
  const last=opts.find(o=>o.key==='lockleung')
  last.risk=true;last.tip='Ah Min misses her truck'
 }
 const line=urgent?'“My truck leaves at '+minute(p.due.min)+'. Leung has until '+minute(p.due.leung)+'. Can you do mine first?”':
 lead==='call'?'“My box missed the truck. Call me first.”':
 lead.startsWith('pass')?'“Truck’s leaving. Leave a number.”':
 lead==='scan'?'“Same number, different stamps. Try the reader.”':
 lead==='file'?Object.keys(p.due).every(id=>p.status[id]==='stored')?'“All on ice. Leave the next shift a copy.”':'“Mark the missed boxes. Someone will have to call back.”':
 p.conflict&&!p.archive?'“Scanner’s mixed them up. Try both books.”':
 p.conflict?'“Mixed up. Find the original or use the book.”':
 p.witness?'“Chipped M. That’s mine. I’ll take the next bus.”':
 first&&!p.archive?'“T-017 was a test. My two ferry prints only need one door.”':
 first?'“The market slip is old. My two ferry prints only need one door.”':
 '“04 and 08. A key each.”'
 return sceneTask(urgent||p.witness?'Ah Min':first||lead==='call'?'Mei':'Exchange',line,opts.slice(0,2),{carry:'match'})
}
function makeTask(v,panel){
 syncHand();openSheet=panel
 if(!v){
  if(!['update','live','draft'].includes(s.stage))return null
  if(s.night===1)return firstTools()
  return s.stage==='live'?marketLive():marketDraft()
 }
 if(!['draft','live'].includes(passage.phase))return null
 if(passage.chapter===2)return passage.phase==='draft'?dockDraft():dockLive(v)
 return passage.phase==='draft'?stampDraft():stampLive(v)
}
// The paper in the player's hand. Marks are drawn again at HUD scale for low-resolution screens.
Object.assign(strokes,{
 roller:'M6 14Q4 8 10 7L28 6Q37 7 33 18L13 20C6 19 7 6 12 9C17 12 15 21 11 18L9 23L5 27L3 23M8 20L7 30L11 34L18 30L23 34L30 29L31 19M13 24L24 23M14 27L20 27',
 crank:'M9 13C1 12 2 25 9 26Q18 24 15 17L10 14M9 20L23 19L27 8L35 9L35 15L28 15M23 18L27 24L35 24L36 31L24 30L20 24M7 10L8 4M3 14L1 10',
 reader:'M11 3L28 4L30 35L10 36ZM11 10L28 10M12 29L28 29M18 32L21 32M15 16L19 15L19 21L15 21ZM23 16L25 16L25 23L20 23M33 12L37 8M34 17L39 17',
 key:'M20 17Q25 23 33 16C41 6 25 1 21 9L20 15L3 30L8 36L13 31L11 28L14 25L17 28L20 25L18 22L24 18M27 10L29 12',
 cart:'M2 5L8 6L11 29L34 27M13 15L33 12L34 24L14 25L13 15M22 14L23 18M13 30C6 37 22 39 17 31M29 30C23 36 39 38 33 29',
 boat:'M2 21L38 19L32 30L10 30L2 21M8 20L9 12L31 11L33 19M16 12L16 6L25 5L25 11M14 16L16 16M21 15L24 15M3 34Q8 38 14 34Q19 37 25 34Q32 37 36 33',
 ice:'M4 12L22 4L36 11L35 28L19 36L4 29ZM4 12L19 20L36 11M19 20L19 36M11 15L18 11L21 12M26 23L30 17M29 24L32 21',
 sun:'M6 26H36M9 29H31M10 25C6 5 35 5 31 25M20 4V8M5 12L8 15M36 12L32 15M2 21H6M35 21H39',
 wave:'M2 15Q12 2 20 15Q29 25 37 12M2 23Q12 10 20 23Q29 33 37 20M2 31Q12 19 20 30Q29 40 37 27',
 match:'M3 7L17 6L18 31L4 32ZM22 8L36 7L37 30L23 32ZM7 18L11 11L15 18ZM26 15A4 4 0 1 0 34 15A4 4 0 1 0 26 15M9 23L13 23M27 22L32 22',
 jam:'M7 34L7 29M15 34L15 23M23 34L23 29M31 34L31 7M4 5L36 35'
})
function budget(){
 if(!passage){
  const min=s.night===1||pending(s.min)
  return {now:s.time+1380,due:(min?30:40)+1380,who:min?'Ah Min':'Leung'}
 }
 const p=passage,ids=Object.keys(p.due).filter(k=>['queue','locked','unread','ready','held'].includes(p.status[k]))
 const id=ids.sort((a,b)=>p.due[a]-p.due[b])[0]
 return id?{now:p.t,due:p.due[id],who:names[id]}:null
}
// Names are voices. Only the deadline and costs belong to the shift clock.
// Keep both visible even when optional labels are off.
function timeMarks(){
 const b=budget()
 if(!b)return ''
 const left=Math.max(0,b.due-b.now)
 const owner=b.who.replace('Mr ','')
 return '<span class="timeStrip'+(left<=3?' last':'')+'" aria-label="'+owner+' by '+minute(b.due)+', '+left+' minutes left">'+
 (task.who===b.who?'':'<b>'+owner+'</b>')+minute(b.due)+' <i>·</i> '+left+' min</span>'
}
function marketStub22(){
  // Same filed-out nick and low split as the inked die at 04.
  return '<svg viewBox="-29 -7 58 36" width="26" height="20" aria-hidden="true">'+
   '<path fill="currentColor" d="M-26 25L-21 -3L-11 -4L0 10L11 -4L21 -3L23 9L17 12L24 13L26 25H15L13 10L1 23H-2L-13 10L-15 25Z"/></svg><span>017</span>'
}
function heldMark(id){
 // The ticket stays in reach. Passive carry descriptions live under help.
 if(!id)return ''
 const labels={jam:'No signal',roller:'Mei’s copy',paper:'Paper only',sealed:'Stamped',key:'Mei’s key',code:'SMS',old:'No code',test:'Preview',flag:'Sailings',match:passage?.conflict?'Clash':passage?.checked?'Sorted':hand.stacked?'Matched':passage?.debt?'Call due':'To check',cart:'On foot',boat:'Aboard',wave:'Wave',sun:'Sun'}
 if(['paper','sealed','old'].includes(id)&&!passage&&s.book){
  return '<button class="stub22" data-act="receipt" aria-label="Read M-017 · '+labels[id]+'">'+
   marketStub22()+' <i>'+labels[id]+'</i></button>'
 }
 return labels[id]?'<span class="carry22">'+labels[id]+'</span>':''
}
function fieldMarkup(){
 const a=task,voice=escapeText(a.who),line=escapeText(a.line.replace(/^“|”$/g,''))
 const hud='<div class="speech" aria-live="polite" aria-atomic="true" data-voice="'+voice+'">'+
  '<div><h3>'+voice+'</h3>'+timeMarks()+'</div><p>'+line+'</p></div>'
 const button=(g,index)=>{
  const tool={jam:'turn',book:'read',lift:'lift'}[g.key]
  const label=escapeText(g.label),tip=escapeText(g.tip||'')
  const cost=g.cost?'<b class="cost22">+'+g.cost+' min</b>':''
  const consequential=g.risk||['market','station','call','ask','trace','return','leave','repair','accept','watch','tide','line','carry','relief','gate','ice','swap','city','shared'].includes(g.key)||g.key.startsWith('pass')
  const warn=g.risk||g.key==='trace'||g.key==='return'
  const glyph=tool?reach22(tool):brush(strokes[g.icon]?g.icon:'notes',23)
  const classes='move22'+(index?'':' primary')+(warn?' risk':'')+(tool?' tool22':'')+(consequential?' decision':'')
  const help=label+(tip?' · '+tip:'')+(g.cost?' · +'+g.cost+' min':'')
  return '<button class="'+classes+'" data-fieldplay="'+g.key+'" data-site="'+g.id+'" aria-label="'+help+'">'+
    glyph+(tool?'':'<span>'+label+(tip?'<small>'+tip+'</small>':'')+'</span>')+cost+'</button>'
 }
 const acts=a.pick?'<div class="matchLine"><b>'+(hand.first==null?'0':'1')+' / 2</b><span>'+(hand.first==null?(hand.bad?'Try again':'Pair slips'):(hand.first?'F-':a.sample?'T-':'M-')+a.number)+'</span>'+
   (hand.first!=null?'<button class="undoCard" aria-label="Put back" data-fieldplay="putBack">'+brush('return',21)+'</button>':'')+'</div>':a.goals.map(button).join('')
 const more=passage||s.night>1&&s.stage!=='update'?'<button class="fine" data-fieldplay="details" aria-label="Other moves">'+brush('ledger',22)+'</button>':''
 return hud+'<div class="options"><div class="hands">'+(a.pick?'':heldMark(a.carry))+more+'</div>'+acts+'</div>'
}
function sheetDetails(){
 const v=passage?Passage.view(passage):null
 play('page')
 const noteBtn=v?btn('field',sheetName(),'quiet','book'):btn('sources','Rule sources','quiet','book')
 dialog('options',v?v.roundTitle:'At the counter','<section class="work oldActions">'+openSheet+'</section>'+row(noteBtn+btn('dismiss','Back to the street','quiet')),'Other ways to play')
}
function playHere(key){
 if(!task||dlg.open)return
 if(key==='details')return sheetDetails()
 if(key==='putBack'&&task.pick&&hand.first!=null){chooseTicket(hand.first);return}
 if(key==='look'&&task.pick){port?.frame('tray',true);play('page');$('.paperPin:not([hidden])')?.focus({preventScroll:true});return}
 const g=task.goals.find(o=>o.key===key)
 if(!g)return
 try{g.go()}catch(error){play('reject');notify(error.message)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-fieldplay]')
 if(b&&b.isConnected)playHere(b.dataset.fieldplay)
})
function moreTargets(list,f){
 const add=(id,name,spot,info,verb,go)=>{
  const found=list.find(a=>a.id===id)
  if(found)Object.assign(found,spot)
  else list.push({id,name,...spot,info,verb,go})
 }
 if(!passage){
  const rig=rigSpots(f)
  if(s.night>1&&pending(s.min)){
   const min=list.find(o=>o.id==='min')
   min.cam=[-.69,1.46,1.303,-1.05,1.196,.659]
  }
  // Place the prompt beside the torn corner. A marker hovering at the old
  // height hid a bottle on the shelf behind Yan when looking down at the pad.
  const stamp=task?.goals.some(g=>g.key==='stamp'||g.key==='match')
  rig.seal.point=stamp?[-1.933,1.305,.412]:s.book?[-1.87,1.103,-.044]:[-1.999,1.08,.109]
  if(task?.goals.some(g=>g.key==='lift'&&g.id==='press'))rig.press.point=[-1.497,1.001,2.313]
  add('press','Slip printer',rig.press)
  add('seal','Yan’s stamp',rig.seal,'The book belongs at 04.','Read the book',noteOnDoor)
  add('roller','Ferry roller',rig.roller,'Mei’s hand roller prints without a signal.','Who made this?',()=>handle('sources'))
 }else if(passage.chapter===2){
  const d=dockSpots()
  if(task?.goals.some(g=>g.id==='sun'||g.id==='wave')){
   for(const id of ['sun','wave']){
    const x=id==='sun'?-1.89:1.89,ebb=passage.round===2
    const y=ebb?1.08:1.5,z=ebb?-16.45:-13.08
    const spot={point:[x,y+1.07,z],hit:[x,y-.44,z],size:[3.72,2.95,1.6],cam:d.sails.cam}
    add(id,id==='sun'?'Ah Min · Sun':'Leung · Wave',spot,'Check the departure board.','Read sailings',fieldDialog)
   }
  }
  add('sails','Boat tags',d.sails,'Sun for Ah Min. Wave for Leung.','Read sailings',fieldDialog)
  add('ice','Ice bag',d.ice,passage.bag?'Just one bag for both shifts.':'No ice left.','Read sailings',fieldDialog)
 }else{
  const{tray,tickets}=traySpots(innerWidth/innerHeight,passage.round)
  add('tray','Carbon table',tray,'Compare the stamps.','Check the tray',fieldDialog)
  if(task?.pick)tickets.forEach((spot,i)=>{
   const word=i?'Ferry circle':task.sample?'Test triangle':'Market triangle'
   add('slip'+i,word+' '+task.number+' · '+(i+1),spot,word,'Match',()=>chooseTicket(i))
   list.at(-1).card=i
  })
 }
 for(const item of list){
  const g=task?.goals.find(g=>g.id===item.id)
  if(g){
   item.action=g.key;item.unmarked=false
   item.verb=g.label;item.go=()=>playHere(g.key)
  }
  if(task?.pick&&item.id==='tray')item.action='look'
 }
 return f.rig?.gone?list.filter(o=>o.id!=='min'):list
}
