// The workbench never edits an order. The ledger takes over at the point of issue.
const technique={
 roller:{name:'Hand roller',sound:'crank',repeat:'One turn. The paper catches, then the number comes through.'},
 pen:{name:'Counter book',sound:'write',repeat:'Tear along the teeth. One diagonal line across the stub.'},
 carbon:{name:'Carbon press',sound:'carbon',repeat:'Press with the heel of the hand. Peel back the blue leaf.'},
 relief:{name:'Yan’s book',sound:'write',repeat:'Yan tears off the numbered half and marks the stub.'}
}
const workMethod=()=>s.method==='relief'?'pen':s.method||'roller'
function benchButton(key,text,minor=false){
 const mark={wind:'turn',book:'read',tear:'take',write:'touch',press:'take',show:'read',right:'lift',left:'take',copy:'turn',insert:'touch'}[key]
 const simple=key==='wind'||key==='book'&&['jam','blank'].includes(hand.bench)
 const noun={relief:'Ask Yan',batch:'Test',feed:'Pass it back',repeat:'Let Yan try',skip:'Keep it here',fishFeed:'Fish drive',carbonShortcut:'Poster rubbing',book:'Book',wind:'Turn',copy:'Mei’s roller',right:hand.bench==='mount'?'Stripe up':'Flip',left:'Stripe down',tear:'Tear',insert:'Use carbon',write:'Mark',press:'Peel',otherUse:'Backlight',shelve:'Keep',gift:'Give to Mei',clip:'Make a clip',copyWheel:'Let Mei copy',mount:'Flip',queue:'Try three',useRoller:'Fit · 1 min',usePaper:hand.bench==='relief'?'Yan · 1 min':'Use · 1 min',putAway:'Hand over',terms:'Terms',finish:'Close up',undoLesson:'Start over',inspect:'Go on',old:'Take slip',replay:'Again',backSample:'Back',prove:'Her turn',again:'Again'}[key]
 return '<button class="benchBtn'+(minor?' light':'')+(simple?' bare22':'')+'" aria-label="'+text+'" data-bench="'+key+'">'+(mark?reach22(mark):'')+'<span>'+(noun||text)+'</span></button>'
}
function worktop(title,method,phase,copy,buttons,category='Scrap paper  /  Clock stopped',city=false,num='T-03'){
 const action=craftScene(method,phase,city,num,buttons[0][0])
 dialog('bench',title,action+'<div class="benchFoot"><div class="benchText" aria-live="polite">'+copy+'</div><div class="benchBtns">'+buttons.map(args=>benchButton(...args)).join('')+'</div></div>',category,'paperModal onBench')
 enableHandling(buttons[0][0])
}
function rememberBench(part){
 Object.assign(hand,part)
 safeStorage.put(handSlot(),JSON.stringify({key:handKey,data:hand}))
}
function seeBench(site,sound){
 rememberBench({bench:site})
 if(sound)play(sound)
 const sketch=(title,m,p,line,...choices)=>worktop(title,m,p,line,choices)
 switch(site){
 case 'jam':
  return sketch('No signal','roller','idle','No signal.',
   ['wind','Turn the handle'],['book','Open the book',true],
   ...(Coast.has('foundry')?[['fishFeed','Borrow the fish drive',true]]:[]))
 case 'blank':
  return sketch('A blank strip','roller','blank','It feeds. No ink.',
   ['copy','Look at Mei’s roller'],['book','Try the book',true])
 case 'mount':
  return sketch('A spare type wheel','roller','idle',s.sample?'Where does the stripe go?':'Mei’s spare. Which way up?',
   ['right','Line towards the feed'],['left','Line towards you',true])
 case 'otherUse':
  return sketch('A strip in the window','roller','mirror','“Look. It reads through the glass.”',
   ['gift','Give Mei the wheel'],['copyWheel','Let her copy it',true],['clip','Use the shaft as a clip',true])
 case 'mirror':
  return sketch('The numbers face in','roller','mirror','Backwards.',
   ['right','Turn the wheel over'],...(s.sample?[]:[['shelve','Leave it in the shop',true],['otherUse','Hold it to the light',true]]),['book','Use the book',true])
 case 'roller':
  return sketch('A number in the dark','roller','issue',hand.fish?'One tooth per tug. Trial only.':'Trial only.',
   ['useRoller','Fit to the printer · 1 min'],['mount','Turn it around',true],['queue','Run a batch',true])
 case 'book':
  return sketch('The counter book','pen','idle',(s.sample?({gift:'Mei has the wheel.',copy:'The ferry has its own copy.',clip:'The shaft holds the leaves flat.',shelf:'The wheel stays in the shop.'})[s.sample]+' ':'')+'Two halves. One number.',
   ['tear','Tear a test slip'],[Coast.has('press')?'carbonShortcut':'insert',Coast.has('press')?'Use your poster rubbing':'Slide in the blue sheet',true],['relief','Ask Yan to take over',true])
 case 'tear':
  return sketch('The other half','pen','blank','The stub stays here.',
   ['write','Mark the stub'],['book','Put it down',true])
 case 'insert':
  return sketch('Blue side down','carbon','idle','Blue side down.',
   ['press','Press and peel'],['book','Take the sheet out',true])
 case 'pen':case 'carbon':
  return sketch(site==='pen'?'One stroke':'Two impressions',site,'issue','Both halves match.',
   ['usePaper','Open for orders · 1 min'],['queue','Try a queue',true],['book','Try another way',true])
 case 'relief':
  return sketch('Leave it with Yan','pen','idle','“I’ll sign it. You lock up.”',
   ['usePaper','Use Yan’s spare · 1 min'],['book','Stay at the desk',true])
 }
}
function queueTest(method,step=0){
 rememberBench({sample:method,sampleStep:step})
 const n=method==='pen'?step:step?3:0
 const slots=[1,2,3].map(i=>'<span class="trialStub '+(i<=n?'inked':'')+'">'+(i<=n?'T-0'+i:'—')+'</span>').join('')
 const copy=method==='pen'?'One stub per hand.':method==='roller'?'One notch per turn.':'One press, three lines.'
 worktop('Three waiting baskets',method,n?'issue':'idle','<div class="trialRow">'+slots+'</div>'+copy,
  [...(n<3?[['batch',method==='pen'?'Mark one stub':method==='roller'?'Turn continuously':'Press the sheet']]:[]),['backSample','Back to the bench',true]],'Rehearsal  /  No orders',false,'T-0'+Math.max(n,1))
}
function openBench(which){
 const last=hand.bench
 const paper=['book','tear','insert','pen','carbon','relief']
 seeBench(last&&paper.includes(last)===(which==='book')?last:which,'lift')
}
function firstTools(){
 if(s.stage==='draft')return sceneTask(s.shelf?'Yan':'Ah Min',s.shelf?'“I’ll keep the wheel. Need my book?”':'“No signal. Can I leave these till five?”',[
  goal('jam','press','Slip printer','A strip caught in the teeth','printer',()=>openBench('jam')),
  goal('book','seal','Counter book','A torn edge · blue paper','notes',()=>openBench('book'))])
 if(!s.book){
  const method=s.prepared||(Object.hasOwn(technique,hand.ready)?hand.ready:'roller')
  const verb={pen:'Tear & mark',carbon:'Press & peel',roller:'Turn the handle',relief:'Let Yan write'}[method]
  return sceneTask('Ah Min','“Same number for three nights?”',[
   goal('crank',method==='roller'?'press':'seal',verb,'Issue M-017',method==='roller'?'crank':'notes',()=>{
    nextView=method==='roller'?'press':'seal';commit('print',method)
   },1)])
 }
 if(!hand.collected&&!hand.seal)return sceneTask('Yan','“She’ll need her half.”',[
  goal('lift',workMethod()==='roller'?'press':'seal','Pick up the slip','Still at the counter','notes',()=>{
   rememberBench({collected:true});render(true);play('lift')
   worktop('M-017',workMethod(),'loose','<b>Recorded · no space held.</b> 04 by 23:30 · Collect 05:00 · Three nights.',[['putAway','Give her the ticket'],['terms','Read the terms',true]],technique[s.method].name+'  /  Stall 07',false,'M-017')
  })])
 if(!hand.seal)return sceneTask('Yan','“Put hers beside mine.”',[
  goal('stamp','seal','Match the halves','Check both numbers','file',()=>gesture({seal:true},'stamp','seal'))])
 return sceneTask('Yan','“The marks line up. The door’s still open.”',[
  liveOrder('store','locker','Lock the box','Market 04 · Ah Min','lock','check',undefined,3)])
}

