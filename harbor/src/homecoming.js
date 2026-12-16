// A night at the counter can end without dinner, a visit home or a return
// to the shelter. Keep actions we witnessed, never an inferred memory.
function homecoming3(d,api){
 const {glance,button,saveShore:save,showHint:hint,play,leavePage}=api
 const J=()=>d.journey,open=()=>calendar21.open(d.minute)
 const last=()=>passage?.phase==='end'
 const atMarket=()=>!passage&&s.stage!=='end'
 const mark=(cmd,verb,label)=>mark23(button,'home-'+cmd,verb,label)
 const word=(cmd,label)=>button('home-'+cmd,label,'class="choice32"')
 const ask=()=>mark('ask','talk','Ask for directions')
 const plan=()=>mark('map','map','Open street plan')
 const photo=()=>mark('photo','look','Look at the landlord’s photo')
 const hold=()=>mark('rest','touch','Sit until…')
 const put=(msg,sound='tuck')=>{play(sound);save();leavePage();if(msg)hint(msg,4300)}
 const soup=()=>J().supper
 const north=()=>!atMarket()
 const shelterTalk=()=>J().returnedToShelter||J().crossed||passage?.chapter===3||passage?.rounds?.some(r=>r.chapter===2&&r.runner)
 const cart=()=>!branch&&atMarket()&&s.night===2&&s.stage==='live'&&s.leung==='walking'&&s.lock.S==='leung'&&s.arrival>s.time&&!pending(s.min)
 const photoLine='My new place on Fish Street. The landlord left the number out of the picture.'
 const address='Fish Street. The gate beside the drinks machine, past the noodle shop.'
 function remember(){
  const j=J()
  if(last())return j.yanDone?'The Exchange is shut for the night.':'Yan’s drying out the carbon paper at the Exchange.'
  if(passage?.chapter===3)return j.crossed?'The night desk at the Exchange. Fish Street, by the crossing.':'The old steps beside the gate at North Quay.'
  if(!atMarket())return 'Mei’s at the ferry gate. North Quay, up Fish Street.'
  if(cart()&&j.cartReady)return j.atShelter?'Station 12, up the road behind the flats.':'Leung’s taking a breather under the station shelter, behind the flats.'
  if(!j.work&&!j.heard&&!j.home)return address
  if(!open())return 'Old Quay · The market opens at seven in the evening.'
  return j.work?'The book is at Old Quay, behind the ice house.':'The night market is behind the ice house.'
 }
 function directions(){
  const t=last()?(J().yanDone?'“Straight down Fish Street for the water.”':'“Yan’s still at the Exchange.”'):
   passage?.chapter===3?(J().crossed?'“The Exchange is across from the noodle shop.”':'“Down the steps by the ferry gate.”'):
   !atMarket()?'“Mei’s at North Quay. Follow Fish Street up to the crossing.”':
   cart()&&J().cartReady?(J().atShelter?'“Twelve’s up the slope, beyond the bus stop.”':'“Station shelter. Round the back of the flats.”'):
   J().work?'“You left the book at Old Quay.”':'“Through the lane behind the ice house. You’ll hear the market.”'
  glance('hearsay',t,plan())
 }
 function homePhoto(){
  const j=J()
  j.photo=true;save()
  const image=typeof flatPhoto32==='function'?flatPhoto32():''
  const sprig=j.sprig?'<i class="sprig32 '+(j.sprig==='fern'?'fern':'fan')+'" aria-hidden="true"></i>':''
  glance('flatPhoto32',j.rented?'“I know that machine. Fish Street, past the noodle shop.”':j.home?'The mattress just fitted up those stairs.':photoLine,plan(),
   '<div class="snapshot32" role="img" aria-label="The landlord’s photo. An iron gate beside half a drinks machine on Fish Street.">'+image+sprig+'</div>')
 }
 function market(){
  const j=J()
  if(!atMarket())return directions()
  if(!open())return glance('closed',d.parked?'The parts are wrapped. Back at seven.':'Night market · 19:00 – 24:00',restMark23(button,'evening','19:00')+ask())
  const first=!j.work&&s.night===1&&!s.commands.length
  const visited=j.heard&&j.heardDay<d.cityDay
  const line=first?(visited?'“You again. Can you give me a hand?”':'“Last bus. Can I leave this here?”'):
    d.parked?'“Right where you left it.”':s.stage==='wrap'?'The carbon is still in the book.':
    s.skipped?'“The packing yard has a cart outside.”':
    s.night===2&&!j.backAtStall&&j.steadied?'Yan hooks a stool out from under the counter with his foot.':
    s.night===2&&!j.backAtStall&&s.taught==='verify'?'Yan has the book open at your page.':
    s.night===2&&!j.backAtStall&&s.taught==='issue'?'Yan slides yesterday’s tool across to you.':
    s.night===2?'“Same trays. A little earlier tonight.”':s.night===3?'“Yan’s boat leaves early tonight.”':'“Take a look at the feed?”'
  if(!j.heard)j.heardDay=d.cityDay
  j.heard=true;save()
  glance('market3',line,mark('work',first?'turn':'read',first?'Try the ticket machine':'Open the night book')+
    (first&&!j.steadied?word('box','Steady the box'):'')+ask())
 }
 function between(){
  const q=J().crossed
  glance('cross3',q?'The passage under the old ticket windows.':'“Down here. The tiles get slippery.”',
   mark('cross','gate',q?'Walk the old passage again':'Walk down the old steps')+word('view','Ask Mei about the shelter')+(q?word('other','Ask about the old crossing')+ask():''))
 }
 function archive(){
  if(last())return envelope()
  if(!J().crossed)return between()
  if(!open())return glance('closed','Exchange · night desk, 19:00 – 24:00',restMark23(button,'evening','19:00')+ask())
  glance('exchange3',passage?.round===2?'Yan shifts the tray under the one good tube.':'“Check the corners. Some of these still come in wet.”',mark('exchange','read','Take the exchange shift')+ask())
 }
 function seat(){
  const k=J().fold||0
  glance('seat3',k===0?'The front foot is short.':k===1?'Still a little loose.':'That holds.',
    (k<2?mark('fold','fold3',k?'Wedge it under the leg':'Fold the stub'):mark('unfold','lift','Lift the stub'))+
    (shelterTalk()&&north()?word('view','Ask Mei about the shelter'):'')+hold())
 }
 function meetLeung(){
  if(!cart())return
  J().cartReady=true;save()
  api.street()
  hint('“I’ll stop under the shelter. Round the back of the flats.”',6400)
 }
 function shelter(){
  const j=J()
  if(cart()&&j.cartReady&&!j.atShelter)
   return glance('shelter32','“Two ways in. Can you see which one’s open?”',word('scout','I’ll come back for you.')+plan())
  if(cart()&&j.atShelter)return glance('shelter32','“Number twelve. Up past the bus stop.”',plan())
  if(j.cartArrived&&!j.returnedToShelter)backToShelter()
  if(j.returnedToShelter)return glance('shelter32','',word('thought','Look out from the shelter')+hold())
  glance('shelter32','An umbrella stand. The bottom’s full of water.',hold()+plan())
 }
 function station(){
  const j=J()
  if(cart()&&j.cartReady&&j.atShelter){
   j.cartSeen=true;save()
   if(!open())return glance('closed','The night book is shut. Back at seven.',restMark23(button,'evening','19:00'))
   return glance('station32','Leung’s already at the side door. A length of twine is wound round one wheel.',
    word('arrive','Check in the cart · +'+(s.arrival-s.time)+' min'))
  }
  if(cart()&&j.cartReady)return glance('station32','The side door’s open. Leung is down at the shelter.',plan())
  if(j.cartArrived&&s.night===2)return glance('station32','The cart is empty. The stock is in 12.',plan())
  glance('station32',s.lock.S==='leung'&&s.leung==='stored'?'12 · In use until five.':'12 · Goods entrance',plan())
 }
 function backToShelter(){
  const j=J()
  if(!j.cartArrived||j.returnedToShelter)return
  j.returnedToShelter=true;save()
 }
 let prevZ=null
 function approach(){
  if(!api.active){prevZ=null;return}
  const {x,z}=d.view,j=J()
  const northbound=prevZ!==null&&prevZ>z&&prevZ-z<1.6
  prevZ=z
  if(x>14.85&&x<17.86&&z< -22.95&&z> -24.42&&northbound&&j.home&&j.umbrella&&j.supper&&weather34(d)==='rain'&&!reduce&&!j.turnedAtWall){
   j.umbrella=false;j.turnedAtWall=true;j.wetBag=true;play('shade32');save()
  }
  if(z< -24.7&&z> -28.66&&x>15&&x<17.85&&!j.atWall){j.atWall=true;save()}
  if(j.atShelter&&j.cartReady&&!j.cartSeen&&cart()&&z< -26.63&&x>17.33&&x<23.8&&z> -32.2){
   j.cartSeen=true;save()
  }
  if(j.cartArrived&&!j.returnedToShelter&&Math.hypot(x-20.9,z+20.35)<2.44)backToShelter()
 }
 function house(){
  const j=J()
  glance('flat32',j.home?'The boxes still take up most of the table.':'The gate in the photo. My key’s still on the paper tag.',
   (j.home?word('unlock','Open the gate'):word('unlock','Try the key'))+photo())
 }
 function noodles(){
  const j=J()
  glance('noodles32',j.supper?'“Keep it level. There’s broth in there.”':j.meals?'“Same as last time?”':'“Taking it home?”',
   (j.supper?word('countermeal','Eat here'):word('supper','Take a bowl to go'))+
   (j.umbrella?mark('shade','fold3','Fold umbrella'):word('shade','Open umbrella'))+
   (typeof sleeveOffer32==='function'?sleeveOffer32(d,button):''))
 }
 function eat(where){
  const j=J()
  if(!j.supper)return
  j.supper=false;j.wetBag=false;j.meals=(j.meals||0)+1
  if(where==='pier')j.pierMeals=(j.pierMeals||0)+1
  if(where==='home')j.homeMeals=(j.homeMeals||0)+1
  play('supper32');save()
  if(where==='pier')return sit(true)
  put(where==='home'?'The bowl fits on the windowsill.':'“Leave it on the counter.”','kettle')
 }
 function sit(meal=false){
  const j=J()
  j.sat=true;j.seatVisits=(j.seatVisits||0)+1
  if(j.yanDone&&last())j.gone=true
  d.game.later3={meal,second:0}
  play('chair32');save()
  return api.activity('later3')
 }
 function enter(id){
  const j=J()
  switch(id){
   case 'flat32':house();break
   case 'noodles32':noodles();break
   case 'back32':j.atWall=true;save();glance('back32','The yellow lines end at the bus stop. No door on this side.',plan()+photo());break
   case 'station32':station();break
   case 'shelter32':shelter();break
   case 'mei':
    if(j.met){glance('mei3','“Past the noodle shop. The gate’s beside the drinks machine.”',mark('toy','touch','Try Mei’s toy')+photo());break}
    j.met=true;save()
    glance('mei3','“First time here?”',word('rented','Yeah. Just rented a place.')+mark('toy','touch','Try Mei’s toy'));break
   case 'wake':api.scope();break
   case 'oldseat':seat();break
   case 'market':market();break
   case 'spin':
    if(!shelterTalk())return false
    glance('wash32','A machine clicks over to spin.',hold()+word('orange','Ask about the old shelter'));break
   case 'dock':
    if(atMarket())directions()
    else if(passage?.chapter===3)between()
    else {
     glance('ferry3',!passage?'“Mind the wheels. Two boats, one cold locker.”':passage.round===2?'“The tide’s turned. One more load.”':'“The carts are still here.”',
      mark('ferry','read','Take the ferry shift')+ask()+(shelterTalk()?word('view','Ask about the shelter'):''))
    }
    break
   case 'exchange':
    if(passage?.chapter===3)archive()
    else directions()
    break
   case 'light':
    glance('light3',j.supper?(j.wetBag?'The bottom of the bag’s gone soft.':'The lid’s still warm.'):j.pierMeals?'The dry end of the bench.':'A little salt on the seat.',
     mark('sit','touch','Sit and watch the boats')+(j.supper?word('eatpier','Sit down to eat'):'')+hold())
    break
   default:return false
  }
  return true
 }
 // The desk has already been signed off. Drying the carbon moves no order,
 // consumes no duty time and never determines where the player walks next.
 function envelope(){
  if(!last())return
  const j=J()
  if(j.yanDone)return glance('desk32',j.yanDone==='stay'?'Two rows of carbon drying on the counter.':'Yan’s spread the last sheet on the counter.',mark('records','read','Open the finished ledger')+plan())
  const step=j.closeStep||0
  const line=['The last few sheets are stuck together.','Yan takes a damp sheet off my sleeve.','“I think… I’m supposed to pick someone up.”','“Go on.”'][step]
  const buttons=[word('peel','Separate the sheets'),word('say','Speak to Yan'),word('yan','Look up'),word('stay','Take half the stack')+word('go','Step outside')][step]
  const paper=wetCarbon32(step,passage)
  glance('desk32',line,buttons,paper)
  api.deskView(step)
 }
 function press(cmd){
  if(cmd.startsWith('sleeve-')&&typeof sleeveAction32==='function')return sleeveAction32(d,cmd.slice(7),{glance,button,save,play,leavePage,noodles})
  const j=J()
  switch(cmd){
   case 'photo':return homePhoto()
   case 'rented':j.rented=true;return homePhoto()
   case 'ask':
    if(atMarket()&&j.heard&&api.page.dataset.spot==='market'){
     return glance('hearsay',j.work?'“The night book’s on the counter.”':'“That crank still turns when the power goes.”',(open()?mark('work','read','Try the ticket machine'):restMark23(button,'evening','19:00'))+plan())
    }
    return directions()
   case 'map':return api.chart()
   case 'rest':return api.settle()
   case 'toy':return api.story('mei')
   case 'box':j.steadied=true;save();play('looseHemp');return glance('market3','She shortens the loop. “The paper’s caught again.”',mark('work','turn','Try the ticket machine')+ask())
   case 'work':
    if(!atMarket()||!open())return market()
    if(s.night===2)j.backAtStall=true
    j.work=true;save();return api.openMarket()
   case 'ferry':
    if(passage?.chapter===2)return api.shift()
    if(!passage&&s.stage==='end')return api.startFerry()
    return directions()
   case 'cross':
    if(passage?.chapter===3){
     if(j.crossed)delete d.game.strait3
     return api.activity('strait3')
    }
    return directions()
   case 'exchange':
    if(passage?.chapter===3&&j.crossed&&open()&&!last())return api.shift()
    return archive()
   case 'records':if(last())return api.shift();return
   case 'view':
    j.askedMei=true;save();return glance('view32','“Could you see out from there back then?”',word('rain','Listen'))
   case 'rain':
    return glance('rain32','“Back then? It leaked so badly we put our umbrellas up inside.”',
      (passage?.chapter===3?mark('cross','gate','Walk down the old steps'):'')+ask())
   case 'orange':
    j.orange=true;save();return glance('wash32','“Always sat inside, peeling an orange. Took every bit of white off.”',hold())
   case 'other':
    j.running=true;save();return glance('other32',j.orange?'“Sat still? The one I remember jumped on before they tied up.”':'“The one I remember jumped aboard before they’d tied up.”',plan())
   case 'unlock':
    j.home=true;j.umbrella=false;play('hinge');save()
    return glance('home32',j.homeMeals?'A little room on the windowsill.':'The table’s still under a pile of boxes.',
     (soup()?word('eathome','Eat by the window'):'')+hold()+photo())
   case 'supper':j.supper=true;j.wetBag=false;put('“Careful. The lid’s loose.”','supper32');return
   case 'shade':j.umbrella=!j.umbrella;put('','shade32');return
   case 'countermeal':return eat('counter')
   case 'eatpier':return eat('pier')
   case 'eathome':return eat('home')
   case 'sit':return sit()
   case 'scout':
    if(!cart()||!j.cartReady)return shelter()
    j.atShelter=true;return put('“Try the side door, up past the bus stop.”','looseHemp')
   case 'arrive':
    if(!cart()||!j.cartReady||!j.cartSeen||!j.atShelter||!open())return station()
    if(api.checkCart(s.arrival-s.time)){
     j.cartArrived=true;j.cartReady=false;save()
     return glance('station32','“The porters opened the side door.” He frees the wheel. The cart is empty.',plan())
    }
    return station()
   case 'thought':
    j.paused=true;save();return glance('shelter32','Did I say I’d come back for someone?',hold())
   case 'peel':case 'say':case 'yan':
    if(!last()||j.yanDone)return
    j.closeStep=({peel:1,say:2,yan:3})[cmd]
    if(cmd==='peel')play('carbon32')
    save();return envelope()
   case 'stay':case 'go':
    if(!last()||j.closeStep!==3||j.yanDone)return
    j.yanDone=cmd;save();return put(cmd==='stay'?'The last two fit beside Yan’s.':'',cmd==='stay'?'carbon32':'step')
   case 'fold':case 'unfold':
    j.fold=cmd==='fold'?Math.min(2,(j.fold||0)+1):0
    play(j.fold===2?'fit':'tuck');save();return seat()
  }
 }
 function complete(id){
  if(id==='strait3')J().crossed=true
  save()
 }
 function back(id,prior){
  if(id==='tides'&&d.gifts.tides!==prior&&d.boat.plan?.length)hint('Course aboard. Step onto the skiff.',5500)
  if(id==='strait3'&&J().crossed&&!last())hint(remember(),5700)
 }
 function handover(){
  if(s.night===2){
   if(!s.skipped&&s.shifts[0]?.min==='stored')return 'Next evening. The shutters are up.'
   return 'The night market is open again.'
  }
  return s.skipped?'The packing yard has another load.':'The crew boat leaves early tonight.'
 }
 function salvage(){
  glance('salvage3','07. Across the old channel from North Quay.',plan())
 }
 function restart(){
  const j=J()
  d.journey=Object.fromEntries(['home','supper','umbrella','meals','pierMeals','homeMeals','wetBag','sprig','photo','met','atWall','turnedAtWall','fold'].filter(k=>Object.hasOwn(j,k)).map(k=>[k,j[k]]))
  delete d.game.strait3;delete d.game.later3;delete d.parked;save()
 }
 return {approach,enter,press,complete,between,back,salvage,remember,envelope,restart,handover,meetLeung,cart}
}

