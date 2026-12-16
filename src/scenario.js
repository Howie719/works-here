// All times are minutes past 23:00. Each shift ends before midnight.
const Pier = (() => {
const nights = [
  null,
  {start:14, until:30, name:'The first slip', date:'14 OCT', online:false},
  {start:18, until:30, name:'The returning slip', date:'15 OCT', online:true},
  {start:18, until:19, name:'The early boat', date:'16 OCT', online:true}
]
const slots={M:'Market 04', S:'Station 12'}
const people={min:'Ah Min', leung:'Mr Leung', yan:'Yan'}
const rules = {
 intake:{
  net:['Online only','City 1.0','Dispatch','An online ID goes straight into the book. A stall without a signal gets no slip.'],
  paper:['Offline slip','Ferry kiosk 0.8','Mei','Print a number in the rain. When the line comes back, sync that number once. Printing alone holds no space.'],
  sync:['Offline + SMS','City 2.0','Dispatch','Mei’s paper number, plus a code by text. A new code needs a phone with a signal and the holder’s consent.']
 },
 route:{
  local:['Market only','Night Market 1.0','Yan','Only Market 04 takes requests. If it fills up, the next person waits.'],
  cross:['Both lockers','City 2.0','Dispatch','A confirmed online order can use Station 12. The walk takes eight minutes, even with a cart.']
 },
 check:{
  desk:['In person','Night Market 1.0','Yan','Match the old slip against the book at Market 04. Yan needs three minutes on site.'],
  scan:['Code scan','City 2.0','Dispatch','The scanner takes one minute. It can’t read a handwritten number. Ask before changing a paper promise.'],
  relay:['Relief clerk','Ferry kiosk 0.8','Mei','Call Mei to cover the desk. Allow three minutes to hand over the book and two to check the paper.']
 }
}
const sets={
 start:{intake:'net',route:'local',check:'desk'},
 market:{intake:'paper',route:'local',check:'desk'},
 city:{intake:'sync',route:'cross',check:'scan'},
 mix:{intake:'sync',route:'cross',check:'desk'}
}
const stages={intake:'Intake',route:'Allocation',check:'Verification'}
const equal=(a,b)=>Object.keys(rules).every(k=>a[k]===b[k])
const isRuleSet=r=>r && typeof r==='object' && Object.keys(r).length===3 && Object.keys(rules).every(k=>typeof r[k]==='string' && Object.hasOwn(rules[k],r[k]))
function variant(r){
 if(equal(r,sets.start)||equal(r,sets.market)) return 'market'
 if(equal(r,sets.city)) return 'city'
 return 'mix'
}
const title=r=>({market:'Night Market',city:'City Network',mix:'Patchwork'})[variant(r)]
const clock=m=>String((23+Math.floor(m/60))%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
const baseTicket={id:'M-017',owner:'min',origin:'NM 1.1',due:30,condition:'Match paper to the book at Market 04 by 23:30. One deposit per night for three nights. Collect at 05:00.',promise:'A check at the counter. This slip alone holds no locker.'}
const batch=n=>n===1?['min']:['min','leung']
const nameOf=(r,n)=>variant(r)==='market'?(equal(r,sets.start)?'NM 1.0':'NM 1.1'):variant(r)==='city'?'CT 2.0':'P'+n+'.'+Object.keys(rules).map(k=>Object.keys(rules[k]).indexOf(r[k])).join('')
const lines={
 one:'The signal’s gone again. Can you write me a slip? These prawns need to go on ice before my bus.',
 print:'Three nights, same box of trays. I’ll pick them up at five each morning. Can we use one slip?',
 pending:'It’s got my number on it. Does that mean there’s a space for me?',
 returned:'I kept the slip dry. Will it still work?',
 early:'Yan’s gone to catch the crew boat. I can borrow the tea stall’s phone at 23:26, if that helps.',
 leung:'I’m off the packing line at last. I can push this cart to the station. Just get the stock cold by 23:40.',
 boat:'The last crew boat moved up. I have to leave at 23:19. Mei can cover if you bring her the book.'
}
return {nights,slots,people,rules,sets,stages,equal,isRuleSet,variant,title,clock,baseTicket,batch,nameOf,lines}
})()