// Handing the clerk a test slip is different from authorising a locker.
function lesson(stage='offer'){
 const m=workMethod(),proof=hand.lesson==='verify'
 const demo=(title,phase,copy,choices,num='T-03')=>worktop(title,m,phase,copy,choices,'Dispatch  /  After closing',false,num)
 if(s.taught!=='none'||s.method==='relief'||s.min!=='stored')return doorTags()
 if(stage==='offer')stage=hand.lesson||'begin'
 if(stage==='begin')return demo('Yan','idle','“I’m fitting the city counters. Can I try?”',[
  ['repeat','Pass Yan the '+(m==='roller'?'handle':m==='carbon'?'press':'book')],['skip','Keep it here',true]])
 if(stage==='issue')return demo('Yan hands it back','issue','Yan keeps one finger on the slip.',[
  ['finish','Pack up together'],['feed','Give the slip back',true],['undoLesson','Start over',true]])
 if(stage==='feed')return demo('“Where do I look?”','idle','“Where do I check it?”',[
  ['show','Lay it beside the stub'],['finish','Close for tonight',true]])
 if(stage==='show')return demo('Both halves','verify','“Same number. Let me try another.”',[
  ['prove','Let Yan try alone'],['finish','Leave it there',true]])
 if(proof)return demo('“Found it.”','verify','“Found it. T-08.”',[
  ['finish','Pack up together'],['again','Watch Yan again',true],['undoLesson','Start over',true]],'T-08')
}
function doorTags(){
 const mark=id=>'<svg viewBox="0 0 108 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">'+
  (id==='protect'?'<path d="M51 8C4 8 15 72 54 72C98 72 94 7 51 8L58 10M44 21L53 39L53 59M17 15L28 5M87 13L75 5"/><path stroke-width="3" d="M53 11V16M77 39H82M53 63V68M26 39H32M81 59L85 67M29 60L22 69"/>':
   '<path d="M13 70L18 13L54 13L57 68M11 70H73M54 13L83 4L82 58L56 68ZM76 32L74 35M37 39L15 39M30 32L38 39L29 47M94 17L98 11M95 25L104 24"/>')+'</svg>'
 const tag=(id,big,small,title,text)=>'<label><input type="radio" name="hold" value="'+id+'">'+
  '<span class="latch"><b>'+big+'</b><i>'+small+'</i></span><span><strong>'+title+'</strong><p>'+text+'</p></span>'+mark(id)+'</label>'
 dialog('handover','Tag door 04',
  doorPlate22()+
  '<div class="choices latchTags">'+
  tag('protect','M-017','23:30','Hold for Ah Min','Leung may have to walk to Station 12.')+
  tag('open','04','OPEN','First to arrive','Leung can stay here. Ah Min may miss out.')+'</div>'+
  '<div class="benchFoot"><p class="benchText">After the morning pickup, who gets this space?</p><div class="benchBtns"><button class="benchBtn" data-act="handoff" disabled>Hang the tag</button></div></div>',
  'Night 0'+s.night+' / Handover','paperModal onBench choosing')
 $('#dialog [data-act="handoff"]').disabled=true
}
document.addEventListener('change',e=>{
 if(dialogName==='handover'&&e.target.name==='hold'){
  const chosen=$('#dialog input[name=hold]:checked')
  const hang=$('#dialog [data-act="handoff"]')
  hang.disabled=!chosen
  hang.textContent=chosen?.value==='protect'?'Hang M-017':chosen?'Hang OPEN':'Hang the tag'
  play('lift')
 }
})
function newCounter(){
 if(s.taught==='none')return readOld()
 const m=workMethod()
 play(technique[m].sound)
 worktop('Across the counter',m,'issue','“Can I still use mine?”',[
  ['old','Take her slip'],['replay','Look again',true]],'15 Oct  /  City counter',true,'D-41')
}
function readOld(){
 const learnt=s.taught==='verify'
 play(learnt?'verify':'lift')
 const tag=s.held?'04 · Held to 23:30':'04 · First to arrive'
 worktop('“Will this still work?”',workMethod(),learnt?'verify':'loose',
  (learnt?'Paper accepted. M-017.':'<span class="needs">Phone code required.</span> “My phone’s dead.”')+
  '<div class="bookEntry">'+tag+' · Still empty</div>',[['inspect','Go to the counter'],['terms','Unfold M-017',true]],'Ah Min  /  Market 04',true,'M-017')
}
function returnTask(){
 if(s.stage==='update')return sceneTask('Ah Min','“Same trays. I’m a little earlier tonight.”',[
  goal('watch',s.taught==='none'?'min':workMethod()==='roller'?'press':'seal',s.taught==='none'?'Take the old slip':'Watch the new counter',s.held?'04 · Held to 23:30':'04 · First to arrive','eye',newCounter)])
 if(hand.pick==='paper')return firstTrial(sets.mix,'seal','Keep the book','Both lockers + paper','file',[['book','S'],['check']])
 const city=branch?.kind==='page'&&branch.r?branch.r:s.live
 const book=city.check==='desk'
 return sceneTask(book?'Yan':'Ah Min',book?'“The book still works. So does Station 12.”':'“A code? I only have the slip.”',[
  goal('accept',book?'seal':'station',book?'Open with the book':'Keep the scanner',book?'Check paper · both lockers':'Code required · both lockers',book?'file':'reader',()=>{priority='leung';commit('publish',{...city})},1),
  book?goal('revise','station','Change the rules','Try another page','notes',()=>startEdit()):choice('paper','seal','Bring back the book','Try a paper check','file')])
}
function fullDoor(){
 const check=!Ledger.matchIssue(s)
 const paper=check?'I can still look her number up.':s.matched?'M-017 matches.':'Paper alone won’t open the scanner.'
 const exit=goal('leave','min','Let her catch the bus','Leave a morning callback','return',()=>commit('pass','min'),1)
 const explain=goal('explain','locker','Tell her what happened','The tag and the cart','notes',()=>{
  worktop('At door 04',workMethod(),s.matched?'verify':'loose','“I put up first come. I gave 04 to Leung.”',[
    ['say','Tell her'],['leave','She’s already leaving',true]],'Last bus  /  Stall 07',true,'M-017')
 })
 const repair=goal('repair','station','Check Station 12','Leave the result for morning','notes',()=>commit('repair'),1)
 if(check)return sceneTask('Yan','“The cart is in 04. I can still look her number up.”',[
  goal('match','seal','Check her slip','No door claimed','file',()=>{nextView='min';commit('match')},checkCost(s)),exit])
 const line=s.explained?s.repaired?'“I have to go.”':'“I saw the tag. My bus is pulling in.”':paper+' Leung’s cart is in 04.'
 return sceneTask(s.explained?'Ah Min':'Yan',line,[...(Ledger.canExplain(s)?[explain]:Ledger.canRepair(s)?[repair]:[]),exit])
}
function benchMove(k){
 switch(k){
 case 'reuse':return reuseTool()
 case 'stack':return stackTwins()
 case 'spread':dismiss();return gesture({seen:true},'reveal','tray')
 case 'fishFeed':if(Coast.has('foundry')){rememberBench({fish:true});return seeBench('roller','crank')}return
 case 'carbonShortcut':if(Coast.has('press'))return seeBench('carbon','carbon');return
 case 'wind':rememberBench({fish:false});return seeBench('blank','wind')
 case 'copy':return seeBench('mount','borrow')
 case 'right':return seeBench('roller','crank')
 case 'left':return seeBench('mirror','crank')
 case 'gift':case 'clip':case 'copyWheel':
  commit('sample',k==='copyWheel'?'copy':k);return seeBench('book','lift')
 case 'shelve':if(!s.sample)commit('shelf');return seeBench('book','lift')
 case 'tear':return seeBench('tear','print')
 case 'write':return seeBench('pen','write')
 case 'press':return seeBench('carbon','carbon')
 case 'queue':return queueTest(hand.bench)
 case 'batch':play(technique[hand.sample].sound);return queueTest(hand.sample,hand.sampleStep+1)
 case 'backSample':return seeBench(hand.sample)
 case 'usePaper':case 'useRoller':{
  const ready=hand.bench
  nextView=ready==='roller'?'press':'seal'
  return commit('equip',ready)
 }
 case 'terms':return receipt()
 case 'putAway':dismiss();play('handoff');return
 case 'repeat':rememberBench({lesson:'issue'});play(technique[workMethod()].sound);return lesson('issue')
 case 'feed':case 'show':rememberBench({lesson:k});play(k==='feed'?'handoff':'verify');return lesson(k)
 case 'prove':case 'again':rememberBench({lesson:'verify'});play('verify');return lesson('verify')
 case 'finish':commit('teach',hand.lesson==='verify'?'verify':'issue');return doorTags()
 case 'undoLesson':rememberBench({lesson:null});return lesson('begin')
 case 'skip':return doorTags()
 case 'old':return readOld()
 case 'replay':return newCounter()
 case 'inspect':return commit('read')
 case 'say':return commit('explain')
 case 'leave':return commit('pass','min')
 case 'query':return commit('repair')
 default:return seeBench(k,'lift')
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-bench]')
 if(b?.isConnected)benchMove(b.dataset.bench)
})