// Landings 07 and 08 once faced one another. Matching bolt patterns and
// enamel chips allow the player to recognise the old geography on foot.
function landingPlate3(H,g,num){
 const {box:B,sign:S,cyl:C}=H
 B(g,0,0,0,.492,.166,.022,'#183139')
 S(g,0,0,.0115,.482,.155,(a,w,h)=>{
  a.fillStyle='#28515c';a.fillRect(0,0,w,h)
  a.fillStyle='#ede5b9';a.font='112px Pier';a.fillText(num,91,117)
  a.strokeStyle='#e2dcb9';a.lineWidth=6
  for(let i=0;i<3;i++){a.beginPath();a.moveTo(226,57+20*i);a.quadraticCurveTo(254,40+20*i,280,53+20*i);a.quadraticCurveTo(302,63+20*i,333,46+20*i);a.stroke()}
  for(let i=0;i<70;i++){a.fillStyle=i%2?'#8f553a':'#152e36';a.fillRect((i*77)%w,(i%2?h-8:0)+4*Math.sin(7*i),i%17,3+i%6)}
 },444,144)
 for(const k of [-1,1])C(g,k*.218,0,.014,.012,.012,.009,'#b58358',7).rotation.x=Math.PI/2
}
function paintSeat3(H,p){
 const {group:G,box:B,rod:R,cyl:C,move:M}=H
 const metal='#214149',edge='#528278',oak='#936044',stain='#613f36',gold='#bf9059'
 // The weathered bench stands on four real cast feet. The missing shim
 // belongs under the front right pad. Do not lift the other three feet.
 const sh=G(p,0,0,0)
 for(const k of [-1,1]){
  const x=.908*k
  for(const v of [-1,1]){
   const z=.235*v,missing=k===1&&v===1?.026:0
   B(sh,x,.029+missing,z,.16,.058,.127,metal)
   R(sh,[x,.052+missing,z],[x,.44,z*.63],.04,edge)
   R(sh,[x,.12,z*.94],[x*.72,.423,z*.72],.017,metal)
  }
  R(sh,[x,.26,-.208],[x,.26,.208],.024,metal)
  B(sh,x,.432,0,.124,.081,.63,metal)
  R(sh,[x,.41,-.196],[x,1.007,-.28],.041,metal)
  R(sh,[x,.44,.177],[x,.687,.204],.024,metal)
  B(sh,x,.705,-.023,.102,.048,.532,oak)
 }
 R(sh,[-.91,.26,0],[.91,.26,0],.026,metal)
 for(let i=0;i<5;i++){
  const z=(i-2)*.119
  B(sh,0,.489,z,2.34,.062,.111,i%2?oak:'#805343')
  B(sh,0,.514,z+.052,2.34,.009,.006,gold)
  for(const k of [-1,1])C(sh,k*.91,.521,z,.013,.013,.006,metal,8)
 }
 for(let i=0;i<3;i++){
  const y=.73+i*.125,z=-.199-.021*i
  B(sh,0,y,z,2.37,.118,.049,i<1?stain:oak).rotation.x=-.158
  for(const k of [-1,1])C(sh,k*.91,y,z+.028,.014,.014,.008,gold,7).rotation.x=1.417
  for(let j=0;j<9;j++)B(sh,Math.sin(j*17+i)*.935,y+Math.cos(j*37)*.046,z+.025-.007*Math.cos(j*37),.04+.025*(j%5),.003,.003,j%3?stain:gold)
 }
 landingPlate3(H,G(sh,-.42,.895,-.184),'08')
 const stub=G(sh,.908,.013,.256)
 for(let i=0;i<4;i++)B(stub,0,.006*i-.009,0,.14,.006,.163,i%2?'#bda873':'#f9ebbc').rotation.y=i*.079
 B(stub,.047,0,.09,.037,.026,.006,'#2a6568')
 M(stub,(t,dt,f)=>{stub.visible=f.journey?.fold===2})
 const slip=G(sh,.704,.525,.17,.36)
 B(slip,0,0,0,.247,.008,.132,'#dcd0a7')
 B(slip,-.067,.005,0,.018,.002,.13,'#306262')
 M(slip,(t,dt,f)=>{slip.visible=f.journey?.fold!==2;slip.scale.x=f.journey?.fold===1?.52:1})
}
function paintCrossings3(H){
 const {group:G,box:B,rod:R,move:M,root}=H
 // The clerk moves with her shift. Her luggage stays on the liner.
 const north=G(root)
 const clerk=buildPerson({...H,root:north,chapter:2,shift:1},'mei',8.53,-15.81,-.807)
 M(north,(t,dt,f)=>{north.visible=!!f.north3})
 paintKit3(H,G(root,.615,0,-29.45,Math.PI))
 const wall=G(root,8.186,0,4.396,-Math.PI/2)
 // A mooring plate slung against the old winch wall.
 const plate=G(wall,0,0,0)
 R(wall,[-.31,1.81,-.096],[.31,1.81,-.096],.025,'#394643')
 B(wall,0,1.805,-.046,.682,.061,.125,'#4f4438')
 for(const i of [-1,1]){
  R(wall,[i*.204,.321,0],[i*.204,1.81,0],.009,'#ad885a')
  B(plate,i*.205,0,0,.061,.3,.055,'#603d32')
 }
 B(plate,0,0,.022,.611,.211,.076,'#653f30')
 landingPlate3(H,G(plate,0,0,.072),'07')
 M(plate,(t,dt,f)=>{plate.position.y=.321+(f.salvaged?1.01:(f.windlass?.near?.38:0))})
}

