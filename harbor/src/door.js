// The tag, the open work order and the two door indicators read the same ledger.
// A paper check, a hold and a confirmed load have separate lifetimes.
function doorInk(q){
 if(!q.book&&q.lock.M!=='leung')return null
 const stored=q.lock.M,held=protectedNow(q)
 const by=stored==='leung'||q.changed?'Dispatch':q.cover?'Mei':q.departed&&!stored?'Desk':'Yan'
 if(stored)return {id:stored==='min'?q.book.id:q.online.at(-1).id,stamp:'LOCKED',until:'05:00',by,line:'Pick up at five'}
 const id=q.book.id
 if(!pending(q.min))return {id,by:'Desk',stamp:held?'HELD':'CLOSED',until:held?'23:30':'05:05',line:'Call stall 07'}
 return {id,by,stamp:held?'HELD':q.night===1?'PAPER':'OPEN',until:'23:30',
  line:q.changed?'Code agreed':q.cover?'Mei has book':held?'Hold for Min':q.night===1?'Check first':'First in'}
}
function noteOnDoor(){
 if(passage)return
 const q=s,m=doorInk(q),who=q.lock.M,occupied=!!who,held=protectedNow(q)
 const latest=id=>q.events.filter(e=>e.night===q.night&&e.who===id)
 const checked=latest(who).find(e=>e.note.startsWith('Confirmed and locked'))
 const stamped=q.night===1&&hand.seal&&!occupied
 const header=occupied?'Stored':held?'Held':stamped?'Stamped':q.night===1&&q.book?'Paper only':'Open'
 const stat=occupied?people[who]+' · '+m.id+' · '+clock(checked.at):held?'For Ah Min through 23:30':'1 free · No load inside'
 const instruction=q.skipped?(occupied?'Leung has the key. Pickup at five.':'Open for the first online order.'):occupied?(who==='min'?'Top shelf. Leave the key for mornings.':'Leung came first. Keep Min’s number.') :
  stamped?'Stamped. Turn the lock.':q.night===1?q.book?'Bring the paper to verify.':'Line’s down. Try the hand crank.':
  held?'Keep 04 for Min until half past.':'First confirmed load gets 04.'
 let check=''
 if(q.skipped)check='Online orders only. No paper slip outstanding.'
 else if(!q.book)check='No paper issued.'
 else if(who==='min')check=checked.cause+'. Pickup at 05:00.'
 else if(!pending(q.min))check='M-017 · '+(q.min==='expired'?'Missed cutoff.':'Passed on.')+' Call stall 07 at 05:05.'
 else if(occupied&&q.matched)check='M-017 matches. Leung’s cart still has 04.'
 else if(occupied)check='No space for M-017. Leave a callback before closing.'
 else if(!q.published)check='M-017 · No space held. Match by 23:30.'
 else if(q.changed)check='M-017 · Code for tonight. Scan by 23:30.'
 else {
  const why=checkIssue(q)
  check='M-017 · No space confirmed. '+(why||'Check the slip with '+(q.cover?'Mei':'Yan')+' by 23:30. Allow '+checkCost(q)+' min.')
  if(q.asked)check+=' Ah Min declined a change.'
  else if(why&&q.live.check==='relay'&&!q.cover&&q.time+5<=30)check+=' Call Mei now. Handover and check take 5 min.'
 }
 const hands=q.cover?'Mei has the book':q.departed?'Yan left at '+clock(q.until):'Yan here until '+clock(q.until)
 const cart=q.lock.S?q.leung==='walking'?'Reserved · Mr Leung due '+clock(q.arrival):'Stored · Mr Leung at '+clock(q.arrival):
  !q.published&&q.night>1?'Waiting for tonight’s page':q.live.route==='cross'?'Free · 8 min on foot':'Unlinked'
 const entry=(title,detail)=>'<div><dt>'+title+'</dt><dd>'+detail+'</dd></div>'
 const issue=q.night===1?'Intake':q.published?'In use':'Last page'
 const memo= q.night===1?q.book?'Ticket desk':'Yan':occupied?'Night desk':'Last shift'
 const history=q.book?'<button class="quiet" data-act="receipt">'+icon('receipt',18)+' Trace M-017</button>':''
 dialog('door','Market 04','<div class="inkStatus"><strong>'+header+'</strong><b>'+stat+'</b></div>'+
 '<blockquote>'+instruction+' <cite>— '+memo+'</cite></blockquote>'+
 '<dl>'+entry('Counter',check)+entry('On duty',hands)+entry('Station 12',cart)+
 entry(issue,q.edition+' · '+ruleInfo(q.live,'check')[0])+'</dl>'+
 row(history+btn('dismiss','Fold note','secondary','back')),'Door book / '+nights[q.night].date+' · '+clock(q.time),'doorPaper paperModal')
 play('unfold')
}
function doorButton(){
 return '<button class="slipTab" data-door aria-label="Unfold Market 04 door note">'+reach22('read')+'<span>Door note</span></button>'
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-door]'))noteOnDoor()
})
// Near and far can be reached directly from the same tactile station rail.
function wireRail(v){
 const points=!v?['locker','station','clerk']:passage.chapter===2?['locker','field',passage.queue[0]||'bay']:['field','field','tower']
 const rail=$('.rail .facilities')
 rail.querySelectorAll('.stat').forEach((node,i)=>{
  const el=document.createElement('button'),key=points[i]
  el.className='stat';el.dataset.walkTo=key
  el.innerHTML=node.innerHTML
  const destination=key==='field'?'Open '+sheetName():'Approach '+({locker:v?'Dock 08':'Market 04',station:'Station 12',clerk:'the duty desk',tower:'the exchange',bay:'the pier',leung:'Mr Leung',min:'Ah Min'})[key]
  el.title=destination
  el.setAttribute('aria-label',destination+' · '+node.querySelector('b').textContent+' · '+node.querySelector('span').textContent)
  node.replaceWith(el)
 })
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-walk-to]')
 if(!b||!walking)return
 if(b.dataset.walkTo==='field'){fieldDialog();return}
 if(port)port.visit(b.dataset.walkTo)
})
