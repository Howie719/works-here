// An empty chopstick sleeve at the noodle window. Trial folds stay with
// the player. A pattern at the counter has to be left there deliberately.
function sleeveOffer32(d,button){
 const s=d.game.sleeve32
 if(!s&&!d.journey.meals&&!d.journey.supper)return ''
 return mark23(button,'home-sleeve-open','fold3',s?.shared&&d.cityDay>s.shared?'See how the cook folded it':'Fold the chopstick sleeve')
}
function sleeveAction32(d,cmd,api){
 const {glance,button,save,play,noodles}=api
 const s=d.game.sleeve32??={left:false,right:false,tried:false}
 const holds=()=>s.left&&s.right
 const ready=()=>s.tried&&holds()
 const later=!!s.shared&&d.cityDay>s.shared
 if(cmd==='back')return noodles()
 if(cmd==='leave'){
  if(!ready()||s.shared)return
  s.shared=d.cityDay
  save();play('paperClose')
 }else if(cmd==='test'){
  s.tried=true;save();play(holds()?'bamboo32':'roll32')
 }else if(cmd==='left'||cmd==='right'){
  s[cmd]=!s[cmd];s.tried=false;save();play('tuck')
 }else if(cmd==='again'){
  s.left=s.right=s.tried=false;save();play('unfold')
 }else if(cmd!=='open')return
 const btn=(id,label)=>button('home-sleeve-'+id,label,'class="choice32"')
 const sample=later&&cmd==='open'
 const placed=cmd==='leave'||cmd==='open'&&s.shared&&!later
 let line=sample?'“I fold two at once now. Takes the same time.”':
   placed?'The cook puts it beside the bowls.':
   ready()?'The chopsticks stay off the wet counter.':
   s.tried?s.left?'One rolls off to the right.':s.right?'One rolls off to the left.':'Both roll into the puddle.':
   s.left||s.right?'A little lip at the edge.':'The counter slopes. My chopsticks keep rolling.'
 const keys=sample||placed?btn('back','Order')+btn('again','Fold another'):
   ready()?(!s.shared?btn('leave','Leave one for the cook'):btn('back','Order'))+btn('again','Unfold'):
   btn('left',s.left?'Flatten left':'Fold left')+btn('right',s.right?'Flatten right':'Fold right')+btn('test','Try the pair')
 const view=sample||placed?{left:true,right:true,tried:true}:s
 glance('sleeve32',line,keys,sleeveCut32(view,sample))
}
// Fold the two ends of a waxed sleeve over the creases. The inner faces
// darken, the printed stripe continues on the corners, and only the free
// stick rolls off. The same profile is used on the counter in the morning.
function sleeveCut32(s,two){
 const {left:l,right:r,tried}=s
 const fold=(side,up)=>'<g transform="translate('+(side<0?186:414)+' 0) scale('+side+' 1)">'+(up?
   '<path d="M0 139L-29 106L-27 179L0 202Z" fill="#af7249"/><path d="M-29 106L15 120L20 183L-27 179Z" fill="#dfb775"/><path d="M-29 106L-2 137L0 202L-27 179Z" fill="#f9dd9d"/><path d="M-21 119L-2 141L-2 150L-20 126Z" fill="#ad4930"/><path d="M-27 110L-24 178L-1 198" stroke="#fff0bf" fill="none" stroke-width="3"/>':
   '<path d="M-2 139L59 140L62 199L-1 202Z" fill="#efd296"/><path d="M0 150L60 151" stroke="#a84832" stroke-width="5"/><path d="M0 139V202" stroke="#93644d" stroke-dasharray="3 5" opacity=".8"/>')+'</g>'
 const base='<path d="M185 139L415 139L414 202L186 202Z" fill="#eed499"/><path d="M186 150H414" stroke="#ab4833" stroke-width="5"/><path d="M186 193H414" stroke="#c19c65" stroke-width="2"/><path d="M203 174Q220 163 241 174T281 174M315 174Q332 163 353 174T393 174" stroke="#567766" fill="none" stroke-width="3"/><circle cx="299" cy="173" r="14" fill="#a6422d"/><path d="M291 176L296 168L300 178L307 167" stroke="#f9e0a5" stroke-width="2.8" fill="none"/>'+fold(-1,l)+fold(1,r)
 const sticks=[-1,1].map(i=>{
  const off=tried&&!(i===-1?l:r)
  const x=tried?off?300+i*202:300+i*24:129+i*14
  return '<g transform="translate('+x+' 161) rotate('+(off?i*-15:tried?9+i*1.5:-13)+')"><path d="M-6 -144L9 -144L6 149L-2 149Z" fill="#16252c" opacity=".32" transform="translate(5,5)"/><path d="M-8 -144L6 -144L4 149L-3 149Z" fill="#b3663c"/><path d="M-8 -144L2 -144L1 149H-3Z" fill="#f4ba6d"/><path d="M-8 -144H6V-65H-6Z" fill="#1c4241"/><path d="M-7 -78H6M-7 -71H6" stroke="#d2af67" stroke-width="3"/><path d="M-6 -141L-4 -88" stroke="#759088" stroke-width="2"/></g>'
 }).join('')
 const alt=two?'Two folded paper rests':(l?'Left folded. ':'Left flat. ')+(r?'Right folded. ':'Right flat. ')+(tried?'Chopsticks tested.':'')
 return '<svg class="sleeve32" viewBox="0 0 600 326" role="img" aria-label="'+alt+'"><g transform="rotate(-4 300 163)"><path d="M48 199Q71 163 129 178C259 201 287 165 391 188S589 189 530 218Q474 244 360 227T105 231Q33 232 48 199Z" fill="#779c93" opacity=".36"/><path d="M69 214Q89 225 146 218M410 210Q490 230 525 209" stroke="#bbd6c4" fill="none" stroke-width="2"/>'+(two?'<g transform="translate(11 -49)">'+base+'</g>':'')+base+sticks+'</g></svg>'
}
function sleeveShop32(H,shop){
 const {group:G,move:M,box:B,rod:R}=H
 const display=G(shop,-.19,1.006,.568)
 const sample=G(shop,-.17,1.006,.535)
 for(const [group,copies] of [[sample,1],[display,2]])for(let j=0;j<copies;j++){
  const rest=G(group,.13*j,0,0,j?.13:-.19)
  B(rest,0,.006,0,.102,.012,.05,'#efd296')
  B(rest,0,.013,.011,.097,.002,.005,'#a24938')
  for(const k of [-1,1]){
   B(rest,k*.047,.019,0,.009,.035,.05,'#e3b877').rotation.z=k*.45
   if(group===display){
    R(rest,[.009*k,.022,-.174],[.009*k,.022,.075],.005,'#e9b675',6)
    R(rest,[.009*k,.022,-.175],[.009*k,.022,-.12],.0056,'#24504c',6)
   }
  }
 }
 M(display,(t,dt,f)=>{const a=f.game?.sleeve32?.shared;display.visible=!!a&&f.cityDay>a})
 M(sample,(t,dt,f)=>{sample.visible=f.game?.sleeve32?.shared===f.cityDay})
}