// The edge of the umbrella and the paper parcel occupy only the peripheral
// view. Neither changes input, camera, bearing, nor attention targeting.
function carryArt32(){
 return '<div id="carryArt32" aria-hidden="true">'+
 '<svg class="canopy32" viewBox="0 0 1200 177" preserveAspectRatio="none"><path d="M0 0H1200V149Q1124 74 1010 107Q898 58 774 81Q584 42 414 77Q268 58 154 101Q73 79 0 153Z" fill="#193945"/>'+
 '<path d="M25 0H576L154 101Q73 79 0 153M611 0L1010 107Q898 58 774 81ZM414 77L592 2L774 81Q577 44 414 77" fill="#244b54"/>'+
 '<path d="M0 153Q73 79 154 101Q268 58 414 77Q584 42 774 81Q898 58 1010 107Q1124 74 1200 149M154 101L580 0M414 77L586 0M774 81L613 0M1010 107L625 0" fill="none" stroke="#71928b" stroke-width="2"/>'+
 '<path d="M146 104l13 -4M409 80l10 -5M767 78l12 6M1003 103l13 6" stroke="#b19465" stroke-width="5"/></svg>'+
 '<svg class="parcel32" viewBox="0 0 240 209"><path d="M162 71Q171 6 208 -12M52 93Q117 26 185 -12" fill="none" stroke="#947153" stroke-width="7"/>'+
 '<path d="M23 96L144 54L208 72L229 216H61Z" fill="#917058"/><path d="M27 99L144 58L170 223H53Z" fill="#c39e71"/>'+
 '<path d="M24 92L148 51L208 67L87 112Z" fill="#715340"/><path d="M64 90Q77 70 135 66Q182 61 173 82L86 112Z" fill="#e4dcc1"/>'+
 '<path d="M23 95L82 107L208 68L216 82L91 125L26 111Z" fill="#dbbc87"/><path d="M85 121L213 78L226 213H108Z" fill="#cba475"/>'+
 '<path d="M57 98L89 121L77 157L101 196M26 113L60 156L66 168M199 113L174 161L197 197" fill="none" stroke="#725742" stroke-width="1.4" opacity=".6"/>'+
 '<path d="M110 116Q114 53 191 -12M181 92Q191 30 211 -11" fill="none" stroke="#ccb186" stroke-width="6"/>'+
 '<g class="drops32" fill="#835e40" opacity=".68"><ellipse cx="129" cy="128" rx="5" ry="3"/><ellipse cx="123" cy="136" rx="2" ry="2"/><ellipse cx="155" cy="115" rx="3" ry="4"/><ellipse cx="99" cy="117" rx="4" ry="3"/></g></svg></div>'
}