// Drag on the pictured part or use the corresponding button. Only scrap moves
// under the pointer. A gesture cannot issue, approve, or spend a real minute.
function enableHandling(move){
 const modes={wind:'wheel',tear:'grip',press:'grip',write:'ink',show:'pair',right:hand.bench==='mount'?'fit':'flip'}
 const mode=modes[move]
 if(!mode)return
 const svg=dlg.querySelector('svg.craftScene')
 const part=svg.querySelector('.cs-'+({wheel:'still',pair:'mobile',fit:'fit',flip:'strike'}[mode]||mode))
 const feed=svg.querySelector('.cs-feedStart')
 const coords=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
 const inside=(p,x,y,w,h)=>p.x>x&&p.y>y&&p.x<x+w&&p.y<y+h
 let start,travel=0,stroke,angle,bearing,dx,dy,alternate
 svg.classList.add('handleable')
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||!svg.isConnected)return
  const p=coords(e)
  alternate=''
  const folio=svg.querySelector('.folio22')
  if(folio&&dlg.querySelector('[data-bench=book]')&&inside(new DOMPoint(e.clientX,e.clientY).matrixTransform(folio.getScreenCTM().inverse()),96,604,321,256))alternate='book'
  if(dlg.querySelector('[data-bench=insert]')&&inside(p,1130,420,185,208))alternate='insert'
  if(!alternate){
   if(mode==='wheel'&&!inside(p,981,200,461,560))return
   if(mode==='ink'&&!inside(p,292,228,580,500))return
   if(mode==='fit'&&!inside(p,432,377,860,332))return
   if(mode==='flip'&&!inside(p,610,233,520,470))return
   if((mode==='grip'||mode==='pair')&&!inside(p,633,168,789,588))return
  }
  svg.setPointerCapture(e.pointerId);start=p;travel=0;dx=0;dy=0;angle=0;bearing=Math.atan2(p.y-434,p.x-1214)
  if(mode==='ink'){
   stroke=document.createElementNS(svg.namespaceURI,'path')
   stroke.setAttribute('d','M'+p.x+' '+p.y)
   stroke.setAttribute('stroke','#163f55');stroke.setAttribute('stroke-width','8');stroke.setAttribute('fill','none')
   stroke.setAttribute('stroke-linecap','round')
   svg.appendChild(stroke)
  }
 })
 svg.addEventListener('pointermove',e=>{
  if(!start||!svg.hasPointerCapture(e.pointerId))return
  const p=coords(e)
  dx=p.x-start.x;dy=p.y-start.y
  const distance=Math.hypot(dx,dy)
  travel=Math.max(travel,mode==='grip'?dx:mode==='pair'?-dx:mode==='fit'?Math.abs(dy):distance)
  if(stroke)stroke.setAttribute('d',stroke.getAttribute('d')+' L'+p.x+' '+p.y)
  if(alternate&&distance>=28&&mode==='grip')alternate=''
  if(!part||alternate)return
  part.style.animation='none'
  if(mode==='wheel'){
   const a=Math.atan2(p.y-434,p.x-1214)
   const delta=Math.atan2(Math.sin(a-bearing),Math.cos(a-bearing))*180/Math.PI
   angle=Math.max(-275,Math.min(275,angle+delta));bearing=a
   part.style.transform='rotate('+angle+'deg)'
   if(feed)feed.style.transform='translateY('+(-153+Math.abs(angle)*.38)+'px)'
  }else if(mode==='flip'){
   part.style.transform='scaleX('+(1-2*Math.min(1,travel/168))+')'
  }else{
   part.style.transform='translate('+Math.max(-301,Math.min(328,dx))+'px,'+Math.max(-245,Math.min(130,dy))+'px)'
  }
 })
 function release(e){
  if(!start||!svg.hasPointerCapture(e.pointerId))return
  start=null
  if(part){part.style.transform='';part.style.animation=''}
  if(feed)feed.style.transform=''
  stroke?.remove()
  if(e.type!=='pointerup'||!dlg.open||!svg.isConnected)return
  if(alternate){if(Math.hypot(dx,dy)<28)benchMove(alternate);return}
  const enough=travel>=(mode==='ink'?57:mode==='fit'?72:114)
  if(!enough&&Math.hypot(dx,dy)>20)return
  if(mode==='fit'&&!enough)return
  benchMove(mode==='fit'&&dy>0?'left':move)
  if(mode==='wheel'&&Math.abs(angle)>0){
   const next=dlg.querySelector('.craftScene')
   next?.style.setProperty('--windFrom',(angle<0?angle:angle-360)+'deg')
   next?.style.setProperty('--feedFrom',(-153+Math.abs(angle)*.38)+'px')
  }
 }
 svg.addEventListener('pointerup',release)
 svg.addEventListener('pointercancel',release)
}

// The old equipment can line up exact copies in the exchange. It neither
// reopens a closed market claim nor decides whose dispatch stamp travels.
function matchingPair(batch){
 return batch.find((r,i)=>!r.old&&!r.sample&&batch.slice(i+1).some(o=>!o.old&&!o.sample&&r.run===o.run&&r.id===o.id))
}
function reuseTool(){
 const pair=matchingPair(passage.batch)
 if(!pair)return gesture({seen:true},'reveal','tray')
 const m=workMethod()
 const copy={roller:'The teeth catch the edges of two ferry slips at once. A different stamp slips past.',pen:'One pencil line crosses two stubs. The ferry stamp lines up on both.',carbon:'Blue ink comes through in the same place twice. Two prints, one ferry stamp.'}
 play(technique[m].sound)
 worktop(technique[m].name,m,'issue',copy[m]+' Both say '+pair.run+'.',
  [['stack','Set the twins together'],['spread','Spread them out instead',true]],'Exchange  /  '+Passage.view(passage).time,true,pair.id)
}
function stackTwins(){
 if(!passage||passage.phase!=='draft'||!matchingPair(passage.batch))return
 dismiss()
 gesture({seen:true,stacked:true,first:null,bad:false},'verify','tray')
}