// The pass is recessed into the house. Light from the range catches one
// cheek, a rolled cuff and the lip of the pot. There is no shop overlay.
function noodleKitchen32(H,shop){
 const {group:G,box:B,rod:R,torus:O,ball:E,cyl:C,face:F,move:M,sign:S}=H
 const ink='#102431',wall='#254247',teal='#356663',copper='#b86c45',warm='#f6d88e',tile='#517777',milk='#d8d4b0',tea='#b05435'
 const k=G(shop)
 B(k,0,1,-1.238,1.87,2.61,.115,wall)
 for(let x of [-.906,.906])B(k,x,1.405,-.481,.078,2.823,1.39,wall)
 B(k,0,2.24,-.483,1.84,.232,1.54,ink)
 B(k,0,.815,-.559,1.87,.075,1.24,'#504037')
 B(k,0,1.264,-1.163,1.79,.831,.026,'#355257')
 for(let j=0;j<7;j++)for(let i=0;i<11;i++)B(k,-.785+.157*i,.931+j*.115,-1.14,.15,.109,.019,[tile,'#47696a','#486f70','#476a69'][(i*7+j*5)%4])
 for(let u of [-.58,.59]){
  B(k,u,1.521,-1.013,.549,.033,.28,'#896045')
  for(let i=0;i<4;i++){
   const x=u+(i-1.5)*.111,h=[.145,.119,.192,.175][i]
   C(k,x,1.539+h/2,-.99,.044,.048,h,[tea,'#c9c198','#263233','#b17939'][i],9)
   C(k,x,1.538+h,-.99,.048,.049,.018,ink,9)
   C(k,x,1.593,-.99,.046,.047,.033,milk,8)
  }
 }
 // A strip of red cotton darkens the top of the opening.
 B(k,0,2.038,-.35,1.571,.058,.145,'#9e6e3d')
 B(k,0,2.002,-.35,1.525,.031,.123,'#f6e6b1')
 for(const x of [-.761,.787])R(k,[x,1.993,.203],[x,2.031,-1.121],.013,copper)
 // Bowls hanging to dry and a ladle.
 for(let j=0;j<3;j++){
  const x=.421+j*.142
  R(k,[x,2.128,-.392],[x,1.72+j*.048,-.403],.009,'#a1afa1')
  E(k,x,1.696+j*.048,-.406,.057,.073,.029,j===0?copper:tile)
  E(k,x,1.699+j*.048,-.388,.043,.054,.014,j===0?'#783d24':'#304948')
 }
 for(let j=0;j<3;j++){
  C(k,-.642,.922+j*.064,-.325,.131,.083,.131,j===1?tile:milk,14)
  C(k,-.642,.985+j*.064,-.325,.135,.133,.009,teal,14)
 }
 // A towel tied round the hair, spectacles hanging low over the nose.
 const cook=G(k,-.169,0,-.497,.17),head=G(cook,0,1.549,0)
 const skin='#cb8655',side='#a35d44',towel='#d3c798',apron='#315d62',sleeve='#a78a67'
 C(cook,0,1.134,0,.201,.226,.554,sleeve,10)
 E(cook,0,1.342,0,.245,.115,.162,sleeve)
 F(cook,[[-.118,1.361,.211],[.113,1.361,.214],[.175,.913,.239],[-.163,.916,.236]],apron)
 for(const s of [-1,1])R(cook,[s*.143,1.436,.018],[s*.098,1.337,.222],.019,apron)
 R(cook,[-.092,1.335,.214],[.096,1.336,.222],.006,'#b7b397')
 B(cook,-.057,1.241,.219,.096,.073,.009,'#406c6d')
 R(cook,[-.069,1.266,.228],[-.081,1.303,.231],.007,'#dd994b')
 C(cook,0,1.443,0,.077,.093,.152,side,9)
 E(head,0,.041,0,.134,.157,.131,ink)
 E(head,0,-.014,.028,.126,.137,.125,skin,12)
 E(head,0,.171,-.1,.088,.082,.084,ink)
 E(head,-.101,.071,.021,.042,.092,.085,ink)
 E(head,.099,.06,.018,.041,.085,.079,ink)
 for(const a of [-1,1]){
  E(head,a*.122,-.011,.031,.025,.036,.021,side)
  R(head,[a*.026,.037,.155],[a*.083,.041,.132],.007,ink)
  R(head,[a*.024,.006,.152],[a*.068,.006,.141],.0046,'#492720')
  O(head,a*.05,-.008,.157,.037,.0034,'#65442a',13)
  R(head,[a*.084,-.012,.154],[a*.12,.004,.032],.0032,'#795632')
  R(head,[a*.046,.023,.16],[a*.069,.015,.163],.002,warm)
 }
 R(head,[-.013,-.006,.16],[.013,-.006,.16],.003,warm)
 E(head,0,-.027,.148,.017,.025,.018,'#e2985b',7)
 R(head,[-.029,-.067,.143],[.024,-.069,.144],.005,'#743928')
 R(head,[-.013,-.079,.138],[.016,-.079,.139],.004,'#e2a268')
 C(head,0,.101,0,.128,.146,.062,towel,14)
 C(head,0,.092,0,.134,.141,.01,'#ab4d32',14)
 E(head,-.133,.112,-.011,.035,.041,.044,towel,7)
 for(let j=0;j<2;j++)R(head,[-.128,.12,0],[-.189-j*.017,.155-j*.079,-.042],.017,towel)
 for(const a of [-1,1]){
  const elbow=[a*.282,1.117,.134]
  R(cook,[a*.18,1.354,.023],elbow,.076,sleeve,9)
  E(cook,...elbow,.082,.072,.083,towel)
  const hand=G(cook,...elbow)
  R(hand,[0,0,0],[-a*.133,.054,.283],.05,skin,9)
  R(hand,[0,0,0],[-a*.037,.017,.074],.067,towel,9)
  E(hand,-a*.14,.055,.287,.053,.048,.066,skin)
  for(let i=0;i<4;i++)R(hand,[-a*.143,.085,.272+i*.013],[-a*.173,.057,.276+i*.013],.011,'#e3a571')
  if(a===1){
   R(hand,[-.16,.196,.253],[-.211,-.197,.406],.012,'#dec592')
   E(hand,-.211,-.195,.403,.063,.025,.069,'#83908d')
   M(hand,(t,dt,f)=>{hand.rotation.x=f.reduce?0:.077*Math.sin(t*2.7);hand.rotation.y=f.reduce?0:.15*Math.sin(t*1.35)})
  }
 }
 const pot=G(k,-.16,0,.038)
 C(pot,0,.94,0,.207,.182,.229,'#5a645e',14)
 C(pot,0,1.059,0,.207,.214,.018,'#999e86',16)
 C(pot,0,1.071,0,.196,.196,.008,'#986444',16)
 M(head,(t,dt,f)=>{
  const near=!!f.eye&&Math.hypot(f.eye.x-8.81,f.eye.z+24.28)<2.39
  const a=f.reduce?0:t
  head.rotation.x=.223+.038*Math.cos(a*1.35)-(near?.18:0)
  head.rotation.y=-.316+.13*Math.cos(a*.68)+(near?.205:0)
 })
 // Short dockets pinned by their top edge. No market serial is invented.
 for(let j=0;j<3;j++){
  const paper=G(k,-.658+.113*j,1.76,.174);paper.rotation.z=(j-1)*.049
  B(paper,0,0,0,.102,.204,.006,j===2?'#ebb887':'#dfd1a0')
  for(let i=0;i<4-j%2;i++)B(paper,-.007,.044-i*.024,.005,.066-i*.006,.004,.002,i===0?'#a74632':'#51615b')
  B(paper,0,.091,.003,.027,.028,.019,tea)
 }
 R(k,[-.851,1.859,.177],[-.231,1.859,.177],.006,ink)
}