// The visible lines come from the completed batch. An old slip and a
// duplicate are never copied into the two current entries a second time.
function wetCarbon32(step,p){
 const rows=[],seen=new Set()
 for(const a of p.batch||[]){
  if(a.old||a.sample||seen.has(a.id+'|'+a.run))continue
  seen.add(a.id+'|'+a.run)
  const state=p.status?.[a.who]
  rows.push([a.id,a.run,state==='stored'?'Stored':state==='passed'?'Call back':''])
 }
 const time=p.rounds?.at(-1)?.time||''
 const text=(x,y,sz,value,style='')=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" '+style+'>'+escapeText(String(value??''))+'</text>'
 const content=rows.slice(0,2).map((r,i)=>text(48,132+i*47,28,r[0])+text(198,132+i*47,25,r[1])+text(346,132+i*47,25,r[2],'font-family="Voice,serif"')).join('')
 const paper='<svg viewBox="0 0 525 308" xmlns="http://www.w3.org/2000/svg">'+
  '<path fill="#ecdfba" d="M5 2L121 5l5 4 8-4 187-2 3 4 3-4 195-1-4 126-4 2 5 2 1 164-106 5-5-6-14 7-153-4-5 5-231-3-2-91 4-3-4-6Z"/>'+
  '<path fill="#41657b" opacity=".24" d="M6 230Q34 249 63 243Q77 237 83 252T115 265Q154 258 178 274Q191 305 229 288L261 298L6 300Z M522 2L521 143Q486 141 493 115Q490 98 474 102Q446 87 470 74Q455 61 432 68Q385 43 399 30Q369 24 375 4Z"/>'+
  '<path fill="none" stroke="#365b6d" opacity=".36" stroke-width="2" d="M7 239Q32 255 70 246Q90 272 113 268Q150 262 176 279Q189 303 221 291 M381 5Q383 28 413 31T436 59 M27 66H500M27 70H500M27 96H500M27 142H500M27 189H500M27 236H500M27 275H500M176 70V275M319 70V275"/>'+
  '<g fill="#284459" font-family="WharfMono,monospace">'+text(37,49,29,'EXCHANGE','letter-spacing="2"')+text(392,49,26,time)+
  text(47,90,18,'SLIP')+text(196,90,18,'RUN')+content+
  '<path fill="none" stroke="#455971" stroke-width="3" opacity=".53" d="M29 249L216 256 M431 76L497 78 M393 223Q389 213 420 213T455 214L429 229"/>'+
  '<path fill="#a6afa0" opacity=".44" d="M441 298L515 242L521 298Z"/><path fill="#f3e9cd" d="M441 298L493 240L520 244Z"/></g></svg>'
 return '<div class="carbon32 step'+step+'" aria-hidden="true"><i></i><i></i><i></i><i></i><i>'+paper+'</i></div>'
}

