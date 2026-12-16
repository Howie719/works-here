// Deterministic, event-sourced single-player ledger. No UI, audio, or wall clock.
const Ledger=(()=>{
 const {nights,sets,clock,slots,people,baseTicket,equal,isRuleSet,title,nameOf,rules}=Pier
 const clone=x=>JSON.parse(JSON.stringify(x))
 const requireThat=(ok,reason)=>{if(!ok) throw Error(reason)}
 const initial=()=>({night:1,time:14,until:30,live:clone(sets.start),edition:'NM 1.0',published:false,
  min:'waiting',leung:null,stage:'draft',lock:{M:null,S:null},book:null,online:[],events:[],versions:[],shifts:[],commands:[],
  method:null,prepared:null,sample:null,shelf:false,taught:'none',matched:false,explained:false,repaired:false,repairResult:'',skipped:false,
  held:false,cover:false,changed:false,asked:false,work:0,departed:false,arrival:null,adopted:false})
 const methods={
  pen:'Tore off M-017 and marked the matching stub by hand.',
  roller:'Printed M-017 at stall 07.',
  carbon:'Pressed M-017 and its carbon record together.',
  relief:'Yan wrote M-017 in his book and tore off Ah Min’s half.'
 }
 const open=(x)=>['waiting','paper','code','online','walking'].includes(x)
 const protectedNow=s=>s.held&&s.time<=30&&!s.lock.M
 const done=s=>!open(s.min)&&!open(s.leung)
 function log(s,note,who='',cause='',at=s.time){
  const e={night:s.night,at,note,who,cause,edition:s.edition}
  s.events.push(e)
  if(who==='min'&&s.book)s.book.history.push(e)
  if(who==='leung'&&s.online.length)s.online.at(-1).history.push(e)
 }
 function departure(s){
  s.departed=true
  log(s,'Yan left for the pier. The market desk is '+(s.cover?'with Mei.':'unattended.'),'yan','Crew boat timetable')
 }
 function tick(s,minutes,finishing=false){
  for(let i=0;i<minutes;i++){
   s.time++
   if(!s.departed&&s.time>=s.until&&!(finishing&&s.time===s.until))departure(s)
   if(s.arrival===s.time&&s.leung==='walking'){
    s.leung='stored'
    log(s,'Stock locked at Station 12 after an eight-minute walk.','leung','Both lockers · confirmed before departure')
   }
   for(const [id,limit] of [['min',30],['leung',40]]){
    if(open(s[id])&&s.time>limit){
     s[id]='expired'
     const reason=id==='min'?checkIssue(s,true):leungIssue(s,true)
     log(s,'Deadline passed. '+(id==='min'?'The box went back to the stall.':'The cart went back to the yard.'),id,reason||'No action before '+clock(limit))
    }
   }
  }
 }
 function stationIssue(s){
  if(s.live.route!=='cross')return 'Station 12 is outside this page. Link both lockers in the next draft.'
  if(s.lock.S)return 'Station 12 already has a confirmed order.'
  if(s.time+9>40)return 'Booking and walking take nine minutes. The station cutoff was 23:31.'
  return ''
 }
 function marketIssue(s,late=false){
  if(s.lock.M)return 'Market 04 is already taken by '+people[s.lock.M]+'.'
  if(protectedNow(s))return 'Market 04 is set aside for the paper check through 23:30.'
  if(!late&&s.time+1>40)return 'The market booking cutoff was 23:39.'
  return ''
 }
 function leungIssue(s,late=false){
  const m=marketIssue(s,late),b=stationIssue(s)
  return m&&b?m+' '+b:''
 }
 function checkCost(s){return s.matched?0:s.changed?1:s.live.check==='relay'?2:3}
 // Verifying the slip and claiming the door are separate decisions.
 function verificationIssue(s,late){
  if(s.matched)return late?'The slip matched, but no door was locked by 23:30.':''
  if(!s.changed){
   if(s.live.check==='scan')return 'The city scanner needs a code. M-017 only has a written number.'
   if(s.live.check==='desk'&&s.time+3>s.until)return 'Yan leaves at '+clock(s.until)+'. The paper check needs three minutes.'
   if(s.live.check==='relay'&&!s.cover)return 'Mei needs the book before she can check the slip.'
  }
  if(!late&&s.time+checkCost(s)>30)return 'The check would end after 23:30.'
  return ''
 }
 function matchIssue(s){
  if(s.skipped)return 'No paper slip was issued.'
  if(s.night!==2||s.stage!=='live'||s.min!=='paper')return 'Present M-017 on the second night while the counter is open.'
  if(s.matched)return 'M-017 has already been checked tonight.'
  return verificationIssue(s,false)
 }
 function checkIssue(s,late=false){
  if(s.skipped)return 'No paper slip was issued.'
  if(s.lock.M)return 'Mr Leung has Market 04. This slip names the market counter.'
  return verificationIssue(s,late)
 }
 function canAsk(s){return s.night>1&&open(s.min)&&!s.matched&&!s.asked&&s.time+2<=30&&!s.lock.M}
 function willAccept(s){return !s.skipped&&s.night===3&&s.live.intake==='sync'&&Math.max(s.time+2,26)+1<=30}
 function canExplain(s){
  return s.night===2&&s.stage==='live'&&s.min==='paper'&&s.lock.M==='leung'&&!s.explained
 }
 function canRepair(s){
  return s.night===2&&!!s.book&&!s.repaired&&(s.lock.M==='leung'||s.asked&&!s.changed)&&
   (s.stage==='live'&&s.explained||s.stage==='wrap'&&['passed','expired'].includes(s.min))
 }
 function stationReport(s){
  if(s.live.route!=='cross')return 'Station 12 is outside tonight’s network. Its availability is unknown.'
  if(s.lock.S)return 'Station 12 already has a confirmed order.'
  if(s.time+9>40)return 'Station 12 is empty. The last booking for the eight-minute walk was at 23:31.'
  return 'Station 12 is empty. It takes online orders only. M-017 names Market 04.'
 }
 function receiveCart(s){
  s.leung='online'
  s.online.push({id:'L-0'+(40+s.night),origin:s.edition,due:40,owner:'leung',history:[]})
  log(s,'Order received. No door assigned yet.','leung','Online intake')
 }
 function nextShift(s,hold){
  requireThat(s.stage==='wrap'&&s.night<3,'Finish this shift first.')
  requireThat(hold==='open'||hold==='protect'&&!s.skipped,'Choose a valid handover for this shift.')
  s.held=hold==='protect'
  const note=s.held?'Set Market 04 aside through 23:30 for M-017.':'Leave Market 04 open. First confirmed order takes it.'
  if(!s.skipped)log(s,'Next shift · '+note,'min','Your handwritten instruction')
  if(s.night===1&&!s.skipped){
   s.adopted=(!s.prepared||s.taught!=='none')&&s.live.intake==='paper'&&s.min==='stored'&&s.book.synced
   if(s.adopted)log(s,'Night Market 1.1 shared with the city exchange.','', 'One slip matched, no duplicate claims')
  }
  s.shifts.push(summary(s))
  for(const [k,who] of Object.entries(s.lock)){
   if(who)log(s,'Pickup · '+slots[k]+' cleared before the next shift.',who,'Morning collection',360)
  }
  for(const who of s.shifts.at(-1).pending){
   log(s,who==='leung'?'Called the packing yard. Mr Leung pushed the cart back before dawn. He’ll bring a fresh order tonight.':'Called stall 07. Ah Min bought a bag of ice and kept M-017 for tonight.',who,'Morning callback · two minutes at the desk',365)
  }
  s.night++
  Object.assign(s,{time:nights[s.night].start,until:nights[s.night].until,stage:s.night===2?'update':'draft',min:'paper',leung:'waiting',
    published:false,lock:{M:null,S:null},cover:false,changed:false,asked:false,work:0,arrival:null,departed:false,matched:false})
  // The city counter is already open. No player publication, tag or signature.
  if(s.skipped){
   s.stage='live'
   s.min=null
   s.live=clone(sets.city)
   s.edition=nameOf(s.live,s.night)
   s.published=true
   log(s,'Dispatch is taking online orders for either locker.','','City counter')
   receiveCart(s)
   return
  }
  if(s.night===2){
   s.live=clone(s.taught==='verify'?sets.mix:sets.city)
   s.edition=nameOf(s.live,2)
  }
  log(s,note,'min','Last night’s handover')
  if(s.night===2){
   const bulletin=s.taught==='verify'?'Dispatch learned the book check. The new page keeps it at Market 04.':
    s.taught==='issue'?'Dispatch learned to issue a slip. Their new page still asks for a phone code.':
    s.prepared?'No demonstration. Dispatch opened its own phone scanner.':
    'City 2.0 took the offline register from NM 1.1. The default check now requires a code.'
   log(s,bulletin,'','Dispatch bulletin')
  }
  else log(s,'Yan has to leave at 23:19.','yan','Crew boat moved up')
 }
 function summary(s){
  return {night:s.night,skipped:s.skipped&&s.night===1,live:clone(s.live),edition:s.edition,time:s.time,lock:clone(s.lock),min:s.min,leung:s.leung,
   changed:s.changed,cover:s.cover,work:s.work,walk:!!s.arrival,held:s.held,
   method:s.method,shelf:s.shelf,sample:s.sample,taught:s.taught,matched:s.matched,
   explained:s.explained,repaired:s.repaired,repairResult:s.repairResult,
   pending:['min','leung'].filter(who=>['passed','expired'].includes(s[who]))}
 }
 function execute(s,command){
  requireThat(Array.isArray(command)&&typeof command[0]==='string','Invalid ledger entry.')
  const [op,arg]=command
  const takesArg=['publish','handover','book','pass','wait','teach','equip','sample'].includes(op)
  requireThat(command.length===(takesArg?2:1)||op==='print'&&command.length===2,'Wrong number of arguments.')
  if(op==='equip'){
   requireThat(s.night===1&&s.stage==='draft'&&typeof arg==='string'&&Object.hasOwn(methods,arg),'Choose a tool before opening.')
   s.prepared=arg
   execute(s,['publish',clone(sets.market)])
   log(s,({roller:'Fitted the hand roller.',pen:'Opened the numbered book.',carbon:'Fitted carbon to the press.',relief:'Yan took over the register.'})[arg])
  }else if(op==='sample'){
   const notes={
    gift:'Mei took the reversed wheel to the ferry. She kept the original.',
    copy:'Mei copied the reversed wheel for the ferry window. Her copy stays separate.',
    clip:'Reused the shaft as a paper clamp. The old reversed proof stays in the book.'
   }
   requireThat(s.night===1&&s.stage==='draft'&&!s.sample&&typeof arg==='string'&&Object.hasOwn(notes,arg),'The shop already has that sample.')
   s.sample=arg
   log(s,notes[arg],'','T-03 · Reversed wheel, first fitting. Not an order.')
  }else if(op==='lastBus'){
   requireThat(s.night===1&&s.stage==='live'&&s.book&&s.min==='paper'&&s.time<=30,'No first-night slip is waiting.')
   log(s,'The counter closed before the check. No space was promised.','min','Left for the last bus')
   tick(s,31-s.time)
  }else if(op==='skipShift'){
   requireThat(s.night===1&&s.stage==='draft','Only the first shift can be skipped before opening.')
   s.skipped=true
   s.min=null
   s.stage='wrap'
   log(s,'The market desk stayed closed. No order was taken.','','First night')
   nextShift(s,'open')
  }else if(op==='shelf'){
   requireThat(s.night===1&&!s.sample,'Keep one sample on the first night.')
   s.shelf=true;s.sample='shelf'
   log(s,'Kept the reversed sample on the shop shelf.','','A sample only. No slip issued.')
  }else if(op==='teach'){
   requireThat(s.night===1&&s.stage==='wrap'&&s.taught==='none'&&['issue','verify'].includes(arg),'Choose one lesson at the end of the first night.')
   s.taught=arg
   log(s,arg==='issue'?'Showed Dispatch how to issue a number offline.':'Showed Dispatch how to match the paper to the book.','','First night lesson')
  }else if(op==='explain'){
   requireThat(canExplain(s),'Explain an occupied market door while Ah Min is still here.')
   s.explained=true
   log(s,'Told Ah Min that Mr Leung has Market 04. Her slip still stands.','min',s.matched?'The number matched. The locker was full.':'A number alone cannot hold a locker.')
  }else if(op==='repair'){
   requireThat(canRepair(s),'Check Station 12 after explaining an occupied door or after Ah Min leaves.')
   tick(s,1)
   s.work++
   s.repaired=true
   s.repairResult=stationReport(s)
   log(s,s.repairResult,'min','Station enquiry · 1 min · No change to her slip or either locker')
  }else if(op==='read'){
   requireThat(s.stage==='update','Update already read.')
   s.stage='draft'
   log(s,'Read the original counter terms before changing the page.','min','Old slip inspected')
  }else if(op==='publish'){
   requireThat(s.stage==='draft'&&isRuleSet(arg),'Open a draft before publishing.')
   requireThat(s.night!==1||equal(arg,sets.market),'Use the offline register for this order.')
   s.live=clone(arg)
   s.published=true
   s.stage='live'
   s.edition=nameOf(arg,s.night)
   tick(s,1)
   s.versions.push({night:s.night,edition:s.edition,live:s.live,at:s.time})
   log(s,title(arg)+' page went live.','',Object.keys(rules).map(k=>rules[k][arg[k]][0]).join(' / '))
   if(s.night>1){
    log(s,'M-017 presented again. Original terms still attached.','min','Issued by '+s.book.origin)
    receiveCart(s)
   }
  }else if(op==='close'){
   requireThat(s.stage==='wrap'&&s.night===3,'Close the final shift first.')
   s.shifts.push(summary(s))
   s.stage='end'
  }else if(op==='handover'){
   nextShift(s,arg)
  }else{
   requireThat(s.stage==='live','Publish a tested page before taking orders.')
   if(op==='print'){
    requireThat(!s.book&&s.night===1&&s.live.intake==='paper','M-017 is already in the book.')
    const method=command.length===1?s.prepared||'roller':arg
    requireThat(!s.prepared||s.prepared===method,'Use the tool at the counter.')
    requireThat(typeof method==='string'&&Object.hasOwn(methods,method),'Choose a way to issue the slip.')
    tick(s,1)
    s.method=method
    s.book={...baseTicket,history:[],synced:false,issued:s.time}
    s.min='paper'
    log(s,methods[method]+' No door claimed.','min',method==='roller'?'Mei’s offline slip · weak signal':'Offline slip · weak signal')
   }else if(op==='check'||op==='match'){
    requireThat(['paper','code'].includes(s.min),'The counter needs a valid slip.')
    const why=op==='match'?matchIssue(s):checkIssue(s)
    requireThat(!why,why)
    const cost=checkCost(s)
    tick(s,cost,!s.changed&&!s.cover)
    if(!s.changed)s.work+=cost
    const how=s.changed?'Agreed code scan':s.cover?'Mei matched the book':'Yan matched the book'
    if(!s.book.synced){
     s.book.synced=true
     log(s,'Synced the same number once at the counter.','min','M-017 matched to the offline register')
    }
    if(s.night===2)s.matched=true
    if(op==='match'){
     log(s,'M-017 matched the book. '+(s.lock.M?'Mr Leung still has Market 04.':'No space claimed.'),'min',how+' · '+cost+' min')
    }else{
     s.lock.M='min'
     s.min='stored'
     log(s,'Confirmed and locked at Market 04.','min',cost?how+' · '+cost+' min':'Paper already checked · No extra desk time')
    }
    if(!s.departed&&s.time>=s.until)departure(s)
   }else if(op==='call'){
    requireThat(open(s.min)&&!s.cover&&!s.changed&&s.live.check==='relay'&&(!s.lock.M||s.night===2)&&s.time+5<=30,'A relief check needs the book and five minutes.')
    tick(s,3)
    s.cover=true
    s.work+=3
    log(s,'Mei left her kiosk to take the book.','min','Relief clerk · three minutes to hand over')
   }else if(op==='ask'){
    requireThat(canAsk(s),'Allow two minutes to ask before the check. A refusal stands.')
    s.asked=true
    const ok=willAccept(s)
    tick(s,ok?Math.max(2,26-s.time):2)
    if(ok){
     s.changed=true
     s.min='code'
     log(s,'“All right. Send it to the tea stall’s phone.” A code replaces tonight’s paper check only.','min','Ah Min consented · City offline + SMS · phone free at 23:26')
    }else{
     const reason=s.night===2?'“My phone’s dead. I’m not missing that bus for another one.”':s.live.intake!=='sync'?'“If you can’t text the tea stall, keep the paper.”':'“Too late. The bus won’t wait.”'
     log(s,reason+' Original terms remain.','min','Change refused · two minutes spent asking')
    }
   }else if(op==='book'){
    requireThat(s.leung==='online'&&['M','S'].includes(arg),'This order already has a door or is closed.')
    const why=arg==='M'?marketIssue(s):stationIssue(s)
    requireThat(!why,why)
    tick(s,1)
    s.lock[arg]='leung'
    s.leung=arg==='M'?'stored':'walking'
    if(arg==='S')s.arrival=s.time+8
    log(s,arg==='M'?'Confirmed and locked at Market 04.':'Station 12 confirmed. Cart due at '+clock(s.arrival)+'.','leung',arg==='M'?'You chose the free market door.':'Both lockers · eight minutes on foot')
   }else if(op==='wait'){
    requireThat([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].includes(arg)&&s.time+arg<=41&&s.night>1,'Choose a valid interval.')
    log(s,'Waited until '+clock(s.time+arg)+'.','','Your decision · time advances on action')
    tick(s,arg)
   }else if(op==='pass'){
    requireThat(s.night>1&&['min','leung'].includes(arg)&&open(s[arg])&&s[arg]!=='walking','Only an unresolved request can be passed on.')
    const why=arg==='min'?checkIssue(s):leungIssue(s)
    s[arg]='passed'
    log(s,'No storage tonight. Morning shift must call back.',arg,why||'You left a callback instead of confirming a door.')
    tick(s,1)
   }else throw Error('Unknown action.')
  }
  if(s.stage==='live'&&done(s))s.stage='wrap'
 }
 function apply(state,command,seq=state.commands.length){
  // The action index is also the idempotency key for a retry.
  if(seq<state.commands.length&&JSON.stringify(command)===JSON.stringify(state.commands[seq]))return state
  requireThat(seq===state.commands.length,'A newer entry exists. Read the latest ledger.')
  const s=clone(state)
  execute(s,command)
  s.commands.push(clone(command))
  requireThat(!(s.lock.M&&s.lock.M===s.lock.S),'An order cannot use two doors.')
  requireThat(!s.lock.S||s.lock.S==='leung','Only an online order can go to the station.')
  return s
 }
 function restore(commands){
  requireThat(Array.isArray(commands)&&commands.length<=90,'Invalid shift record.')
  return commands.reduce((s,c)=>apply(s,c),initial())
 }
 // Trial uses exactly the same actions and clocks as the desk. A draft is never committed here.
 function trial(input,r,until=input.until,first='leung'){
  let s=clone(input)
  if(s.stage==='update')s=apply(s,['read'])
  requireThat(s.stage==='draft','Use a pre-publication snapshot for comparison.')
  s.until=until
  const doIt=(...c)=>{s=apply(s,c)}
  doIt('publish',r)
  if(s.night===1)doIt('print')
  function order(){
   if(s.leung!=='online')return
   if(!marketIssue(s))doIt('book','M')
   else if(!stationIssue(s))doIt('book','S')
  }
  if(first==='leung')order()
  if(s.live.check==='relay'&&!s.lock.M&&s.time+5<=30)doIt('call')
  if(!checkIssue(s))doIt('check')
  if(first==='min')order()
  if(s.leung==='walking')doIt('wait',s.arrival-s.time)
  return {s, min:s.min==='stored'?'Stored at Market 04':checkIssue(s)||'Still waiting.',
   leung:!s.leung?'':s.leung==='stored'?(s.lock.S?'Stored at Station 12 · 8 min walk':'Stored at Market 04 · no walk'):leungIssue(s)||'Still waiting.',work:s.work}
 }
 return {initial,apply,restore,trial,open,summary,protectedNow,checkIssue,checkCost,matchIssue,marketIssue,stationIssue,leungIssue,canAsk,willAccept,canExplain,canRepair}
})()
