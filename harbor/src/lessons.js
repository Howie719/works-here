// Fast gestures only edit a draft. Every real action still passes through commit.
function learn(){
 draft={...sets.market}
 staff=s.until;priority='min';compare='city'
 play('unfold');testDraft()
}
function restorePaper(){
 if(s.stage==='update')commit('read')
 if(s.stage!=='draft')return
 draft={...sets.city,check:'desk'}
 staff=s.until;priority='min';compare='city'
 play('hand');testDraft()
}
function fieldHint(v){
 if(passage.chapter===2)return v.people.map(a=>a.name+' '+a.due).join(' · ')+'<br>Dock 08 needs 3 min to dry. '+(passage.bag?'One ice bag left.':'No ice left.')
 return passage.round===1?(passage.archive?'M-017 closed':'T-017 test only')+' · F-017 sent twice<br>Only the ferry needs a door.':
 'M-018 and F-018 need different doors.'+(passage.debt?' First, call Mei.':'')
}
function firstShift(){
 const first=!s.published,printed=!!s.book
 const words=first?'No signal again. Can you write me a slip? These prawns need ice before my bus.':printed?
   'That’s my number. Does it mean there’s room for my prawns?':'Same stall, three nights. Could you put them on one slip?'
 const label=first?'Try Mei’s slip':printed?'Check & store':'Print M-017'
 const tip=first?'Borrow her offline rule':printed?'Show Yan the paper':'One number, no booking yet'
 const code=first?'learn':printed?'check':'print'
 const cost=first?'':printed?'3 min':'1 min'
 return '<div class="speech"><div><h3>Ah Min</h3><span>'+icon('clock',17)+'By 23:30</span></div><p>“'+words+'”</p></div>'+
 '<div class="take">'+btn(code,'<span>'+label+'<small>'+tip+(cost?' · +'+cost:'')+'</small></span>','primary','arrow')+
 (printed?btn('receipt','Read M-017','quiet','receipt'):'')+'</div>'
}
function firstTest(){
 const a=Ledger.trial(s,draft).s
 dialog('test','Mei’s offline slip',
 '<p class="lead">“My ferry printer works without a signal. Borrow that bit and keep Yan’s check.”</p>'+
 '<div class="loan">'+label('Ferry kiosk 0.8 → Salt Pier')+'<p><del>Online only</del> '+icon('arrow',18)+' <b>Offline slip</b></p></div>'+
 '<div class="trialSteps"><div>'+mono('23:15')+'<p>Publish the change.</p></div>'+
 '<div>'+mono(clock(a.book.issued))+'<p>Print M-017. <b>The locker is still free.</b></p></div>'+
 '<div>'+mono(clock(a.time))+'<p>Yan checks the slip and locks the door.</p></div></div>'+
 row(action('publish','Publish v1.1',1)+btn('dismiss','Put it back','quiet')), 'Trial only / No time spent','paperModal')
}

function previewLine(){
 const q=Ledger.trial(s,draft,staff,priority).s
 const saved=['min','leung'].filter(id=>q[id]==='stored')
 const result=['Both wait.',(saved[0]==='min'?'Leung':'Ah Min')+' waits.','Both stored.'][saved.length]
 return result+' '+(q.work?q.work+' min by hand.':'No manual check.')+(q.lock.S?' Leung walks 8 min.':'')
}
