// The journeys either side of a visit belong to neither counter.
// A visitor never speaks for an absent owner or takes the working side.
const east34Touch={}
const east34Keys=['foley33','pocket33','cuttings33']
function east34Day(s,i){
 const m=s.minute??720
 const [open,out,there,back,home,close]=[
  [422,449,481,536,567,1380],
  [324,698,730,786,818,1178],
  [292,1087,1121,1169,1202,1240]
 ][i]
 const visiting=m>=there&&m<back,away=m>=out&&m<home,closed=m<open||m>=close
 return {visiting,away,closed,here:!away&&!closed}
}
function east34Weather(s){return typeof weather34==='function'?weather34(s):'clear'}
function east34Post(s,i){
 const pile=s.game?.grove33||{},day=s.cityDay??1
 const maker=(i+2)%3,next=(i+1)%3
 const receipt=k=>{
  const a=pile[east34Keys[k]]?.parcel34
  return a?.day===day?a.before:a?.kept
 }
 const a=pile[east34Keys[i]]||{},b=a.parcel34
 const ready=grove33State(pile[east34Keys[maker]],day).live
 const sample=b?.tested===day?b.trial:null
 const sent=b?.day===day,back=receipt(next)??null
 return {ready,back,trial:sample??null,sent,kept:b?.kept??null,view:sample??(sent?b.kept:null),
         open:!!back&&a.peek34===day}
}
const east34Notes=[
 {
  out:'At Siu’s for fittings. Shoes on the board.  — L',
  shut:'Late show over. You can still try the shoes.  — L',
  sample:['One heel lands with a soft scrape.','Three hard knocks on the board.'],
  left:'The shoes stay on Lok’s board.',
  entry:'Tap Pui’s bottle',flip:['Wrap the striker','Unwrap it'],bind:'Send Pui the bell',cancel:'Unhook it',
  trial:['A screw on a string. Even a nudge makes it ring.','The felt takes the edge off the screw.'],
  sent:'The bell goes back to East Gardens in the morning.',
  peek:'Lift the dog’s ear',hide:'Fold it back',
  reply:['A late-show ticket. The stub is folded in half.','A late-show ticket with two tooth marks.'],
  guest:'“Pui, hold that bottle still. I’m recording the water.”'
 },
 {
  out:'Over at Pui’s. Leave the pins in.  — Siu',
  shut:'Gone upstairs. You can use the machine.  — Siu',
  sample:['One deep pocket, held with long stitches.','A seam down the middle.'],
  left:'The pattern stays pinned to the board.',
  entry:'Pin on Lok’s dog',flip:['Face it left','Face it right'],bind:'Stitch it for Lok',cancel:'Pull the pin',
  trial:['One loose ear. Just big enough to tuck a ticket behind.','Nose to the left. The loose ear folds the other way.'],
  sent:'The dog goes back to High Pier tomorrow.',
  peek:'Open Pui’s bag',hide:'Do up the strap',
  reply:['Little paper packets marked MINT.','Wet roots wrapped in yesterday’s ticket stubs.'],
  guest:'“Lok, I said bring the dog. He’s brought both shoes.”'
 },
 {
  out:'At Lok’s with the returns. Try the clips.  — Pui',
  shut:'Back before first light. The clips are on the bike.  — Pui',
  sample:['The leaves brush the tyre.','The bottle hangs level with the handlebars.'],
  left:'The clip stays on the fork.',
  entry:'Try Siu’s bag',flip:['Line it in oilcloth','Turn the cloth out'],bind:'Pack it for Siu',cancel:'Undo the strap',
  trial:['The canvas breathes. Good for dry seed.','The oilcloth holds a little water for the roots.'],
  sent:'Siu’s bag goes on the morning boat.',
  peek:'Nudge the bell',hide:'Still the bell',
  reply:['A screw taps the bottle twice.','A dull tap from under the felt.'],
  guest:'“That’s Siu’s third cup. We’ve run out of mint.”'
 }
]
function east34Voice(i,s,old,sample,fresh,live){
 const n=east34Notes[i],a=east34Day(s,i)
 if(!a.here)return sample!==null?n.sample[sample]:fresh?n.left:a.away?n.out:n.shut
 if(sample!==null||fresh)return old
 if(east34Day(s,(i+2)%3).visiting)return n.guest
 if(live!==null)return old
 const weather=east34Weather(s)
 if(weather==='rain')return ['“Rain on that roof. Takes me all night to get a quiet footstep.”','“Mind the sleeve. The dye’s still coming off.”','“The mint’s had enough. Let the bucket have a turn.”'][i]
 if(weather==='wind')return ['“That whistle’s the gap under the door. I use it for trains.”','“Last week I lost a whole pair of trousers off that line.”','“If my hat goes, let it. I’ve tied it on.”'][i]
 return old
}
// A borrowed pattern and the owner's original are separate. A trial never
// travels. An accepted version keeps the cut it was based on, including
// through a second fitting or a change at the originating shop.
function east34Order(id,d,api,cmd,key){
 const day=d.cityDay,i=east34Keys.indexOf(id),n=east34Notes[i],q=east34Post(d,i)
 const a=d.game.grove33[id],b=a.parcel34??{}, {glance,leavePage,play,showHint,saveShore}=api
 const sound=k=>i===0&&k?'glassMuted34':['bottles33','needle33','buckle34'][i]
 const respond=k=>{
  const at=grove33Touch[id]=performance.now()
  east34Touch[id]={at,back:cmd==='peek'}
  saveShore();play(k)
 }
 if(cmd==='peek'&&q.back){
  if(q.open)delete a.peek34
  else a.peek34=day
  respond(i===2?(q.back.turn?'glassMuted34':'bottles33'):i===1?'buckle34':'tuck')
  if(!q.open){glance('grove33',n.reply[q.back.turn],key('peek',n.hide));return true}
 }
 if(cmd==='pass'&&q.trial){
  if(!q.sent)b.before=b.kept??null
  b.kept=b.trial;b.day=day;delete b.trial;delete b.tested
  respond(['fit','needle33','buckle34'][i]);leavePage();showHint(n.sent,3900);return true
 }
 if(cmd==='undo'&&q.trial){
  delete b.trial;delete b.tested
  respond('tuck');leavePage();return true
 }
 if((cmd==='test'&&q.ready!==null)||(cmd==='turn'||cmd==='resume')&&q.trial){
  const trial=cmd==='resume'?q.trial:cmd==='test'?{cut:q.ready,turn:0}:{cut:q.trial.cut,turn:1-q.trial.turn}
  b.tested=day;b.trial=trial;a.parcel34=b
  if(cmd!=='resume')respond(sound(trial.turn))
  const words=i===2?(trial.cut?'Two pockets. ':'One deep pocket. '):i===1?(trial.cut?'The dancing dog. ':'The dog with a limp. '):''
  glance('grove33',words+n.trial[trial.turn],key('turn',n.flip[trial.turn])+key('pass',n.bind)+key('undo',n.cancel))
  return true
 }
}
function east34Options(id,d,key){
 const i=east34Keys.indexOf(id),q=east34Post(d,i),n=east34Notes[i]
 return (q.trial?key('resume',['The bottle','The dog patch','The bag'][i]):q.ready!==null?key('test',n.entry):'')+
  (q.back?key('peek',q.open?n.hide:n.peek):'')
}

