// Chapters 2 + 3. All times are local minutes after midnight.
// Both printed serials and the issuing desk matter. No real-time timers.
const Passage=(()=>{
 const copy=x=>JSON.parse(JSON.stringify(x))
 const insist=(ok,message)=>{if(!ok)throw Error(message)}
 const time=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
 const names={min:'Ah Min',leung:'Mr Leung',mei:'Mei',yan:'Yan'}
 const option=(key,title,source,description)=>({key,title,source,description})
 const rules={
  2:[
   {key:'queue',label:'Queue',options:[
    option('line','First in line','City 2.0 · Dispatch','Load the first cart in one minute. Ask its owner before swapping places.'),
    option('tide','First boat first','Tide sheet · Mei','Read the sailing marks. Load the earliest boat first. Two minutes per crate.')
   ]},
   {key:'turn',label:'Turnaround',options:[
    option('gate','Gate pickup','City 2.0 · Dispatch','The deckhand takes the crate at the horn. The locker dries for three minutes.'),
    option('runner','Hand carry','Market relay · Yan','Mei can clear D8 in two minutes. Without her, borrow Yan for four. The gate still works.')
   ]}
  ],
  3:[
   {key:'match',label:'Match by',options:[
    option('number','Number only','City 2.0 · Dispatch','One-minute scan. When different stamps share a number, stop for a paper check.'),
    option('pair','Stamp + number','Ferry ledger · Mei','Read desk, print run and number together. Ignore a second copy of the exact same slip.')
   ]},
   {key:'credit',label:'Keep the index',options:[
    option('city','City filing','City 2.0 · Dispatch','One minute to file. Dispatch maintains the default. A clean stamp run can roll out citywide.'),
    option('shared','Two signatures','Carbon book · Yan','Two minutes at the desk. Mei and Yan keep a local index, so the next clerk can split numbers faster.')
   ]}
  ]
 }
 const versions={
  2:[['City gate','line','gate'],['Ferry kiosk','tide','runner'],['Tide + gate','tide','gate'],['Line + relay','line','runner']],
  3:[['City desk','number','city'],['Carbon book','pair','shared'],['Stamp + city','pair','city'],['Number + copy','number','shared']]
 }
 function presets(chapter){
  insist(chapter===2||chapter===3,'Choose the ferry or the exchange first.')
  return versions[chapter].map(([label,a,b])=>({label,selected:{[rules[chapter][0].key]:a,[rules[chapter][1].key]:b}}))
 }
 function valid(chapter,r){
  return (chapter===2||chapter===3)&&!!r&&typeof r==='object'&&!Array.isArray(r)&&Object.keys(r).length===2&&
    rules[chapter].every(({key,options})=>Object.hasOwn(r,key)&&options.some(o=>o.key===r[key]))
 }
 function edition(c,r){
  insist(valid(c,r),'This copy needs two rules from the same chapter.')
  return (c===2?'D8':'CP')+' 1.'+rules[c].map(({key,options})=>options.findIndex(o=>o.key===r[key])).join('')
 }
 const label=(c,r)=>rules[c].map(({key,options})=>options.find(o=>o.key===r[key]).title).join(' / ')
 function log(p,note,cause,who='',at=p.t,page=p.edition){
  p.events.push({chapter:p.chapter,round:p.round,time:time(at),edition:page,who,note,cause})
 }
 const person=(id,role,quote,due,status)=>({id,name:names[id],role,quote,due:time(due),status})
 const action=(key,label,minutes,description,sound='hand')=>({key,label,cost:minutes?minutes+' min':'',description,sound})
 function start(first){
  const noSlip=first?.skipped&&first.book===null&&first.shifts?.[0]?.skipped
  insist(first?.stage==='end'&&first.shifts?.length===3&&(noSlip||first.book?.id==='M-017'),'Close all three market shifts before going to the ferry.')
  const p={chapter:2,round:1,commands:[],events:[],versions:[],rounds:[],archive:copy(first.book),
   relay:first.shifts.some(s=>s.cover),callbacks:first.shifts[2].pending.slice(),marketPage:first.edition,bag:true,defaults:'number',
   index:false,dues:false,posted:[],claims:[],tideSheet:false}
  begin(p)
  return p
 }
 function begin(p){
  const c=p.chapter,r=p.round
  p.phase='draft'
  p.report=null
  p.hands=0
  if(r===1)p.selected=presets(c)[0].selected
  if(c===2){
   p.t=r===1?310:340
   p.tideSheet=false
   p.first=r===1?'min':'leung'
   p.last=r===1?'leung':'min'
   p.due={[p.first]:p.t+8,[p.last]:p.t+(r===1?12:11)}
   p.mei=(r===1?p.relay:p.rounds[0].runner==='mei')?p.t+7:p.t+2
   p.queue=[p.last,p.first]
   p.slot=null
   p.dry=0
   p.answered=false
   p.runner=''
   p.ice=''
   p.status={min:'queue',leung:'queue'}
   if(r===1){
    for(const who of ['min','leung'].sort((a,b)=>Number(p.callbacks.includes(a))-Number(p.callbacks.includes(b)))){
     if(who==='min'&&!p.archive)continue
     const call=p.callbacks.includes(who)
     log(p,call?'Called '+names[who]+'. A fresh load is on the way.':names[who]+' collected the last market load.',call?'Last night’s callback':'Market and station book',who,call?305:300,p.marketPage)
    }
   }
  }else{
   p.t=r===1?850:1030
   p.due=r===1?{mei:858}:{min:1036,leung:1038}
   p.status=r===1?(p.archive?{min:'archive',mei:'unread'}:{mei:'unread'}):{min:'unread',leung:'unread'}
   p.lock={M:null,F:null}
   p.checked=false
   p.conflict=false
   p.split=false
   p.witness=false
   p.retries=0
   p.signed=false
   p.debt=r===2&&p.dues
   if(r===2)p.selected={match:p.defaults,credit:p.index?'shared':'city'}
   // Immutable issue keys survive retransmission. A printed serial alone is ambiguous.
   // With no market receipt, the other 017 is a test print made at the exchange.
   // The reader sees the number, but the test never enters the claims ledger.
   const reference=p.archive?{id:'M-017',run:'NM 1.1',who:'min',old:true}:{id:'T-017',run:'TEST',who:'yan',sample:true}
   p.batch=r===1?
    [reference,{id:'F-017',run:'D8 A',who:'mei'},{id:'F-017',run:'D8 A',who:'mei'}]:
    [{id:'F-017',run:'D8 A',who:'mei',old:true},
     {id:'M-018',run:'NM B',who:'min'},{id:'F-018',run:'D8 B',who:'leung'},{id:'F-018',run:'D8 B',who:'leung'}]
  }
  p.edition=edition(c,p.selected)
 }
 // D8 is occupied from confirmation until an actual pickup. At a horn the
 // departing crate clears first. A load finished exactly at the horn counts.
 function advance(p,target,atEnd){
  while(p.t<target){
   p.t++
   if(atEnd&&p.t===target)atEnd()
   if(p.slot&&p.due[p.slot]===p.t){
    const who=p.slot
    p.status[who]='sailed'
    p.slot=null
    p.dry=p.t+3
    log(p,names[who]+'’s crate crossed the gate. D8 dries until '+time(p.dry)+'.','Deckhand pickup at the horn',who)
   }
   for(const who of [...p.queue]){
    if(p.due[who]===p.t){
     p.queue=p.queue.filter(x=>x!==who)
     p.status[who]='late'
     log(p,names[who]+' missed the boat and took the load back to the ice house.','The ramp lifted before the crate was ready.',who)
    }
   }
  }
 }
 const loadCost=p=>p.selected.queue==='tide'?2:1
 const able=(p,id,minutes)=>p.t+minutes<=p.due[id]
 function ferryActions(p){
  const a=[],next=p.queue[0],n=names[next],cost=loadCost(p)
  const byMei=p.slot&&Math.max(p.t,p.mei)+2<=p.due[p.slot]
  if(next&&!p.slot&&p.dry<=p.t&&able(p,next,cost)){
   a.push(action('load','Load '+n+'’s crate',cost,'Keep D8 for the '+time(p.due[next])+' sailing.','lock'))
  }
  if(p.slot&&next&&p.selected.turn==='runner'&&!p.runner){
   const tooSlow=Math.max(p.t,p.mei)+2+cost>p.due[next]
   if(byMei)a.push(action('carry','Ask Mei to carry',Math.max(p.t,p.mei)+2-p.t,tooSlow?'Mei is still at the stall. Waiting for her will cost the other cart its boat.':'She shuts the stall for two minutes. D8 opens early.','step'))
   if((!byMei||tooSlow)&&able(p,p.slot,4))a.push(action('relief','Bring Yan down',4,'Mei can’t reach the ramp in time. Yan leaves the counter for four minutes.','step'))
  }
  if(p.slot||p.dry>p.t&&next){
   const end=p.slot?p.due[p.slot]:p.dry
   const until=next?Math.min(end+(p.slot?3:0),p.due[next]):end
   const warning=next&&until+cost>p.due[next]
   a.push(action('gate',next?'Wait for D8':'See the boat off',until-p.t,warning?'Too late for the next load.'+(p.bag?' Check the ice bag before waiting.':' The ice bag is gone.'):next?'Pickup and drying finish by '+time(until)+'.':'The deckhand takes the crate at the horn.','bell'))
  }
  if(next&&p.queue.length===2&&p.selected.queue==='line'&&!p.answered)
   a.push(action('swap','Ask '+n+' to wait',2,'The other boat leaves first. A change of order needs permission.'))
  if(next&&p.bag&&able(p,next,3))
   a.push(action('ice','Pack '+n+'’s crate in ice',3,'Use the only spare bag left today. Carry the crate straight aboard.','step'))
  if(next&&!p.slot&&(!a.length||!able(p,next,cost)))
   a.push(action('return','Return the crate',1,n+' takes the load to the ice house and misses this boat.'))
  return a
 }
 function ferryMove(p,key){
  const who=p.queue[0],n=names[who]
  if(key==='load'){
   const cost=loadCost(p)
   advance(p,p.t+cost,()=>{
    p.queue.shift()
    p.slot=who
    p.status[who]='locked'
    if(cost===2){p.hands+=2;p.tideSheet=true}
    log(p,n+'’s crate locked in D8.',cost===2?'Two minutes reading the tide sheet':'One-minute gate tag',who)
   })
  }else if(key==='gate'){
   const end=p.slot?p.due[p.slot]:p.dry
   const until=who?Math.min(end+(p.slot?3:0),p.due[who]):end
   log(p,'Waited until '+time(until)+'.','Gate pickup · three minutes to dry D8')
   advance(p,until)
  }else if(key==='swap'){
   p.answered=true
   p.hands+=2
   advance(p,p.t+2)
   const ok=p.round===1||p.rounds[0].status.min!=='late'
   if(ok)p.queue.reverse()
   log(p,ok?(who==='leung'?'“Go on. Her boat’s already tied up.”':'“Let him through. I can wait this time.”'):'“I lost a crossing already. Leave my cart here.”',ok?'Queue change accepted':'Refusal · arrival order stays',who)
  }else if(key==='ice'){
   p.bag=false
   p.ice=who
   p.hands+=3
   p.queue.shift()
   advance(p,p.t+3)
   p.status[who]='iced'
   log(p,n+' took the ice bag aboard. No locker needed.','Last spare bag at the kiosk',who)
  }else if(key==='return'){
   p.queue.shift()
   p.status[who]='late'
   advance(p,p.t+1)
   log(p,n+' headed back to the ice house.','No time left to load D8',who)
  }else{
   const id=p.slot,mei=key==='carry',cost=mei?2:4
   p.runner=mei?'mei':'yan'
   p.hands+=cost
   p.slot=null
   advance(p,(mei?Math.max(p.t,p.mei):p.t)+cost)
   p.status[id]='carried'
   log(p,names[p.runner]+' took '+names[id]+'’s crate to the cold hold. D8 cleared.',cost+' minutes away from '+(mei?'the stall':'the desk'),id)
  }
  if(!p.slot&&!p.queue.length)finishRound(p)
 }
 // Carbon paper. Keep both indexes, including closed and deferred tickets.
 // A repeat can add a witness entry, never another locker claim.
 const full=row=>row.run+'/'+row.id
 function match(p){
  const index=new Map(),seen=new Set(p.posted)
  let repeats=0,collision=false
  for(const row of p.batch){
   const exact=full(row)
   const key=p.selected.match==='pair'?exact:row.id.slice(2)
   if(index.has(key)&&index.get(key)!==exact)collision=true
   if(seen.has(exact))repeats++
   seen.add(exact)
   index.set(key,exact)
  }
  return {collision,repeats}
 }
 const stampCost=p=>p.selected.match==='number'||p.defaults==='pair'?1:p.index||(p.round===1&&p.tideSheet)?2:3
 const splitCost=p=>p.index?2:4
 const unresolved=p=>Object.keys(p.due).filter(id=>['unread','held','ready'].includes(p.status[id]))
 function postTime(p,cost){
  for(let i=0;i<cost;i++){
   p.t++
   for(const id of unresolved(p)){
    if(p.t>=p.due[id]){
     p.status[id]='late'
     log(p,names[id]+' went back to the yard. Leave a call for the next shift.','The truck left at '+time(p.due[id])+'.',id)
    }
   }
  }
 }
 function paperActions(p){
  const a=[],left=unresolved(p)
  if(p.debt)return [action('call','Call the ferry kiosk',2,'Mei’s F-017 missed the truck. Close that callback before taking new slips.')]
  if(!p.checked){
   const pair=p.selected.match==='pair'
   return [action('scan',pair?'Read the stamps':'Scan the numbers',stampCost(p),pair?'Keep the issuing desk with its number.':'Pull repeated numbers together before assigning a door.','print')]
  }
  if(left.length){
   if(p.conflict){
    const cost=splitCost(p)
    if(left.some(w=>able(p,w,cost+1))){
     const late=left.find(w=>!able(p,w,cost+1))
     const how=p.index?'Use Mei’s carbon sheet.':p.archive?'Compare the old market stamp with the ferry book.':'Check the market and ferry print runs.'
     a.push(action('split','Separate the slips',cost,how+(late?' '+names[late]+' will miss the truck.':''),'print'))
    }
    if(p.archive&&p.round===2&&left.includes('min')&&able(p,'min',3))a.push(action('trace','Ask for M-017',2,'Ah Min stays to trace the chipped stamp. She misses her usual bus, but both doors stay in reach.','print'))
   }else{
    for(const id of left){
     const row=p.batch.find(r=>!r.old&&r.who===id)
     if(able(p,id,1))a.push(action('lock'+id,'Lock '+row.id,1,names[id]+' gets '+(row.id[0]==='M'?'Market 04.':'Dock 08.'),'lock'))
    }
   }
   for(const id of left)a.push(action('pass'+id,'Pass on '+names[id],1,'No storage. Leave the next clerk a callback and both stamps.'))
  }else{
   const shared=p.selected.credit==='shared'
   a.push(action('file',shared?'Sign both sheets':'File with Dispatch',shared?2:1,shared?'Mei and Yan keep the stamp index at the desk.':'Dispatch takes maintenance. Local copies keep their source.','publish'))
  }
  return a
 }
 function paperMove(p,key){
  if(key==='call'){
   p.debt=false
   p.hands+=2
   postTime(p,2)
   log(p,'Mei collected the crate from the ice house. F-017 stays closed.','Callback carried from the last truck','mei')
  }else if(key==='scan'){
   const cost=stampCost(p),result=match(p)
   p.checked=true
   p.conflict=result.collision
   p.retries=result.repeats
   if(cost>1)p.hands+=cost
   postTime(p,cost)
   for(const id of unresolved(p))p.status[id]=p.conflict?'held':'ready'
   log(p,p.conflict?'Two desks printed the same number. Hold the batch.':'Stamps separated. Repeat copies stay on their original entries.',p.retries+' repeat '+(p.retries===1?'copy':'copies')+' · '+label(3,p.selected))
   if(p.round===1&&p.archive)log(p,'M-017 witnessed the market stamp. Its three nights are closed.','Original '+p.archive.origin+' · terms unchanged','min')
  }else if(key==='split'||key==='trace'){
   const cost=key==='trace'?2:splitCost(p)
   p.hands+=cost
   p.conflict=false
   p.split=true
   postTime(p,cost)
   for(const id of unresolved(p))p.status[id]='ready'
   if(key==='trace'){
    p.witness=true
    log(p,'“There. Same chip in the M. I’ll get the next bus.” Both 018s released.','M-017 witnessed the stamp · Ah Min agreed to stay','min')
   }else log(p,'Compared ink, desk and print run. Released the distinct entries.',p.index?'Two minutes with the carbon sheet':'Four minutes in the ferry book','yan')
  }else if(key.startsWith('lock')){
   const id=key.slice(4),row=p.batch.find(r=>!r.old&&r.who===id),k=row.id[0]
   insist(!p.lock[k]&&!p.posted.includes(full(row))&&!p.claims.includes(full(row)),'This slip already has a door.')
   p.lock[k]=id
   p.claims.push(full(row))
   p.status[id]='stored'
   postTime(p,1)
   log(p,row.id+' locked at '+(k==='M'?'Market 04.':'Dock 08.'),'One claim for '+full(row),id)
  }else if(key.startsWith('pass')){
   const id=key.slice(4)
   p.status[id]='passed'
   postTime(p,1)
   log(p,'Left a callback for '+names[id]+'. No door claimed.',p.conflict?'Two stamps still need checking.':'Deferred at the desk.',id)
  }else{
   const shared=p.selected.credit==='shared'
   const complete=Object.keys(p.due).every(id=>p.status[id]==='stored')
   const eligible=complete&&p.selected.match==='pair'&&!p.split
   p.signed=true
   p.dues=!complete
   if(shared)p.hands+=2
   postTime(p,shared?2:1)
   p.posted=[...new Set([...p.posted,...p.batch.filter(row=>!row.sample).map(full)])]
   if(shared)p.index=true
   if(!shared&&eligible)p.defaults='pair'
   const result=shared?'Mei signed for the ferry. Yan kept the second sheet.':
    eligible?'Dispatch made Mei’s stamp check the city default.':'Dispatch kept the current default.'
   log(p,result,shared?'Carbon book · two local custodians':eligible?'All originals placed, repeats ignored, no hand sorting.':'Adoption needs a clean stamped batch with every original placed.')
   finishRound(p)
  }
 }
 const statuses={queue:'In line',locked:'In D8',sailed:'Gate pickup',iced:'Aboard on ice',carried:'Hand carried',late:'Missed pickup',
  archive:'Old slip only',unread:'Waiting',held:'Number clash',ready:'Checked',stored:'Stored',passed:'Callback'}
 const stateOf=(p,id)=>statuses[p.status[id]]
 function finishRound(p){
  const ferry=p.chapter===2,first=p.round===1
  const item={chapter:p.chapter,round:p.round,status:copy(p.status),runner:ferry?p.runner:'',ice:ferry?p.ice:'',edition:p.edition,
   hands:p.hands,selected:copy(p.selected),time:time(p.t),retries:ferry?0:p.retries,witness:!!p.witness}
  p.rounds.push(item)
  const lines=[]
  if(ferry){
   for(const id of [p.first,p.last]){
    const which={sailed:'took the gate',carried:'crossed with '+names[p.runner],iced:'used the spare ice',late:'missed the ramp and went back to the ice house'}[p.status[id]]
    lines.push(time(p.due[id])+' · '+names[id]+' '+which+'.')
   }
   if(first)lines.push((p.runner==='mei'?'Mei stays to reopen the stall.':'Mei can take the next cart.')+' '+(p.bag?'One bag of ice left.':'The ice bin is empty.'))
   else lines.push('Mei dries a carbon sheet against the kettle. “That’s our stamp. Wait till you see the market one.”')
  }else{
   for(const id of Object.keys(p.due))lines.push(names[id]+' · '+(p.status[id]==='stored'?'one door confirmed.':'no door. The next shift owes a call.'))
   lines.push(p.events.at(-1).note)
   if(first)lines.push('The truck clears Dock 08 before the evening batch.')
   else{
    const carried=p.rounds.slice(0,2).filter(r=>r.runner==='mei').length
    const late=p.rounds.slice(0,2).filter(r=>Object.values(r.status).includes('late')).length
    lines.push(late?'A cart that missed the ferry is back under the awning. The wheels still smell of ice.':carried?'Mei has put the “Back in two minutes” sign away. The ferry cart made it.':'At the ferry stall, both sailings are crossed off in blue pencil.')
    lines.push(!p.archive?'Ah Min takes M-018 back to her stall.':p.witness?'Ah Min folds M-017 on the late bus. The chipped M still shows through.':'Ah Min folds M-017 along the old crease. “Three nights. I can still read your writing.”')
   }
  }
  p.report={title:ferry?(first?'Between boats':'The ramp is up'):(first?'The first carbon':'The paper goes home'),lines}
  p.phase='report'
 }
 function actions(p){
  if(p.phase==='report'){
   const end=p.chapter===3&&p.round===2
   return [action(end?'finish':'next',end?'Close the book':p.round===1?'Take the next shift':'Go to the exchange',0,
    end?(p.archive?'Keep the old receipt and both chapter ledgers.':'Keep the ferry and exchange ledgers.'):p.round===1?'The next shift inherits this page and its costs.':'Two slips with one number are waiting.','hand')]
  }
  if(p.phase!=='live')return []
  return p.chapter===2?ferryActions(p):paperActions(p)
 }
 function ferryView(p){
  const first=p.round===1
  const people=[p.first,p.last].map(id=>{
   const min=id==='min'
   const quote=first?(min?'“The soup boat won’t wait for my prawns. The cook’s waving already.”':'“First cart here. I could wait if somebody asked.”'):
    (min?p.rounds[0].status.min==='late'?'“I already pushed one box all the way back. I’m staying first.”':p.bag?'“There’s only one bag of ice under the till. Mind the knot.”':'“The last bag went out on the early boat. I can give you a minute.”':'“Low water. I need that first ramp or I’ll be pulling the cart up steps.”')
   return person(id,min?'Stall 07':'Packing yard',quote,p.due[id],stateOf(p,id))
  })
  const firstInLine=p.queue[0]
  const delay=first?'Mei owes time at her stall after covering the market.':'Mei is reopening the stall after her last run.'
  return {chapterTitle:'The Last Crossing',roundTitle:first?'One cold door':'The tide turns',location:'Ferry kiosk',
   intro:first?'Two carts, one cold door. Each horn clears D8. Get both loads aboard.':
    'The water has dropped. Only three minutes separate the boats. The early cart now needs the later sailing.',
   people,
   conditions:[
    names[p.last]+' arrived first. '+names[p.first]+' sails first.',
    (p.mei%10===7?delay+' ':'')+'Mei can carry from '+time(p.mei)+'.',
    'The gate needs three minutes to dry D8. An ice bag bypasses the gate.'
   ],
   slots:[{label:'Dock 08',status:p.slot?names[p.slot]+' · '+time(p.due[p.slot]):p.dry>p.t?'Dries by '+time(p.dry):'Free'},
    {label:'Ice bag',status:p.bag?'1 left':'Used'},{label:'Next cart',status:firstInLine?names[firstInLine]:'None'}]}
 }
 function paperView(p){
  const first=p.round===1
  const people=first?[
   ...(p.archive?[person('min','M-017 · closed','“This is the market stamp. There’s a chip in the M. You can feel it.”',858,stateOf(p,'min'))]:[]),
   person('mei','F-017 · ferry','“The light blinked, so I pressed send twice. Just one crate.”',858,stateOf(p,'mei'))]:
   [person('min','M-018 · market',p.archive?'“New number, same chipped stamp. The van leaves on the dot.”':'“Here’s my market slip. The van leaves on the dot.”',1036,stateOf(p,'min')),
    person('leung','F-018 · ferry','“That’s one cart. The second ping was me, still in the tunnel.”',1038,stateOf(p,'leung'))]
  const normal=p.defaults==='pair'?'Dispatch now reads stamps by default.':'The city groups printed numbers by default.'
  return {chapterTitle:'Carbon Paper',roundTitle:first?'Two seventeens':'A second impression',location:'Exchange office',
   intro:first?(p.archive?'M-017 is closed. F-017 arrived twice. Give the ferry one door without reopening the old slip.':'Yan printed T-017 to test the market stamp. F-017 came through twice. Only Mei has a crate.'):
    'The ferry resends F-017. Two fresh slips both say 018, and one came twice. Keep the old claim closed and place both new loads.',
   people,conditions:[
    (p.debt?'First, call Mei back for two minutes. ':'')+normal,
    (first&&p.tideSheet?'The tide sheet saved a minute. ':'')+'Read stamps in '+stampCost({...p,selected:{match:'pair'}})+' min. Split a clash by hand in '+splitCost(p)+' min.',
    'Dispatch adopts stamp checks after one city filing with every load placed and no hand sorting.'
   ],
   slots:[{label:'Market 04',status:p.lock.M?names[p.lock.M]:first?(p.archive?'Archive only':'No order'):'Free'},
    {label:'Dock 08',status:p.lock.F?names[p.lock.F]:'Free'},
    {label:'Index',status:p.signed?(p.selected.credit==='shared'?'Mei + Yan':'Dispatch'):p.index?'Carbon copy':'City desk'}]}
 }
 function view(p){
  return {...(p.chapter===2?ferryView(p):paperView(p)),time:time(p.t),edition:p.edition,
   selected:copy(p.selected),rules:copy(rules[p.chapter]),actions:actions(p),report:copy(p.report)}
 }
 function apply(prev,cmd,seq=prev.commands.length){
  insist(Array.isArray(cmd)&&typeof cmd[0]==='string'&&cmd.length===(cmd[0]==='publish'?2:1),'Use a listed action for this shift.')
  if(Number.isInteger(seq)&&seq>=0&&seq<prev.commands.length&&JSON.stringify(cmd)===JSON.stringify(prev.commands[seq]))return prev
  insist(seq===prev.commands.length,'The ledger changed. Read the latest entry before trying again.')
  const p=copy(prev),[key,arg]=cmd
  if(key==='publish'){
   insist(p.phase==='draft','The page for this shift is already live.')
   p.edition=edition(p.chapter,arg)
   p.selected=copy(arg)
   p.t++
   p.phase='live'
   p.versions.push({chapter:p.chapter,round:p.round,time:time(p.t),edition:p.edition,selected:copy(arg)})
   log(p,'Page released. Requests opened.',label(p.chapter,arg))
   if(p.chapter===2&&arg.queue==='tide')p.queue=[p.first,p.last]
  }else{
   insist(actions(p).some(a=>a.key===key),'That action is no longer available. Check the clock and the current queue.')
   if(p.phase==='report'){
    if(key==='finish')p.phase='end'
    else{
     if(p.round===1)p.round=2
     else{p.chapter=3;p.round=1}
     begin(p)
    }
   }else if(p.chapter===2)ferryMove(p,key)
   else paperMove(p,key)
  }
  p.commands.push(copy(cmd))
  return p
 }
 function restore(first,commands){
  insist(Array.isArray(commands)&&commands.length<=64,'This handover has an invalid length.')
  return commands.reduce((p,c)=>apply(p,c),start(first))
 }
 function trial(p,selected){
  let sim=apply(p,['publish',selected])
  const steps=[]
  while(sim.phase==='live'){
   const a=actions(sim)[0]
   insist(a&&steps.length<16,'The test shift cannot continue. Check the rule combination.')
   steps.push(a.key)
   sim=apply(sim,[a.key])
  }
  const v=view(sim)
  const lines=sim.report.lines.slice(0,sim.chapter===2?2:sim.round===1?2:3)
  const extra=sim.chapter===2?(sim.runner?' · '+names[sim.runner]+' carries':sim.ice?' · 1 bag':''):(sim.split?' · hand sorted':' · '+sim.retries+' repeat'+(sim.retries===1?'':'s'))
  return {edition:v.edition,lines,time:v.time,people:v.people.map(({name,status})=>({name,status})),
   cost:sim.hands+' min by hand'+extra,steps}
 }
 return {start,apply,restore,trial,view,presets,valid,edition,parts:chapter=>copy(rules[chapter])}
})()
