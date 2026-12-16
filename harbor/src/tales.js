// A detail, a trace seen on closer inspection, the change and its echo.
const saltLives={
 mei:['A thread catches in the duck’s foot.','It reaches the key.','Wind the axle','Thread the key','Mei laughs. “A tugboat.”','Both feet wind together.','Unthread','It stays aboard.','foundry','The duck keeps the beat of your fish.'],
 ice:['A clock ticks in the ice.','A boat pressed into the lid.','Turn the fish','Use the mould','“For the phone.” He pockets a fish-shaped coin.','A child eats the passenger deck.','Turn it back','He saves the first boat for a latecomer.','tides','He carves two arches in the ice.'],
 wash:['Tide tables hung out to dry.','Yesterday’s cursor still blinks.','Fold','Move the peg','Low tide. A shirt comes in.','The cursor skips a fold.','Unpin','A pencil mark beside the crease.','tides','Your tide runs through the folds.'],
 cat:['One dry ear.','A lure on the aerial.','Twitch the lure','Clip the lead','Both ears turn.','A paw catches the line.','Unclip','The lure has teeth marks.'],
 busker:['“That pipe came off the old ferry.”','The pedal strap is gone.','Tap the pan','Fit a spare tube','A hand checks a pocket for tickets.','He tries your loop, then cuts another.','Remove the tube','He misses a beat on purpose.'],
 sleep:['A passing car lights his umbrella.','The alarm runs to the fan.','Hold the shade','Connect the fan','For a moment, he lies still.','A breeze. The alarm falls silent.','Disconnect','Orange peel curls under the chair.'],
 loom:['Four tin fish swim upwind.','One groove shines.','Nudge','Shift the belt','Three catch up. One turns back.','A gull follows the spinning orange.','Reset','The fish swim even in port.','foundry','One fish turns at right angles.']
}
function saltAside(id,d){
 const v=saltLives[id]
 if(v)return v[d.fixes[id]?7:1]
 return ({
  gate:d.gate?'The door folds neatly into a shadow.':'Two handles. Only one is worn bright.',
  boarding:'A loose brass rail ticks against a launch.',
  bench:'The cup is still warm. Two rings mark where the ship turned.',
  crane:'The left claw hangs lower. A puffer fish knows why.',
  pins:'A glass marble rolls through a town of brass pins.',
  caps:'Someone has chalked a line through the middle of a harbour.',
  skip:'Behind the last wave, a handful of flat stones.',
  spin:'Rain turns in the round glass. Someone has left a book open.',
  court:'A single lamp. An empty half court.',
  loft:'The whole street fits into one window.',
  selvedge:'A yard of indigo looks different against the sky.',
  bell:'The smallest brass bell on a ship with fourteen dining rooms.',
  market:s.skipped?'An empty spool. Nobody brings a paper number.':s.book?'The paper carries a number. The door has its own memory.':'Ah Min balances two trays. The printer carries on without her.',
  foundry:d.gifts.foundry?.name||'A fish made of tins is sewing a street together.',
  radio:'The brass edge is polished smooth.',
  tides:'Both arches are wide enough.',
  dock:'From here the last boat looks like the first one coming back.',
  shelf:d.post[0]?.name||'The shelf for things that come back a little different.',
  exchange:'Different stamps. The same number on two counters.',
  light:'From this end of the pier even the ship looks borrowed.',
  press:'Rain has exposed a layer of next year’s advertisements.',
  wake:'A pair of binoculars points into town.'
 })[id]
}
function saltTales(ctx){
 const {id,cmd,d,glance,button,walk,leavePage,showHint,publish,journal}=ctx
 const v=saltLives[id],fixed=!!d.fixes[id],gift=k=>d.gifts[k]
 const line=(t,sound='lift')=>{leavePage();play(sound);showHint(t,6200)}
 const mark=(k,i,label)=>mark23(button,'say-'+k,i,label)
 if(v){
  const [now,closer,tryIt,fix,result,change,undo,after,k,echo]=v
  if(cmd==='try'){
   walk.kick(id)
   return line(result,({mei:'wind',loom:'bearing',wash:'rag',ice:'iceScrape',cat:'catFlick3',busker:'kettle',sleep:'rag'})[id])
  }
  if(cmd==='fit'){
   if(id==='busker')d.tube3??=d.cityDay
   d.fixes[id]=d.day++;walk.kick(id)
   return line(change,({wash:'rag',ice:'hinge',loom:'bearing',busker:'looseHemp',mei:'looseHemp'})[id]||'fit')
  }
  if(cmd==='undo'){delete d.fixes[id];walk.kick(id);return line(id==='busker'?'He keeps his copy.':'As before.','undo')}
  if(cmd==='look'){d.seen[id]=true;walk.kick(id);play('lift')}
  const read=d.seen[id]||fixed||['ice','busker'].includes(id)
  const inspect={mei:'wind3',wash:'fold3',loom:'slide',ice:'turn'}[id]||'touch'
  const adapt={mei:'thread3',busker:'loop3',cat:'peg3',wash:'peg3',sleep:'loop3'}[id]||'turn'
  const copied=id==='busker'&&d.tube3&&d.cityDay>d.tube3
  return glance('story',copied?'“The porridge man took three.”':fixed?(k&&gift(k)?echo:after):read?closer:now,
   (!read?mark('look','look','Inspect'):'')+mark('try',inspect,tryIt)+
   (read?fixed?mark('undo','take',undo):mark('fit',adapt,fix):''))
 }
 if(id==='bell'){
  d.bells=(d.bells||0)+1;play('bell')
  if(d.bells%3===0){
   const count=d.bells
   setTimeout(()=>{if(!document.hidden&&d.bells===count&&!document.querySelector('#salt').hidden)play('ferry')},1470)
  }
  return
 }
 if(id==='press'){
  d.print??={plate:0,flip:false,color:0,under:-1}
  const a=d.print
  if(cmd==='plate')a.plate=(a.plate+1)%4
  if(cmd==='ink')a.color=(a.color+1)%3
  if(cmd==='flip')a.flip=!a.flip
  if(cmd==='roll'){a.under=a.plate;a.plate=(a.plate+1)%4}
  if(cmd==='clear')a.under=-1
  const names=['Arrow','Half a fish','Spring tide','One hand'],inks=['diesel','algae','apricot']
  if(cmd==='paste'){
   if(a.under>=0)d.register3=true
   d.fixes.press={...a}
   publish(id,names[a.plate]+' / '+inks[a.color],(a.flip?'Backwards. ':'')+(a.under>=0?'The shape of '+names[a.under].toLowerCase()+' shows through. ':'')+'Copied on the rail outside the club.')
   return line('A copy on the club rail.','stamp')
  }
  if(cmd)play('lift')
  const blot='<svg width="32" height="33" viewBox="0 0 32 33" aria-hidden="true"><path d="M16 2Q4 15 6 22A10 10 0 0 0 26 22Q28 16 16 2Z" fill="'+['#324962','#469281','#c27756'][a.color]+'" stroke="currentColor" stroke-width="1.5"/><path d="M10 19q-2 5 3 7" stroke="#eddcb3" stroke-width="2" fill="none"/></svg>'
  glance('print','',mark('plate','read','Next scrap')+mark('flip','mirror3','Mirror')+mark23(button,'say-ink','',inks[a.color],blot)+mark('roll','take','Overprint')+(a.under>=0?mark('clear','lift','Separate'):'')+mark('paste','paste3','Paste up'),
   '<canvas width="1120" height="520" role="button" tabindex="0" aria-pressed="false" aria-label="Turn over · '+names[a.plate]+'"></canvas>')
  impression23($('#whPage canvas'),a)
  return
 }
 if(id==='shelf'){
  const latest=d.post[0]
  if(cmd==='read')return journal()
  const line=latest?latest.name:s.book?(s.taught==='verify'?'They kept your paper check.':s.taught==='issue'?'They learnt to print. No one saw the check.':'A crease left by your ticket.'):'Three empty tins.'
  return glance('story',line,(latest?mark('read','read','Browse loans'):'')+button('map',reach22('map'),'aria-label="Map"'))
 }
}
function saltPrint(g,w,h,a){
 g.save();g.scale(w/560,h/260)
 g.fillStyle='#eac289';g.fillRect(0,0,560,260)
 const ink=['#263447','#276359','#a54327']
 function block(i,c,flip){
  g.save();g.translate(280,130);if(flip)g.scale(-1,1);g.fillStyle=c;g.strokeStyle=c;g.lineWidth=12
  if(i===0){g.beginPath();g.moveTo(-186,-102);for(let p of [[-156,102],[-118,52],[-81,109],[-44,85],[-80,28],[-16,22]])g.lineTo(...p);g.fill()}
  if(i===1){g.beginPath();g.ellipse(-92,-4,134,81,-.15,0,Math.PI*2);g.fill();g.fillStyle='#eac289';g.beginPath();g.arc(-168,-16,18,0,Math.PI*2);g.fill()}
  if(i===2)for(let j=0;j<3;j++){g.beginPath();for(let x=-223;x<=32;x++)g.lineTo(x,j*55-61+Math.sin(x*.045)*24);g.stroke()}
  if(i===3){for(let j=0;j<5;j++)g.fillRect(-171+31*j,-100+Math.abs(2-j)*17,25,112);g.fillRect(-171,0,149,79);g.rotate(.54);g.fillRect(-202,93,126,27)}
  g.font='75px Pier';g.fillText(['CLICK','HALF','TIDE','HOLD'][i],51,19,192);g.restore()
 }
 if(a.under>=0){g.globalAlpha=.48;block(a.under,ink[(a.color+1)%3],!a.flip)}
 g.globalAlpha=.93;block(a.plate,ink[a.color],a.flip)
 g.globalAlpha=.32;g.fillStyle='#e7d294';for(let i=0;i<3300;i++)g.fillRect(560*Math.random(),260*Math.random(),Math.random()*14,1.2)
 g.restore()
}
