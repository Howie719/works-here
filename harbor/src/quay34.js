// Things people leave within reach. Only the day a neighbour actually
// puts something aside is saved. Dismissing a trial releases the real prop.
const quay34Places=[
 ['bowls34','The bowl rack',10.45,-23.078,0,1.186,1.89],
 ['rings34','The bucket handle',15.13,-8.874,-Math.PI/2,.902,1.86],
 ['mugs34','Tea at the station',22.443,-23.565,-Math.PI/2,1.136,1.98]
]
let quay34Trial=null
function quay34Age(f,id){
 const day=f.game?.quay34?.[id]
 if(Number.isSafeInteger(day)&&day>0&&day<=(f.cityDay||1))return (f.cityDay||1)-day
 return quay34Trial?.id===id&&quay34Trial.button?.isConnected?-1:-2
}
function quay34Action(id,d,api,cmd=''){
 if(!quay34Places.some(p=>p[0]===id))return false
 const day=d.cityDay||1,weather=weather34(d),age=key=>quay34Age(d,key)
 const here=age(id),first=day%2===1,dawn=d.minute<600
 // Carry news with the object itself. Its new owner has a use for it
 // even if the visitor never offers help here.
 const rack=id==='bowls34',pail=id==='rings34'
 const line=rack?[
   age('mugs34')>0?'“He keeps my cup out of the rain. I’ve hung one up for him here.”':
   weather==='rain'?'Rain off the awning falls into a bowl with a red fish on it.':
   first?'The cook calls round the corner. “Watch your lip on the one with the fish.”':
   '“Someone’s put the chipped one back on the pile. The one with the red fish.”',
   'Check the rim','A chip catches your thumb. “The man with the net wanted a dish for his floats.”',
   'Set it aside for him','“I’ll keep his noodles hot. He’s always late.”',
   '“Took the bowl with him. Soup and all.”',
   '“I asked after my bowl. He said I could have it back when the corks learn to sit still.”'
 ]:pail?[
   age('bowls34')>0?'The chipped bowl from Fish Street is full of little cork floats. “I used to keep those in my mouth.”':
   weather==='wind'?'The bucket handle drums on the rim. A piece of yellow hose lies on the rail.':
   first?'“See the groove in that wire? I’ve got one just like it across my palm.”':
   'A slit runs down a piece of yellow hose. The fisher rolls it open with his thumb.',
   'Try the hose on the wire','It closes round the handle. “Will it fit the tea kettle up at the station?”',
   'Save it for the kettle','He ties the piece to the rail. “The tea man comes by this way.”',
   'Just the string left. “He took the yellow one. Cut me another off the garden hose.”',
   '“The tea man says his kettle’s lighter. Same amount of water.”'
 ]:[
   age('rings34')>0?'A piece of yellow hose covers the kettle handle. “He measured it on a bucket. Fits exactly.”':
   weather==='rain'?'“Come in under here. Mind that blue cup, it’s full of rain.”':
   dawn?'“The noodle cook comes for tea before she opens. She always has to rinse her cup.”':
   '“That blue cup belongs to the cook on Fish Street. She gets here before I do.”',
   'Turn the cup over','A little water runs out. “She’s always asking me to put a roof over it.”',
   'Hang it under cover','“She can reach that one. Good.”',
   'Two cups hang under the eaves. “She brought me the red one. Made me write my name on it.”',
   '“On her day off I turn hers round. Otherwise I pour two.”'
 ]
 const sound=rack?'bowl34':pail?'rag':'cup34'
 const key=k=>'quay34-'+k+'-'+id
 const action=(k,label)=>api.button(key(k),label,'class="quayHand34"')
 const see=(text,buttons='')=>api.glance('quay34',text,buttons)
 if(cmd==='leave-'+id&&here===-1){
  const record=d.game.quay34
  if(!record||typeof record!=='object'||Array.isArray(record))d.game.quay34={}
  d.game.quay34[id]=day
  quay34Trial=null
  api.play(sound);api.saveShore();see(line[4])
 }else if(cmd==='try-'+id&&here===-2){
  api.play(sound)
  see(line[2],action('leave',line[3])+action('undo','Put it back'))
  quay34Trial={id,button:document.querySelector('[data-salt="'+key('leave')+'"]')}
 }else{
  if(here===-1&&cmd==='undo-'+id)api.play(sound)
  quay34Trial=null
  const incoming=age(rack?'mugs34':pail?'bowls34':'rings34')
  // A new arrival gets its own line, including when both ends were helped
  // on the same day. No branch takes a prop back from its new owner.
  const text=here<0||incoming===1?line[0]:here===0?line[4]:here===1?line[5]:
   incoming>0&&first?line[0]:first?line[5]:line[6]
  see(text,here<0?action('try',line[1]):'')
 }
 return true
}