function paintClosing32(H,desk,sorter){
 const {box:B,cyl:C,group:G,move:M,sign:S}=H
 const room=G(desk),dark='#162e37',teal='#23494c',white='#eee0b5',blue='#294059',ochre='#bc895a'
 // The public position of the counter and the large machine are unchanged
 // until the final book has closed. The same worktop remains under both.
 M(sorter,(t,dt,f)=>{sorter.visible=!f.exchange32})
 let local
 M(room,(t,dt,f)=>{
  room.visible=!!f.exchange32
  if(!room.visible)return
  const up=f.closing32&&f.journey?.closeStep===3&&!f.journey?.yanDone
  local={eye:up?{x:.093,y:1.51,z:.942}:{x:0,y:.94,z:3},focus:up?'yan':'',reduce:f.reduce}
 })
 buildPerson({...H,root:room,chapter:3,shift:2,move:(q,fn)=>M(q,(t,dt,f)=>{if(room.visible)fn(t,dt,local)})},'yan',-.021,-.812,.08)
 for(const i of [-1,1]){
  B(room,1.21*i,1.593,-.568,.044,1.329,.04,teal)
  B(room,.627*i,2.155,-.49,1.107,.061,.129,dark)
  B(room,.627*i,2.115,-.49,.985,.042,.073,i<0?'#ffdfa6':'#546467')
 }
 B(room,0,2.253,-.57,2.558,.09,.299,teal)
 B(room,0,.792,.709,1.428,.236,.048,teal)
 S(room,0,.794,.736,1.393,.19,(g,w,h)=>{
  g.fillStyle=dark;g.fillRect(0,0,w,h);g.fillStyle=white
  g.textAlign='center';g.font='bold 72px WharfText';g.fillText('EXCHANGE',w*.5,h*.8)
 },716,96)
 B(room,0,.941,0,2.116,.009,1.177,'#5d4038')
 for(let i=0;i<9;i++)B(room,0,.95,-.523+.13*i,2.118,.011,.127,i%3?'#84604a':'#916b55')
 const at=G(room,-.608,.96,-.295,-.044)
 for(let i=0;i<4;i++){
  B(at,.011*i,.022+i*.044,0,.353,.038,.408,i%2?ochre:white)
  B(at,.011*i,.043+i*.044,0,.365,.007,.423,i%2?teal:blue)
 }
 C(room,.594,1.055,-.391,.07,.054,.19,teal,12)
 C(room,.594,1.15,-.391,.067,.067,.006,dark,12)
 for(let i=0;i<3;i++)C(room,.557+i*.036,1.203,-.393,.008,.008,.224+i*.031,i===1?ochre:dark,6).rotation.z=(1-i)*.093
 const stack=G(room,.095,.964,.111,.13)
 for(let i=0;i<7;i++){
  const q=G(stack,0,.003*i,0,(i%3-1)*.091)
  B(q,.005*i,0,0,.35,.003,.208,i%2?blue:white)
  if(i===6){
   for(let k=0;k<5;k++)B(q,.032,.0026,-.074+k*.036,.301,.001,.002,teal)
   B(q,-.071,.0026,.007,.002,.001,.163,teal)
   B(q,-.067,.0026,-.084,.12,.001,.011,dark)
  }
 }
 M(stack,(t,d,f)=>{
  const pull=f.journey?.closeStep===3
  const u=f.reduce?1:1-Math.exp(-d*8)
  stack.position.z+=((pull?-.298:.111)-stack.position.z)*u
  stack.position.x+=((pull?.166:.095)-stack.position.x)*u
  stack.rotation.y+=((pull?-.159:.13)-stack.rotation.y)*u
  stack.visible=!f.journey?.yanDone
 })
 for(let k=0;k<2;k++){
  const row=G(room,0,.97,.176+k*.256)
  for(let i=0;i<5;i++){
   const g=G(row,(i-2)*.351,0,.011*(i%2),.031*i-.147)
   B(g,0,0,0,.307,.005,.216,blue);B(g,.026,.003,0,.187,.002,.021,'#344d61')
  }
  M(row,(t,d,f)=>{row.visible=!!f.journey?.yanDone&&(!k||f.journey.yanDone==='stay')})
 }
}
