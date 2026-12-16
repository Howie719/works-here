'use strict'
const {nights,rules,sets,stages,clock,people,slots,variant,title,nameOf,equal,lines}=Pier
const {open:pending,protectedNow,checkIssue,marketIssue,stationIssue,checkCost,canAsk,willAccept}=Ledger
const $=s=>document.querySelector(s)
const portraits={min:'@@art/ink-min.svg@@',leung:'@@art/ink-leung.svg@@',yan:'@@art/ink-yan.svg@@',mei:'@@art/ink-mei.svg@@'}
const build='1.0.1'
let passage=null
const copying=typeof circulation==='function'
const dlg=$('#dialog')
let s=Ledger.initial(),draft,compare,staff,priority,trialKey='',dialogName='',from='',previousFocus,changedStage=false
let muted=true,level=0.55,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,localOK=true,noticeTimer
let storeKey='works-here:trilogy:1'
const escapeText=str=>String(str).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
function btn(act,text,cls='secondary',glyph='',extra=''){
 return '<button class="'+cls+'" data-act="'+act+'" '+extra+'>'+text+(glyph?icon(glyph):'')+'</button>'
}
function action(act,text,cost,cls='primary',glyph='arrow'){
 return btn(act,'<span>'+text+'</span>'+(cost?'<small>+'+cost+' min</small>':''),cls,glyph)
}
const art=who=>'<img alt="" width="108" height="108" src="'+portraits[who]+'">'
const stamped=v=>'<span class="stamp">'+v+'</span>'
const mono=t=>'<span class="mono">'+t+'</span>'
const label=(t,c='')=>'<span class="label '+c+'">'+t+'</span>'
function ruleInfo(r,k){return rules[k][r[k]]}
function ruleSheet(){
 const r=s.live,theme=variant(r),mode=s.stage==='draft'||s.stage==='update',edition=s.edition
 const heading=mode&&s.night>1?'Previous page':'Current page'
 return '<aside class="sheet '+theme+'" aria-label="Page rules">'+
 '<div class="sheetTop">'+label(heading)+' '+stamped(edition)+'</div>'+
 '<h2>'+title(r)+'</h2>'+
 '<div class="ruleList">'+Object.keys(rules).map(k=>{
  const [text,source]=ruleInfo(r,k)
  return '<button data-origin="'+(source.startsWith('City')?'city':'market')+'" data-act="rule-'+k+'">'+icon(k,19)+'<span>'+stages[k]+'</span><b>'+text+(theme==='mix'?'<small>'+source+'</small>':'')+'</b>'+icon('more',14)+'</button>'
 }).join('')+'</div><div class="sheetFoot"><i aria-hidden="true"></i>'+
 btn('sources','Rule sources','text','arrow')+'</div></aside>'
}
function statusBar(v){
 const door=k=>s.lock[k]?s[s.lock[k]]==='walking'?'Reserved':'Stored':k==='M'&&protectedNow(s)?'Set aside':k==='S'&&s.live.route==='local'?'Unlinked':'1 free'
 const parts=v?v.slots:[{label:'Market 04',status:door('M')},{label:'Station 12',status:door('S')},
 {label:s.cover?'Mei':s.departed?'Desk empty':'Yan on duty',status:s.cover?'On relief':s.departed?'Left '+clock(s.until):'Until '+clock(s.until)}]
 const symbols=v?passage.chapter===2?['lock','route','staff']:['lock','intake','book']:['cabinet','train','staff']
 return '<section class="facilities" aria-label="Locker and staffing status">'+parts.map(({label,status},i)=>{
 const symbol=symbols[i]
 return '<div class="stat">'+icon(symbol,25)+'<div><b>'+label+'</b><span>'+status+'</span></div></div>'
 }).join('')+'</section>'
}
function scene(v){
 const chapter=passage?.chapter||1,where=v?.location||'Salt Pier Night Market'
 const ttl=v?.chapterTitle||'The Old Receipt'
 document.title='Works Here • '+ttl
 return '<div class="chapterName"><h2><span>0'+chapter+'</span>'+ttl+'</h2><span class="place">'+icon('pin',16)+where+'</span></div>'+
 '<div class="landscape n'+chapter+'" role="img" aria-label="'+['','Salt Pier’s stalls and public cold lockers under a full moon','A ferry docking at first light','The district exchange and rooftop aerials'][chapter]+'"></div>'+statusBar(v)+
 '<div class="annotation">'+(v?fieldSheet(v):counterNote())+'</div>'
}
function counterNote(){
 if(s.skipped)return note('The city desk is taking online orders. No handover from the first night.')
 const paper=s.night===1
 const tip=paper?s.book?'One slip for all three nights. Each morning, cross off just one line.':'If the signal goes, try Mei’s printer at the ferry. I’ll check the paper here.':s.held?'Hold 04 for Ah Min through 23:30. Check the book before you turn the key.':'Leave 04 open. First confirmed order gets the door.'
 return '<aside class="byHand">'+(paper?art('yan'):'<div class="tear">M-017<small>'+nights[s.night].date+'</small></div>')+'<div>'+label(paper?'Yan’s counter note':'Last night’s handover')+'<p>'+tip+'</p></div></aside>'
}
function timeRail(v){
 const round=passage?.round
 return '<div class="timeRail"><div class="night">'+(v?'Shift 0'+round+' <span>/ 02</span>':'Night 0'+s.night+' <span>/ 03</span>')+'</div><time>'+(v?.time||clock(s.time))+'</time>'+
 (v?btn('field',sheetName(),'text clockWhere','more'):'<span class="signal">'+pixel('signal')+'Weak signal</span>')+'</div>'
}
function badge(who){
 const state=s[who],stat={waiting:'Waiting',paper:'Paper slip',online:'Unassigned',stored:'Stored',walking:'Reserved',code:'Code agreed',expired:'Expired',passed:'Callback'}
 return '<span class="badge '+state+'">'+(state==='stored'||state==='walking'?icon('tick',15):'<i></i>')+stat[state]+'</span>'
}
function quote(who,line,role,deadline){
 return '<div class="quote">'+art(who)+'<div class="speaker"><div class="person"><h3>'+people[who]+'</h3><span class="role">'+role+'</span>'+(deadline?'<span class="deadline">'+icon('clock',15)+'By '+clock(deadline)+'</span>':'')+'</div>'+
 '<p>“'+line+'”</p></div></div>'
}
function heading(t,tail=''){
 return '<div class="sectionHead"><h2>'+t+'</h2><div class="hair"></div>'+tail+'</div>'
}
function note(text,kind=''){
 return '<div class="note '+kind+'">'+text+'</div>'
}
function row(content,cls=''){
 return '<div class="row '+cls+'">'+content+'</div>'
}
function editorButton(){
 if(s.night===1)return action('edit','Borrow a rule')
 if(s.stage==='update')return action('update','Read city update')
 return action('edit',s.night===2?'Compare versions':'Rework the page')
}
function firstNight(){
 const first=s.stage==='draft',printed=!!s.book
 const prompt=first?'This page only takes online requests. Borrow a rule that works offline.':!printed?'The offline rule is live. Print a three-night slip for Ah Min.':'A paper slip doesn’t reserve a door. Yan can check it at Market 04 now.'
 const buttons=first?editorButton():!printed?action('print','Print offline slip',1):action('check','Check & store',3)+btn('receipt','Open M-017','quiet','receipt')
 return '<div class="dispatchLabel">'+label('At the counter')+badge('min')+'</div>'+
 '<article class="customer">'+quote('min',first?lines.one:printed?lines.pending:lines.print,'Stall 07',30)+'</article>'+
 '<div class="prompt">'+prompt+'</div>'+row(buttons)
}
function brief(){
 const update=s.stage==='update'
 const calls=s.events.filter(e=>e.at===365&&e.night===s.night-1)
 const msg=s.night===2?'The station is on the same network tonight.':lines.boat
 return heading(nights[s.night].name,mono('2 waiting'))+
 '<article class="customer">'+quote('min',s.night===2?lines.returned:lines.early,'M-017',30)+
 '<div class="divider"></div>'+quote('leung',lines.leung,'Online',40)+'</article>'+
 note((s.held?'Market 04 set aside until 23:30.':'Market 04 open to the first confirmed order.')+' '+(update?'Dispatch sent an update.':msg),s.night===3?'alert':'')+
 row(editorButton()+btn('receipt','Old receipt · M-017','quiet','receipt'))+
 calls.map(e=>note('05:05 callback · '+e.note)).join('')
}
function orderRow(who){
 const min=who==='min',state=s[who],id=min?'M-017':s.online.at(-1).id
 const event=s.events.filter(e=>e.night===s.night&&e.who===who).at(-1)
 let context=event.note,buttons=''
 if(min&&pending(state)){
  const issue=checkIssue(s)
  if(!issue){
   context=s.matched?'Slip checked. The box is still outside.':s.changed?'The tea stall received the code. Ah Min agreed to one scan.':(s.cover?'Mei has the book.':'Yan has the book.')+' Market 04 is free for the paper check.'
   buttons+=action('check',s.matched?'Lock the box':s.changed?'Scan & store':'Check & store',checkCost(s))
  }else{
   context=issue
   if(s.live.check==='relay'&&!s.cover&&!s.lock.M){
    if(s.time+5<=30)buttons+=action('call','Get Mei to cover',3)
    else context+=' The handover and check need five minutes.'
   }
  }
  if(s.asked&&!s.changed)context+=' '+s.book.history.filter(e=>e.cause.startsWith('Change refused')&&e.night===s.night).at(-1).note
  if(canAsk(s)&&(issue||s.night===3))buttons+=btn('ask','Ask to change','secondary','swap')
  if(issue)buttons+=btn('pass-min','Leave callback','quiet')
 }else if(!min&&state==='online'){
  const m=marketIssue(s),b=stationIssue(s)
  context=m&&b?m+' '+b:m?m+' The station is an eight-minute walk.':b?'Market 04 is free. '+b:'Market 04 is closest. Sending the cart to Station 12 keeps the market door free.'
  if(!m)buttons+=action('book-M','Use Market 04',1,'secondary')
  if(!b)buttons+=action('book-S','Send to station',1,'secondary')
  if(m&&b)buttons+=btn('pass-leung','Leave callback','quiet')
 }else if(state==='walking'){
  if(pending(s.min)){
   const cost=s.live.check==='relay'&&!s.cover&&!s.changed?5:checkCost(s)
   if(s.arrival+cost>30)context+=' Waiting until then leaves too little time for the '+cost+'-minute check. You can work while he walks.'
   else context+=' You can work while he walks.'
  }
  buttons+=action('arrival','Wait for cart',s.arrival-s.time,'secondary')
 }
 const closed=!pending(state)
 if(!min&&state==='online'&&!stationIssue(s))context+='<span class="routeTimes">Book '+clock(s.time+1)+' → Walk 8 min → '+clock(s.time+9)+'</span>'
 return '<article class="customer active '+(closed?'resolved':'')+'"><div class="orderHead">'+art(who)+'<div><h3>'+people[who]+'</h3>'+btn(min?'receipt':'online',id,'text','receipt')+'</div><div class="orderStatus">'+badge(who)+(!closed?'<span class="deadline">By '+clock(min?30:40)+'</span>':'')+'</div></div><p>'+context+'</p>'+(buttons?row(buttons):'')+'</article>'
}
function dispatch(){
 if(s.skipped)return heading('Packing yard')+orderRow('leung')+row(btn('retry','Replay this shift','quiet','back'))
 const list=['min','leung'].sort((a,b)=>Number(pending(s[b]))-Number(pending(s[a])))
 return heading('Requests',btn('wait','Advance time','quiet','clock'))+list.map(orderRow).join('')+row(btn('retry','Replay this shift','quiet','back'))
}
function report(a){
 if(a.skipped)return '<p>The shutters stayed down. No order taken.</p>'
 const who=(id,place)=>'<li><b>'+people[id]+'</b><span>'+(a[id]==='stored'?'Stored · '+place:a[id]==='expired'?'Missed cutoff · callback':'Passed on · callback')+'</span></li>'
 return '<ul class="report">'+ (a.min?who('min','Market 04'):'')+(a.leung?who('leung',a.walk?'Station 12':'Market 04'):'')+
 '<li><b>On foot</b><span>'+(a.walk?'Mr Leung · 8 min':'No extra walk')+'</span></li><li><b>Desk time</b><span>'+
 (a.repaired&&a.night===2?(a.work>1?(a.cover?'Mei':'Yan')+' · '+(a.work-1)+' min + ':'')+'You · 1 min':
 a.work?(a.cover?'Mei':'Yan')+' · '+a.work+' min':'No manual check')+'</span></li>'+
 (a.changed?'<li><b>Changed terms</b><span>Ah Min agreed to SMS</span></li>':'')+
 '<li><b>For next shift</b><span>'+(a.pending.length?'Call '+a.pending.map(w=>people[w]).join(' and '):'No open requests')+'</span></li></ul>'
}
function wrap(){
 const a=Ledger.summary(s),final=s.night===3
 const msg=s.night===1?'“Keep this number for tomorrow, will you? I’ll be back with the next trays.”':a.pending.length?'A callback keeps the case in the book. It cannot cool tonight’s stock.':s.changed?'“That text came through just in time. The tea stall’s closing now.”':s.cover?'Mei puts down the book. Her last ferry customers have already gone.':'The lock clicks. Yan rubs the ink off his thumb.'
 return heading('Shift report',mono(s.edition))+'<article class="customer">'+report(a)+'</article>'+note(msg)+
 row(action(final?'closeStory':'handover',final?'Close the book':'Write handover')+btn('receipt','Open M-017','quiet','receipt')+btn('retry','Replay shift','quiet','back'))
}
function ending(){
 const n=s.shifts.reduce((t,a)=>t+Number(a.min==='stored')+Number(a.leung==='stored'),0)
 if(s.skipped)return heading('Three nights at Salt Pier')+'<p class="outro">'+(s.cover?'“I’m on at North Quay. Bring the book.” &nbsp; — Mei':'“Mei’s at North Quay. Take her the book.”')+'</p>'+'<p class="outro">Leung stored '+n+' of 2 loads. No ticket was issued on the first night.</p>'+
 s.shifts.map(a=>'<details><summary>Night 0'+a.night+'</summary>'+report(a)+'</details>').join('')+
 row(action('continue','Leave for North Quay')+btn('replay','Play again','quiet'))
 return heading('Three nights at Salt Pier')+'<p class="outro">'+(s.cover?'“I’m on at North Quay. Bring the book.” &nbsp; — Mei':'“Mei’s at North Quay. Take her the book.”')+'</p>'+'<p class="outro">One slip, '+n+' of 5 deposits stored. '+(s.min==='stored'?'Ah Min folds M-017 along the same crease. “See you at five.”':'Ah Min takes the trays back down the lane. Her number stays in the book.')+'</p>'+
 s.shifts.map(a=>'<details '+(a.night===3?'open':'')+'><summary>Night 0'+a.night+' · '+title(a.live)+' · '+a.edition+'</summary>'+report(a)+'</details>').join('')+
 row(action('continue','Leave for North Quay')+btn('receipt','Trace M-017','secondary','receipt')+btn('replay','Play again','quiet')+(copying?btn('share','Make a copy','quiet','share'):''))
}
function render(focus=false){
 const v=passage?Passage.view(passage):null
 const panel=v?chapterDesk(v):s.stage==='end'?ending():s.stage==='wrap'?wrap():s.night===1?firstNight():s.stage==='live'?dispatch():brief()
 Object.assign(document.body.dataset,{page:v?chapterTheme(passage):variant(s.live),chapter:passage?.chapter||1,round:passage?.round||s.night,
  night:s.night,stage:passage?.phase||s.stage})
 $('#main').innerHTML=(branch?'<div class="branch">Independent copy · '+escapeText(branch.chain.at(-1)[2]||'Unsigned')+btn('home','My desk','text','back')+'</div>':'')+
 '<div class="spread"><div class="illustration">'+scene(v)+'</div><div id="desk" class="desk" tabindex="-1">'+timeRail(v)+
 '<section class="work" aria-label="On shift">'+panel+'</section>'+(v?chapterSheet(v):ruleSheet())+'</div></div>'+
 '<footer><span>'+icon('clock',15)+'Time moves only when you act.</span>'+btn('contents','Chapters','text','book')+btn('guide','How to play','text','info')+'</footer>'
 $('#ledger').innerHTML=icon('book',21)+'<span>Ledger</span>'
 $('#menu').innerHTML=icon('menu',23)
 updateSound()
 if(focus){
  const d=$('#desk')
  d.focus({preventScroll:true})
  const b=$('.work .primary')||$('.work .secondary')||$('.work button')
  if(b&&(b.getBoundingClientRect().bottom>innerHeight-14||d.getBoundingClientRect().top<0))d.scrollIntoView({block:'start'})
 }
}