// Objects on both sides of a crossing are built in the same local frame.
// Hinges are at the seam, collar or string. No floating interaction panels.
function east34Workroom({p,i,id,G,B,C,F,E,M,wire,loop,motion,plate,ends,ink,dark,tile,pine,blue,milk,pearl,tin,oak,wood,rose,sock,gold,sun,rust,plum,mint,green,lamp,pi}){
 const {sin,cos}=Math
 const track=(node,fn,back=false)=>motion(node,id,(a,t,e,s)=>{
  const stamp=east34Touch[id]
  const age=s.reduce||!stamp||stamp.at!==grove33Touch[id]||stamp.back!==back?999:(performance.now()-stamp.at)/1000
  fn(east34Post(s,i),t,age,s,a)
 })
 const swing=e=>e<1.22?sin(e*14.5)*(1-e/1.22):0
 // A cloth sail is pulled down behind the work after the last boat.
 const blind=G(p,0,2.44,[-1.116,-1.151,-1.011][i])
 for(let k=0;k<9;k++){
  B(blind,0,-.109-.215*k,0,3.93,.213,.035,k%2?pine:dark)
  for(const sign of ends)B(blind,sign*1.71,-.109-.215*k,.022,.068,.213,.014,tin)
 }
 B(blind,0,-1.915,.041,3.978,.066,.073,wood)
 for(const x of [-1.671,1.671])B(blind,x,.116,0,.086,.326,.095,oak)
 const tag=G(blind,0,-1.081,.091)
 wire(tag,[0,.286,.019],[0,.286,-.114],.018,wood)
 E(tag,0,.286,.021,.022,.023,.017,gold,6)
 plate(tag,0,0,0,.596,.236,['LAST SHOW','MORNING','FIRST LIGHT'][i],milk,blue,'WharfText',-.079)
 for(const k of ends)wire(tag,[0,.29,0],[k*.211,.074,0],.005,tin)
 track(blind,(q,t,e,s)=>blind.visible=east34Day(s,i).closed)
 const note=G(p,-.475,1.531,[-.603,-.586,-.581][i],-.05)
 plate(note,0,0,0,.578,.194,['AT SIU’S','AT PUI’S','AT LOK’S'][i],milk,rust,'Voice',.048)
 wire(note,[-.213,.066,0],[0,.268,0],.006,oak)
 wire(note,[.213,.066,0],[0,.268,0],.006,oak)
 wire(note,[0,.268,0],[0,1.206,.002],.008,oak)
 track(note,(q,t,e,s)=>{
  note.visible=east34Day(s,i).away
  note.rotation.y=-.05+(east34Weather(s)==='wind'?.215:.044)*sin(t*2.24)
 })
 const awning=G(p,0,2.641,[2.565,3.11,2.51][i])
 for(let k=0;k<17;k++){
  const x=(k-8)*.35
  B(awning,x,-.228,0,.346,.449,.033,k%2?tile:pine)
  B(awning,x,-.398,.023,.345,.043,.01,milk)
 }
 track(awning,(q,t,e,s)=>{
  awning.visible=east34Weather(s)==='rain'
  awning.rotation.x=-.19+.018*sin(t*2.06)
 })
 // Rain pools under the leak in the slatted nursery roof. In dry weather
 // the pail goes back on its hook, outside the listener's line of sight.
 if(i===2){
  const pan=G(p,.825,1.219,-1.004)
  B(pan,0,-.044,-.175,.428,.072,.599,wood)
  C(pan,0,.117,0,.133,.108,.244,blue,12)
  C(pan,0,.23,0,.145,.143,.031,tin,12)
  C(pan,0,.251,0,.128,.129,.009,mint,12)
  loop(pan,0,.248,0,.138,.009,ink,12)
  const drop=M(G(pan),()=>{})
  for(let k=0;k<3;k++)E(drop,.015*k-.04,.011*k,.018,.009,.022,.009,pearl,6)
  const wave=M(G(pan,-.026,.259,.016),()=>{})
  loop(wave,0,0,0,.084,.004,milk,11).rotation.x=pi/2
  track(pan,(q,t,e,s)=>{
   pan.visible=east34Weather(s)==='rain'
   const phase=(t*1.08+.29)%1
   drop.position.y=.268+1.208*(1-phase*phase)
   wave.scale.setScalar(.076+phase*.91);wave.visible=phase<.83
  })
 }
 if(i===0){
  const wrap=G(p,-1.421,1.554,-1.482)
  B(wrap,0,.009,0,1.164,.096,.057,mint)
  for(const k of ends){
   B(wrap,k*.265,0,.04,.043,.151,.025,wood)
   B(wrap,k*.265,0,-.022,.026,.023,.139,tin)
  }
  track(wrap,(q,t,e,s)=>wrap.visible=east34Weather(s)==='wind')
 }
 function dogPatch(parent,back){
  const shape=M(G(parent),()=>{}),nose=G(shape,.089,.064,0)
  E(shape,-.007,.01,0,.103,.052,.014,sock,9)
  wire(shape,[-.097,.024,0],[-.145,.085,0],.013,sock)
  E(nose,0,0,0,.055,.058,.018,sock,8)
  E(nose,.04,-.01,.002,.045,.026,.016,sock,8)
  E(nose,.078,0,.008,.014,.013,.012,ink,6)
  E(nose,.023,.017,.021,.008,.008,.004,ink,5)
  for(const k of ends)B(shape,k*.055,-.046,0,.023,.072,.02,sock)
  const paw=M(G(shape,-.06,-.077,0),()=>{})
  B(paw,0,0,.007,.058,.025,.024,mint)
  const band=M(G(nose),()=>{})
  B(band,-.024,-.033,.01,.029,.153,.024,rose).rotation.z=.44
  const ear=M(G(nose,-.032,.047,.028),()=>{})
  E(ear,-.008,-.041,0,.03,.051,.011,plum,7)
  const ticket=M(G(nose,-.045,.015,.024),()=>{})
  B(ticket,0,.016,0,.14,.071,.006,pearl)
  B(ticket,-.042,.016,.006,.011,.071,.004,rust)
  const teeth=M(G(ticket),()=>{})
  for(const k of ends)E(teeth,.032+.014*k,.048,.007,.006,.009,.004,plum,6)
  for(let j=0;j<3;j++)B(ticket,.014,.002+.013*j,.006,.076,.005,.003,ink)
  track(parent,(q,t,e,s)=>{
   const data=back?q.back:q.view
   parent.visible=!!data
   if(!data)return
   const open=back&&q.open
   shape.rotation.z=.063+.08*swing(e)
   shape.scale.x=data.turn?-1:1
   paw.visible=!data.cut;band.visible=!!data.cut
   ear.rotation.z=open?-1.816:.32
   ticket.visible=!!open;ticket.rotation.z=.173;teeth.visible=!!data.turn
   ticket.position.y=.079
  },back)
 }
 function bell(frame,back){
  const stem=G(frame)
  C(stem,0,.061,0,.061,.055,.136,tile,10)
  C(stem,0,.141,0,.03,.061,.03,green,9)
  C(stem,0,.177,0,.027,.027,.05,tile,9)
  C(stem,0,.208,0,.034,.035,.016,tin,9)
  C(stem,0,.157,0,.038,.035,.024,wood,9)
  B(stem,.023,.071,.054,.011,.097,.006,mint)
  wire(frame,[-.064,.16,-.049],[.064,.16,-.049],.018,oak)
  B(frame,.004,.163,-.077,.129,.09,.033,wood)
  const hammer=G(frame,.084,.211,.02)
  C(hammer,0,-.081,0,.005,.006,.158,ink,7)
  C(hammer,0,-.146,0,.012,.012,.043,tin,6)
  C(hammer,0,-.122,0,.021,.022,.017,pearl,7)
  wire(frame,[0,.198,0],[.084,.211,.02],.009,ink)
  const muff=M(G(hammer),()=>{})
  C(muff,0,-.147,0,.029,.028,.063,mint,9)
  C(muff,0,-.151,0,.031,.031,.011,milk,9)
  M(hammer,()=>{})
  track(frame,(q,t,e,s)=>{
   const data=back?q.back:q.view
   frame.visible=!!data
   if(!data)return
   muff.visible=!!data.turn
   hammer.rotation.z=(back&&q.open?.26:.036)+.31*swing(e)
   frame.rotation.z=.032+.061*swing(e)
   if(!back)frame.position.y=data.cut?.197:.092
  },back)
 }
 function satchel(bag,back){
  // The split down the middle follows the cut Siu sent, even if a new
  // pattern is pinned to her machine before the parcel comes home.
  const flap=M(G(bag,0,.266,-.033),()=>{}),seam=M(G(bag),()=>{})
  B(bag,0,.138,-.04,.355,.266,.11,blue)
  B(bag,0,.116,.019,.334,.208,.019,pine)
  for(const k of ends){
   B(bag,.167*k,.134,.032,.019,.247,.024,sock)
   wire(bag,[.124*k,.261,-.041],[.138*k,.344,-.068],.015,oak)
   for(let j=0;j<7;j++)B(bag,k*.147,.031+j*.023,.038,.007,.012,.006,pearl)
  }
  wire(bag,[-.138,.344,-.068],[.138,.344,-.068],.012,oak)
  B(seam,0,.117,.036,.017,.196,.014,milk)
  const oil=M(G(flap),()=>{})
  B(flap,0,.005,.039,.362,.026,.165,wood)
  B(flap,0,-.038,.12,.363,.102,.016,oak)
  B(oil,0,.021,.038,.372,.015,.165,rust)
  B(oil,0,-.034,.131,.363,.112,.014,rose)
  for(const k of ends){
   B(flap,k*.096,-.083,.143,.027,.124,.014,sock)
   B(flap,k*.096,-.11,.154,.049,.033,.011,gold)
   B(flap,k*.096,-.11,.162,.031,.016,.006,oak)
  }
  const seeds=M(G(bag),()=>{}),roots=M(G(bag),()=>{})
  for(const k of ends){
   const u=G(seeds,k*.068,.287,0);u.rotation.z=k*-.129
   B(u,0,0,0,.117,.15,.016,milk)
   B(u,0,.044,.012,.118,.021,.006,rust)
   E(u,0,.011,.011,.019,.023,.006,green,6)
   wire(roots,[k*.064,.242,0],[k*.036,.373,.004],.005,green)
   E(roots,k*.067,.367,0,.052,.028,.017,mint,7).rotation.z=k*.52
   B(roots,k*.061,.259,.013,.093,.084,.036,pearl).rotation.z=-.124*k
   B(roots,k*.061,.277,.041,.087,.011,.007,rust).rotation.z=-.124*k
  }
  track(bag,(q,t,e,s)=>{
   const data=back?q.back:q.view
   bag.visible=!!data
   if(!data)return
   const open=back&&q.open
   seam.visible=!!data.cut;oil.visible=!!data.turn
   seeds.visible=open&&!data.turn;roots.visible=open&&!!data.turn
   flap.rotation.x=open?-1.87:-.042+.097*swing(e)
   bag.rotation.z=.036*swing(e)
  },back)
 }
 if(!i){
  const stand=G(p,-.608,.947,.164)
  B(stand,0,.016,0,.321,.031,.174,blue)
  wire(stand,[0,.028,-.039],[0,.372,-.039],.014,dark)
  B(stand,0,.351,-.04,.152,.024,.076,gold)
  bell(G(stand,0,.083,.031),false)
  track(stand,(q)=>stand.visible=q.ready!==null||!!q.view)
  const mount=G(p,.836,1.125,.155,-.3)
  B(mount,0,0,-.014,.37,.242,.026,blue)
  dogPatch(mount,true)
 }else if(i===1){
  const pin=G(p,.029,1.307,.192)
  pin.rotation.x=-.419;pin.scale.setScalar(.91)
  dogPatch(pin,false)
  satchel(G(p,-.442,.945,.224,-.022),true)
 }else{
  satchel(G(p,-.731,.733,.282,-.026),false)
  const handle=G(p,.143,1.074,.329)
  wire(handle,[0,-.061,-.03],[0,.193,-.043],.015,tin)
  bell(handle,true)
 }
}
