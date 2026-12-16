// Miu's two stops use town time. A tied bundle stays on the shelf until she
// collects it. In transit neither shelf can show the same object twice.
function tideBag34(d,fromSo){
 const m=d.minute??720,now=(d.cityDay??1)*1440+m
 const page=d.game?.tide33?.mail34?.[fromSo?'hood':'slide']||{}
 const sent=page.sent,waiting=sent&&now<sent.due
 const inCase=waiting&&now<sent.pick,there=sent&&!waiting?sent:page.inUse
 const cut=fromSo?660:1230
 const pick=now-m+cut+(m>=cut?1440:0),due=pick+(fromSo?210:570)
 const at=waiting?sent.due:due,days=Math.floor(at/1440)-Math.floor(now/1440)
 const when=(fromSo?'14:30':'06:00')+(days===0?' today':days===1?' tomorrow':' the day after tomorrow')
 const flipped=!!there&&page.flipFor===there.due&&!!page.flipped
 const reply=!!there&&now>=there.due+(fromSo?930:510)
 return {page,now,reply,flipped,waiting:!!waiting,inCase:!!inCase,there,pick,due,when}
}
function tidePost34(id,d,cmd,g,ui){
 const {act,hold,keep,away,later,shoal}=ui
 const hours=tideHours34(d),weather=weather34(d),rain=weather==='rain'
 const so=id==='so33'||id==='soCase34',office=id.endsWith('Case34')
 const post=tideBag34(d,office?so:!so),there=post.there,page=post.page
 if(!office){
  if(cmd==='see'||cmd==='flip'){
   if(!there)return
   if(cmd==='flip'){
    page.flipped=!post.flipped;page.flipFor=there.due
    tide33Motion.turn=performance.now();keep(so?'drawer':'cuff34')
   }
   const turned=cmd==='flip'?page.flipped:post.flipped,shape=there.form
   let line
   if(so)line=shape===1?turned?'Four bars run across the seam. Two miss the old holes.':'Four slits of light fall along the stitch holes.':
    turned?'The ring slips over the brass stud.':'A circle of light round a chalk mark. A pinhole sits just outside it.'
   else line=turned?'The hood lifts clear. A salt ring on the glass.':shape===1?
    rain?'The two corners drip. The centre of the lens stays dry.':'Two white salt marks, one on each corner.':
    rain?'A thin stream runs down the folded edge into a teacup.':'A teacup under the fold. Kei’s written a tide mark inside it.'
   return hold(line,act('flip',so?turned?'Slide it back':'Shift the slide':turned?'Lower it':'Lift the hood'),tidePiece34(!so,shape,true,turned,true))
  }
  if(cmd==='story'){
   if(!hours.on)return hold(so?'In chalk on the slate, “Back before six. Please leave wet boots outside.”':'A folded scrap in the loupe, “Leave the lamp on if you’re still using it.”')
   return hold(so?later?'“Two boots, and only one of them squeaks. That’s the one with the pinhole.”':'“The customer marked the leak in chalk. Washed straight off, didn’t it?”':
    shoal?'“That little one? The kids cut it out of the silver paper round my lunch.”':'“I fix slide lanterns. People bring me the slides too. Sometimes I find a hair in the same place in every sunset.”')
  }
  const weatherLine=so?{
   rain:'“That third coat’s been back twice. I think he keeps his wet gloves in it.”',
   wind:'“Hold on. I’m sewing with the window open. Where’s my chalk?”',
   mist:'“Come in. You can hang a coat by the door. Give it a good shake first.”',
   clear:hours.early?'“On a morning like this I can see daylight through the stitching.”':'“I mend oilskins. Try finding one wet stitch in a wet coat.”'
  }:{
   rain:'“The fat drops turn the lighthouse upside down. Here, look through one.”',
   wind:'“I’ve got a fork on top of the slides to stop them taking off.”',
   mist:'“Look at that. I wipe one side and the other side clouds up.”',
   clear:hours.early?'“I work on the old slides before the sun comes round.”':'“In the back room there’s a spoon on my lamp. See if you can get it to swim.”'
  }
  let line=weatherLine[weather]
  if(so&&g.spout)line=later?'“I bent another piece like yours. Have a look out back.”':'“Leave that there. I’ve got a pair of sea boots to test in the morning.”'
  if(!so&&g.slide)line=shoal?'“They’ve been at your fish. It’s in the window by the light.”':'“I’ll put it in the sea window when I take down the washing.”'
  if(there)line=so?there.form===1?'“Kei sent me a fork. You can see right through it. Saves me drawing four lines.”':'“See where I’ve been sewing? The ring of light goes round the patch.”':
   there.form===1?'“Mrs So’s scrap of sleeve. Look, it’s got two little eaves.”':'“I put a teacup under that crease of yours. Forgot which one and drank from it.”'
  if(hours.tea)line=so?'“Tea’s cold. I left it under the fan again.”':'“I only made tea because I wanted the steam to warm this glass.”'
  if(!hours.on)line=so?'The sewing machine is still. A note is tucked under the foot.':'The loupe has a slip of paper in it. The back room is open.'
  const borrowed=there?act('see',so?'Look at the seam':'Look under the hood'):''
  return hold(line,borrowed+act('story',hours.on?so?'Ask about the leak':'Ask about the slides':'Read the note'))
 }
 const present=hours.bag===id,to=so?'Kei':'Mrs So',kind=so?'hood':'slide'
 const work=()=>act('bench',so?'Fold an offcut':'Try a spare slide')
 const line=post.inCase?'Tied up for '+to+'. Due at '+post.when+'.':post.waiting?'Miu’s taken the parcel. Due at '+post.when+'.':''
 if(cmd==='reply'&&post.reply){
  const answer=so?there.form===1?'“I tried it on my head first. Ears dry, nose soaked.”   K':'“The teacup is full. Will you make one for the other eye?”   K':
   there.form===1?'“Four lines, four buttons. I’ve put the coat on to see if they meet.”   Mrs So':'“I’ve mended the round patch. There’s a circle of light left on the wall.”   Mrs So'
  keep('paperClose')
  return hold(answer,work())
 }
 if(cmd==='crossing'){
  if(!present)return hold('The string is still warm from the sun.',work())
  return hold((so?'“I shut the bag at eleven. At half two I’m at Low Light.':'“Last bag at half eight. Mrs So gets it at six in the morning.')+
   (weather==='wind'?' If the string holds.”':rain?' I’ve put the letters inside my coat.”':'”'),work())
 }
 if(!cmd){
  const opening=present?(so?{
   rain:'“Miu. The parcels are dry. I wish I’d wrapped my socks.”',
   clear:'“I’m Miu. I take the small things over. Kei’s after a cover for that big lens.”',
   wind:'“Don’t undo the knot yet. I’ve only got one hand free.”',
   mist:'“Miu. I carry the parcels. By the time I find the boat I’m usually on it.”'
  }:{
   clear:'“Miu. I’ll be back at Rain Pool in the morning. Mrs So wants a way to mark wet cloth.”',
   wind:'“Kei’s using a fork for a paperweight. Someone’s going to miss it at supper.”',
   rain:'“All the way over here and the one thing I kept dry was an empty envelope.”',
   mist:'“They swapped the bags again. I’ve got four left gloves and a box of tea.”'
  })[weather]:so?'A torn lens cover, an oilskin cuff and a tag in Kei’s hand.':'Mrs So’s chalk has washed off a patch again. There’s a spare slide under the string.'
  const back=post.reply?'A folded answer under the string.':there?to+' has the parcel.':''
  return hold(line||back||opening,(post.reply?act('reply','Unfold the reply'):'')+work()+(present?act('crossing','Ask when she goes'):''))
 }
 const box=((g.mail34??={})[kind]??={})
 if(cmd==='peak'||cmd==='groove'){
  box.trial=cmd==='peak'?1:2;delete box.tested
  keep(so?'cuff34':'drawer')
 }
 if(cmd==='sample'&&box.trial){
  box.tested=box.trial;tide33Motion.parcel=performance.now()
  keep(so?'drip33':'beam33')
 }
 const form=box.trial,shown=!!form&&box.tested===form
 const ready=shown&&!post.waiting&&form!==there?.form
 if(cmd==='tie'&&ready){
  if(there)box.inUse={...there}
  box.sent={form,pick:post.pick,due:post.due}
  tide33Motion.parcel=performance.now()
  return away('Tied up for '+to+'. Due at '+post.when+'.','twine34')
 }
 let detail=so?later?'A short piece from the oilskin roll. The tin lip from the boot rack fits inside it.':'There’s enough cuff left for a small hood.':
  shoal?'A fish shape is missing from the silver paper. There’s room for one more cut.':'Black paper, an old fork and the cupboard key.'
 if(form)detail=so?form===1?'Two high corners. The middle comes to a point.':'One long crease, open at the right.':form===1?'Four short slots in the paper.':'A round hole with a dark middle.'
 if(shown)detail=so?form===1?'The water splits at the ridge. Both cuffs get wet.':'The glass stays dry. A drop falls off the right end.':
  form===1?'Four lines shine on the cloth.':'A circle of light round the patch.'
 if(shown&&post.waiting)detail+=' '+line
 if(shown&&!post.waiting&&form===there?.form)detail+=' '+to+' already has this one.'
 const buttons=act('peak',so?'Fold a peak':'Trace the fork')+act('groove',so?'Fold a channel':'Trace the key')+
  (form?act('sample',so?'Drip water':'Shine through'):'')+(ready?act('tie','Tie for '+to):'')
 return hold(detail,buttons,tidePiece34(so,form,shown,false,false))
}
// A cuff on the brass bracket or a plate in the little slide holder. The
// same ridge and cutouts reappear on the two benches across the water.
function tidePiece34(hood,form,test,flip,used){
 const run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const stroke=(path,col,width)=>'<path d="'+path+'" stroke="'+col+'" stroke-width="'+width+'" fill="none" stroke-linecap="round"/>'
 const drops=(x,y,n)=>run(n,i=>'<path d="M'+(x+Math.sin(i*7)*3)+' '+(y+i*17)+'q-8 12 0 13t0-13" fill="#95dfda" stroke="#1d596a" stroke-width="1"/>')
 let a='',alt=''
 if(hood){
  alt=(form===1?'Peaked oilskin':form===2?'Cuff folded into a gutter':'Flat yellow oilskin')+(flip?' raised':test?' over the brass lens':'')
  a='<path d="M112 275L413 268L458 289L135 304Z" fill="#142f43"/><path d="M240 165H297L311 281H225Z" fill="#77513d"/>'+
    '<circle cx="265" cy="175" r="104" fill="#b57c44" stroke="#1d3242" stroke-width="7"/><circle cx="265" cy="175" r="89" fill="#406b74" stroke="#f9d693" stroke-width="6"/>'+
    '<path d="M185 170Q194 91 289 98L265 114Q215 116 198 161Z" fill="#a8c6ab"/>'+
    stroke('M192 199Q195 222 219 236','#679c9e',6)+
    '<path d="M89 113H132V136H89ZM396 111H431V132H396Z" fill="#34505c" stroke="#142e3b" stroke-width="4"/>'
  if(used&&form===2)a+='<path d="M379 223H494L482 282H391Z" fill="#e3d7b6" stroke="#23434c" stroke-width="5"/><ellipse cx="436" cy="225" rx="56" ry="10" fill="#4c8281" stroke="#1a4e50" stroke-width="6"/>'+stroke('M492 236C533 220 527 272 488 264','#f4dda9',8)
  a+='<g transform="translate(0 '+(flip?-32:0)+') scale(1 '+(flip?.75:1)+')">'
  if(form===1)a+='<path d="M88 103L262 34L446 102L417 130L261 80L112 133Z" fill="#aa532f" stroke="#322f34" stroke-width="5"/><path d="M70 104L262 24L462 103L447 121L263 61L82 124Z" fill="#d99140" stroke="#42383a" stroke-width="4"/>'+stroke('M86 108L262 40L445 106','#ffe3af',4)
  else if(form===2)a+='<path d="M83 65L425 95L463 73L451 130L92 99Z" fill="#994834" stroke="#3c3735" stroke-width="6"/><path d="M73 60L427 89L460 70L448 117L84 88Z" fill="#d99741"/>'+stroke('M81 71L424 103L448 89','#f4d9a8',4)
  else a+='<path d="M68 47L438 73L445 137L84 120Z" fill="#d89842" stroke="#363037" stroke-width="5"/>'+stroke('M95 57L103 112M112 59L120 114','#f6d9a4',4)
  a+='</g>'
  if(test&&!flip&&!used)a+=drops(260,1,form===1?1:4)+(form===1?drops(80,129,5)+drops(447,130,4):drops(443,127,6))
  if(used)a+=flip?'<ellipse cx="253" cy="167" rx="26" ry="21" fill="none" stroke="#cad6ae" stroke-width="2"/>':form===1?stroke('M80 125l5 12m362-14l-4 9','#f1e2b7',5):drops(441,126,5)
 }else{
  alt=(form===1?'Four fork slots':form===2?'Key loop':'Blank slide')+(test?' in the light':' in a brass frame')+(flip?', shifted':'')
  a='<path d="M44 63L509 49L530 269L62 289Z" fill="#283843" stroke="#101e2a" stroke-width="6"/><path d="M61 77L495 66L510 255L80 273Z" fill="#7c5545"/>'+
    '<path d="M75 88L485 78L495 214L81 238Z" fill="#315b63" stroke="#273942" stroke-width="3"/>'+
    '<path d="M251 85L258 248L418 236L391 80Z" fill="#b1763e"/>'+
    run(11,i=>stroke('M'+(254+i*14)+' '+(214-i*.7)+'l7-.5','#e8c188',2.6))+
    '<circle cx="384" cy="170" r="17" fill="#8c5e38" stroke="#ecc681" stroke-width="4"/>'
  const x=flip?386:333
  if(test)a+='<ellipse cx="'+x+'" cy="169" rx="97" ry="72" fill="#f9d58e" opacity=".29"/>'+
    (form===1?run(4,i=>stroke('M'+(x-38+i*22)+' 113l7 99','#ffeab1',8)):'<circle cx="'+x+'" cy="170" r="42" fill="none" stroke="#fff1be" stroke-width="9"/>')
  a+='<path d="M93 52L242 64L232 241L78 228Z" fill="#ab7350" stroke="#20333e" stroke-width="6"/><path d="M103 72L223 81L216 218L97 210Z" fill="#1d2b3d"/>'+
   run(4,i=>'<circle cx="'+[108,228,96,220][i]+'" cy="'+[63,74,220,230][i]+'" r="4" fill="#edd29d"/>')+
   (form===1?run(4,i=>stroke('M'+(132+i*17)+' 107l-5 77',test?'#ffe6ad':'#648b89',8)):form===2?'<circle cx="159" cy="145" r="36" fill="none" stroke="'+(test?'#ffe6ad':'#648b89')+'" stroke-width="10"/>':'')+
   stroke('M130 47L135 19L205 23L202 55','#d9ab6d',8)
 }
 return '<svg class="tideArt33 parcelArt34" viewBox="0 0 560 316" role="img" aria-label="'+alt+'">'+a+'</svg>'
}
// A forearm pivots at the elbow. The work travels with the fingertips.
// Mrs So feeds oilcloth under the foot, Kei wipes the coated glass.
function tideHand34(H,fore,arm,k,so){
 const {group:G,move:M,box:B,cyl:C,torus:O}=H
 const item=G(fore,k*.143,.076,.431)
 if(k<0)B(item,0,0,0,.164,.017,.133,so?'#9e593e':'#e9d5a2')
 else if(!so){
  B(item,0,0,0,.176,.016,.138,'#224455')
  B(item,0,.009,.008,.094,.008,.083,'#73a69e')
 }
 const cup=G(fore,k*.106,.111,.464)
 if(k>0){
  C(cup,0,.018,0,.073,.061,.141,'#e0c997',10)
  C(cup,0,.089,0,.076,.074,.018,'#27746c',11)
  C(cup,0,.099,0,.066,.066,.006,'#785036',11)
  O(cup,.077,.018,0,.039,.008,'#e8d7b5',10)
 }
 M(cup,()=>{});M(item,()=>{})
 M(arm,(t,dt,f)=>{
  const h=tideHours34(f),w=weather34(f),a=f.reduce?0:Math.sin(t*(so?3.9:w==='mist'?6.1:2.3))
  item.visible=!h.tea;cup.visible=h.tea&&k>0
  arm.rotation.x=h.tea&&k>0?-.66-.14*a:so?-.029*(a+1):-.092-.062*a
  arm.rotation.y=h.tea?-.33*k:so?(h.early||w==='rain'?-.134:.1)*a:k*-.15+.2*a
 })
}
function tidePostalWalk34(H,rain,low,so,kei){
 const {group:G,box:B,cyl:C,ball:E,rod:R,face:F,torus:O,move:M,sign:S}=H
 const ink='#152f3d',black='#28363b',cloth='#2a666c',moss='#699889',ochre='#dc9940',rust='#a24e36',
  red='#bb5738',wood='#985b3e',oak='#b78959',cream='#f0dbab',gold='#efb154',dark='#373742',
  glass='#92c6bb',sky='#b1cfc0',sides=[-1,1],pi=Math.PI,half=pi*.5
 const noop=()=>{}
 function card(p,x,y,z,W,D,line,bg,c){
  B(p,x,y,z,W,D,.02,bg)
  S(p,x,y,z+.012,W*.965,D*.93,(g,w,h)=>{
   g.fillStyle=bg;g.fillRect(0,0,w,h)
   g.font=(h*.82|0)+'px Voice,WharfText';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(line,w*.5,h*.54,w*.93)
  },392,120)
 }
 function wrap(p,x,y,z,colour){
  const g=G(p,x,y,z)
  B(g,0,.071,0,.363,.142,.22,colour)
  B(g,0,.143,0,.127,.008,.174,cream)
  for(const s of sides)B(g,s*.104,.076,0,.012,.151,.229,ink)
  B(g,0,.082,0,.371,.147,.014,cream)
  O(g,.026,.162,0,.03,.006,oak,9).rotation.x=.85
  O(g,-.026,.162,0,.03,.006,oak,9).rotation.x=.85
  return g
 }
 // The carrier's cap, folded cape and woven bag go with her. There is only
 // one stop at a time. The empty counter is a usable sample station.
 function miu(p,origin){
  const q=G(p,.017,0,-.39),skin='#c27b54',hair='#28323c',indigo='#3d546c'
  const torso=G(q,0,.898,0),head=G(torso,0,.669,.037)
  for(const k of sides){
   R(q,[k*.108,.96,0],[k*.147,.458,k*.053],.124,indigo,9)
   R(q,[k*.147,.466,k*.053],[k*.164,.084,k*.081],.096,cloth,9)
   E(q,k*.164,.083,k*.081+.043,.116,.079,.171,ink,8)
   C(q,k*.16,.288,k*.07,.117,.096,.363,wood,9)
   C(q,k*.16,.429,k*.07,.116,.115,.041,cream,9)
  }
  C(torso,0,.197,.004,.187,.229,.623,cloth,10).scale.z=.159
  E(torso,0,.42,.024,.294,.127,.165,cloth,11)
  B(torso,0,.205,.174,.033,.51,.04,ink)
  for(let i=0;i<4;i++)E(torso,0,.078+.083*i,.203,.012,.013,.009,gold,6)
  R(torso,[-.18,.48,.105],[.294,-.039,.177],.034,oak,7)
  B(torso,.254,.007,.107,.233,.351,.255,wood)
  B(torso,.254,.104,.24,.251,.142,.032,ochre)
  B(torso,.253,.045,.262,.036,.066,.019,ink)
  C(torso,0,.53,.018,.079,.092,.169,skin,9)
  E(head,0,0,.013,.148,.181,.146,skin,13)
  E(head,0,.056,-.04,.163,.17,.154,hair,14)
  for(let j=0;j<5;j++)E(head,.139+j*.018,-.059-j*.059,-.071+j*.032,.053-j*.003,.065,.052,hair,8)
  E(head,.23,-.312,.055,.057,.028,.054,rust,8)
  E(head,0,-.028,.154,.022,.029,.042,skin,8)
  for(const k of sides){
   E(head,k*.061,.001,.143,.024,.013,.008,cream,8)
   E(head,k*.06,.001,.151,.011,.012,.007,ink,8)
   R(head,[k*.033,.033,.151],[k*.097,.041,.122],.008,hair,7)
   E(head,k*.142,-.006,.005,.026,.053,.035,skin,8)
   E(head,k*.148,-.064,.024,.017,.021,.016,gold,7)
   R(head,[0,-.088,.144],[k*.041,-.08,.136],.006,'#672d34',6)
  }
  const visor=G(head,0,.114,.008)
  E(visor,0,.052,-.02,.174,.116,.171,ochre,11)
  C(visor,0,.008,0,.177,.187,.056,'#a65e38',11)
  E(visor,0,-.022,.13,.185,.014,.154,ochre,10)
  B(visor,0,.018,.177,.067,.06,.015,cream)
  const cape=G(torso)
  C(cape,0,.417,.022,.112,.331,.289,ochre,10).scale.z=.266
  C(cape,0,.285,.02,.319,.336,.047,cream,10).scale.z=.27
  const scarf=G(torso)
  C(scarf,0,.522,.018,.141,.17,.122,rust,10)
  B(scarf,-.105,.35,.197,.098,.374,.036,rust).rotation.z=-.337
  const arms=[]
  for(const k of sides){
   R(torso,[k*.208,.425,.005],[k*.315,.214,.127],.091,cloth,8)
   const a=G(torso,k*.315,.214,.127)
   R(a,[0,0,0],[-k*.178,-.017,.247],.058,skin,9)
   R(a,[0,0,0],[-k*.089,-.008,.124],.074,indigo,9)
   E(a,-k*.177,-.027,.26,.065,.046,.076,skin,9)
   for(let i=0;i<3;i++)R(a,[-k*(.167+.021*i),-.026,.284],[-k*(.179+.019*i),-.046,.343],.013,skin,6)
   if(k<0)B(a,.18,-.052,.307,.139,.014,.092,cream)
   else{
    C(a,-.176,.007,.285,.037,.042,.119,red,8)
    B(a,-.176,-.06,.285,.105,.04,.086,dark)
   }
   M(a,noop);arms.push(a)
  }
  M(cape,noop);M(scarf,noop);M(visor,noop);M(head,noop)
  M(q,(t,dt,f)=>{
   const h=tideHours34(f)
   q.visible=h.bag===(origin?'soCase34':'keiCase34')
   if(!q.visible)return
   const w=weather34(f),still=f.reduce,u=still?0:Math.sin(t*1.9)
   cape.visible=w==='rain';scarf.visible=w==='wind'||w==='mist'
   visor.rotation.x=w==='wind'?.219:w==='rain'?.112:-.071
   head.rotation.y=f.focus===h.bag?.012:-.27+u*.088
   head.rotation.x=f.focus===h.bag?.002:.349+.059*u
   arms[0].rotation.y=.12*u;arms[1].rotation.x=still?0:-.56*Math.pow(Math.max(0,Math.sin(t*2.01)),5)
   arms[1].rotation.y=-.046+.077*u
  })
 }
 function ledger(p,origin){
  if(origin){
   B(p,0,.457,.056,1.507,.904,.493,cloth)
   for(let i=-1;i<=1;i++){
    B(p,i*.483,.455,.317,.457,.744,.036,ink)
    B(p,i*.483,.455,.334,.423,.709,.018,moss)
    B(p,i*.483,.636,.365,.142,.032,.056,ochre)
   }
  }
  B(p,0,.939,.034,1.58,.078,.582,wood)
  B(p,0,.902,.309,1.59,.044,.041,oak)
  const desk=G(p,0,.979,.017)
  for(const k of sides)B(desk,k*.717,.064,0,.037,.157,.511,wood)
  const id=origin?'soCase34':'keiCase34'
  B(desk,-.47,.172,-.096,.393,.341,.229,cloth)
  B(desk,-.47,.335,-.097,.423,.043,.267,oak)
  B(desk,-.47,.237,.02,.335,.045,.015,ink)
  card(desk,-.47,.13,.026,.332,.111,origin?'11.00':'20.30',cream,ink)
  C(desk,.618,.085,.109,.083,.081,.176,oak,10)
  for(let k=0;k<6;k++)C(desk,.618,.029+k*.022,.109,.086,.086,.009,cream,10)
  const bob=G(desk,.158,0,-.02)
  B(bob,0,.022,0,.402,.044,.25,ink)
  B(bob,0,.051,0,.376,.019,.235,origin?ochre:cream)
  B(bob,0,.063,0,.252,.012,.154,origin?rust:'#557579')
  const tied=wrap(desk,.192,0,-.013,origin?'#e19f56':'#b0bd99')
  const hook=G(desk,.481,0,-.126)
  C(hook,0,.115,0,.044,.047,.23,ink,8)
  R(hook,[0,.202,0],[-.035,.312,.015],.022,wood)
  O(hook,-.044,.33,.018,.043,.014,'#d1a663',10)
  const answer=G(desk,-.467,.374,-.098)
  B(answer,0,0,0,.302,.018,.18,cream)
  B(answer,0,.011,0,.269,.007,.067,origin?cloth:rust)
  B(answer,0,.021,0,.012,.009,.181,oak)
  M(answer,noop)
  const strap=G(desk,-.471,0,.161)
  for(let k=0;k<3;k++)B(strap,0,.047+k*.033,.007*k,.292,.036,.165,k===1?cloth:oak).rotation.y=(k-1)*.088
  card(p,0,.745,.349,.772,.227,origin?'Low Light':'Rain Pool',ink,cream)
  miu(p,origin)
  M(tied,noop);M(bob,noop)
  M(strap,(t,dt,f)=>{
   const locate=tideBag34(f,origin),m=tideHours34(f)
   tied.visible=locate.inCase;bob.visible=!tied.visible;answer.visible=locate.reply
   const age=performance.now()-tide33Motion.parcel
   tied.rotation.y=(!f.reduce&&age<1270?.057*Math.sin(age*.017)*Math.exp(-age/445):0)
   strap.visible=m.bag!==id||weather34(f)==='rain'
  })
 }


 ledger(G(rain,84.73,.024,-58.872,pi),true)
 ledger(G(low,76.96,0,50.134),false)
 // Kei keeps a cup under one fold and hangs the other like a shallow roof
 // over the loupe. The two halves pivot as a single cuff about its back pin.
 const pin=G(kei,-.493,1.574,.391)
 const peak=G(pin),groove=G(pin),rim=G(kei,-.164,.896,.705)
 for(const k of sides){
  B(peak,k*.155,.017,.165,.345,.032,.322,ochre).rotation.z=-.305*k
  B(peak,k*.305,-.041,.169,.037,.051,.322,cream).rotation.z=-.305*k
 }
 B(groove,0,.041,.142,.655,.038,.306,ochre).rotation.z=-.104
 B(groove,0,.081,.288,.679,.083,.024,rust).rotation.z=-.104
 B(groove,0,.129,.288,.679,.017,.026,cream).rotation.z=-.104
 R(kei,[-.493,1.54,.511],[-.493,1.575,.391],.014,gold)
 R(kei,[-.603,1.574,.391],[-.388,1.574,.391],.016,oak)
 C(rim,0,.062,0,.102,.081,.121,cream,11)
 C(rim,0,.123,0,.107,.101,.021,cloth,11)
 C(rim,0,.132,0,.096,.094,.008,'#6ca097',11)
 O(rim,.102,.068,.002,.043,.012,cream,9)
 const bead=G(kei),wet=G(kei)
 for(let i=0;i<6;i++)E(bead,0,-i*.062,0,.009,.016,.009,glass,6)
 for(let i=0;i<7;i++)E(wet,-.633+.044*i,1.393+Math.sin(i*2.9)*.091,.528,.012,.013,.006,sky,7)
 M(peak,noop);M(groove,noop);M(rim,noop);M(bead,noop);M(wet,noop)
 let up
 M(pin,(t,dt,f)=>{
  const h=tideBag34(f,true),w=weather34(f),v=h.there?.form,flipped=h.flipped
  up=f.reduce||up==null?Number(flipped):up+((+flipped)-up)*(1-Math.exp(-13*dt))
  pin.rotation.x=-1.32*up;pin.visible=!!v
  peak.visible=v===1;groove.visible=rim.visible=v===2
  bead.visible=!!v&&w==='rain'&&!flipped&&!f.reduce
  bead.position.set(-.194,1.515-(t*.75%1)*.083,.653)
  wet.visible=w==='mist'||w==='rain'&&(!v||flipped)
 })
 // Mrs So checks the perforations against her thread. Keep this little
 // screen independent of the lamp in the back room and the sea shutter.
 const seam=G(so,.576,.926,.277)
 B(seam,0,.246,0,.585,.48,.064,ink)
 B(seam,0,.257,.037,.529,.417,.018,'#a66440')
 B(seam,0,.257,.056,.421,.365,.017,'#b78651')
 for(let i=-4;i<=4;i++)B(seam,i*.041,.168,.07,.024,.009,.007,cream)
 C(seam,.113,.259,.074,.037,.037,.021,wood,11).rotation.x=half
 const mark=G(seam),slots=G(mark),circle=G(mark)
 for(let i=0;i<4;i++)B(slots,(i-1.5)*.06,.259,.083,.018,.28,.012,'#ffe8a4')
 O(circle,0,.259,.085,.094,.014,'#fff1b1',17)
 for(const k of sides)B(seam,k*.273,.071,.046,.048,.151,.14,oak)
 M(mark,noop);M(slots,noop);M(circle,noop)
 M(seam,(t,dt,f)=>{
  const a=tideBag34(f,false)
  seam.visible=!!a.there;slots.visible=a.there?.form===1;circle.visible=!slots.visible
  mark.position.x=a.flipped?.115:-.041
 })
 for(const [p,first] of [[so,true],[kei,false]]){
  const note=G(p,first?-.407:-.493,first?.996:1.397,first?.528:.559)
  card(note,0,0,0,.325,.177,first?'5.45':'Kei',cream,ink)
  M(note,(t,dt,f)=>note.visible=!tideHours34(f).on)
 }
 const weight=G(kei,.691,1.157,.499)
 B(weight,0,0,0,.558,.023,.024,cream)
 for(let i=0;i<4;i++)B(weight,.257,.004,(i-1.5)*.022,.093,.025,.013,cream)
 M(weight,(t,dt,f)=>weight.visible=weather34(f)==='wind')
 const runoff=G(rain,84.87,0,-65.019)
 B(runoff,0,.046,.035,2.174,.076,.409,'#4a666c')
 B(runoff,0,.087,.035,2.094,.011,.344,glass)
 const beads=G(runoff)
 for(let j=-1;j<=1;j++)for(let i=0;i<4;i++)E(beads,j*.764+.039,.843-i*.179,.099,.008,.018,.009,glass,6)
 M(beads,noop)
 M(runoff,(t,dt,f)=>{
  runoff.visible=weather34(f)==='rain'
  beads.visible=!f.reduce;beads.position.y=-((t*.936)%1)*.172
 })

}
