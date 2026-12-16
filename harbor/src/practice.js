// Each scratch sheet holds its own snapshot. It has no save, publish or handover path.
const scratch=(()=>{
 const button=(key,text,style='quiet',disabled=false)=>'<button type="button" class="'+style+'" data-sim="'+key+'" '+(disabled?'disabled':'')+'>'+text+'</button>'
 const line=(k,v)=>'<div><b>'+k+'</b><span>'+v+'</span></div>'
 let pages=[],moves=[]
 function market(q){
  const min=pending(q.min),cart=q.leung==='online',walking=q.leung==='walking',reason=min?checkIssue(q):''
  const state={stored:'Stored',expired:'Missed cutoff',passed:'Callback',code:'Code agreed',paper:'Paper only',online:'Waiting',walking:'Walking to 12'}
  const destination=q.lock.M==='leung'?' · 04':q.lock.S?' · 12':''
  const info=line('M-017 / Ah Min',state[q.min]+(q.min==='stored'?' · 04':min?' · by 23:30':''))+
   line('Mr Leung',state[q.leung]+(walking?' · '+clock(q.arrival):cart?' · by 23:40':destination))+
   line('Market 04',people[q.lock.M]||(protectedNow(q)?'Held until 23:30':'Free'))+
   line('Station 12',q.lock.S?walking?'Reserved':'Stored':q.live.route==='cross'?'Free · 8 min':'Unlinked')
  const crew=q.cover?'Mei has the book':q.departed?'Yan left at '+clock(q.until):'Yan until '+clock(q.until)
  const moves=[]
  function add(key,label,cost,cmd=[key]){moves.push({key,label,cost:cost+' min',cmd})}
  if(min&&!reason)add('check',q.changed?'Scan Min’s code':'Check M-017',checkCost(q))
  if(min&&q.live.check==='relay'&&!q.cover&&!q.changed&&!q.lock.M&&q.time+5<=30)add('call','Call Mei',3)
  if(cart&&!marketIssue(q))add('book-M','Leung → Market 04',1,['book','M'])
  if(cart&&!stationIssue(q))add('book-S','Leung → Station 12',1,['book','S'])
  if(canAsk(q))add('ask','Ask Min for a change',willAccept(q)?Math.max(2,26-q.time):2)
  if(walking)add('arrival','Wait for the cart',q.arrival-q.time,['wait',q.arrival-q.time])
  if(min)add('pass-min','Call Min tomorrow',1,['pass','min'])
  if(cart)add('pass-leung','Call Leung tomorrow',1,['pass','leung'])
  const wait=cart&&marketIssue(q)&&stationIssue(q)
  return {info,crew,reason:[reason,wait].filter(Boolean).join(' '),moves}
 }
 function show(){
  const q=pages.at(-1),later=!!q.chapter,view=later?Passage.view(q):market(q)
  const finished=later?!!view.report:q.stage==='wrap'
  const now=later?view.time:clock(q.time)
  const info=later?view.people.map(a=>line(a.name,a.status+' · '+a.due)).join('')+
   view.slots.map(a=>line(a.label,a.status)).join(''):view.info
  const names=later?view.edition:view.crew
  const tally=(later?q.hands:q.work)+' min by hand'
  const events=pages.length>1?q.events.slice(pages.at(-2).events.length):[]
  const text=events.map(e=>e.note).join(' ')||'One minute to open this page. Choose the next move.'
  const report=finished?(later?view.report.lines.join(' '):Ledger.summary(q).pending.length?'The morning desk inherits a callback for '+Ledger.summary(q).pending.map(id=>people[id]).join(' and ')+'.':'Both orders stored. No callbacks.'):''
  moves=finished?[]:later?view.actions:view.moves
  dialog('practice',finished?'End of the test':'Try your draft',
    '<div class="simTop"><b class="simClock">'+now+'</b><div>'+names+'<br>'+tally+'</div></div>'+
    '<div class="simLines">'+info+'</div><p class="simLog">'+text+'</p>'+
    (report||view.reason?'<p class="simWhy">'+(report||view.reason)+'</p>':'')+
    '<div class="simMoves">'+moves.map(a=>button(a.key,'<span>'+a.label+'</span><small>'+a.cost+'</small>','menuBtn')).join('')+'</div>'+
    '<div class="simFoot">'+button('undo','Undo','quiet',pages.length===1)+button('reset','Reset','quiet',pages.length===1)+button('compare','Back to test','secondary')+'</div>',
    'Rehearsal / Real book unchanged','simSheet')
 }
 return key=>{
  if(key==='begin'){
   if(dialogName!=='test')return
   pages=[passage?Passage.apply(passage,['publish',plan]):Ledger.apply({...s,until:staff},['publish',draft])]
  }else{
   if(dialogName!=='practice')return
   if(key==='compare'){pages=[];moves=[];play('turn');return passage?rehearse():testDraft()}
   if(key==='reset')pages.length=1
   else if(key==='undo'){if(pages.length>1)pages.pop()}
   else{
    const a=moves.find(m=>m.key===key)
    if(!a)return
    pages.push(passage?Passage.apply(pages.at(-1),[a.key]):Ledger.apply(pages.at(-1),a.cmd))
   }
  }
  play(key==='begin'?'unfold':'chalk')
  show()
 }
})()
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-sim]')
 if(b&&!b.disabled)scratch(b.dataset.sim)
})