function paintQuay34(H){
 const {root,group:G,box:B,ball:E,rod:R,cyl:C,torus:O,face:F,sign:S,move:M}=H
 const {PI,sin,cos}=Math,L=PI/2
 const ink='#172e38',iron='#41616a',green='#2f7568',jade='#57ac98',gold='#fcb94c',orange='#c96231',
  linen='#ffebc9',wood='#995b3f',copper='#c28050',milk='#e8e6c7',blue='#376894',red='#c83e2d'
 const on=(p,fn)=>M(p,(t,dt,f)=>{p.visible=!!fn(f)})
 const old=(f,key)=>quay34Age(f,key)>0
 const round=(p,x,y,z,r,t,c)=>{const a=O(p,x,y,z,r,t,c,14);a.rotation.x=L;return a}
 const nail=(p,x,y,z,c=iron)=>R(p,[x,y,z],[x,y,z+.009],.011,c,6)
 function wire(p,col,r,...pts){for(let i=1;i<pts.length;i++)R(p,pts[i-1],pts[i],r,col,6)}
 // Enamel, including an open lip, an inner slope, and the same hand-painted
 // fish and black chip at both ends of its journey.
 function bowl(p,x,y,z,fish=false){
  const a=G(p,x,y,z)
  C(a,0,.009,0,.063,.058,.016,green,12)
  C(a,0,.019,0,.065,.062,.015,milk,12)
  for(let k=0;k<16;k++){
   const v=(n,r,h)=>[r*sin(n*PI/8),h,r*cos(n*PI/8)]
   F(a,[v(k,.062,.019),v(k+1,.062,.019),v(k+1,.122,.109),v(k,.122,.109)],k<4||k>12?linen:k===4||k===12?milk:'#b6b69c')
   F(a,[v(k,.062,.024),v(k+1,.062,.024),v(k+1,.117,.11),v(k,.117,.11)],k>4&&k<12?milk:'#c7c1a1')
  }
  round(a,0,.107,0,.12,.007,fish?red:blue)
  round(a,0,.042,0,.078,.004,green)
  if(fish){
   F(a,[[.025,.115,.122],[.054,.115,.11],[.035,.09,.105]],ink)
   R(a,[.025,.111,.118],[.05,.111,.11],.0075,ink)
   E(a,.035,.108,.114,.009,.008,.007,wood,5)
   E(a,-.005,.072,.096,.038,.018,.009,red,8)
   F(a,[[-.034,.074,.092],[-.06,.092,.094],[-.052,.057,.07]],red)
   E(a,.013,.076,.104,.005,.005,.005,ink,5)
  }
  return a
 }
 function mug(p,x,y,z,color){
  const a=G(p,x,y,z)
  C(a,0,0,0,.069,.061,.142,color,12)
  C(a,0,.071,0,.068,.068,.003,'#487170',12)
  round(a,0,.071,0,.069,.006,linen);round(a,0,-.062,0,.062,.004,linen)
  O(a,.075,.008,0,.039,.009,color,10)
  B(a,.003,0,.066,.065,.04,.006,milk)
  for(let j=0;j<4;j++)B(a,-.021+.013*j,0,.071,.006,.017+.004*(j%2),.004,ink).rotation.z=.18
  return a
 }
 // A return shelf on the covered side of the noodle shop, past the corner.
 const shelf=G(root,10.45,0,-23.227)
 for(const x of [-.646,.646]){
  B(shelf,x,1.121,.025,.049,.822,.049,iron)
  for(const y of [.803,1.45])nail(shelf,x,y,.049)
  R(shelf,[x,.797,.034],[x,.986,.23],.018,iron)
 }
 for(let i=0;i<4;i++)B(shelf,0,.999,.045+.064*i,1.437,.045,.062,i===1?wood:copper)
 B(shelf,0,.965,.268,1.47,.06,.039,wood)
 B(shelf,0,1.499,.055,1.45,.117,.057,wood)
 for(let i=0;i<10;i++)B(shelf,(i-4.5)*.132,.966,.29,.034,.006,.003,copper)
 const under=G(shelf,-.22,0,.14)
 B(under,0,1.027,.004,.324,.015,.244,iron)
 for(let i=0;i<6;i++)B(under,-.125+.05*i,1.037,0,.016,.009,.207,jade)
 for(let j=0;j<3;j++){
  const stack=bowl(shelf,.084,1.023+.043*j,.143)
  if(j===2)on(stack,f=>f.minute>630&&f.minute<1220)
 }
 const plates=G(shelf,.413,1.024,.14)
 for(let j=0;j<4;j++){
  const q=G(plates,-.057+j*.06,0,0)
  R(q,[0,.004,-.107],[.028,.161,-.107],.008,iron)
  R(q,[0,.004,.095],[.028,.161,.095],.008,iron)
  if(j!==3){
   const plate=G(q,.046,.11,0)
   plate.rotation.z=L-.178
   C(plate,0,0,0,.108,.096,.018,milk,16)
   round(plate,0,.01,0,.098,.005,green)
   if(j===2)on(plate,f=>f.cityDay%2)
  }
 }
 C(shelf,-.535,1.118,.128,.081,.073,.187,blue,10)
 round(shelf,-.535,1.211,.128,.082,.007,milk)
 for(let j=0;j<9;j++){
  const k=(j-4)*.013
  R(shelf,[-.535+k,1.207,.135+.02*sin(j)],[-.535+2*k,1.364+.023*cos(j),.15],.009,j%3===2?red:copper)
 }
 const dish=bowl(shelf,-.458,1.041,.14,true)
 M(dish,(t,dt,f)=>{
  const a=quay34Age(f,'bowls34')
  dish.visible=a<=0
  dish.position.x=a===-2?.084:-.22
  dish.position.y=a===-2?(f.minute>630&&f.minute<1220?1.152:1.109):a===-1?1.151:1.041
  dish.position.z=a===-1?.171:.14
  dish.rotation.z=a===-1?PI:0
 })
 const extra=mug(shelf,-.22,1.393,.154,blue)
 extra.rotation.z=1.09
 on(extra,f=>old(f,'mugs34'))
 for(const x of [-.194,.063])wire(shelf,iron,.011,[x,1.484,.082],[x,1.484,.188],[x,1.524,.196])
 // The strip of old hose slips round a wire bail on the actual quay tub.
 const pail=G(root,15.171,0,-8.874,-L)
 for(const k of [-1,1]){
  nail(pail,k*.202,.328,0,copper)
  wire(pail,iron,.011,[k*.202,.33,.003],[k*.197,.642,.002],[k*.128,.72,0],[0,.72,0])
 }
 const stand=G(pail,0,0,-.256)
 for(const k of [-1,1]){
  B(stand,.238*k,.511,0,.044,1.013,.039,wood)
  R(stand,[.23*k,.803,.019],[.23*k,.965,.22],.018,iron)
 }
 B(stand,0,.991,.144,.656,.045,.302,wood)
 B(stand,0,1.013,.14,.668,.017,.318,copper)
 B(stand,0,.961,.288,.634,.038,.024,green)
 const floatDish=G(stand,-.139,1.024,.149)
 bowl(floatDish,0,0,0,true)
 on(floatDish,f=>old(f,'bowls34'))
 for(let j=0;j<4;j++){
  const cork=G(stand,-.138+.05*cos(j*2.42),1.117+(j===3?.039:0),.149+.052*sin(j*2.42))
  E(cork,0,0,0,.043,.032,.035,j===3?red:gold,7)
  C(cork,0,.014,0,.036,.039,.012,linen,8)
  M(cork,(t,dt,f)=>{
   const fed=old(f,'bowls34')
   cork.visible=fed||j<2
   cork.position.y=fed?1.116+(j===3?.039:0):1.056
  })
 }
 function hose(p,x,y,z){
  const a=G(p,x,y,z)
  R(a,[-.116,0,0],[.116,0,0],.03,gold,10)
  for(const k of [-1,1]){
   R(a,[k*.083,0,0],[k*.098,0,0],.032,orange,10)
   R(a,[k*.116,0,0],[k*.118,0,0],.021,ink,8)
  }
  B(a,0,.015,.026,.228,.004,.004,wood)
  return a
 }
 const spare=hose(pail,.144,1.054,-.121)
 M(spare,(t,dt,f)=>{
  const n=quay34Age(f,'rings34')
  spare.visible=n<1
  if(n===-1)spare.position.set(0,.72,0)
  else if(n===0)spare.position.set(.131,.934,.052)
  else spare.position.set(.144,1.054,-.121)
  spare.rotation.y=n===-2?.12:0
 })
 const tie=G(stand,.131,.944,.298)
 O(tie,0,0,.006,.037,.006,linen,9).rotation.y=L
 R(tie,[0,.048,0],[0,.001,.03],.006,linen)
 R(tie,[0,.018,0],[.016,-.073,.031],.006,linen)
 on(tie,f=>quay34Age(f,'rings34')>=0)
 const own=hose(pail,0,.72,0)
 on(own,f=>old(f,'rings34'))
 // A tea board clamped to the base of the washing crane. The upright
 // already occupies the space behind the kettle. Nothing blocks the walk.
 const tea=G(root,22.836,0,-23.445,-L)
 for(const k of [-1,1]){
  const x=k*.65
  B(tea,x,1.027,.193,.061,2.055,.071,green)
  B(tea,x,.455,.474,.068,.91,.061,iron)
  R(tea,[x,.648,.179],[x,.919,.458],.026,copper)
  R(tea,[x,1.61,.18],[x,2.033,.602],.023,wood)
  B(tea,x,2.016,.294,.063,.065,.809,wood)
 }
 for(let i=0;i<11;i++){
  const x=(i-5)*.139
  const c=i%2?orange:'#f4ce83'
  B(tea,x,2.09,.298,.139,.041,.951,c).rotation.x=.1
  B(tea,x,1.985,.769,.139,.092,.02,c)
  C(tea,x,1.946,.769,.067,.067,.02,c,10).rotation.x=L
 }
 B(tea,0,1.979,.167,1.342,.063,.102,wood)
 B(tea,0,.907,.395,1.412,.063,.371,wood)
 B(tea,0,.941,.395,1.401,.014,.365,copper)
 for(let j=0;j<12;j++)B(tea,(j-5.5)*.099,.612,.491,.093,.546,.036,j%3===1?green:'#225b5c')
 for(const y of [.364,.863])B(tea,0,y,.517,1.281,.057,.029,ink)
 for(const x of [-.613,.613])for(const y of [.364,.863])nail(tea,x,y,.53,copper)
 // Hand-cut tin lettering with two separate coats of paint.
 S(tea,-.067,.677,.532,.706,.242,(g,w,h)=>{
  if(typeof saltShop22==='function')saltShop22(g,w,h,'HOT TEA',linen,red)
 },320,110).rotation.z=-.043
 for(let i=0;i<3;i++)R(tea,[-.41,.546+i*.018,.521],[.307,.546+i*.018,.521],.004,gold)
 const kettle=G(tea,-.383,.953,.39)
 C(kettle,0,.028,0,.154,.137,.054,ink,12)
 C(kettle,0,.134,0,.145,.154,.182,red,14)
 C(kettle,0,.24,0,.09,.144,.051,orange,14)
 C(kettle,0,.268,0,.101,.1,.016,linen)
 C(kettle,0,.282,0,.029,.037,.024,ink)
 round(kettle,0,.087,0,.152,.009,linen)
 wire(kettle,red,.035,[-.098,.134,0],[-.189,.186,.039],[-.222,.267,.072])
 R(kettle,[-.219,.256,.066],[-.225,.273,.075],.039,iron)
 for(const k of [-1,1]){
  wire(kettle,ink,.013,[k*.144,.187,0],[k*.152,.372,0],[k*.111,.406,0],[0,.406,0])
  nail(kettle,k*.144,.179,.015)
 }
 on(hose(kettle,0,.406,0),f=>old(f,'rings34'))
 for(const x of [-.378,-.083]){
  wire(tea,copper,.013,[x,1.986,.205],[x,1.794,.205],[x,1.793,.262],[x,1.828,.262])
 }
 const cup=mug(tea,-.118,1.021,.448,blue)
 M(cup,(t,dt,f)=>{
  const a=quay34Age(f,'mugs34')
  if(a===-2)cup.position.set(-.118,1.021,.448)
  else if(a===-1)cup.position.set(-.092,1.024,.483)
  else cup.position.set(-.363,1.704,.236)
  cup.rotation.z=a===-2?0:a===-1?PI:1.675+(f.reduce?0:(weather34(f)==='wind'?.102:.024)*sin(2.6*t))
 })
 const mate=mug(tea,-.091,1.704,.233,red)
 mate.rotation.z=1.342
 on(mate,f=>old(f,'mugs34'))
 const spill=G(tea,-.097,.95,.489)
 E(spill,.037,.001,.019,.078,.0025,.045,jade,10)
 for(let i=0;i<3;i++)E(spill,.09+.024*i,.001,.04+.029*cos(6*i),.012,.003,.014,jade,7)
 on(spill,f=>quay34Age(f,'mugs34')===-1)
 // The tea seller keeps his thumb in the handle of the little green mug.
 // His other hand and the rag move together around a planted elbow.
 const man=G(tea,.374,0,.045,-.106),skin='#b36b4b',rose='#864739',coal='#1e293b',fade='#92ada0'
 for(const k of [-1,1]){
  R(man,[k*.109,.11,.032],[k*.092,.873,0],.092,coal,7)
  E(man,k*.109,.08,.089,.079,.069,.142,ink,7)
 }
 C(man,0,1.019,0,.201,.176,.492,blue,9).scale.z*=.8
 C(man,0,1.267,0,.09,.202,.081,blue,9).scale.z*=.8
 C(man,0,1.315,.013,.055,.064,.126,skin,9)
 for(const k of [-1,1]){
  F(man,[[k*.084,1.311,.077],[k*.144,1.278,.131],[k*.109,1.242,.166],[k*.033,1.242,.17]],milk)
  F(man,[[k*.033,1.242,.17],[k*.109,1.242,.166],[k*.056,1.182,.175]],milk)
  R(man,[k*.149,1.258,.062],[k*.119,1.092,.142],.015,green)
 }
 B(man,0,.933,.165,.296,.383,.029,green)
 B(man,-.024,1.008,.184,.189,.102,.009,jade)
 B(man,-.055,1.068,.188,.047,.067,.009,linen).rotation.z=.17
 const head=G(man,0,1.465,.055)
 C(head,0,0,0,.128,.079,.228,skin,10)
 E(head,0,.043,-.043,.138,.114,.106,coal,9)
 for(const k of [-1,1]){
  E(head,k*.113,.002,.003,.026,.035,.026,skin,7)
  E(head,k*.094,.042,-.021,.031,.081,.083,fade,7)
  R(head,[k*.023,.041,.116],[k*.079,.043,.09],.009,coal)
  R(head,[k*.029,.013,.111],[k*.066,.015,.102],.005,ink)
  O(head,k*.052,.009,.119,.038,.005,ink,10)
  R(head,[k*.085,.018,.123],[k*.123,.029,.014],.005,ink)
  F(head,[[k*.022,-.027,.106],[k*.067,-.019,.079],[k*.062,-.046,.08]],rose)
 }
 R(head,[-.014,.021,.121],[.014,.021,.121],.005,ink)
 F(head,[[0,.013,.113],[-.019,-.037,.136],[.017,-.032,.107]],'#ed9956')
 R(head,[-.022,-.074,.094],[.024,-.069,.091],.004,rose)
 E(head,0,-.051,.094,.048,.012,.01,coal,7)
 C(head,0,.117,-.013,.104,.154,.082,linen,10)
 C(head,0,.09,-.014,.148,.151,.022,green,10)
 E(head,-.003,.084,.106,.14,.013,.089,linen,9)
 M(head,(t,dt,f)=>{
  const look=f.reduce?0:Math.max(0,sin(t*.73))**4
  head.rotation.y=(f.cityDay%2?-.184:-.358)+.18*look
  head.rotation.x=.322-.248*look
 })
 const elbow=G(man,-.25,1.005,.109)
 R(man,[-.153,1.21,.008],[-.251,1.004,.112],.079,blue)
 R(elbow,[0,0,0],[.056,.069,.233],.052,skin)
 R(elbow,[0,0,0],[.038,.047,.121],.064,fade)
 E(elbow,.062,.077,.237,.053,.039,.042,skin,7)
 const greenMug=mug(elbow,-.006,.081,.251,green)
 for(let i=0;i<3;i++)R(elbow,[.044,.086+i*.012,.253],[.076,.082+i*.012,.261],.009,skin)
 const wipe=G(man,.219,1.134,.131)
 R(man,[.147,1.224,.002],[.216,1.135,.133],.078,blue)
 R(wipe,[0,0,0],[-.115,-.127,.251],.049,skin)
 R(wipe,[0,0,0],[-.051,-.055,.108],.066,fade)
 E(wipe,-.115,-.123,.251,.063,.044,.051,skin,7)
 for(let i=0;i<4;i++)E(wipe,-.155+.023*i,-.133,.293,.012,.016,.029,skin,6)
 E(wipe,-.172,-.12,.259,.017,.023,.037,skin,6)
 const cloth=G(wipe,-.12,-.165,.26,.185)
 B(cloth,0,0,0,.187,.036,.152,linen)
 for(const x of [-.059,-.043])B(cloth,x,0,0,.008,.038,.154,red)
 M(wipe,(t,dt,f)=>{
  const busy=f.cityDay%2?(f.minute<610||f.minute>1032):f.minute>505&&f.minute<967
  wipe.rotation.y=f.reduce?0:.034+(busy?.316:.139)*sin(t*(busy?4.07:1.83))*Math.max(0,sin(.862*t))**2
 })
 M(elbow,(t,dt,f)=>{
  const lift=f.reduce?0:Math.max(0,-sin(.862*t))**4
  elbow.rotation.x=-lift*.61
  greenMug.rotation.x=lift*.57
 })
}
